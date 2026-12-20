import { geminiRequest } from '../lib/gemini-client.js';
// node_modules/mp4-muxer/build/mp4-muxer.mjs
var __accessCheck = (obj, member, msg) => {
  if (!member.has(obj))
    throw TypeError("Cannot " + msg);
};
var __privateGet = (obj, member, getter) => {
  __accessCheck(obj, member, "read from private field");
  return getter ? getter.call(obj) : member.get(obj);
};
var __privateAdd = (obj, member, value) => {
  if (member.has(obj))
    throw TypeError("Cannot add the same private member more than once");
  member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
};
var __privateSet = (obj, member, value, setter) => {
  __accessCheck(obj, member, "write to private field");
  setter ? setter.call(obj, value) : member.set(obj, value);
  return value;
};
var __privateWrapper = (obj, member, setter, getter) => ({
  set _(value) {
    __privateSet(obj, member, value, setter);
  },
  get _() {
    return __privateGet(obj, member, getter);
  }
});
var __privateMethod = (obj, member, method) => {
  __accessCheck(obj, member, "access private method");
  return method;
};
var bytes = new Uint8Array(8);
var view = new DataView(bytes.buffer);
var u8 = (value) => {
  return [(value % 256 + 256) % 256];
};
var u16 = (value) => {
  view.setUint16(0, value, false);
  return [bytes[0], bytes[1]];
};
var i16 = (value) => {
  view.setInt16(0, value, false);
  return [bytes[0], bytes[1]];
};
var u24 = (value) => {
  view.setUint32(0, value, false);
  return [bytes[1], bytes[2], bytes[3]];
};
var u32 = (value) => {
  view.setUint32(0, value, false);
  return [bytes[0], bytes[1], bytes[2], bytes[3]];
};
var i32 = (value) => {
  view.setInt32(0, value, false);
  return [bytes[0], bytes[1], bytes[2], bytes[3]];
};
var u64 = (value) => {
  view.setUint32(0, Math.floor(value / 2 ** 32), false);
  view.setUint32(4, value, false);
  return [bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5], bytes[6], bytes[7]];
};
var fixed_8_8 = (value) => {
  view.setInt16(0, 2 ** 8 * value, false);
  return [bytes[0], bytes[1]];
};
var fixed_16_16 = (value) => {
  view.setInt32(0, 2 ** 16 * value, false);
  return [bytes[0], bytes[1], bytes[2], bytes[3]];
};
var fixed_2_30 = (value) => {
  view.setInt32(0, 2 ** 30 * value, false);
  return [bytes[0], bytes[1], bytes[2], bytes[3]];
};
var ascii = (text, nullTerminated = false) => {
  let bytes2 = Array(text.length).fill(null).map((_, i) => text.charCodeAt(i));
  if (nullTerminated)
    bytes2.push(0);
  return bytes2;
};
var last = (arr) => {
  return arr && arr[arr.length - 1];
};
var lastPresentedSample = (samples) => {
  let result = void 0;
  for (let sample of samples) {
    if (!result || sample.presentationTimestamp > result.presentationTimestamp) {
      result = sample;
    }
  }
  return result;
};
var intoTimescale = (timeInSeconds, timescale, round = true) => {
  let value = timeInSeconds * timescale;
  return round ? Math.round(value) : value;
};
var rotationMatrix = (rotationInDegrees) => {
  let theta = rotationInDegrees * (Math.PI / 180);
  let cosTheta = Math.cos(theta);
  let sinTheta = Math.sin(theta);
  return [
    cosTheta,
    sinTheta,
    0,
    -sinTheta,
    cosTheta,
    0,
    0,
    0,
    1
  ];
};
var IDENTITY_MATRIX = rotationMatrix(0);
var matrixToBytes = (matrix) => {
  return [
    fixed_16_16(matrix[0]),
    fixed_16_16(matrix[1]),
    fixed_2_30(matrix[2]),
    fixed_16_16(matrix[3]),
    fixed_16_16(matrix[4]),
    fixed_2_30(matrix[5]),
    fixed_16_16(matrix[6]),
    fixed_16_16(matrix[7]),
    fixed_2_30(matrix[8])
  ];
};
var deepClone = (x) => {
  if (!x)
    return x;
  if (typeof x !== "object")
    return x;
  if (Array.isArray(x))
    return x.map(deepClone);
  return Object.fromEntries(Object.entries(x).map(([key, value]) => [key, deepClone(value)]));
};
var isU32 = (value) => {
  return value >= 0 && value < 2 ** 32;
};
var box = (type, contents, children) => ({
  type,
  contents: contents && new Uint8Array(contents.flat(10)),
  children
});
var fullBox = (type, version, flags, contents, children) => box(
  type,
  [u8(version), u24(flags), contents ?? []],
  children
);
var ftyp = (details) => {
  let minorVersion = 512;
  if (details.fragmented)
    return box("ftyp", [
      ascii("iso5"),
      // Major brand
      u32(minorVersion),
      // Minor version
      // Compatible brands
      ascii("iso5"),
      ascii("iso6"),
      ascii("mp41")
    ]);
  return box("ftyp", [
    ascii("isom"),
    // Major brand
    u32(minorVersion),
    // Minor version
    // Compatible brands
    ascii("isom"),
    details.holdsAvc ? ascii("avc1") : [],
    ascii("mp41")
  ]);
};
var mdat = (reserveLargeSize) => ({ type: "mdat", largeSize: reserveLargeSize });
var free = (size) => ({ type: "free", size });
var moov = (tracks, creationTime, fragmented = false) => box("moov", null, [
  mvhd(creationTime, tracks),
  ...tracks.map((x) => trak(x, creationTime)),
  fragmented ? mvex(tracks) : null
]);
var mvhd = (creationTime, tracks) => {
  let duration = intoTimescale(Math.max(
    0,
    ...tracks.filter((x) => x.samples.length > 0).map((x) => {
      const lastSample = lastPresentedSample(x.samples);
      return lastSample.presentationTimestamp + lastSample.duration;
    })
  ), GLOBAL_TIMESCALE);
  let nextTrackId = Math.max(...tracks.map((x) => x.id)) + 1;
  let needsU64 = !isU32(creationTime) || !isU32(duration);
  let u32OrU64 = needsU64 ? u64 : u32;
  return fullBox("mvhd", +needsU64, 0, [
    u32OrU64(creationTime),
    // Creation time
    u32OrU64(creationTime),
    // Modification time
    u32(GLOBAL_TIMESCALE),
    // Timescale
    u32OrU64(duration),
    // Duration
    fixed_16_16(1),
    // Preferred rate
    fixed_8_8(1),
    // Preferred volume
    Array(10).fill(0),
    // Reserved
    matrixToBytes(IDENTITY_MATRIX),
    // Matrix
    Array(24).fill(0),
    // Pre-defined
    u32(nextTrackId)
    // Next track ID
  ]);
};
var trak = (track, creationTime) => box("trak", null, [
  tkhd(track, creationTime),
  mdia(track, creationTime)
]);
var tkhd = (track, creationTime) => {
  let lastSample = lastPresentedSample(track.samples);
  let durationInGlobalTimescale = intoTimescale(
    lastSample ? lastSample.presentationTimestamp + lastSample.duration : 0,
    GLOBAL_TIMESCALE
  );
  let needsU64 = !isU32(creationTime) || !isU32(durationInGlobalTimescale);
  let u32OrU64 = needsU64 ? u64 : u32;
  let matrix;
  if (track.info.type === "video") {
    matrix = typeof track.info.rotation === "number" ? rotationMatrix(track.info.rotation) : track.info.rotation;
  } else {
    matrix = IDENTITY_MATRIX;
  }
  return fullBox("tkhd", +needsU64, 3, [
    u32OrU64(creationTime),
    // Creation time
    u32OrU64(creationTime),
    // Modification time
    u32(track.id),
    // Track ID
    u32(0),
    // Reserved
    u32OrU64(durationInGlobalTimescale),
    // Duration
    Array(8).fill(0),
    // Reserved
    u16(0),
    // Layer
    u16(0),
    // Alternate group
    fixed_8_8(track.info.type === "audio" ? 1 : 0),
    // Volume
    u16(0),
    // Reserved
    matrixToBytes(matrix),
    // Matrix
    fixed_16_16(track.info.type === "video" ? track.info.width : 0),
    // Track width
    fixed_16_16(track.info.type === "video" ? track.info.height : 0)
    // Track height
  ]);
};
var mdia = (track, creationTime) => box("mdia", null, [
  mdhd(track, creationTime),
  hdlr(track.info.type === "video" ? "vide" : "soun"),
  minf(track)
]);
var mdhd = (track, creationTime) => {
  let lastSample = lastPresentedSample(track.samples);
  let localDuration = intoTimescale(
    lastSample ? lastSample.presentationTimestamp + lastSample.duration : 0,
    track.timescale
  );
  let needsU64 = !isU32(creationTime) || !isU32(localDuration);
  let u32OrU64 = needsU64 ? u64 : u32;
  return fullBox("mdhd", +needsU64, 0, [
    u32OrU64(creationTime),
    // Creation time
    u32OrU64(creationTime),
    // Modification time
    u32(track.timescale),
    // Timescale
    u32OrU64(localDuration),
    // Duration
    u16(21956),
    // Language ("und", undetermined)
    u16(0)
    // Quality
  ]);
};
var hdlr = (componentSubtype) => fullBox("hdlr", 0, 0, [
  ascii("mhlr"),
  // Component type
  ascii(componentSubtype),
  // Component subtype
  u32(0),
  // Component manufacturer
  u32(0),
  // Component flags
  u32(0),
  // Component flags mask
  ascii("mp4-muxer-hdlr", true)
  // Component name
]);
var minf = (track) => box("minf", null, [
  track.info.type === "video" ? vmhd() : smhd(),
  dinf(),
  stbl(track)
]);
var vmhd = () => fullBox("vmhd", 0, 1, [
  u16(0),
  // Graphics mode
  u16(0),
  // Opcolor R
  u16(0),
  // Opcolor G
  u16(0)
  // Opcolor B
]);
var smhd = () => fullBox("smhd", 0, 0, [
  u16(0),
  // Balance
  u16(0)
  // Reserved
]);
var dinf = () => box("dinf", null, [
  dref()
]);
var dref = () => fullBox("dref", 0, 0, [
  u32(1)
  // Entry count
], [
  url()
]);
var url = () => fullBox("url ", 0, 1);
var stbl = (track) => {
  const needsCtts = track.compositionTimeOffsetTable.length > 1 || track.compositionTimeOffsetTable.some((x) => x.sampleCompositionTimeOffset !== 0);
  return box("stbl", null, [
    stsd(track),
    stts(track),
    stss(track),
    stsc(track),
    stsz(track),
    stco(track),
    needsCtts ? ctts(track) : null
  ]);
};
var stsd = (track) => fullBox("stsd", 0, 0, [
  u32(1)
  // Entry count
], [
  track.info.type === "video" ? videoSampleDescription(
    VIDEO_CODEC_TO_BOX_NAME[track.info.codec],
    track
  ) : soundSampleDescription(
    AUDIO_CODEC_TO_BOX_NAME[track.info.codec],
    track
  )
]);
var videoSampleDescription = (compressionType, track) => box(compressionType, [
  Array(6).fill(0),
  // Reserved
  u16(1),
  // Data reference index
  u16(0),
  // Pre-defined
  u16(0),
  // Reserved
  Array(12).fill(0),
  // Pre-defined
  u16(track.info.width),
  // Width
  u16(track.info.height),
  // Height
  u32(4718592),
  // Horizontal resolution
  u32(4718592),
  // Vertical resolution
  u32(0),
  // Reserved
  u16(1),
  // Frame count
  Array(32).fill(0),
  // Compressor name
  u16(24),
  // Depth
  i16(65535)
  // Pre-defined
], [
  VIDEO_CODEC_TO_CONFIGURATION_BOX[track.info.codec](track),
  track.info.decoderConfig.colorSpace ? colr(track) : null
]);
var COLOR_PRIMARIES_MAP = {
  "bt709": 1,
  // ITU-R BT.709
  "bt470bg": 5,
  // ITU-R BT.470BG
  "smpte170m": 6
  // ITU-R BT.601 525 - SMPTE 170M
};
var TRANSFER_CHARACTERISTICS_MAP = {
  "bt709": 1,
  // ITU-R BT.709
  "smpte170m": 6,
  // SMPTE 170M
  "iec61966-2-1": 13
  // IEC 61966-2-1
};
var MATRIX_COEFFICIENTS_MAP = {
  "rgb": 0,
  // Identity
  "bt709": 1,
  // ITU-R BT.709
  "bt470bg": 5,
  // ITU-R BT.470BG
  "smpte170m": 6
  // SMPTE 170M
};
var colr = (track) => box("colr", [
  ascii("nclx"),
  // Colour type
  u16(COLOR_PRIMARIES_MAP[track.info.decoderConfig.colorSpace.primaries]),
  // Colour primaries
  u16(TRANSFER_CHARACTERISTICS_MAP[track.info.decoderConfig.colorSpace.transfer]),
  // Transfer characteristics
  u16(MATRIX_COEFFICIENTS_MAP[track.info.decoderConfig.colorSpace.matrix]),
  // Matrix coefficients
  u8((track.info.decoderConfig.colorSpace.fullRange ? 1 : 0) << 7)
  // Full range flag
]);
var avcC = (track) => track.info.decoderConfig && box("avcC", [
  // For AVC, description is an AVCDecoderConfigurationRecord, so nothing else to do here
  ...new Uint8Array(track.info.decoderConfig.description)
]);
var hvcC = (track) => track.info.decoderConfig && box("hvcC", [
  // For HEVC, description is a HEVCDecoderConfigurationRecord, so nothing else to do here
  ...new Uint8Array(track.info.decoderConfig.description)
]);
var vpcC = (track) => {
  if (!track.info.decoderConfig) {
    return null;
  }
  let decoderConfig = track.info.decoderConfig;
  if (!decoderConfig.colorSpace) {
    throw new Error(`'colorSpace' is required in the decoder config for VP9.`);
  }
  let parts = decoderConfig.codec.split(".");
  let profile = Number(parts[1]);
  let level = Number(parts[2]);
  let bitDepth = Number(parts[3]);
  let chromaSubsampling = 0;
  let thirdByte = (bitDepth << 4) + (chromaSubsampling << 1) + Number(decoderConfig.colorSpace.fullRange);
  let colourPrimaries = 2;
  let transferCharacteristics = 2;
  let matrixCoefficients = 2;
  return fullBox("vpcC", 1, 0, [
    u8(profile),
    // Profile
    u8(level),
    // Level
    u8(thirdByte),
    // Bit depth, chroma subsampling, full range
    u8(colourPrimaries),
    // Colour primaries
    u8(transferCharacteristics),
    // Transfer characteristics
    u8(matrixCoefficients),
    // Matrix coefficients
    u16(0)
    // Codec initialization data size
  ]);
};
var av1C = () => {
  let marker = 1;
  let version = 1;
  let firstByte = (marker << 7) + version;
  return box("av1C", [
    firstByte,
    0,
    0,
    0
  ]);
};
var soundSampleDescription = (compressionType, track) => box(compressionType, [
  Array(6).fill(0),
  // Reserved
  u16(1),
  // Data reference index
  u16(0),
  // Version
  u16(0),
  // Revision level
  u32(0),
  // Vendor
  u16(track.info.numberOfChannels),
  // Number of channels
  u16(16),
  // Sample size (bits)
  u16(0),
  // Compression ID
  u16(0),
  // Packet size
  fixed_16_16(track.info.sampleRate)
  // Sample rate
], [
  AUDIO_CODEC_TO_CONFIGURATION_BOX[track.info.codec](track)
]);
var esds = (track) => {
  let description = new Uint8Array(track.info.decoderConfig.description);
  return fullBox("esds", 0, 0, [
    // https://stackoverflow.com/a/54803118
    u32(58753152),
    // TAG(3) = Object Descriptor ([2])
    u8(32 + description.byteLength),
    // length of this OD (which includes the next 2 tags)
    u16(1),
    // ES_ID = 1
    u8(0),
    // flags etc = 0
    u32(75530368),
    // TAG(4) = ES Descriptor ([2]) embedded in above OD
    u8(18 + description.byteLength),
    // length of this ESD
    u8(64),
    // MPEG-4 Audio
    u8(21),
    // stream type(6bits)=5 audio, flags(2bits)=1
    u24(0),
    // 24bit buffer size
    u32(130071),
    // max bitrate
    u32(130071),
    // avg bitrate
    u32(92307584),
    // TAG(5) = ASC ([2],[3]) embedded in above OD
    u8(description.byteLength),
    // length
    ...description,
    u32(109084800),
    // TAG(6)
    u8(1),
    // length
    u8(2)
    // data
  ]);
};
var dOps = (track) => {
  let preskip = 3840;
  let gain = 0;
  const description = track.info.decoderConfig?.description;
  if (description) {
    if (description.byteLength < 18) {
      throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");
    }
    const view2 = ArrayBuffer.isView(description) ? new DataView(description.buffer, description.byteOffset, description.byteLength) : new DataView(description);
    preskip = view2.getUint16(10, true);
    gain = view2.getInt16(14, true);
  }
  return box("dOps", [
    u8(0),
    // Version
    u8(track.info.numberOfChannels),
    // OutputChannelCount
    u16(preskip),
    u32(track.info.sampleRate),
    // InputSampleRate
    fixed_8_8(gain),
    // OutputGain
    u8(0)
    // ChannelMappingFamily
  ]);
};
var stts = (track) => {
  return fullBox("stts", 0, 0, [
    u32(track.timeToSampleTable.length),
    // Number of entries
    track.timeToSampleTable.map((x) => [
      // Time-to-sample table
      u32(x.sampleCount),
      // Sample count
      u32(x.sampleDelta)
      // Sample duration
    ])
  ]);
};
var stss = (track) => {
  if (track.samples.every((x) => x.type === "key"))
    return null;
  let keySamples = [...track.samples.entries()].filter(([, sample]) => sample.type === "key");
  return fullBox("stss", 0, 0, [
    u32(keySamples.length),
    // Number of entries
    keySamples.map(([index]) => u32(index + 1))
    // Sync sample table
  ]);
};
var stsc = (track) => {
  return fullBox("stsc", 0, 0, [
    u32(track.compactlyCodedChunkTable.length),
    // Number of entries
    track.compactlyCodedChunkTable.map((x) => [
      // Sample-to-chunk table
      u32(x.firstChunk),
      // First chunk
      u32(x.samplesPerChunk),
      // Samples per chunk
      u32(1)
      // Sample description index
    ])
  ]);
};
var stsz = (track) => fullBox("stsz", 0, 0, [
  u32(0),
  // Sample size (0 means non-constant size)
  u32(track.samples.length),
  // Number of entries
  track.samples.map((x) => u32(x.size))
  // Sample size table
]);
var stco = (track) => {
  if (track.finalizedChunks.length > 0 && last(track.finalizedChunks).offset >= 2 ** 32) {
    return fullBox("co64", 0, 0, [
      u32(track.finalizedChunks.length),
      // Number of entries
      track.finalizedChunks.map((x) => u64(x.offset))
      // Chunk offset table
    ]);
  }
  return fullBox("stco", 0, 0, [
    u32(track.finalizedChunks.length),
    // Number of entries
    track.finalizedChunks.map((x) => u32(x.offset))
    // Chunk offset table
  ]);
};
var ctts = (track) => {
  return fullBox("ctts", 0, 0, [
    u32(track.compositionTimeOffsetTable.length),
    // Number of entries
    track.compositionTimeOffsetTable.map((x) => [
      // Time-to-sample table
      u32(x.sampleCount),
      // Sample count
      u32(x.sampleCompositionTimeOffset)
      // Sample offset
    ])
  ]);
};
var mvex = (tracks) => {
  return box("mvex", null, tracks.map(trex));
};
var trex = (track) => {
  return fullBox("trex", 0, 0, [
    u32(track.id),
    // Track ID
    u32(1),
    // Default sample description index
    u32(0),
    // Default sample duration
    u32(0),
    // Default sample size
    u32(0)
    // Default sample flags
  ]);
};
var moof = (sequenceNumber, tracks) => {
  return box("moof", null, [
    mfhd(sequenceNumber),
    ...tracks.map(traf)
  ]);
};
var mfhd = (sequenceNumber) => {
  return fullBox("mfhd", 0, 0, [
    u32(sequenceNumber)
    // Sequence number
  ]);
};
var fragmentSampleFlags = (sample) => {
  let byte1 = 0;
  let byte2 = 0;
  let byte3 = 0;
  let byte4 = 0;
  let sampleIsDifferenceSample = sample.type === "delta";
  byte2 |= +sampleIsDifferenceSample;
  if (sampleIsDifferenceSample) {
    byte1 |= 1;
  } else {
    byte1 |= 2;
  }
  return byte1 << 24 | byte2 << 16 | byte3 << 8 | byte4;
};
var traf = (track) => {
  return box("traf", null, [
    tfhd(track),
    tfdt(track),
    trun(track)
  ]);
};
var tfhd = (track) => {
  let tfFlags = 0;
  tfFlags |= 8;
  tfFlags |= 16;
  tfFlags |= 32;
  tfFlags |= 131072;
  let referenceSample = track.currentChunk.samples[1] ?? track.currentChunk.samples[0];
  let referenceSampleInfo = {
    duration: referenceSample.timescaleUnitsToNextSample,
    size: referenceSample.size,
    flags: fragmentSampleFlags(referenceSample)
  };
  return fullBox("tfhd", 0, tfFlags, [
    u32(track.id),
    // Track ID
    u32(referenceSampleInfo.duration),
    // Default sample duration
    u32(referenceSampleInfo.size),
    // Default sample size
    u32(referenceSampleInfo.flags)
    // Default sample flags
  ]);
};
var tfdt = (track) => {
  return fullBox("tfdt", 1, 0, [
    u64(intoTimescale(track.currentChunk.startTimestamp, track.timescale))
    // Base Media Decode Time
  ]);
};
var trun = (track) => {
  let allSampleDurations = track.currentChunk.samples.map((x) => x.timescaleUnitsToNextSample);
  let allSampleSizes = track.currentChunk.samples.map((x) => x.size);
  let allSampleFlags = track.currentChunk.samples.map(fragmentSampleFlags);
  let allSampleCompositionTimeOffsets = track.currentChunk.samples.map((x) => intoTimescale(x.presentationTimestamp - x.decodeTimestamp, track.timescale));
  let uniqueSampleDurations = new Set(allSampleDurations);
  let uniqueSampleSizes = new Set(allSampleSizes);
  let uniqueSampleFlags = new Set(allSampleFlags);
  let uniqueSampleCompositionTimeOffsets = new Set(allSampleCompositionTimeOffsets);
  let firstSampleFlagsPresent = uniqueSampleFlags.size === 2 && allSampleFlags[0] !== allSampleFlags[1];
  let sampleDurationPresent = uniqueSampleDurations.size > 1;
  let sampleSizePresent = uniqueSampleSizes.size > 1;
  let sampleFlagsPresent = !firstSampleFlagsPresent && uniqueSampleFlags.size > 1;
  let sampleCompositionTimeOffsetsPresent = uniqueSampleCompositionTimeOffsets.size > 1 || [...uniqueSampleCompositionTimeOffsets].some((x) => x !== 0);
  let flags = 0;
  flags |= 1;
  flags |= 4 * +firstSampleFlagsPresent;
  flags |= 256 * +sampleDurationPresent;
  flags |= 512 * +sampleSizePresent;
  flags |= 1024 * +sampleFlagsPresent;
  flags |= 2048 * +sampleCompositionTimeOffsetsPresent;
  return fullBox("trun", 1, flags, [
    u32(track.currentChunk.samples.length),
    // Sample count
    u32(track.currentChunk.offset - track.currentChunk.moofOffset || 0),
    // Data offset
    firstSampleFlagsPresent ? u32(allSampleFlags[0]) : [],
    track.currentChunk.samples.map((_, i) => [
      sampleDurationPresent ? u32(allSampleDurations[i]) : [],
      // Sample duration
      sampleSizePresent ? u32(allSampleSizes[i]) : [],
      // Sample size
      sampleFlagsPresent ? u32(allSampleFlags[i]) : [],
      // Sample flags
      // Sample composition time offsets
      sampleCompositionTimeOffsetsPresent ? i32(allSampleCompositionTimeOffsets[i]) : []
    ])
  ]);
};
var mfra = (tracks) => {
  return box("mfra", null, [
    ...tracks.map(tfra),
    mfro()
  ]);
};
var tfra = (track, trackIndex) => {
  let version = 1;
  return fullBox("tfra", version, 0, [
    u32(track.id),
    // Track ID
    u32(63),
    // This specifies that traf number, trun number and sample number are 32-bit ints
    u32(track.finalizedChunks.length),
    // Number of entries
    track.finalizedChunks.map((chunk) => [
      u64(intoTimescale(chunk.startTimestamp, track.timescale)),
      // Time
      u64(chunk.moofOffset),
      // moof offset
      u32(trackIndex + 1),
      // traf number
      u32(1),
      // trun number
      u32(1)
      // Sample number
    ])
  ]);
};
var mfro = () => {
  return fullBox("mfro", 0, 0, [
    // This value needs to be overwritten manually from the outside, where the actual size of the enclosing mfra box
    // is known
    u32(0)
    // Size
  ]);
};
var VIDEO_CODEC_TO_BOX_NAME = {
  "avc": "avc1",
  "hevc": "hvc1",
  "vp9": "vp09",
  "av1": "av01"
};
var VIDEO_CODEC_TO_CONFIGURATION_BOX = {
  "avc": avcC,
  "hevc": hvcC,
  "vp9": vpcC,
  "av1": av1C
};
var AUDIO_CODEC_TO_BOX_NAME = {
  "aac": "mp4a",
  "opus": "Opus"
};
var AUDIO_CODEC_TO_CONFIGURATION_BOX = {
  "aac": esds,
  "opus": dOps
};
var Target = class {
};
var ArrayBufferTarget = class extends Target {
  constructor() {
    super(...arguments);
    this.buffer = null;
  }
};
var StreamTarget = class extends Target {
  constructor(options) {
    super();
    this.options = options;
    if (typeof options !== "object") {
      throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");
    }
    if (options.onData) {
      if (typeof options.onData !== "function") {
        throw new TypeError("options.onData, when provided, must be a function.");
      }
      if (options.onData.length < 2) {
        throw new TypeError(
          "options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs."
        );
      }
    }
    if (options.chunked !== void 0 && typeof options.chunked !== "boolean") {
      throw new TypeError("options.chunked, when provided, must be a boolean.");
    }
    if (options.chunkSize !== void 0 && (!Number.isInteger(options.chunkSize) || options.chunkSize < 1024)) {
      throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.");
    }
  }
};
var FileSystemWritableFileStreamTarget = class extends Target {
  constructor(stream, options) {
    super();
    this.stream = stream;
    this.options = options;
    if (!(stream instanceof FileSystemWritableFileStream)) {
      throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");
    }
    if (options !== void 0 && typeof options !== "object") {
      throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");
    }
    if (options) {
      if (options.chunkSize !== void 0 && (!Number.isInteger(options.chunkSize) || options.chunkSize <= 0)) {
        throw new TypeError("options.chunkSize, when provided, must be a positive integer");
      }
    }
  }
};
var _helper;
var _helperView;
var Writer = class {
  constructor() {
    this.pos = 0;
    __privateAdd(this, _helper, new Uint8Array(8));
    __privateAdd(this, _helperView, new DataView(__privateGet(this, _helper).buffer));
    this.offsets = /* @__PURE__ */ new WeakMap();
  }
  /** Sets the current position for future writes to a new one. */
  seek(newPos) {
    this.pos = newPos;
  }
  writeU32(value) {
    __privateGet(this, _helperView).setUint32(0, value, false);
    this.write(__privateGet(this, _helper).subarray(0, 4));
  }
  writeU64(value) {
    __privateGet(this, _helperView).setUint32(0, Math.floor(value / 2 ** 32), false);
    __privateGet(this, _helperView).setUint32(4, value, false);
    this.write(__privateGet(this, _helper).subarray(0, 8));
  }
  writeAscii(text) {
    for (let i = 0; i < text.length; i++) {
      __privateGet(this, _helperView).setUint8(i % 8, text.charCodeAt(i));
      if (i % 8 === 7)
        this.write(__privateGet(this, _helper));
    }
    if (text.length % 8 !== 0) {
      this.write(__privateGet(this, _helper).subarray(0, text.length % 8));
    }
  }
  writeBox(box2) {
    this.offsets.set(box2, this.pos);
    if (box2.contents && !box2.children) {
      this.writeBoxHeader(box2, box2.size ?? box2.contents.byteLength + 8);
      this.write(box2.contents);
    } else {
      let startPos = this.pos;
      this.writeBoxHeader(box2, 0);
      if (box2.contents)
        this.write(box2.contents);
      if (box2.children) {
        for (let child of box2.children)
          if (child)
            this.writeBox(child);
      }
      let endPos = this.pos;
      let size = box2.size ?? endPos - startPos;
      this.seek(startPos);
      this.writeBoxHeader(box2, size);
      this.seek(endPos);
    }
  }
  writeBoxHeader(box2, size) {
    this.writeU32(box2.largeSize ? 1 : size);
    this.writeAscii(box2.type);
    if (box2.largeSize)
      this.writeU64(size);
  }
  measureBoxHeader(box2) {
    return 8 + (box2.largeSize ? 8 : 0);
  }
  patchBox(box2) {
    let endPos = this.pos;
    this.seek(this.offsets.get(box2));
    this.writeBox(box2);
    this.seek(endPos);
  }
  measureBox(box2) {
    if (box2.contents && !box2.children) {
      let headerSize = this.measureBoxHeader(box2);
      return headerSize + box2.contents.byteLength;
    } else {
      let result = this.measureBoxHeader(box2);
      if (box2.contents)
        result += box2.contents.byteLength;
      if (box2.children) {
        for (let child of box2.children)
          if (child)
            result += this.measureBox(child);
      }
      return result;
    }
  }
};
_helper = /* @__PURE__ */ new WeakMap();
_helperView = /* @__PURE__ */ new WeakMap();
var _target;
var _buffer;
var _bytes;
var _maxPos;
var _ensureSize;
var ensureSize_fn;
var ArrayBufferTargetWriter = class extends Writer {
  constructor(target) {
    super();
    __privateAdd(this, _ensureSize);
    __privateAdd(this, _target, void 0);
    __privateAdd(this, _buffer, new ArrayBuffer(2 ** 16));
    __privateAdd(this, _bytes, new Uint8Array(__privateGet(this, _buffer)));
    __privateAdd(this, _maxPos, 0);
    __privateSet(this, _target, target);
  }
  write(data) {
    __privateMethod(this, _ensureSize, ensureSize_fn).call(this, this.pos + data.byteLength);
    __privateGet(this, _bytes).set(data, this.pos);
    this.pos += data.byteLength;
    __privateSet(this, _maxPos, Math.max(__privateGet(this, _maxPos), this.pos));
  }
  finalize() {
    __privateMethod(this, _ensureSize, ensureSize_fn).call(this, this.pos);
    __privateGet(this, _target).buffer = __privateGet(this, _buffer).slice(0, Math.max(__privateGet(this, _maxPos), this.pos));
  }
};
_target = /* @__PURE__ */ new WeakMap();
_buffer = /* @__PURE__ */ new WeakMap();
_bytes = /* @__PURE__ */ new WeakMap();
_maxPos = /* @__PURE__ */ new WeakMap();
_ensureSize = /* @__PURE__ */ new WeakSet();
ensureSize_fn = function(size) {
  let newLength = __privateGet(this, _buffer).byteLength;
  while (newLength < size)
    newLength *= 2;
  if (newLength === __privateGet(this, _buffer).byteLength)
    return;
  let newBuffer = new ArrayBuffer(newLength);
  let newBytes = new Uint8Array(newBuffer);
  newBytes.set(__privateGet(this, _bytes), 0);
  __privateSet(this, _buffer, newBuffer);
  __privateSet(this, _bytes, newBytes);
};
var DEFAULT_CHUNK_SIZE = 2 ** 24;
var MAX_CHUNKS_AT_ONCE = 2;
var _target2;
var _sections;
var _chunked;
var _chunkSize;
var _chunks;
var _writeDataIntoChunks;
var writeDataIntoChunks_fn;
var _insertSectionIntoChunk;
var insertSectionIntoChunk_fn;
var _createChunk;
var createChunk_fn;
var _flushChunks;
var flushChunks_fn;
var StreamTargetWriter = class extends Writer {
  constructor(target) {
    super();
    __privateAdd(this, _writeDataIntoChunks);
    __privateAdd(this, _insertSectionIntoChunk);
    __privateAdd(this, _createChunk);
    __privateAdd(this, _flushChunks);
    __privateAdd(this, _target2, void 0);
    __privateAdd(this, _sections, []);
    __privateAdd(this, _chunked, void 0);
    __privateAdd(this, _chunkSize, void 0);
    __privateAdd(this, _chunks, []);
    __privateSet(this, _target2, target);
    __privateSet(this, _chunked, target.options?.chunked ?? false);
    __privateSet(this, _chunkSize, target.options?.chunkSize ?? DEFAULT_CHUNK_SIZE);
  }
  write(data) {
    __privateGet(this, _sections).push({
      data: data.slice(),
      start: this.pos
    });
    this.pos += data.byteLength;
  }
  flush() {
    if (__privateGet(this, _sections).length === 0)
      return;
    let chunks = [];
    let sorted = [...__privateGet(this, _sections)].sort((a, b) => a.start - b.start);
    chunks.push({
      start: sorted[0].start,
      size: sorted[0].data.byteLength
    });
    for (let i = 1; i < sorted.length; i++) {
      let lastChunk = chunks[chunks.length - 1];
      let section = sorted[i];
      if (section.start <= lastChunk.start + lastChunk.size) {
        lastChunk.size = Math.max(lastChunk.size, section.start + section.data.byteLength - lastChunk.start);
      } else {
        chunks.push({
          start: section.start,
          size: section.data.byteLength
        });
      }
    }
    for (let chunk of chunks) {
      chunk.data = new Uint8Array(chunk.size);
      for (let section of __privateGet(this, _sections)) {
        if (chunk.start <= section.start && section.start < chunk.start + chunk.size) {
          chunk.data.set(section.data, section.start - chunk.start);
        }
      }
      if (__privateGet(this, _chunked)) {
        __privateMethod(this, _writeDataIntoChunks, writeDataIntoChunks_fn).call(this, chunk.data, chunk.start);
        __privateMethod(this, _flushChunks, flushChunks_fn).call(this);
      } else {
        __privateGet(this, _target2).options.onData?.(chunk.data, chunk.start);
      }
    }
    __privateGet(this, _sections).length = 0;
  }
  finalize() {
    if (__privateGet(this, _chunked)) {
      __privateMethod(this, _flushChunks, flushChunks_fn).call(this, true);
    }
  }
};
_target2 = /* @__PURE__ */ new WeakMap();
_sections = /* @__PURE__ */ new WeakMap();
_chunked = /* @__PURE__ */ new WeakMap();
_chunkSize = /* @__PURE__ */ new WeakMap();
_chunks = /* @__PURE__ */ new WeakMap();
_writeDataIntoChunks = /* @__PURE__ */ new WeakSet();
writeDataIntoChunks_fn = function(data, position) {
  let chunkIndex = __privateGet(this, _chunks).findIndex((x) => x.start <= position && position < x.start + __privateGet(this, _chunkSize));
  if (chunkIndex === -1)
    chunkIndex = __privateMethod(this, _createChunk, createChunk_fn).call(this, position);
  let chunk = __privateGet(this, _chunks)[chunkIndex];
  let relativePosition = position - chunk.start;
  let toWrite = data.subarray(0, Math.min(__privateGet(this, _chunkSize) - relativePosition, data.byteLength));
  chunk.data.set(toWrite, relativePosition);
  let section = {
    start: relativePosition,
    end: relativePosition + toWrite.byteLength
  };
  __privateMethod(this, _insertSectionIntoChunk, insertSectionIntoChunk_fn).call(this, chunk, section);
  if (chunk.written[0].start === 0 && chunk.written[0].end === __privateGet(this, _chunkSize)) {
    chunk.shouldFlush = true;
  }
  if (__privateGet(this, _chunks).length > MAX_CHUNKS_AT_ONCE) {
    for (let i = 0; i < __privateGet(this, _chunks).length - 1; i++) {
      __privateGet(this, _chunks)[i].shouldFlush = true;
    }
    __privateMethod(this, _flushChunks, flushChunks_fn).call(this);
  }
  if (toWrite.byteLength < data.byteLength) {
    __privateMethod(this, _writeDataIntoChunks, writeDataIntoChunks_fn).call(this, data.subarray(toWrite.byteLength), position + toWrite.byteLength);
  }
};
_insertSectionIntoChunk = /* @__PURE__ */ new WeakSet();
insertSectionIntoChunk_fn = function(chunk, section) {
  let low = 0;
  let high = chunk.written.length - 1;
  let index = -1;
  while (low <= high) {
    let mid = Math.floor(low + (high - low + 1) / 2);
    if (chunk.written[mid].start <= section.start) {
      low = mid + 1;
      index = mid;
    } else {
      high = mid - 1;
    }
  }
  chunk.written.splice(index + 1, 0, section);
  if (index === -1 || chunk.written[index].end < section.start)
    index++;
  while (index < chunk.written.length - 1 && chunk.written[index].end >= chunk.written[index + 1].start) {
    chunk.written[index].end = Math.max(chunk.written[index].end, chunk.written[index + 1].end);
    chunk.written.splice(index + 1, 1);
  }
};
_createChunk = /* @__PURE__ */ new WeakSet();
createChunk_fn = function(includesPosition) {
  let start = Math.floor(includesPosition / __privateGet(this, _chunkSize)) * __privateGet(this, _chunkSize);
  let chunk = {
    start,
    data: new Uint8Array(__privateGet(this, _chunkSize)),
    written: [],
    shouldFlush: false
  };
  __privateGet(this, _chunks).push(chunk);
  __privateGet(this, _chunks).sort((a, b) => a.start - b.start);
  return __privateGet(this, _chunks).indexOf(chunk);
};
_flushChunks = /* @__PURE__ */ new WeakSet();
flushChunks_fn = function(force = false) {
  for (let i = 0; i < __privateGet(this, _chunks).length; i++) {
    let chunk = __privateGet(this, _chunks)[i];
    if (!chunk.shouldFlush && !force)
      continue;
    for (let section of chunk.written) {
      __privateGet(this, _target2).options.onData?.(
        chunk.data.subarray(section.start, section.end),
        chunk.start + section.start
      );
    }
    __privateGet(this, _chunks).splice(i--, 1);
  }
};
var FileSystemWritableFileStreamTargetWriter = class extends StreamTargetWriter {
  constructor(target) {
    super(new StreamTarget({
      onData: (data, position) => target.stream.write({
        type: "write",
        data,
        position
      }),
      chunked: true,
      chunkSize: target.options?.chunkSize
    }));
  }
};
var GLOBAL_TIMESCALE = 1e3;
var SUPPORTED_VIDEO_CODECS = ["avc", "hevc", "vp9", "av1"];
var SUPPORTED_AUDIO_CODECS = ["aac", "opus"];
var TIMESTAMP_OFFSET = 2082844800;
var FIRST_TIMESTAMP_BEHAVIORS = ["strict", "offset", "cross-track-offset"];
var _options;
var _writer;
var _ftypSize;
var _mdat;
var _videoTrack;
var _audioTrack;
var _creationTime;
var _finalizedChunks;
var _nextFragmentNumber;
var _videoSampleQueue;
var _audioSampleQueue;
var _finalized;
var _validateOptions;
var validateOptions_fn;
var _writeHeader;
var writeHeader_fn;
var _computeMoovSizeUpperBound;
var computeMoovSizeUpperBound_fn;
var _prepareTracks;
var prepareTracks_fn;
var _generateMpeg4AudioSpecificConfig;
var generateMpeg4AudioSpecificConfig_fn;
var _createSampleForTrack;
var createSampleForTrack_fn;
var _addSampleToTrack;
var addSampleToTrack_fn;
var _validateTimestamp;
var validateTimestamp_fn;
var _finalizeCurrentChunk;
var finalizeCurrentChunk_fn;
var _finalizeFragment;
var finalizeFragment_fn;
var _maybeFlushStreamingTargetWriter;
var maybeFlushStreamingTargetWriter_fn;
var _ensureNotFinalized;
var ensureNotFinalized_fn;
var Muxer = class {
  constructor(options) {
    __privateAdd(this, _validateOptions);
    __privateAdd(this, _writeHeader);
    __privateAdd(this, _computeMoovSizeUpperBound);
    __privateAdd(this, _prepareTracks);
    __privateAdd(this, _generateMpeg4AudioSpecificConfig);
    __privateAdd(this, _createSampleForTrack);
    __privateAdd(this, _addSampleToTrack);
    __privateAdd(this, _validateTimestamp);
    __privateAdd(this, _finalizeCurrentChunk);
    __privateAdd(this, _finalizeFragment);
    __privateAdd(this, _maybeFlushStreamingTargetWriter);
    __privateAdd(this, _ensureNotFinalized);
    __privateAdd(this, _options, void 0);
    __privateAdd(this, _writer, void 0);
    __privateAdd(this, _ftypSize, void 0);
    __privateAdd(this, _mdat, void 0);
    __privateAdd(this, _videoTrack, null);
    __privateAdd(this, _audioTrack, null);
    __privateAdd(this, _creationTime, Math.floor(Date.now() / 1e3) + TIMESTAMP_OFFSET);
    __privateAdd(this, _finalizedChunks, []);
    __privateAdd(this, _nextFragmentNumber, 1);
    __privateAdd(this, _videoSampleQueue, []);
    __privateAdd(this, _audioSampleQueue, []);
    __privateAdd(this, _finalized, false);
    __privateMethod(this, _validateOptions, validateOptions_fn).call(this, options);
    options.video = deepClone(options.video);
    options.audio = deepClone(options.audio);
    options.fastStart = deepClone(options.fastStart);
    this.target = options.target;
    __privateSet(this, _options, {
      firstTimestampBehavior: "strict",
      ...options
    });
    if (options.target instanceof ArrayBufferTarget) {
      __privateSet(this, _writer, new ArrayBufferTargetWriter(options.target));
    } else if (options.target instanceof StreamTarget) {
      __privateSet(this, _writer, new StreamTargetWriter(options.target));
    } else if (options.target instanceof FileSystemWritableFileStreamTarget) {
      __privateSet(this, _writer, new FileSystemWritableFileStreamTargetWriter(options.target));
    } else {
      throw new Error(`Invalid target: ${options.target}`);
    }
    __privateMethod(this, _prepareTracks, prepareTracks_fn).call(this);
    __privateMethod(this, _writeHeader, writeHeader_fn).call(this);
  }
  addVideoChunk(sample, meta, timestamp, compositionTimeOffset) {
    if (!(sample instanceof EncodedVideoChunk)) {
      throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");
    }
    if (meta && typeof meta !== "object") {
      throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");
    }
    if (timestamp !== void 0 && (!Number.isFinite(timestamp) || timestamp < 0)) {
      throw new TypeError(
        "addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number."
      );
    }
    if (compositionTimeOffset !== void 0 && !Number.isFinite(compositionTimeOffset)) {
      throw new TypeError(
        "addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number."
      );
    }
    let data = new Uint8Array(sample.byteLength);
    sample.copyTo(data);
    this.addVideoChunkRaw(
      data,
      sample.type,
      timestamp ?? sample.timestamp,
      sample.duration,
      meta,
      compositionTimeOffset
    );
  }
  addVideoChunkRaw(data, type, timestamp, duration, meta, compositionTimeOffset) {
    if (!(data instanceof Uint8Array)) {
      throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");
    }
    if (type !== "key" && type !== "delta") {
      throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");
    }
    if (!Number.isFinite(timestamp) || timestamp < 0) {
      throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");
    }
    if (!Number.isFinite(duration) || duration < 0) {
      throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");
    }
    if (meta && typeof meta !== "object") {
      throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");
    }
    if (compositionTimeOffset !== void 0 && !Number.isFinite(compositionTimeOffset)) {
      throw new TypeError(
        "addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number."
      );
    }
    __privateMethod(this, _ensureNotFinalized, ensureNotFinalized_fn).call(this);
    if (!__privateGet(this, _options).video)
      throw new Error("No video track declared.");
    if (typeof __privateGet(this, _options).fastStart === "object" && __privateGet(this, _videoTrack).samples.length === __privateGet(this, _options).fastStart.expectedVideoChunks) {
      throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${__privateGet(this, _options).fastStart.expectedVideoChunks}).`);
    }
    let videoSample = __privateMethod(this, _createSampleForTrack, createSampleForTrack_fn).call(this, __privateGet(this, _videoTrack), data, type, timestamp, duration, meta, compositionTimeOffset);
    if (__privateGet(this, _options).fastStart === "fragmented" && __privateGet(this, _audioTrack)) {
      while (__privateGet(this, _audioSampleQueue).length > 0 && __privateGet(this, _audioSampleQueue)[0].decodeTimestamp <= videoSample.decodeTimestamp) {
        let audioSample = __privateGet(this, _audioSampleQueue).shift();
        __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
      }
      if (videoSample.decodeTimestamp <= __privateGet(this, _audioTrack).lastDecodeTimestamp) {
        __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
      } else {
        __privateGet(this, _videoSampleQueue).push(videoSample);
      }
    } else {
      __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
    }
  }
  addAudioChunk(sample, meta, timestamp) {
    if (!(sample instanceof EncodedAudioChunk)) {
      throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");
    }
    if (meta && typeof meta !== "object") {
      throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");
    }
    if (timestamp !== void 0 && (!Number.isFinite(timestamp) || timestamp < 0)) {
      throw new TypeError(
        "addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number."
      );
    }
    let data = new Uint8Array(sample.byteLength);
    sample.copyTo(data);
    this.addAudioChunkRaw(data, sample.type, timestamp ?? sample.timestamp, sample.duration, meta);
  }
  addAudioChunkRaw(data, type, timestamp, duration, meta) {
    if (!(data instanceof Uint8Array)) {
      throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");
    }
    if (type !== "key" && type !== "delta") {
      throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");
    }
    if (!Number.isFinite(timestamp) || timestamp < 0) {
      throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");
    }
    if (!Number.isFinite(duration) || duration < 0) {
      throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");
    }
    if (meta && typeof meta !== "object") {
      throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");
    }
    __privateMethod(this, _ensureNotFinalized, ensureNotFinalized_fn).call(this);
    if (!__privateGet(this, _options).audio)
      throw new Error("No audio track declared.");
    if (typeof __privateGet(this, _options).fastStart === "object" && __privateGet(this, _audioTrack).samples.length === __privateGet(this, _options).fastStart.expectedAudioChunks) {
      throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${__privateGet(this, _options).fastStart.expectedAudioChunks}).`);
    }
    let audioSample = __privateMethod(this, _createSampleForTrack, createSampleForTrack_fn).call(this, __privateGet(this, _audioTrack), data, type, timestamp, duration, meta);
    if (__privateGet(this, _options).fastStart === "fragmented" && __privateGet(this, _videoTrack)) {
      while (__privateGet(this, _videoSampleQueue).length > 0 && __privateGet(this, _videoSampleQueue)[0].decodeTimestamp <= audioSample.decodeTimestamp) {
        let videoSample = __privateGet(this, _videoSampleQueue).shift();
        __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
      }
      if (audioSample.decodeTimestamp <= __privateGet(this, _videoTrack).lastDecodeTimestamp) {
        __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
      } else {
        __privateGet(this, _audioSampleQueue).push(audioSample);
      }
    } else {
      __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
    }
  }
  /** Finalizes the file, making it ready for use. Must be called after all video and audio chunks have been added. */
  finalize() {
    if (__privateGet(this, _finalized)) {
      throw new Error("Cannot finalize a muxer more than once.");
    }
    if (__privateGet(this, _options).fastStart === "fragmented") {
      for (let videoSample of __privateGet(this, _videoSampleQueue))
        __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
      for (let audioSample of __privateGet(this, _audioSampleQueue))
        __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
      __privateMethod(this, _finalizeFragment, finalizeFragment_fn).call(this, false);
    } else {
      if (__privateGet(this, _videoTrack))
        __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, __privateGet(this, _videoTrack));
      if (__privateGet(this, _audioTrack))
        __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, __privateGet(this, _audioTrack));
    }
    let tracks = [__privateGet(this, _videoTrack), __privateGet(this, _audioTrack)].filter(Boolean);
    if (__privateGet(this, _options).fastStart === "in-memory") {
      let mdatSize;
      for (let i = 0; i < 2; i++) {
        let movieBox2 = moov(tracks, __privateGet(this, _creationTime));
        let movieBoxSize = __privateGet(this, _writer).measureBox(movieBox2);
        mdatSize = __privateGet(this, _writer).measureBox(__privateGet(this, _mdat));
        let currentChunkPos = __privateGet(this, _writer).pos + movieBoxSize + mdatSize;
        for (let chunk of __privateGet(this, _finalizedChunks)) {
          chunk.offset = currentChunkPos;
          for (let { data } of chunk.samples) {
            currentChunkPos += data.byteLength;
            mdatSize += data.byteLength;
          }
        }
        if (currentChunkPos < 2 ** 32)
          break;
        if (mdatSize >= 2 ** 32)
          __privateGet(this, _mdat).largeSize = true;
      }
      let movieBox = moov(tracks, __privateGet(this, _creationTime));
      __privateGet(this, _writer).writeBox(movieBox);
      __privateGet(this, _mdat).size = mdatSize;
      __privateGet(this, _writer).writeBox(__privateGet(this, _mdat));
      for (let chunk of __privateGet(this, _finalizedChunks)) {
        for (let sample of chunk.samples) {
          __privateGet(this, _writer).write(sample.data);
          sample.data = null;
        }
      }
    } else if (__privateGet(this, _options).fastStart === "fragmented") {
      let startPos = __privateGet(this, _writer).pos;
      let mfraBox = mfra(tracks);
      __privateGet(this, _writer).writeBox(mfraBox);
      let mfraBoxSize = __privateGet(this, _writer).pos - startPos;
      __privateGet(this, _writer).seek(__privateGet(this, _writer).pos - 4);
      __privateGet(this, _writer).writeU32(mfraBoxSize);
    } else {
      let mdatPos = __privateGet(this, _writer).offsets.get(__privateGet(this, _mdat));
      let mdatSize = __privateGet(this, _writer).pos - mdatPos;
      __privateGet(this, _mdat).size = mdatSize;
      __privateGet(this, _mdat).largeSize = mdatSize >= 2 ** 32;
      __privateGet(this, _writer).patchBox(__privateGet(this, _mdat));
      let movieBox = moov(tracks, __privateGet(this, _creationTime));
      if (typeof __privateGet(this, _options).fastStart === "object") {
        __privateGet(this, _writer).seek(__privateGet(this, _ftypSize));
        __privateGet(this, _writer).writeBox(movieBox);
        let remainingBytes = mdatPos - __privateGet(this, _writer).pos;
        __privateGet(this, _writer).writeBox(free(remainingBytes));
      } else {
        __privateGet(this, _writer).writeBox(movieBox);
      }
    }
    __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
    __privateGet(this, _writer).finalize();
    __privateSet(this, _finalized, true);
  }
};
_options = /* @__PURE__ */ new WeakMap();
_writer = /* @__PURE__ */ new WeakMap();
_ftypSize = /* @__PURE__ */ new WeakMap();
_mdat = /* @__PURE__ */ new WeakMap();
_videoTrack = /* @__PURE__ */ new WeakMap();
_audioTrack = /* @__PURE__ */ new WeakMap();
_creationTime = /* @__PURE__ */ new WeakMap();
_finalizedChunks = /* @__PURE__ */ new WeakMap();
_nextFragmentNumber = /* @__PURE__ */ new WeakMap();
_videoSampleQueue = /* @__PURE__ */ new WeakMap();
_audioSampleQueue = /* @__PURE__ */ new WeakMap();
_finalized = /* @__PURE__ */ new WeakMap();
_validateOptions = /* @__PURE__ */ new WeakSet();
validateOptions_fn = function(options) {
  if (typeof options !== "object") {
    throw new TypeError("The muxer requires an options object to be passed to its constructor.");
  }
  if (!(options.target instanceof Target)) {
    throw new TypeError("The target must be provided and an instance of Target.");
  }
  if (options.video) {
    if (!SUPPORTED_VIDEO_CODECS.includes(options.video.codec)) {
      throw new TypeError(`Unsupported video codec: ${options.video.codec}`);
    }
    if (!Number.isInteger(options.video.width) || options.video.width <= 0) {
      throw new TypeError(`Invalid video width: ${options.video.width}. Must be a positive integer.`);
    }
    if (!Number.isInteger(options.video.height) || options.video.height <= 0) {
      throw new TypeError(`Invalid video height: ${options.video.height}. Must be a positive integer.`);
    }
    const videoRotation = options.video.rotation;
    if (typeof videoRotation === "number" && ![0, 90, 180, 270].includes(videoRotation)) {
      throw new TypeError(`Invalid video rotation: ${videoRotation}. Has to be 0, 90, 180 or 270.`);
    } else if (Array.isArray(videoRotation) && (videoRotation.length !== 9 || videoRotation.some((value) => typeof value !== "number"))) {
      throw new TypeError(`Invalid video transformation matrix: ${videoRotation.join()}`);
    }
    if (options.video.frameRate !== void 0 && (!Number.isInteger(options.video.frameRate) || options.video.frameRate <= 0)) {
      throw new TypeError(
        `Invalid video frame rate: ${options.video.frameRate}. Must be a positive integer.`
      );
    }
  }
  if (options.audio) {
    if (!SUPPORTED_AUDIO_CODECS.includes(options.audio.codec)) {
      throw new TypeError(`Unsupported audio codec: ${options.audio.codec}`);
    }
    if (!Number.isInteger(options.audio.numberOfChannels) || options.audio.numberOfChannels <= 0) {
      throw new TypeError(
        `Invalid number of audio channels: ${options.audio.numberOfChannels}. Must be a positive integer.`
      );
    }
    if (!Number.isInteger(options.audio.sampleRate) || options.audio.sampleRate <= 0) {
      throw new TypeError(
        `Invalid audio sample rate: ${options.audio.sampleRate}. Must be a positive integer.`
      );
    }
  }
  if (options.firstTimestampBehavior && !FIRST_TIMESTAMP_BEHAVIORS.includes(options.firstTimestampBehavior)) {
    throw new TypeError(`Invalid first timestamp behavior: ${options.firstTimestampBehavior}`);
  }
  if (typeof options.fastStart === "object") {
    if (options.video) {
      if (options.fastStart.expectedVideoChunks === void 0) {
        throw new TypeError(`'fastStart' is an object but is missing property 'expectedVideoChunks'.`);
      } else if (!Number.isInteger(options.fastStart.expectedVideoChunks) || options.fastStart.expectedVideoChunks < 0) {
        throw new TypeError(`'expectedVideoChunks' must be a non-negative integer.`);
      }
    }
    if (options.audio) {
      if (options.fastStart.expectedAudioChunks === void 0) {
        throw new TypeError(`'fastStart' is an object but is missing property 'expectedAudioChunks'.`);
      } else if (!Number.isInteger(options.fastStart.expectedAudioChunks) || options.fastStart.expectedAudioChunks < 0) {
        throw new TypeError(`'expectedAudioChunks' must be a non-negative integer.`);
      }
    }
  } else if (![false, "in-memory", "fragmented"].includes(options.fastStart)) {
    throw new TypeError(`'fastStart' option must be false, 'in-memory', 'fragmented' or an object.`);
  }
  if (options.minFragmentDuration !== void 0 && (!Number.isFinite(options.minFragmentDuration) || options.minFragmentDuration < 0)) {
    throw new TypeError(`'minFragmentDuration' must be a non-negative number.`);
  }
};
_writeHeader = /* @__PURE__ */ new WeakSet();
writeHeader_fn = function() {
  __privateGet(this, _writer).writeBox(ftyp({
    holdsAvc: __privateGet(this, _options).video?.codec === "avc",
    fragmented: __privateGet(this, _options).fastStart === "fragmented"
  }));
  __privateSet(this, _ftypSize, __privateGet(this, _writer).pos);
  if (__privateGet(this, _options).fastStart === "in-memory") {
    __privateSet(this, _mdat, mdat(false));
  } else if (__privateGet(this, _options).fastStart === "fragmented") {
  } else {
    if (typeof __privateGet(this, _options).fastStart === "object") {
      let moovSizeUpperBound = __privateMethod(this, _computeMoovSizeUpperBound, computeMoovSizeUpperBound_fn).call(this);
      __privateGet(this, _writer).seek(__privateGet(this, _writer).pos + moovSizeUpperBound);
    }
    __privateSet(this, _mdat, mdat(true));
    __privateGet(this, _writer).writeBox(__privateGet(this, _mdat));
  }
  __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
};
_computeMoovSizeUpperBound = /* @__PURE__ */ new WeakSet();
computeMoovSizeUpperBound_fn = function() {
  if (typeof __privateGet(this, _options).fastStart !== "object")
    return;
  let upperBound = 0;
  let sampleCounts = [
    __privateGet(this, _options).fastStart.expectedVideoChunks,
    __privateGet(this, _options).fastStart.expectedAudioChunks
  ];
  for (let n of sampleCounts) {
    if (!n)
      continue;
    upperBound += (4 + 4) * Math.ceil(2 / 3 * n);
    upperBound += 4 * n;
    upperBound += (4 + 4 + 4) * Math.ceil(2 / 3 * n);
    upperBound += 4 * n;
    upperBound += 8 * n;
  }
  upperBound += 4096;
  return upperBound;
};
_prepareTracks = /* @__PURE__ */ new WeakSet();
prepareTracks_fn = function() {
  if (__privateGet(this, _options).video) {
    __privateSet(this, _videoTrack, {
      id: 1,
      info: {
        type: "video",
        codec: __privateGet(this, _options).video.codec,
        width: __privateGet(this, _options).video.width,
        height: __privateGet(this, _options).video.height,
        rotation: __privateGet(this, _options).video.rotation ?? 0,
        decoderConfig: null
      },
      // The fallback contains many common frame rates as factors
      timescale: __privateGet(this, _options).video.frameRate ?? 57600,
      samples: [],
      finalizedChunks: [],
      currentChunk: null,
      firstDecodeTimestamp: void 0,
      lastDecodeTimestamp: -1,
      timeToSampleTable: [],
      compositionTimeOffsetTable: [],
      lastTimescaleUnits: null,
      lastSample: null,
      compactlyCodedChunkTable: []
    });
  }
  if (__privateGet(this, _options).audio) {
    __privateSet(this, _audioTrack, {
      id: __privateGet(this, _options).video ? 2 : 1,
      info: {
        type: "audio",
        codec: __privateGet(this, _options).audio.codec,
        numberOfChannels: __privateGet(this, _options).audio.numberOfChannels,
        sampleRate: __privateGet(this, _options).audio.sampleRate,
        decoderConfig: null
      },
      timescale: __privateGet(this, _options).audio.sampleRate,
      samples: [],
      finalizedChunks: [],
      currentChunk: null,
      firstDecodeTimestamp: void 0,
      lastDecodeTimestamp: -1,
      timeToSampleTable: [],
      compositionTimeOffsetTable: [],
      lastTimescaleUnits: null,
      lastSample: null,
      compactlyCodedChunkTable: []
    });
    if (__privateGet(this, _options).audio.codec === "aac") {
      let guessedCodecPrivate = __privateMethod(this, _generateMpeg4AudioSpecificConfig, generateMpeg4AudioSpecificConfig_fn).call(
        this,
        2,
        // Object type for AAC-LC, since it's the most common
        __privateGet(this, _options).audio.sampleRate,
        __privateGet(this, _options).audio.numberOfChannels
      );
      __privateGet(this, _audioTrack).info.decoderConfig = {
        codec: __privateGet(this, _options).audio.codec,
        description: guessedCodecPrivate,
        numberOfChannels: __privateGet(this, _options).audio.numberOfChannels,
        sampleRate: __privateGet(this, _options).audio.sampleRate
      };
    }
  }
};
_generateMpeg4AudioSpecificConfig = /* @__PURE__ */ new WeakSet();
generateMpeg4AudioSpecificConfig_fn = function(objectType, sampleRate, numberOfChannels) {
  let frequencyIndices = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350];
  let frequencyIndex = frequencyIndices.indexOf(sampleRate);
  let channelConfig = numberOfChannels;
  let configBits = "";
  configBits += objectType.toString(2).padStart(5, "0");
  configBits += frequencyIndex.toString(2).padStart(4, "0");
  if (frequencyIndex === 15)
    configBits += sampleRate.toString(2).padStart(24, "0");
  configBits += channelConfig.toString(2).padStart(4, "0");
  let paddingLength = Math.ceil(configBits.length / 8) * 8;
  configBits = configBits.padEnd(paddingLength, "0");
  let configBytes = new Uint8Array(configBits.length / 8);
  for (let i = 0; i < configBits.length; i += 8) {
    configBytes[i / 8] = parseInt(configBits.slice(i, i + 8), 2);
  }
  return configBytes;
};
_createSampleForTrack = /* @__PURE__ */ new WeakSet();
createSampleForTrack_fn = function(track, data, type, timestamp, duration, meta, compositionTimeOffset) {
  let presentationTimestampInSeconds = timestamp / 1e6;
  let decodeTimestampInSeconds = (timestamp - (compositionTimeOffset ?? 0)) / 1e6;
  let durationInSeconds = duration / 1e6;
  let adjusted = __privateMethod(this, _validateTimestamp, validateTimestamp_fn).call(this, presentationTimestampInSeconds, decodeTimestampInSeconds, track);
  presentationTimestampInSeconds = adjusted.presentationTimestamp;
  decodeTimestampInSeconds = adjusted.decodeTimestamp;
  if (meta?.decoderConfig) {
    if (track.info.decoderConfig === null) {
      track.info.decoderConfig = meta.decoderConfig;
    } else {
      Object.assign(track.info.decoderConfig, meta.decoderConfig);
    }
  }
  let sample = {
    presentationTimestamp: presentationTimestampInSeconds,
    decodeTimestamp: decodeTimestampInSeconds,
    duration: durationInSeconds,
    data,
    size: data.byteLength,
    type,
    // Will be refined once the next sample comes in
    timescaleUnitsToNextSample: intoTimescale(durationInSeconds, track.timescale)
  };
  return sample;
};
_addSampleToTrack = /* @__PURE__ */ new WeakSet();
addSampleToTrack_fn = function(track, sample) {
  if (__privateGet(this, _options).fastStart !== "fragmented") {
    track.samples.push(sample);
  }
  const sampleCompositionTimeOffset = intoTimescale(sample.presentationTimestamp - sample.decodeTimestamp, track.timescale);
  if (track.lastTimescaleUnits !== null) {
    let timescaleUnits = intoTimescale(sample.decodeTimestamp, track.timescale, false);
    let delta = Math.round(timescaleUnits - track.lastTimescaleUnits);
    track.lastTimescaleUnits += delta;
    track.lastSample.timescaleUnitsToNextSample = delta;
    if (__privateGet(this, _options).fastStart !== "fragmented") {
      let lastTableEntry = last(track.timeToSampleTable);
      if (lastTableEntry.sampleCount === 1) {
        lastTableEntry.sampleDelta = delta;
        lastTableEntry.sampleCount++;
      } else if (lastTableEntry.sampleDelta === delta) {
        lastTableEntry.sampleCount++;
      } else {
        lastTableEntry.sampleCount--;
        track.timeToSampleTable.push({
          sampleCount: 2,
          sampleDelta: delta
        });
      }
      const lastCompositionTimeOffsetTableEntry = last(track.compositionTimeOffsetTable);
      if (lastCompositionTimeOffsetTableEntry.sampleCompositionTimeOffset === sampleCompositionTimeOffset) {
        lastCompositionTimeOffsetTableEntry.sampleCount++;
      } else {
        track.compositionTimeOffsetTable.push({
          sampleCount: 1,
          sampleCompositionTimeOffset
        });
      }
    }
  } else {
    track.lastTimescaleUnits = 0;
    if (__privateGet(this, _options).fastStart !== "fragmented") {
      track.timeToSampleTable.push({
        sampleCount: 1,
        sampleDelta: intoTimescale(sample.duration, track.timescale)
      });
      track.compositionTimeOffsetTable.push({
        sampleCount: 1,
        sampleCompositionTimeOffset
      });
    }
  }
  track.lastSample = sample;
  let beginNewChunk = false;
  if (!track.currentChunk) {
    beginNewChunk = true;
  } else {
    let currentChunkDuration = sample.presentationTimestamp - track.currentChunk.startTimestamp;
    if (__privateGet(this, _options).fastStart === "fragmented") {
      let mostImportantTrack = __privateGet(this, _videoTrack) ?? __privateGet(this, _audioTrack);
      const chunkDuration = __privateGet(this, _options).minFragmentDuration ?? 1;
      if (track === mostImportantTrack && sample.type === "key" && currentChunkDuration >= chunkDuration) {
        beginNewChunk = true;
        __privateMethod(this, _finalizeFragment, finalizeFragment_fn).call(this);
      }
    } else {
      beginNewChunk = currentChunkDuration >= 0.5;
    }
  }
  if (beginNewChunk) {
    if (track.currentChunk) {
      __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, track);
    }
    track.currentChunk = {
      startTimestamp: sample.presentationTimestamp,
      samples: []
    };
  }
  track.currentChunk.samples.push(sample);
};
_validateTimestamp = /* @__PURE__ */ new WeakSet();
validateTimestamp_fn = function(presentationTimestamp, decodeTimestamp, track) {
  const strictTimestampBehavior = __privateGet(this, _options).firstTimestampBehavior === "strict";
  const noLastDecodeTimestamp = track.lastDecodeTimestamp === -1;
  const timestampNonZero = decodeTimestamp !== 0;
  if (strictTimestampBehavior && noLastDecodeTimestamp && timestampNonZero) {
    throw new Error(
      `The first chunk for your media track must have a timestamp of 0 (received DTS=${decodeTimestamp}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`
    );
  } else if (__privateGet(this, _options).firstTimestampBehavior === "offset" || __privateGet(this, _options).firstTimestampBehavior === "cross-track-offset") {
    if (track.firstDecodeTimestamp === void 0) {
      track.firstDecodeTimestamp = decodeTimestamp;
    }
    let baseDecodeTimestamp;
    if (__privateGet(this, _options).firstTimestampBehavior === "offset") {
      baseDecodeTimestamp = track.firstDecodeTimestamp;
    } else {
      baseDecodeTimestamp = Math.min(
        __privateGet(this, _videoTrack)?.firstDecodeTimestamp ?? Infinity,
        __privateGet(this, _audioTrack)?.firstDecodeTimestamp ?? Infinity
      );
    }
    decodeTimestamp -= baseDecodeTimestamp;
    presentationTimestamp -= baseDecodeTimestamp;
  }
  if (decodeTimestamp < track.lastDecodeTimestamp) {
    throw new Error(
      `Timestamps must be monotonically increasing (DTS went from ${track.lastDecodeTimestamp * 1e6} to ${decodeTimestamp * 1e6}).`
    );
  }
  track.lastDecodeTimestamp = decodeTimestamp;
  return { presentationTimestamp, decodeTimestamp };
};
_finalizeCurrentChunk = /* @__PURE__ */ new WeakSet();
finalizeCurrentChunk_fn = function(track) {
  if (__privateGet(this, _options).fastStart === "fragmented") {
    throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");
  }
  if (!track.currentChunk)
    return;
  track.finalizedChunks.push(track.currentChunk);
  __privateGet(this, _finalizedChunks).push(track.currentChunk);
  if (track.compactlyCodedChunkTable.length === 0 || last(track.compactlyCodedChunkTable).samplesPerChunk !== track.currentChunk.samples.length) {
    track.compactlyCodedChunkTable.push({
      firstChunk: track.finalizedChunks.length,
      // 1-indexed
      samplesPerChunk: track.currentChunk.samples.length
    });
  }
  if (__privateGet(this, _options).fastStart === "in-memory") {
    track.currentChunk.offset = 0;
    return;
  }
  track.currentChunk.offset = __privateGet(this, _writer).pos;
  for (let sample of track.currentChunk.samples) {
    __privateGet(this, _writer).write(sample.data);
    sample.data = null;
  }
  __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
};
_finalizeFragment = /* @__PURE__ */ new WeakSet();
finalizeFragment_fn = function(flushStreamingWriter = true) {
  if (__privateGet(this, _options).fastStart !== "fragmented") {
    throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");
  }
  let tracks = [__privateGet(this, _videoTrack), __privateGet(this, _audioTrack)].filter((track) => track && track.currentChunk);
  if (tracks.length === 0)
    return;
  let fragmentNumber = __privateWrapper(this, _nextFragmentNumber)._++;
  if (fragmentNumber === 1) {
    let movieBox = moov(tracks, __privateGet(this, _creationTime), true);
    __privateGet(this, _writer).writeBox(movieBox);
  }
  let moofOffset = __privateGet(this, _writer).pos;
  let moofBox = moof(fragmentNumber, tracks);
  __privateGet(this, _writer).writeBox(moofBox);
  {
    let mdatBox = mdat(false);
    let totalTrackSampleSize = 0;
    for (let track of tracks) {
      for (let sample of track.currentChunk.samples) {
        totalTrackSampleSize += sample.size;
      }
    }
    let mdatSize = __privateGet(this, _writer).measureBox(mdatBox) + totalTrackSampleSize;
    if (mdatSize >= 2 ** 32) {
      mdatBox.largeSize = true;
      mdatSize = __privateGet(this, _writer).measureBox(mdatBox) + totalTrackSampleSize;
    }
    mdatBox.size = mdatSize;
    __privateGet(this, _writer).writeBox(mdatBox);
  }
  for (let track of tracks) {
    track.currentChunk.offset = __privateGet(this, _writer).pos;
    track.currentChunk.moofOffset = moofOffset;
    for (let sample of track.currentChunk.samples) {
      __privateGet(this, _writer).write(sample.data);
      sample.data = null;
    }
  }
  let endPos = __privateGet(this, _writer).pos;
  __privateGet(this, _writer).seek(__privateGet(this, _writer).offsets.get(moofBox));
  let newMoofBox = moof(fragmentNumber, tracks);
  __privateGet(this, _writer).writeBox(newMoofBox);
  __privateGet(this, _writer).seek(endPos);
  for (let track of tracks) {
    track.finalizedChunks.push(track.currentChunk);
    __privateGet(this, _finalizedChunks).push(track.currentChunk);
    track.currentChunk = null;
  }
  if (flushStreamingWriter) {
    __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
  }
};
_maybeFlushStreamingTargetWriter = /* @__PURE__ */ new WeakSet();
maybeFlushStreamingTargetWriter_fn = function() {
  if (__privateGet(this, _writer) instanceof StreamTargetWriter) {
    __privateGet(this, _writer).flush();
  }
};
_ensureNotFinalized = /* @__PURE__ */ new WeakSet();
ensureNotFinalized_fn = function() {
  if (__privateGet(this, _finalized)) {
    throw new Error("Cannot add new video or audio chunks after the file has been finalized.");
  }
};

// src/render.js
import DAFTAR from "./scenes/daftar.js";

// src/otak.js
var API = "https://generativelanguage.googleapis.com/v1beta";
var log = [];
var tulis = (s) => {
  log.push(`[${(/* @__PURE__ */ new Date()).toLocaleTimeString("id-ID")}] ${s}`);
  if (log.length > 400) log.shift();
};
var tidur = (ms) => new Promise((r) => setTimeout(r, ms));
var ANDALAN = "gemini-3.6-flash";
var jalurCanvas = null;
function pakaiCanvas(fn) {
  jalurCanvas = fn;
}
var MODEL_CANVAS = ["gemini-3-flash-preview", "gemini-2.5-flash", "gemini-3.1-flash-lite"];
var TTS_CANVAS = ["gemini-2.5-flash-preview-tts", "gemini-2.5-pro-preview-tts"];
var lewatCanvas = (kunci2) => !kunci2 && !!jalurCanvas;
async function daftarModel(kunci2) {
  if (lewatCanvas(kunci2)) return MODEL_CANVAS.slice();
  const r = await fetch(`${API}/models?pageSize=200`, { headers: { "x-goog-api-key": kunci2 } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(pesanGalat(r.status, j));
  const m = (j.models || []).filter((x) => (x.supportedGenerationMethods || []).includes("generateContent")).map((x) => x.name.replace(/^models\//, "")).filter((n) => /^gemini-/.test(n) && !/tts|image|embedding|live|audio|robotics|computer-use|learnlm/.test(n));
  const versi = (n) => parseFloat((n.match(/gemini-(\d+(\.\d+)?)/) || [0, 0])[1]) || 0;
  const nilai = (n) => versi(n) * 10 + (/flash/.test(n) && !/lite/.test(n) ? 5 : 0) - (/preview|exp/.test(n) ? 2 : 0) - (/lite/.test(n) ? 3 : 0) - (/pro/.test(n) ? 4 : 0);
  const andalan = (n) => n === ANDALAN ? 1e3 : 0;
  return m.sort((a, b) => andalan(b) + nilai(b) - andalan(a) - nilai(a));
}
function pesanGalat(status2, j) {
  const p = j && j.error && j.error.message ? j.error.message : "";
  if (status2 === 400 && /API key/i.test(p)) return "API key tidak valid. Periksa lagi kuncinya.";
  if (status2 === 403) return "API key ditolak (403). " + p.slice(0, 160);
  if (status2 === 429) return "Kuota Gemini habis atau terlalu cepat (429). " + p.slice(0, 160);
  return `Gemini menjawab galat ${status2}. ${p.slice(0, 200)}`;
}
var BATAS = 24e4;
var pilihanTerakhir = null;
var modelJalan = null;
async function panggil({ kunci: kunci2, model, sistem, bagian, status: status2, ket, cadangan = [], konfig = null, mentah = false, ingat = true }) {
  const asal = model;
  if (ingat) {
    if (model !== pilihanTerakhir) {
      pilihanTerakhir = model;
      modelJalan = null;
    }
    if (modelJalan) model = modelJalan;
  }
  const antrean = [asal, ...cadangan].filter((m, i, a) => m !== model && a.indexOf(m) === i);
  let penuh = 0;
  const badan = { contents: [{ role: "user", parts: bagian }], generationConfig: konfig || { responseMimeType: "application/json", temperature: 0.6 } };
  if (sistem) badan.systemInstruction = { parts: [{ text: sistem }] };
  for (let coba = 1; ; coba++) {
    tulis(`-> ${model} (percobaan ${coba}, ${bagian.filter((b) => b.inlineData).length} gambar, ${bagian.map((b) => (b.text || "").length).reduce((a, b) => a + b, 0)} huruf)`);
    let r, j;
    const mulai2 = Date.now(), pemutus = new AbortController();
    const detak = setInterval(() => {
      const d = Math.round((Date.now() - mulai2) / 1e3);
      status2 && status2(`${ket || "Menunggu Gemini\u2026"}
Sudah ${d} detik (batas tunggu ${BATAS / 1e3} detik, model ${model}).`);
      if (d * 1e3 >= BATAS) pemutus.abort();
    }, 1e3);
    try {
      if (lewatCanvas(kunci2)) {
        const putus = new Promise((_, tolak) => pemutus.signal.addEventListener("abort", () => tolak(Object.assign(new Error("batas tunggu"), { name: "AbortError" }))));
        const h = await Promise.race([jalurCanvas(model, badan), putus]);
        r = { ok: h.status >= 200 && h.status < 300, status: h.status };
        j = h.json || {};
      } else {
        r = await fetch(`${API}/models/${encodeURIComponent(model)}:generateContent`, { method: "POST", signal: pemutus.signal, headers: { "content-type": "application/json", "x-goog-api-key": kunci2 }, body: JSON.stringify(badan) });
        j = await r.json().catch(() => ({}));
      }
    } catch (e) {
      clearInterval(detak);
      if (pemutus.signal.aborted) {
        tulis(`tidak ada jawaban dalam ${BATAS / 1e3} detik`);
        if (antrean.length) {
          const lama = model;
          model = antrean.shift();
          penuh = 0;
          coba = 0;
          tulis(`${lama} diam, pindah ke ${model}`);
          status2 && status2(`Model ${lama} tidak menjawab. Pindah ke ${model}\u2026`);
          continue;
        }
        throw new Error(`Gemini (${model}) tidak menjawab dalam ${BATAS / 6e4} menit. Coba klik lagi, atau pilih model lain di bagian 1.`);
      }
      tulis("jaringan gagal: " + e);
      if (coba >= 3) throw new Error(lewatCanvas(kunci2) ? "Tidak bisa memakai Gemini lewat Canvas: " + (e.message || e) : "Tidak bisa menghubungi Gemini. Periksa internet.");
      await tidur(4e3);
      continue;
    }
    clearInterval(detak);
    tulis(`   jawaban datang setelah ${Math.round((Date.now() - mulai2) / 1e3)} detik`);
    if (r.ok) {
      const k2 = (j.candidates || [])[0] || {}, parts = (k2.content || {}).parts || [], teks = parts.filter((p) => !p.thought).map((p) => p.text || "").join("");
      if (mentah) {
        const au = parts.find((p) => p.inlineData);
        tulis(`<- ${au ? "audio " + au.inlineData.mimeType + ", " + au.inlineData.data.length + " huruf base64" : "tanpa audio"}, selesai: ${k2.finishReason || "?"}`);
        if (!au) throw new Error("Gemini tidak mengirim audio (" + (k2.finishReason || "kosong") + ").");
        return au.inlineData;
      }
      tulis(`<- ${teks.length} huruf, selesai: ${k2.finishReason || "?"}, token: ${JSON.stringify(j.usageMetadata || {})}`);
      if (!teks) throw new Error("Gemini tidak memberi jawaban (" + (k2.finishReason || (j.promptFeedback || {}).blockReason || "kosong") + ").");
      if (ingat) modelJalan = model;
      if (k2.finishReason === "MAX_TOKENS") throw new Error("Jawaban Gemini terpotong karena terlalu panjang. Coba naskah yang lebih pendek.");
      return teks;
    }
    tulis(`<- galat ${r.status}: ${JSON.stringify(j).slice(0, 400)}`);
    if (lewatCanvas(kunci2) && (r.status === 403 || r.status === 404) && antrean.length) {
      const lama = model;
      model = antrean.shift();
      penuh = 0;
      coba = 0;
      tulis(`${lama} ditolak Canvas (${r.status}), pindah ke ${model}`);
      status2 && status2(`Model ${lama} tidak tersedia di Canvas. Pindah ke ${model}\u2026`);
      continue;
    }
    if (r.status === 429 && /free_tier_requests|PerDay|per day/i.test(JSON.stringify(j)) && antrean.length) {
      const lama = model;
      model = antrean.shift();
      penuh = 0;
      coba = 0;
      tulis(`kuota harian ${lama} habis, pindah ke ${model}`);
      status2 && status2(`Kuota harian ${lama} habis. Pindah ke ${model}\u2026`);
      continue;
    }
    if (r.status === 503 || r.status === 500) {
      penuh++;
      if (penuh >= 2 && antrean.length) {
        const lama = model;
        model = antrean.shift();
        penuh = 0;
        coba = 0;
        tulis(`${lama} penuh, pindah ke ${model}`);
        status2 && status2(`Model ${lama} sedang penuh. Pindah ke ${model}\u2026`);
        await tidur(1500);
        continue;
      }
    }
    if ((r.status === 429 || r.status >= 500) && coba < 4) {
      const d = JSON.stringify(j).match(/"retryDelay":\s*"(\d+)/), tunggu = Math.min(70, d ? +d[1] + 2 : r.status === 429 ? 20 * coba : 8 * coba);
      for (let s = tunggu; s > 0; s--) {
        status2 && status2(`${r.status === 429 ? "Kuota per menit Gemini habis" : "Server Gemini sedang penuh"} (model ${model}). Mencoba lagi dalam ${s} detik\u2026`);
        await tidur(1e3);
      }
      continue;
    }
    if (r.status === 503) throw new Error(`Server Gemini sedang penuh untuk semua model yang dicoba. Ini dari pihak Google, bukan dari ekstensi. Coba lagi beberapa menit lagi.`);
    if (lewatCanvas(kunci2) && (r.status === 401 || r.status === 403)) throw new Error(`Canvas menolak permintaan (${r.status}). Pastikan tab Canvas sudah login akun Google, lalu coba lagi. ${((j.error || {}).message || "").slice(0, 160)}`);
    throw new Error(pesanGalat(r.status, j));
  }
}
async function mintaJson(opsi) {
  for (let i = 1; ; i++) {
    const teks = await panggil(opsi);
    try {
      return bacaJson(teks);
    } catch (e) {
      tulis(`JSON rusak (${e.message}), ${i < 3 ? "minta ulang" : "menyerah"}`);
      if (i >= 3) throw new Error("Gemini tiga kali mengirim jawaban yang rusak. Coba klik lagi atau ganti model.");
      opsi.status && opsi.status("Jawaban Gemini rusak, meminta ulang\u2026");
    }
  }
}
function bacaJson(teks) {
  let t = teks.trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
  try {
    return JSON.parse(t);
  } catch (e) {
  }
  const a = t.indexOf("{"), b = t.lastIndexOf("}");
  if (a >= 0 && b > a) return JSON.parse(t.slice(a, b + 1));
  throw new Error("Jawaban Gemini bukan JSON yang bisa dibaca.");
}
var PANDUAN = `Kamu sutradara 3D untuk video Reels edukasi vertikal (1080x1920) bergaya "bongkar benda": benda nyata dibuka lapis demi lapis sambil narator menjelaskan.
Tugasmu mengisi SPEC (JSON) untuk mesin adegan. Mesin menggambar benda dari bentuk dasar. Kamu menentukan bentuk, kamera, gerak, dan label.

BENTUK SPEC
{
 "judul": "judul singkat",
 "aksen": "#ffc94a",                      // warna titik label dan angka besar
 "latar": {"atas": "#1b1d24", "bawah": "#57504a"},   // gradasi latar, gelap dan kalem
 "benda": [ {
   "id": "id_unik_huruf_kecil", "nama": "nama untuk manusia",
   "bentuk": "kotak_bulat",               // kotak | kotak_bulat | tabung | bola | kapsul | cincin | kerucut
   "ukuran": [x, y, z],                   // kotak/kotak_bulat/bola: lebar, tinggi, kedalaman. tabung/kapsul/kerucut: [diameter, tinggi], poros di sumbu Y. cincin: [diameter luar, tebal pipa], rebah di bidang XZ
   "sudut": 0.3,                          // khusus kotak_bulat: jari-jari sudut (opsional)
   "posisi": [x, y, z], "rotasi": [rx, ry, rz],   // rotasi dalam derajat. Tabung yang harus rebah menghadap penonton: rotasi [90,0,0]
   "warna": "#rrggbb",
   "bahan": "plastik",                    // plastik | logam | logam_kasar | kaca | karet | layar | menyala | cairan
   "tembus": 1,                           // 0..1 (opsional). 1 = padat
   "induk": "id benda lain"               // opsional. Posisi jadi relatif ke induk, dan induk yang bergerak membawa anaknya
 } ],
 "adegan": [ {
   "id": "nama_adegan", "durasi": 6.5,    // detik
   "narasi": "kalimat narator untuk adegan ini, disalin persis dari naskah",
   "judul_atas": "judul adegan",          // opsional, maksimal 34 huruf
   "kamera": [ {"t": 0, "lihat": "id benda atau [x,y,z]", "jarak": 11, "putar": 20, "angkat": 12}, {"t": 6.5, ...} ],
   "gerak":  [ {"benda": "id" atau ["id","id"] atau "semua", "t0": 1, "t1": 2.2, "geser": [dx,dy,dz], "putar": [rx,ry,rz], "skala": 1, "pudar": 1} ],
   "sorot":  [ {"benda": "id", "t0": 2, "t1": 5, "warna": "#ffb347"} ],
   "label":  [ {"benda": "id", "teks": "NAMA BAGIAN", "sub": "keterangan pendek", "t0": 2, "t1": 6} ],
   "angka":  [ {"nilai": "5.567 mAh", "ket": "keterangan pendek", "t0": 2, "t1": 5} ]
 } ]
}

ATURAN RUANG
- Sumbu: X ke kanan, Y ke atas, Z ke arah penonton. Bagian depan benda menghadap +Z.
- Satuan bebas asal konsisten (sentimeter disarankan). Mesin menskalakan seluruh model otomatis sampai tingginya sekitar 4 satuan panggung dan berdiri di lantai.
- "geser" dan titik [x,y,z] memakai satuan modelmu. "jarak" kamera memakai satuan panggung: 11 = seluruh benda terlihat, 6 = setengah benda, 3 = dekat sekali ke satu komponen.
- "putar" kamera: 0 = dari depan, 90 = dari kanan, 180 = dari belakang. "angkat": 0 = sejajar, 30 = dari atas, 85 = hampir tepat dari atas.
- Semua "t", "t0", "t1" adalah detik sejak adegan itu mulai.

CARA MEMBANGUN BENDA
- Pakai 15 sampai 45 bentuk. Ikuti proporsi benda aslinya. Benda harus langsung dikenali penonton dalam satu detik.
- Detail kecil membuat benda dikenali: tombol, lubang, lensa, garis sambungan, port, sekrup. Sisihkan sebagian bentuk untuk itu.
- Komponen dalam diletakkan DI DALAM cangkang, di posisi aslinya. Jangan ada bentuk yang saling menembus tanpa alasan.
- Bagian yang harus terlihat menembus kaca atau cangkang: beri "tembus" pada penutupnya, atau geser/pudarkan penutupnya dengan "gerak".
- Warna realistis dan saling berbeda antar komponen supaya mudah dibedakan. Hindari semua abu-abu.
- Jangan menggambar manusia, tangan, wajah, logo, atau merek.

CARA MENYUTRADARAI
- Satu adegan untuk satu bagian naskah, urut, dan "narasi" disalin persis dari naskah. Durasi adegan = jumlah kata narasi bagian itu dibagi 2,6, minimal 3 detik.
- Wilayah bawah layar dipakai subtitle, jadi jangan menaruh hal penting di sepertiga bawah.
- "gerak" bersifat kumulatif dan menetap: benda yang sudah digeser tetap di tempat barunya pada adegan berikutnya. Untuk mengembalikan, beri geser kebalikannya.
- Pola bongkar: adegan awal benda utuh berputar pelan; lalu penutup terangkat ("geser" ke +Z atau +Y sejauh 1 sampai 2 kali tebal benda); lalu komponen dipisah satu per satu; kamera mendekat ke komponen yang sedang dibicarakan.
- Kamera selalu bergerak pelan: beri minimal dua kunci per adegan dengan "putar" atau "jarak" yang sedikit berbeda. Kunci pertama adegan sebaiknya sama dengan kunci terakhir adegan sebelumnya, kecuali memang mau potong.
- Benda yang sedang dibicarakan harus ada di tengah layar, tidak tertutup benda lain, dan diberi "sorot" serta "label".
- Label: maksimal 3 sekaligus, "teks" maksimal 22 huruf, "sub" maksimal 40 huruf. Angka besar hanya untuk angka yang disebut narator.
- Jangan pudarkan benda yang sedang diberi label.
- Semua tulisan (judul_atas, label, sub, ket) dalam bahasa Indonesia. Jangan pakai istilah Inggris kalau ada padanannya.
- Jangan memasang label dan angka besar pada waktu yang sama kalau labelnya lebih dari satu.
- Penutup yang sudah dibuka (layar, tutup, cangkang) jangan dibiarkan melayang di depan kamera: geser jauh ke samping atau pudarkan sampai 0, supaya tidak menghalangi adegan berikutnya.
- Mesin otomatis membuat bening benda yang menghalangi benda berlabel atau bersorot, tetapi hanya selama label/sorot itu tampil. Jangan mengandalkannya untuk seluruh adegan.
- Periksa arah kamera: komponen di sisi belakang benda (misalnya kamera belakang HP) hanya terlihat dengan "putar" sekitar 180.

Jawab hanya dengan satu objek JSON SPEC yang lengkap, tanpa teks lain.`;
var CONTOH = `CONTOH SPEC (senter, dipersingkat):
{"judul":"Isi senter","aksen":"#ffc94a","latar":{"atas":"#16181d","bawah":"#4a4640"},
"benda":[
{"id":"badan","nama":"Badan","bentuk":"tabung","ukuran":[3,10],"posisi":[0,5,0],"warna":"#2b2f36","bahan":"logam_kasar","tembus":1},
{"id":"kepala","nama":"Kepala","bentuk":"tabung","ukuran":[4.4,3],"posisi":[0,11.5,0],"warna":"#3a3f48","bahan":"logam"},
{"id":"kaca","nama":"Kaca depan","bentuk":"tabung","ukuran":[4,0.2],"posisi":[0,13.1,0],"warna":"#cfe6ff","bahan":"kaca"},
{"id":"led","nama":"LED","bentuk":"bola","ukuran":[0.8,0.8,0.8],"posisi":[0,12.2,0],"warna":"#fff4c2","bahan":"menyala"},
{"id":"baterai1","nama":"Baterai","bentuk":"tabung","ukuran":[2.2,4.4],"posisi":[0,7.4,0],"warna":"#d0a23a","bahan":"logam"},
{"id":"baterai2","nama":"Baterai","bentuk":"tabung","ukuran":[2.2,4.4],"posisi":[0,2.8,0],"warna":"#d0a23a","bahan":"logam"},
{"id":"tombol","nama":"Tombol","bentuk":"kotak_bulat","ukuran":[0.9,1.4,0.5],"posisi":[0,8.5,1.5],"warna":"#e5484d","bahan":"karet"}],
"adegan":[
{"id":"utuh","durasi":4,"kamera":[{"t":0,"lihat":"badan","jarak":11,"putar":-20,"angkat":10},{"t":4,"lihat":"badan","jarak":10,"putar":15,"angkat":12}]},
{"id":"buka","durasi":6,"judul_atas":"Dua baterai disusun seri",
"kamera":[{"t":0,"lihat":"badan","jarak":10,"putar":15,"angkat":12},{"t":6,"lihat":"baterai1","jarak":7,"putar":40,"angkat":8}],
"gerak":[{"benda":"badan","t0":0.5,"t1":1.8,"pudar":0.15},{"benda":["baterai1","baterai2"],"t0":2,"t1":3.2,"geser":[4,0,0]}],
"sorot":[{"benda":"baterai1","t0":3.2,"t1":6},{"benda":"baterai2","t0":3.2,"t1":6}],
"label":[{"benda":"baterai1","teks":"BATERAI","sub":"dua buah, disusun seri","t0":3.2,"t1":6}],
"angka":[{"nilai":"3 V","ket":"1,5 V + 1,5 V","t0":3.8,"t1":6}]}]}`;
async function buatSpec({ kunci: kunci2, model, naskah: naskah2, status: status2, cadangan }) {
  const ket = "Gemini sedang merancang benda dan adegan 3D\u2026 (biasanya 1 sampai 3 menit)";
  status2 && status2(ket);
  return mintaJson({ kunci: kunci2, model, sistem: PANDUAN, status: status2, ket, cadangan, bagian: [{ text: `${CONTOH}

Sekarang buat SPEC untuk naskah berikut. Bangun benda utamanya sedetail mungkin dalam batas 45 bentuk, lalu sutradarai adegannya mengikuti urutan naskah.

NASKAH:
${naskah2}` }] });
}
async function periksaSpec({ kunci: kunci2, model, naskah: naskah2, spec, gambar, catatan, status: status2, cadangan }) {
  const ket = "Gemini sedang memeriksa gambar hasil render\u2026";
  status2 && status2(ket);
  const bagian = [{ text: `Ini hasil render dari SPEC yang kamu buat. Periksa gambar-gambarnya seperti editor video yang teliti.

NASKAH:
${naskah2}

SPEC SAAT INI:
${JSON.stringify(spec, (k2, v) => ["bicara", "durasi_asli", "gayaNama", "terang"].includes(k2) ? void 0 : v)}

${catatan && catatan.length ? "CATATAN MESIN (hal yang salah di SPEC dan diabaikan mesin):\n- " + catatan.join("\n- ") + "\n\n" : ""}GAMBAR:` }];
  for (const g of gambar) {
    bagian.push({ text: `Adegan "${g.id}", detik ke-${g.t.toFixed(1)} dari video:` });
    bagian.push({ inlineData: { mimeType: "image/jpeg", data: g.data } });
  }
  bagian.push({ text: (spec.gaya === "2d" ? `Periksa satu per satu:
1. Apakah subjek tiap adegan langsung dikenali dan cukup besar? Bentuknya rapi, tidak berantakan atau terpotong?
2. Apakah gambar menjelaskan narasi adegan itu?
3. Apakah ada bentuk terang atau ramai di belakang judul (atas) atau subtitle (bawah) sehingga tulisan sulit dibaca?
4. Warna serasi dan satu keluarga dengan adegan lain? Ada adegan yang terasa kosong?
5. Ada dua adegan yang gambarnya nyaris sama?` : `Periksa satu per satu:
1. Apakah benda utamanya dikenali dalam sekali lihat? Proporsinya wajar?
2. Ada bentuk yang salah tempat, melayang, saling menembus, atau menutupi komponen yang sedang dibicarakan?
3. Komponen yang dibicarakan di adegan itu terlihat jelas, di tengah, dan cukup besar? Kamera terlalu jauh, terlalu dekat, atau benda terpotong tepi layar?
4. Label menunjuk ke benda yang benar dan terbaca?
5. Layar terasa kosong atau terlalu penuh?`) + `

Jawab dengan JSON: {"lulus": true atau false, "masalah": ["masalah singkat, sebut adegannya"], "spec": SPEC lengkap yang sudah diperbaiki, atau null kalau lulus}.
Luluskan hanya kalau tidak ada masalah yang akan dilihat penonton. Kalau memperbaiki, kirim SPEC LENGKAP, bukan potongan.` });
  const h = await mintaJson({ kunci: kunci2, model, sistem: spec.gaya === "2d" ? panduan2d(spec.gayaNama) : PANDUAN, status: status2, ket, cadangan, bagian });
  if (h && h.spec && spec.gaya === "2d") h.spec.gaya = "2d";
  return h;
}
var PANDUAN_2D = `Kamu ilustrator dan sutradara untuk video Reels edukasi vertikal (1080x1920) bergaya ilustrasi vektor datar berlapis: bentuk besar sederhana, warna kalem dan serasi, kedalaman dari lapisan depan-tengah-belakang, gerak halus.
Tugasmu mengisi SPEC (JSON). Kamu menggambar tiap adegan sebagai SVG. Mesin yang menggerakkan lapisan, memasang judul, subtitle, dan transisi.

BENTUK SPEC
{
 "gaya": "2d", "judul": "judul video", "aksen": "#ffd23f",
 "adegan": [ {
   "id": "nama_adegan",
   "narasi": "kalimat narator untuk adegan ini, disalin persis dari naskah",
   "chip": "LABEL KECIL",            // maksimal 26 huruf, tema adegan
   "judul": "JUDUL BESAR",           // 1 sampai 2 kata, maksimal 14 huruf
   "sub": "satu kalimat penjelas",   // maksimal 48 huruf
   "latar": {"atas": "#0f2a26", "bawah": "#1c3b33"},
   "svg": "<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">...</svg>"
 } ]
}

ATURAN MENGGAMBAR SVG
- Di dalam string "svg", tulis semua atribut dengan tanda kutip tunggal (fill='#fff'), supaya JSON tetap sah.
- Kanvas 1080 x 1920. Gambar harus MENGISI layar seperti ilustrasi pemandangan, bukan ikon kecil di tengah bidang kosong: selalu ada lapisan belakang (langit, dinding, pola, siluet jauh), lapisan tengah (subjek utama), dan lapisan depan atau dasar (tanah, meja, lantai, air) yang membentang selebar layar sampai ke bawah (y 1920).
- Wilayah y 0 sampai 400 dipakai judul: di sana hanya boleh langit atau bentuk redup. Wilayah y 1340 sampai 1640 dipakai subtitle: di sana hanya tanah, air, atau bentuk gelap polos. Subjek utama berada di y 430 sampai 1300 dan berukuran besar (lebar 550 sampai 950, boleh sedikit terpotong tepi).
- Gaya datar: path, polygon, circle, ellipse, rect, dengan fill warna solid atau linearGradient/radialGradient di <defs>. Tanpa garis tepi hitam. Bayangan dan cahaya dibuat dari bentuk kedua yang sedikit lebih gelap atau terang.
- Subjek harus langsung dikenali: susun dari beberapa bentuk (badan, kepala, sayap, mata, paruh, dan seterusnya), bukan satu gumpalan.
- Tentukan SATU palet 5 sampai 7 warna untuk seluruh video dan pakai di semua adegan. "latar" semua adegan harus dari keluarga warna yang sama (misalnya semua hijau tua kebiruan); hanya boleh sedikit lebih gelap, terang, atau hangat. Jangan berganti biru, hijau, ungu, merah antar adegan.
- 35 sampai 80 elemen per adegan. Jangan pakai <text>, <image>, <style>, <script>, <animate>, filter, atau font. Semua tulisan dipasang mesin.
- Tiap adegan harus berbeda komposisinya (jarak dekat, jarak jauh, potongan dalam, diagram), jangan mengulang gambar yang sama.

GERAK
Kelompokkan bentuk ke dalam <g> dan beri tanda pada <g> yang bergerak:
- data-gerak="melayang" data-jarak="18" data-kecepatan="1"   naik turun halus (burung, awan, benda melayang)
- data-gerak="geser" data-arah="kanan" data-jarak="30" data-kecepatan="1"   bergerak lurus terus, jarak = piksel per detik (awan, kawanan, aliran)
- data-gerak="denyut" data-jarak="6"    membesar mengecil (cahaya, jantung, sinyal). jarak = persen
- data-gerak="putar" data-kecepatan="1" data-pusat="540,800"   berputar terus
- data-gerak="ayun" data-jarak="8" data-pusat="540,900"   berayun kiri kanan (sayap, daun, ekor). jarak = derajat
- data-gerak="kedip"   cahaya berkelip (bintang, lampu)
- data-gerak="masuk" data-mulai="1.5"   muncul naik pada detik ke-1.5 adegan (hal yang baru disebut narator)
Beri gerak pada 3 sampai 8 kelompok per adegan. Lapisan belakang bergerak lebih pelan daripada lapisan depan.

ATURAN ISI
- Satu adegan untuk satu bagian naskah, urut. "narasi" disalin persis dari naskah, tanpa diubah.
- Gambar harus menjelaskan isi narasi adegan itu, bukan hiasan umum.
- Semua tulisan (chip, judul, sub) dalam bahasa Indonesia.

Jawab hanya dengan satu objek JSON SPEC yang lengkap, tanpa teks lain.`;
async function buatSpec2d({ kunci: kunci2, model, naskah: naskah2, status: status2, cadangan, gayaNama }) {
  const ket = "Gemini sedang menggambar ilustrasi tiap adegan\u2026 (biasanya 1 sampai 3 menit)";
  status2 && status2(ket);
  const spec = await mintaJson({ kunci: kunci2, model, sistem: panduan2d(gayaNama), status: status2, ket, cadangan, bagian: [{ text: `Buat SPEC untuk naskah berikut. Tanda [nama] memisahkan adegan.

NASKAH:
${naskah2}` }] });
  spec.gaya = "2d";
  return spec;
}
var SUARA = [["Charon", "pria, informatif"], ["Achird", "pria, ramah"], ["Iapetus", "pria, jernih"], ["Algenib", "pria, berat"], ["Kore", "wanita, tegas"], ["Aoede", "wanita, santai"], ["Gacrux", "wanita, dewasa"], ["Puck", "ceria"]];
async function daftarTts(kunci2) {
  if (lewatCanvas(kunci2)) return TTS_CANVAS.slice();
  const r = await fetch(`${API}/models?pageSize=200`, { headers: { "x-goog-api-key": kunci2 } });
  const j = await r.json().catch(() => ({}));
  const m = (j.models || []).map((x) => x.name.replace(/^models\//, "")).filter((n) => /^gemini-.*tts/.test(n));
  const versi = (n) => parseFloat((n.match(/gemini-(\d+(\.\d+)?)/) || [0, 0])[1]) || 0;
  return m.sort((a, b) => versi(b) + (/flash/.test(b) ? 0.05 : 0) - (versi(a) + (/flash/.test(a) ? 0.05 : 0)));
}
function uraiAudio(d) {
  const bin = atob(d.data), B = (i) => bin.charCodeAt(i), u162 = (i) => B(i) | B(i + 1) << 8, u322 = (i) => (u162(i) | u162(i + 2) << 16) >>> 0;
  let laju = +((d.mimeType || "").match(/rate=(\d+)/) || [0, 24e3])[1], awal = 0, akhir = bin.length, kanal = 1;
  if (bin.slice(0, 4) === "RIFF" && bin.slice(8, 12) === "WAVE") {
    for (let o = 12; o + 8 <= bin.length; ) {
      const id = bin.slice(o, o + 4), uk = u322(o + 4);
      if (id === "fmt ") {
        kanal = u162(o + 10) || 1;
        laju = u322(o + 12) || laju;
      }
      if (id === "data") {
        awal = o + 8;
        akhir = Math.min(bin.length, uk && uk < 4294967280 ? awal + uk : bin.length);
        break;
      }
      o += 8 + uk + (uk & 1);
    }
  }
  const n = Math.floor((akhir - awal) / (2 * kanal)), pcm = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let v = u162(awal + 2 * kanal * i);
    if (v & 32768) v -= 65536;
    pcm[i] = v / 32768;
  }
  return { pcm, laju };
}
async function buatSuara({ kunci: kunci2, paragraf, suara, gaya, status: status2, dialog }) {
  const model = await daftarTts(kunci2);
  if (!model.length) throw new Error(lewatCanvas(kunci2) ? "Suara Gemini belum tersedia lewat Canvas. Pakai pilihan Upload suara." : "API key ini tidak punya model suara (TTS) Gemini.");
  tulis("=== suara, model " + model[0] + ", suara " + suara);
  const kel = [];
  {
    let kini = [], pj = 0;
    paragraf.forEach((t, i) => {
      if (kini.length && (pj + t.length > 1150 || kini.length >= 26)) {
        kel.push(kini);
        kini = [];
        pj = 0;
      }
      kini.push(i);
      pj += t.length;
    });
    if (kini.length) kel.push(kini);
  }
  const hasil = [], potongan = [];
  let laju = 24e3, dua = !!dialog, kolomJalan = null, total = 0;
  for (let c = 0; c < kel.length; c++) {
    const ket = kel.length > 1 ? `Gemini sedang membacakan naskah\u2026 (bagian ${c + 1} dari ${kel.length})` : "Gemini sedang membacakan naskah\u2026";
    status2 && status2(ket);
    let d = null;
    if (dua) {
      const konfig = { responseModalities: ["AUDIO"], speechConfig: { multiSpeakerVoiceConfig: { speakerVoiceConfigs: dialog.nama.map((n, i) => ({ speaker: n, voiceConfig: { prebuiltVoiceConfig: { voiceName: dialog.suara[i] } } })) } } };
      for (const kolom of kolomJalan ? [kolomJalan] : ["speechMetadata", "speech_metadata"]) {
        try {
          d = await panggil({ kunci: kunci2, model: model[0], cadangan: model.slice(1, 3), status: status2, ket, ingat: false, mentah: true, konfig, bagian: kel[c].map((i) => ({ text: dialog.baris[i].teks, [kolom]: { speaker: dialog.baris[i].nama } })) });
          kolomJalan = kolom;
          tulis("   suara dua pembicara berhasil (" + kolom + ")");
          break;
        } catch (e) {
          tulis(`suara dua pembicara gagal dengan ${kolom}: ${e.message || e}`);
          if (!/400/.test(String(e.message))) break;
        }
      }
      if (!d) {
        if (c > 0) throw new Error("Suara dua pembicara berhenti di tengah naskah (kemungkinan kuota suara habis). Coba lagi nanti.");
        dua = false;
        status2 && status2("Suara dua pembicara gagal, mencoba satu suara\u2026");
      }
    }
    if (!d) d = await panggil({
      kunci: kunci2,
      model: model[0],
      cadangan: model.slice(1, 3),
      status: status2,
      ket,
      ingat: false,
      mentah: true,
      bagian: [{ text: kel[c].map((i) => paragraf[i]).join("\n\n") }],
      konfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: suara } } } }
    });
    const u = uraiAudio(d);
    laju = u.laju;
    tulis(`   audio ${(u.pcm.length / laju).toFixed(1)} detik, ${laju} Hz`);
    potongan.push({ baris: kel[c], mulai: total, n: u.pcm.length });
    hasil.push(u.pcm);
    total += u.pcm.length;
  }
  const pcm = new Float32Array(total);
  let o = 0;
  for (const h of hasil) {
    pcm.set(h, o);
    o += h.length;
  }
  return { pcm, laju, potongan, dua };
}
function bagiSuara({ pcm, laju }, paragraf) {
  const n = paragraf.length, total = pcm.length / laju, jendela = Math.round(laju * 0.02), rms = [];
  for (let i = 0; i + jendela <= pcm.length; i += jendela) {
    let s = 0;
    for (let k2 = 0; k2 < jendela; k2++) s += pcm[i + k2] * pcm[i + k2];
    rms.push(Math.sqrt(s / jendela));
  }
  const puncak = rms.reduce((a, b) => Math.max(a, b), 0) || 1, sunyi = rms.map((v) => v < puncak * 0.03);
  let awal = sunyi.indexOf(false), akhir = sunyi.lastIndexOf(false);
  if (awal < 0) {
    awal = 0;
    akhir = rms.length - 1;
  }
  const jeda = [];
  for (let i = awal, m = -1; i <= akhir; i++) {
    if (sunyi[i]) {
      if (m < 0) m = i;
    } else if (m >= 0) {
      if (i - m >= 9) jeda.push([m, i]);
      m = -1;
    }
  }
  const huruf = paragraf.map((p) => p.length + 12), jml = huruf.reduce((a, b) => a + b, 0), t0 = awal * 0.02, t1 = (akhir + 1) * 0.02;
  const J = jeda.map((g) => [g[0] * 0.02, g[1] * 0.02]), harapD = huruf.map((h) => (t1 - t0) * h / jml);
  let batas = null, cocok = 0;
  if (J.length >= n - 1 && n > 1) {
    const G = J.length, biaya = (i, dari, sampai) => {
      const d = sampai - dari;
      return d <= 0.25 ? 1e6 : Math.pow((d - harapD[i]) / harapD[i], 2);
    }, bonus = (g) => -0.35 * Math.min(1, (g[1] - g[0]) / 0.7);
    let dp = J.map((g) => biaya(0, t0, g[0]) + bonus(g));
    const asal = [new Array(G).fill(-1)];
    for (let i = 1; i < n - 1; i++) {
      const br = new Array(G).fill(1e9), as = new Array(G).fill(-1);
      for (let j = i; j < G; j++) for (let k2 = i - 1; k2 < j; k2++) {
        const v = dp[k2] + biaya(i, J[k2][1], J[j][0]) + bonus(J[j]);
        if (v < br[j]) {
          br[j] = v;
          as[j] = k2;
        }
      }
      dp = br;
      asal.push(as);
    }
    let akhir2 = -1, terbaik = 1e9;
    for (let j = n - 2; j < G; j++) {
      const v = dp[j] + biaya(n - 1, J[j][1], t1);
      if (v < terbaik) {
        terbaik = v;
        akhir2 = j;
      }
    }
    if (akhir2 >= 0 && terbaik < 1e5) {
      const pilih = [];
      for (let i = n - 2, j = akhir2; i >= 0; i--) {
        pilih.unshift(J[j]);
        j = asal[i][j];
      }
      batas = pilih;
      cocok = n - 1;
    }
  }
  if (!batas) {
    batas = [];
    let c = t0;
    for (let i = 0; i < n - 1; i++) {
      c += harapD[i];
      batas.push([c, c]);
    }
  }
  const cara = cocok === n - 1 ? "jeda" : "panjang teks (jeda tidak cukup)";
  const potong = [0, ...batas.map((g) => (g[0] + g[1]) / 2), Math.min(total, t1) + 0.6], hasil = [];
  for (let i = 0; i < n; i++) {
    const a = i ? batas[i - 1][1] : t0, b = i < n - 1 ? batas[i][0] : t1;
    hasil.push({ durasi: potong[i + 1] - potong[i], bicara: [Math.max(0, a - potong[i]), b - potong[i]] });
  }
  tulis(`   ${J.length} jeda terdeteksi; dibagi ${n} adegan menurut ${cara}: ${hasil.map((h) => h.durasi.toFixed(1)).join(", ")} detik`);
  return { adegan: hasil, total: potong[n], cara, pas: cocok === n - 1 };
}
var NADA = {
  "Edukasi santai": "santai dan akrab seperti teman yang pintar menjelaskan, pakai kata sehari-hari (kamu, nggak, kok)",
  "Dokumenter": "tenang, berwibawa, kalimat rapi seperti narator dokumenter alam",
  "Misteri": "bikin penasaran, kalimat pendek, menahan jawaban sampai akhir",
  "Ceria anak": "riang dan sederhana untuk anak SD, kalimat pendek, banyak perbandingan dengan benda sehari-hari",
  "Berita cepat": "lugas dan padat seperti pembaca berita, langsung ke fakta"
};
async function buatNaskah({ kunci: kunci2, model, ide, detik, nada, status: status2, cadangan }) {
  const kata = Math.round(detik * 2.35), adegan = detik <= 30 ? "4 sampai 5" : detik <= 45 ? "5 sampai 7" : detik <= 60 ? "6 sampai 8" : "8 sampai 11";
  const ket = "Gemini sedang menulis naskah\u2026";
  status2 && status2(ket);
  tulis(`=== naskah ${detik} detik, nada ${nada}`);
  const h = await mintaJson({ kunci: kunci2, model, status: status2, ket, cadangan, bagian: [{ text: `TULIS NASKAH narasi video Reels edukasi berbahasa Indonesia.

${naskah ? naskahSendiri(naskah) : "IDE: " + ide}
PANJANG: sekitar ${kata} kata (untuk ${detik} detik), dibagi ${adegan} adegan.
GAYA BAHASA: ${NADA[nada] || NADA["Edukasi santai"]}.

ATURAN
- Adegan pertama adalah pembuka yang menghentikan jempol: pertanyaan atau fakta mengejutkan, maksimal 14 kata.
- Tiap adegan 1 sampai 2 kalimat (maksimal 30 kata) dan menjelaskan SATU hal yang bisa digambar.
- Urutan logis: pembuka, lalu cara kerjanya langkah demi langkah, lalu kenapa itu penting, lalu penutup.
- Adegan terakhir: kesimpulan satu kalimat, lalu ajakan singkat untuk mengikuti akun.
- Hanya fakta yang kamu yakin benar. Jangan mengarang angka, tahun, atau nama. Kalau tidak yakin angkanya, jelaskan tanpa angka.
- Tulis untuk diucapkan: tanpa tanda kurung, tanpa emoji, tanpa singkatan yang sulit dibaca. Angka ditulis dengan huruf kalau pendek.

Jawab JSON: {"judul": "judul video maksimal 60 huruf", "adegan": [{"id": "nama_pendek_huruf_kecil", "narasi": "..."}]}` }] });
  const ad = (Array.isArray(h.adegan) ? h.adegan : []).filter((a) => a && a.narasi);
  if (ad.length < 2) throw new Error("Naskah dari Gemini kosong.");
  return `JUDUL: ${String(h.judul || ide).trim()}

` + ad.map((a, i) => `[${String(a.id || "adegan_" + (i + 1)).replace(/[^\w-]/g, "_")}]
${String(a.narasi).trim()}`).join("\n\n");
}
var GAYA2D = {
  "Vektor malam": { aksen: "#ffd23f", terang: false, p: "Ilustrasi vektor datar bernuansa malam: hijau tua kebiruan, teal, cokelat hangat, krem. Bentuk besar tanpa garis tepi, kedalaman dari lapisan siluet." },
  "Kertas pastel": { aksen: "#ff7a59", terang: true, p: "Gaya potongan kertas (paper cut) berwarna pastel: krem, peach, mint, biru muda, kuning lembut. Tiap bentuk punya bayangan tipis berupa bentuk kedua yang sedikit lebih gelap dan bergeser 6 piksel. Latar terang." },
  "Papan kapur": { aksen: "#ffe066", terang: false, p: "Gaya gambar kapur di papan tulis: latar hijau papan tua atau abu arang. Semua bentuk berupa GARIS (stroke putih, kuning, merah muda, biru muda, tebal 6 sampai 10, stroke-linecap round) dengan fill none atau fill sangat tipis. Tambahkan panah dan garis putus-putus seperti coretan guru." },
  "Neon gelap": { aksen: "#00f0ff", terang: false, p: "Gaya neon di ruang gelap: latar hampir hitam keunguan. Bentuk berupa garis terang cyan, magenta, kuning lemon (stroke tebal 6 sampai 10, fill gelap). Tiap benda penting diberi pendar: radialGradient warna sama dengan stop-opacity menurun ke 0 di belakangnya." },
  "Komik pop": { aksen: "#ffdd00", terang: true, p: "Gaya komik pop art: warna primer cerah (merah, biru, kuning, hijau), SEMUA bentuk bergaris tepi hitam tebal (stroke #111 lebar 8), latar bergaris pancar atau titik-titik halftone dari lingkaran kecil. Latar terang dan ramai." },
  "Minimalis putih": { aksen: "#2f6bff", terang: true, p: "Gaya minimalis editorial: latar putih gading atau abu sangat muda, hanya satu warna aksen biru ditambah abu tua dan hitam. Bentuk geometris sederhana, banyak ruang kosong yang rapi, garis tipis sebagai penunjuk." },
  "Poster retro": { aksen: "#f2a541", terang: false, p: "Gaya poster retro tahun 70-an: jingga tua, mustard, krem, teal tua, cokelat. Matahari atau lingkaran bergaris pancar di belakang subjek, bentuk tebal dan membulat, lapisan bergelombang." },
  "Cerita anak": { aksen: "#ff6fa3", terang: true, p: "Gaya buku cerita anak: warna cerah lembut (biru langit, hijau rumput, kuning, merah muda), bentuk serba bulat, benda dan hewan boleh diberi mata bulat dan senyum sederhana. Awan gembul, bukit membulat. Latar terang." }
};
var panduan2d = (nama) => PANDUAN_2D + (GAYA2D[nama] ? `

GAYA VISUAL YANG DIPILIH PENGGUNA: ${nama}
${GAYA2D[nama].p}
Aturan gaya ini mengalahkan aturan umum yang bertentangan (misalnya soal garis tepi). Pakai gaya ini di SEMUA adegan.` : "");
var ARAHAN_BARIS = `ARAHAN PER BARIS
- "ekspresi": senang | tertawa | kaget | bingung | serius | berpikir | gugup | semangat. Sesuaikan dengan isi baris; variasikan.
- "gerak": diam | menunjuk | angkat_tangan | melambai | mengangkat_bahu | jelaskan. Pakai "jelaskan" atau "menunjuk" saat menjelaskan, "mengangkat_bahu" saat bingung. Sekitar separuh baris "diam".
- "tampil": kartu yang muncul di layar studio mulai baris itu (tetap tampil sampai diganti), atau null. Buat JUMLAH_KARTU kartu sepanjang video, tiap kartu merangkum hal yang SEDANG dibicarakan. Jenis kartu:
  {"jenis":"judul","emoji":"\u{1F914}","teks":"maksimal 30 huruf","sub":"maksimal 50 huruf"}
  {"jenis":"fakta","emoji":"\u{1F9E0}","teks":"satu kalimat, maksimal 70 huruf"}
  {"jenis":"angka","nilai":"120\xB0C","ket":"maksimal 40 huruf"}            hanya untuk angka yang disebut di dialog
  {"jenis":"daftar","judul":"maksimal 28 huruf","isi":["maksimal 28 huruf","...","..."]}      2 sampai 4 butir
  {"jenis":"banding","kiri":{"emoji":"\u{1F372}","label":"Panci biasa","nilai":"100\xB0C"},"kanan":{"emoji":"\u2668\uFE0F","label":"Presto","nilai":"120\xB0C"}}
  {"jenis":"alur","judul":"maksimal 28 huruf","isi":[{"emoji":"\u{1F4A7}","label":"Air"},{"emoji":"\u{1F525}","label":"Panas"},{"emoji":"\u{1F4A8}","label":"Uap"}]}      2 sampai 4 langkah
  Tiap kartu WAJIB diberi "latar": pemandangan di belakang kartu yang paling cocok dengan isi cerita saat itu, salah satu dari kota_malam | kota_pagi | alam | laut | angkasa | lab | tubuh | rumah. Contoh: {"jenis":"fakta","latar":"laut","emoji":"\u{1F40B}","teks":"..."}. Ganti latar kalau ceritanya pindah tempat atau suasana.
  Pilih emoji yang benar-benar menggambarkan isinya. Variasikan jenis kartu; baris pertama sebaiknya kartu "judul".
- "layar": true kalau layar dibesarkan dan pembawa acara mengecil ke bawah (dipakai saat menjelaskan detail yang ada di kartu); false kalau kembali ke studio (pembuka, reaksi, candaan, penutup). Sekitar 40 sampai 55 persen baris "layar": true, dalam 2 sampai 4 rangkaian berurutan.
- "ledakan": tulisan komik pendek (maksimal 10 huruf, misalnya "HAH?!", "BUKAN!", "NAH!") untuk 1 sampai 3 baris reaksi paling kuat, selain itu null. Hanya saat "layar": false.
- "dekat": true untuk 1 sampai 2 baris reaksi terkuat (kamera mendekat ke wajah pembicara), selain itu false. Hanya saat "layar": false.`;
async function buatDialog({ kunci: kunci2, model, ide, detik, nada, nama, status: status2, cadangan, jumlah = 2, naskah: naskah2 = "" }) {
  const kata = Math.round(detik * 2.3), nb = detik / 3.7, baris = `${Math.round(nb * 0.88)} sampai ${Math.round(nb * 1.12)}`, kartuN = `${Math.max(5, Math.round(detik / 9))} sampai ${Math.max(8, Math.round(detik / 6))}`;
  const ket = "Gemini sedang menulis dialog dan arahan adegan\u2026";
  status2 && status2(ket);
  tulis(`=== dialog ${detik} detik, nada ${nada}`);
  const h = await mintaJson({ kunci: kunci2, model, status: status2, ket, cadangan, bagian: [{ text: `TULIS DIALOG untuk video Reels edukasi berbahasa Indonesia, berformat acara TV: ${jumlah === 1 ? "satu pembawa acara kartun di studio bercerita langsung kepada penonton" : "dua pembawa acara kartun di studio membahas satu topik sambil saling menyahut"}.

TOPIK: ${ide}
PANJANG: sekitar ${kata} kata total (untuk ${detik} detik), ${baris} baris dialog.
GAYA BAHASA: ${NADA[nada] || NADA["Edukasi santai"]}.

${jumlah === 1 ? `PEMBAWA ACARA
- Hanya ada SATU pembawa: A = ${nama[0]}. Semua baris "siapa": "A". Ia bercerita seperti pembawa berita yang hangat dan ekspresif, sesekali melempar pertanyaan ke penonton lalu menjawabnya sendiri.

ATURAN NASKAH
- Baris pertama adalah pembuka yang menghentikan jempol (pertanyaan atau fakta mengejutkan), maksimal 12 kata.
- Tiap baris maksimal 16 kata, terdengar seperti orang bercerita sungguhan, bukan membaca.
- Urutan: pembuka, latar masalah, penjelasan langkah demi langkah, kenapa ini penting, lalu penutup.` : `PEMBAWA ACARA
- A = ${nama[0]}: penasaran, agak kocak, mewakili penonton. Bertanya, menebak (kadang salah), bereaksi.
- B = ${nama[1]}: yang paling paham. Menjelaskan dengan perumpamaan sehari-hari, sesekali menggoda A.

ATURAN DIALOG
- Baris pertama adalah pembuka yang menghentikan jempol (pertanyaan atau fakta mengejutkan), maksimal 12 kata.
- Tiap baris maksimal 16 kata, terdengar seperti orang ngobrol sungguhan, bukan membaca. Bergantian A dan B; boleh satu orang dua baris berturut-turut sesekali.
- Urutan: pembuka, A penasaran, B menjelaskan langkah demi langkah (A menyela dengan reaksi atau tebakan), kenapa ini penting, lalu penutup.`}
- Baris terakhir: ajakan singkat mengikuti akun, diucapkan dengan gaya mereka.
- Hanya fakta yang kamu yakin benar. Jangan mengarang angka, tahun, atau nama.
- Tulis untuk diucapkan: tanpa emoji, tanpa tanda kurung. Jangan menyebut nama lawan bicara di tiap baris.

${ARAHAN_BARIS.replace("JUMLAH_KARTU", kartuN)}

Jawab JSON: {"judul":"judul video maksimal 60 huruf","acara":"nama acara 2 kata, maksimal 18 huruf","baris":[{"siapa":"A","teks":"...","ekspresi":"kaget","gerak":"diam","tampil":null,"layar":false,"ledakan":null,"dekat":false}]}` }] });
  const br = (Array.isArray(h.baris) ? h.baris : []).filter((b) => b && b.teks);
  if (br.length < 4) throw new Error("Dialog dari Gemini kosong.");
  return {
    gaya: "dialog",
    solo: jumlah === 1,
    judul: String(h.judul || ide).slice(0, 80),
    acara: String(h.acara || "Tahu Gak Sih").slice(0, 22),
    pembawa: nama.map((n) => ({ nama: n })),
    adegan: br.map((b, i) => ({ id: "baris_" + (i + 1), siapa: jumlah !== 1 && b.siapa === "B" ? "B" : "A", narasi: String(b.teks).trim(), ekspresi: b.ekspresi, gerak: b.gerak, tampil: b.tampil && typeof b.tampil === "object" ? b.tampil : null, layar: !!b.layar, ledakan: b.ledakan || null, dekat: !!b.dekat }))
  };
}
async function kembangkanIde({ benih, status: status2 }) {
  const ket = "Mengembangkan ide\u2026";
  status2 && status2(ket);
  const result = await geminiRequest('titles', {
    maxTokens: 4096,
    prompt: `Pengguna menulis ide video yang sangat singkat: "${benih}".
Kembangkan menjadi 4 ide video Reels edukasi berbahasa Indonesia yang berbeda sudut pandangnya (misalnya: cara kerja, mitos vs fakta, sejarah singkat, kesalahan umum, perbandingan).
Tiap ide: "judul" berupa pertanyaan atau pernyataan yang bikin penasaran (maksimal 12 kata), dan "sudut" satu kalimat tentang apa saja yang akan dibahas (maksimal 22 kata).
Tetap pada topik pengguna. Hindari politik, agama, kesehatan serius, dan merek.
Jawab JSON: {"ide":[{"judul":"...","sudut":"..."}]}`
  });
  const h = bacaJson(result.text || '');
  const d = (Array.isArray(h.ide) ? h.ide : []).filter((x) => x && x.judul).map((x) => ({ judul: String(x.judul).slice(0, 120), sudut: String(x.sudut || "").slice(0, 200) }));
  if (!d.length) throw new Error("Gemini tidak memberi pengembangan ide.");
  return d.slice(0, 5);
}
async function dialogDariSuara({ kunci: kunci2, model, data, mime, detik, nama, status: status2, cadangan }) {
  const ket = "Gemini sedang mendengarkan rekaman dan menyusun adegan\u2026";
  status2 && status2(ket);
  tulis(`=== dialog dari rekaman ${detik.toFixed(1)} detik (${mime})`);
  const kartuN = `${Math.max(4, Math.round(detik / 9))} sampai ${Math.max(6, Math.round(detik / 6))}`;
  const h = await mintaJson({ kunci: kunci2, model, status: status2, ket, cadangan, bagian: [{ inlineData: { mimeType: mime, data } }, { text: `TRANSKRIP REKAMAN ini menjadi dialog untuk video berformat acara TV dengan dua pembawa acara kartun (A = ${nama[0]}, B = ${nama[1]}).

ATURAN TRANSKRIP
- Tulis PERSIS apa yang diucapkan, dalam bahasa aslinya. Jangan menambah, mengurangi, atau merapikan kata.
- Potong per kalimat atau per giliran bicara, maksimal 16 kata per baris. Semua ucapan harus masuk, urut, tanpa ada yang terlewat.
- "mulai" dan "selesai": detik (boleh desimal) sejak awal rekaman saat baris itu mulai dan selesai diucapkan. Panjang rekaman ${detik.toFixed(1)} detik.
- "pembicara": jumlah suara orang yang berbeda di rekaman, 1 atau 2 (kalau lebih dari dua, tulis 2).
- "siapa": kalau terdengar dua suara berbeda, suara yang bicara pertama = A dan yang kedua = B. Kalau hanya satu suara, SEMUA baris "siapa": "A".

${ARAHAN_BARIS.replace("JUMLAH_KARTU", kartuN)}

Jawab JSON: {"judul":"judul video maksimal 60 huruf","acara":"nama acara 2 kata, maksimal 18 huruf","pembicara":1,"baris":[{"siapa":"A","teks":"...","mulai":0.0,"selesai":2.4,"ekspresi":"kaget","gerak":"diam","tampil":null,"layar":false,"ledakan":null,"dekat":false}]}` }] });
  const br = (Array.isArray(h.baris) ? h.baris : []).filter((b) => b && b.teks && isFinite(+b.mulai)).sort((x, y) => x.mulai - y.mulai);
  if (br.length < 2) throw new Error("Gemini tidak berhasil mentranskrip rekaman.");
  const adegan = br.map((b, i) => {
    const t0 = i === 0 ? 0 : Math.max(0, Math.min(detik, +b.mulai)), t1 = i < br.length - 1 ? Math.max(t0 + 0.4, Math.min(detik, +br[i + 1].mulai)) : Math.max(t0 + 0.4, detik);
    const a = Math.max(0, Math.min(t1 - t0 - 0.1, +b.mulai - t0)), e = Math.max(a + 0.3, Math.min(t1 - t0, (isFinite(+b.selesai) ? +b.selesai : t1) - t0));
    return { id: "baris_" + (i + 1), siapa: b.siapa === "B" ? "B" : "A", narasi: String(b.teks).trim(), durasi: +(t1 - t0).toFixed(3), bicara: [+a.toFixed(3), +e.toFixed(3)], ekspresi: b.ekspresi, gerak: b.gerak, tampil: b.tampil && typeof b.tampil === "object" ? b.tampil : null, layar: !!b.layar, ledakan: b.ledakan || null, dekat: !!b.dekat };
  });
  tulis(`   ${adegan.length} baris, total ${adegan.reduce((x, y) => x + y.durasi, 0).toFixed(1)} detik`);
  const solo = +h.pembicara === 1 || adegan.every((a) => a.siapa === "A");
  if (solo) for (const a of adegan) a.siapa = "A";
  tulis(`   pembicara terdengar: ${h.pembicara}, tampil ${solo ? "1" : "2"} pembawa`);
  return { gaya: "dialog", solo, suaraSendiri: true, judul: String(h.judul || "Video dari rekaman").slice(0, 80), acara: String(h.acara || "Tahu Gak Sih").slice(0, 22), pembawa: nama.map((n) => ({ nama: n })), adegan };
}
var TEMA_CERITA = {
  sains: { nama: "Sains / What-if", aksen: "#4cc9f0", arah: "penjelasan sains atau pengandaian 'bagaimana jika', diceritakan lewat satu tokoh yang mengalaminya sendiri; rasa ingin tahu, lalu jawaban yang memuaskan" },
  sejarah: { nama: "Sejarah", aksen: "#d62839", arah: "kisah sejarah yang diceritakan runtut seperti dongeng, lewat seorang tokoh di zamannya; hangat, lalu megah di puncaknya" },
  misteri: { nama: "Misteri / Horor", aksen: "#9d4edd", arah: "misteri yang menegangkan; kalimat pendek, menahan jawaban, suasana gelap, diakhiri pertanyaan yang menggantung atau penjelasan mengejutkan" },
  drama: { nama: "Drama", aksen: "#ff006e", arah: "cerita penuh perasaan tentang seorang tokoh dan pilihannya; ada konflik, titik terendah, lalu penyelesaian" },
  lucu: { nama: "Lucu / Kartun", aksen: "#ffbe0b", arah: "cerita jenaka dengan kejadian konyol yang makin menjadi-jadi; ringan, banyak reaksi berlebihan" },
  bisnis: { nama: "Bisnis / Uang", aksen: "#2ec4b6", arah: "pelajaran soal uang atau usaha lewat kisah seorang tokoh; masalah nyata, kesalahan, lalu cara yang benar" }
};
var naskahSendiri = (n) => `NASKAH MILIK PENGGUNA (WAJIB dipakai kata demi kata, urut, tanpa menambah, mengurangi, atau mengganti kata; abaikan aturan PANJANG di bawah). Tugasmu hanya memecahnya menjadi adegan atau baris dan menyutradarainya. Kalau naskah sudah menandai siapa yang bicara, ikuti; tanda nama pembicara dan nomor adegan jangan dimasukkan ke teks yang diucapkan:
"""
${String(n).slice(0, 9e3)}
"""`;
async function buatCerita({ kunci: kunci2, model, ide, detik, nada, tema, nama, status: status2, cadangan, naskah: naskah2 = "" }) {
  const T = TEMA_CERITA[tema] || TEMA_CERITA.sains, n = Math.max(5, Math.round(detik / 5.5)), kata = Math.round(detik * 2.3);
  const ket = "Gemini sedang menulis cerita dan menyutradarai adegannya\u2026";
  status2 && status2(ket);
  tulis(`=== cerita ${detik} detik, tema ${tema}, nada ${nada}`);
  const h = await mintaJson({ kunci: kunci2, model, status: status2, ket, cadangan, bagian: [{ text: `TULIS CERITA untuk video animasi vertikal (Reels) berbahasa Indonesia, lalu sutradarai tiap adegannya. Narator bercerita, dan di layar tokoh kartun memerankan ceritanya di sebuah tempat.

${naskah2 ? naskahSendiri(naskah2) : "IDE: " + ide}
TEMA: ${T.nama}. Arah cerita: ${T.arah}.
GAYA BAHASA: ${NADA[nada] || NADA["Edukasi santai"]}.
PANJANG: sekitar ${kata} kata narasi (untuk ${detik} detik), dibagi ${Math.round(n * 0.9)} sampai ${Math.round(n * 1.1)} adegan.
TOKOH UTAMA bernama ${nama[0]}. Kalau perlu tokoh kedua, namanya ${nama[1]}.

ATURAN NARASI
- Adegan pertama adalah pembuka yang menghentikan jempol (pertanyaan atau kejadian mengejutkan), maksimal 14 kata.
- Tiap adegan 1 sampai 2 kalimat, 9 sampai 18 kata, dan menggambarkan SATU kejadian yang bisa diperankan tokoh.
- Ceritakan lewat tokoh utama: apa yang ia lihat, lakukan, dan rasakan. Bukan daftar fakta.
- Hanya fakta yang kamu yakin benar. Jangan mengarang angka, tahun, atau nama orang sungguhan.
- Adegan terakhir: penutup yang berkesan, lalu ajakan singkat mengikuti akun.
- Tulis untuk diucapkan: tanpa emoji, tanpa tanda kurung.

ARAHAN TIAP ADEGAN (semua wajib diisi)
- "lokasi": kota_malam | kota_pagi | alam | gurun | salju | hutan_malam | laut | angkasa | lab | tubuh | rumah. Pilih yang paling cocok dengan kejadiannya; jangan berganti lokasi tanpa alasan cerita, tapi jangan juga satu lokasi terus kalau ceritanya berpindah.
- "suasana": santai | tegang | misteri | ajaib | lucu | sedih | epik. Ini mengatur warna dan cahaya seluruh layar. Ubah mengikuti naik-turunnya cerita.
- "cuaca": cerah | kabut | hujan | salju | kunang | bintang_jatuh.
- "tokoh": {"aksi": diri | jalan | lari | tunjuk | sorak | lambai | pikir | takut | sedih | duduk | tidur | lompat | kaget | bicara, "ekspresi": senang | tertawa | kaget | bingung | serius | berpikir | gugup | semangat, "posisi": kiri | tengah | kanan, "jarak": dekat | sedang | jauh}. Aksi harus sesuai narasi adegan itu.
- "teman": tokoh kedua dengan bentuk yang sama seperti "tokoh", atau null. Pakai hanya kalau cerita memang menyebut orang kedua.
- "kerumunan": 0 sampai 6, jumlah orang kecil di latar. Pakai saat narasi menyebut banyak orang.
- "benda": 0 sampai 3 benda penting di adegan, tiap benda {"emoji": satu emoji, "posisi": kiri_atas | kanan_atas | tengah_atas | kiri | kanan | tanah_kiri | tanah_kanan, "gerak": apung | jatuh | muncul | putar | denyut}. Pilih emoji yang benar-benar benda dalam cerita (\u{1F525}, \u{1F4A1}, \u{1F4F1}, \u{1F570}\uFE0F, \u{1FA99}), bukan hiasan.
- "balon": isi balon pikiran atau ucapan tokoh, maksimal 16 huruf atau 1 sampai 2 emoji, atau null.
- "teks_layar": 1 sampai 3 kata kunci yang ditampilkan besar, maksimal 18 huruf, atau null. Pakai di 2 sampai 4 adegan terpenting saja.
- "kamera": diam | dorong | tarik | geser_kiri | geser_kanan | dekat | goyang | ikuti. "dorong" (mendekat pelan) untuk membangun ketegangan, "dekat" untuk emosi wajah, "goyang" untuk kejadian mengejutkan, "tarik" untuk memperlihatkan tempat, "ikuti" saat tokoh berjalan atau lari. Variasikan; jangan lebih dari dua adegan berturut-turut sama.
- "transisi": potong | pudar | sapu | kilat | zoom. Cara masuk ke adegan ini. "kilat" atau "zoom" untuk kejutan, "pudar" untuk pindah waktu atau tempat.

Jawab JSON: {"judul":"judul video maksimal 60 huruf","adegan":[{"narasi":"...","lokasi":"kota_malam","suasana":"misteri","cuaca":"kabut","tokoh":{"aksi":"jalan","ekspresi":"bingung","posisi":"tengah","jarak":"sedang"},"teman":null,"kerumunan":0,"benda":[{"emoji":"\u{1F3EE}","posisi":"kanan","gerak":"denyut"}],"balon":null,"teks_layar":null,"kamera":"ikuti","transisi":"pudar"}]}` }] });
  const ad = (Array.isArray(h.adegan) ? h.adegan : []).filter((a) => a && a.narasi);
  if (ad.length < 3) throw new Error("Cerita dari Gemini kosong.");
  return { gaya: "cerita", tema, aksen: T.aksen, judul: String(h.judul || ide).slice(0, 80), acara: T.nama, pembawa: nama.map((x) => ({ nama: x })), adegan: ad.map((a, i) => ({ ...a, id: "adegan_" + (i + 1), narasi: String(a.narasi).trim() })) };
}

// src/ide-tuyul.js
var ALL_IDEA_CATS = [
  { name: "Sejarah penemuan", icon: "\u{1F525}", format: "invent", style: "caveman", minutes: 8, narration: "santai", titles: [
    "Bagaimana Manusia Purba Menemukan Api?",
    "Bagaimana Manusia Pertama Kali Membuat Roti?",
    "Siapa yang Pertama Kali Membuat Sepatu?",
    "Bagaimana Manusia Menemukan Garam?",
    "Dari Mana Asal Mula Uang?",
    "Bagaimana Manusia Pertama Kali Membuat Rumah?",
    "Bagaimana Kaca Pertama Kali Ditemukan?",
    "Siapa yang Menemukan Sabun?",
    "Bagaimana Manusia Belajar Menulis?",
    "Bagaimana Manusia Purba Menghitung Waktu?"
  ] },
  { name: "Bagaimana jika", icon: "\u{1F914}", format: "whatif", style: "stickman", minutes: 5, narration: "pov", titles: [
    "Bagaimana Jika Kamu Tidak Tidur 7 Hari?",
    "Bagaimana Jika Internet Mati Seluruh Dunia?",
    "Bagaimana Jika Bumi Berhenti Berputar 1 Detik?",
    "Bagaimana Jika Kamu Hanya Minum Kopi Selama Sebulan?",
    "Bagaimana Jika Manusia Tidak Butuh Makan?",
    "Bagaimana Jika Bulan Tiba-tiba Hilang?",
    "Bagaimana Jika Kamu Jatuh ke Dalam Lubang Hitam?",
    "Bagaimana Jika Semua Serangga Punah?",
    "Bagaimana Jika Kamu Hidup Tanpa HP 30 Hari?",
    "Bagaimana Jika Gunung Berapi Terbesar Meletus Bersamaan?"
  ] },
  { name: "Hidup di zaman dulu", icon: "\u{1F3EF}", format: "life", style: "historymap", minutes: 8, narration: "pov", titles: [
    "Seperti Apa Hidup Jadi Prajurit Majapahit?",
    "Sehari Jadi Pedagang di Jalur Rempah",
    "Hidup Jadi Anak Sekolah Zaman Belanda",
    "Seperti Apa Hidup Jadi Bajak Laut?",
    "Sehari Jadi Prajurit Romawi",
    "Hidup Jadi Petani di Zaman Mataram Kuno",
    "Seperti Apa Hidup di Kota Batavia Tahun 1800-an?",
    "Sehari Jadi Samurai di Jepang Kuno",
    "Hidup Jadi Pembangun Piramida Mesir",
    "Seperti Apa Hidup Jadi Pelaut Bugis?"
  ] },
  { name: "Misteri belum terpecahkan", icon: "\u{1F575}\uFE0F", format: "mystery", style: "horror", minutes: 10, narration: "misteri", titles: [
    "Misteri Hilangnya Pesawat MH370",
    "Misteri Segitiga Bermuda: Fakta atau Mitos?",
    "Misteri Kota yang Hilang: Atlantis",
    "Misteri Gunung Padang",
    "Misteri Kapal Hantu Mary Celeste",
    "Misteri Garis Nazca di Peru",
    "Misteri Patung Raksasa Pulau Paskah",
    "Misteri Manuskrip Voynich yang Tak Bisa Dibaca",
    "Misteri Hilangnya Koloni Roanoke",
    "Misteri Suara Aneh dari Dasar Laut"
  ] },
  { name: "Top / ranking", icon: "\u{1F3C6}", format: "top", style: "spaceinfo", minutes: 5, narration: "cepat", titles: [
    "7 Hewan Paling Mematikan di Indonesia",
    "7 Tempat Paling Dingin di Bumi",
    "10 Penemuan yang Tidak Sengaja Mengubah Dunia",
    "7 Makanan Paling Mahal di Dunia",
    "7 Kebiasaan Kecil yang Merusak Otak",
    "10 Fakta Luar Angkasa yang Bikin Merinding",
    "7 Kota Paling Padat di Dunia",
    "7 Pohon Tertua yang Masih Hidup",
    "10 Hewan dengan Kemampuan Super",
    "7 Bangunan Paling Aneh di Dunia"
  ] },
  { name: "Cara kerja", icon: "\u2699\uFE0F", format: "howworks", style: "stickman", minutes: 5, narration: "santai", titles: [
    "Bagaimana Pesawat Bisa Terbang?",
    "Bagaimana Internet Sampai ke HP Kamu?",
    "Bagaimana Kulkas Bisa Dingin?",
    "Bagaimana Otak Menyimpan Ingatan?",
    "Bagaimana Gempa Bumi Terjadi?",
    "Bagaimana Kapal Besi Bisa Mengapung?",
    "Bagaimana Vaksin Bekerja di Tubuh?",
    "Bagaimana Tubuh Melawan Demam?",
    "Bagaimana Pelangi Terbentuk?",
    "Bagaimana GPS Tahu Lokasi Kamu?"
  ] },
  { name: "Fakta aneh", icon: "\u{1F92F}", format: "facts", style: "stickman", minutes: 5, narration: "cepat", titles: [
    "Hal Aneh yang Dilakukan Tubuhmu Setiap Hari",
    "Fakta Aneh tentang Tidur yang Jarang Diketahui",
    "Kenapa Kita Menguap Saat Melihat Orang Menguap?",
    "Kenapa Jari Keriput Setelah Lama di Air?",
    "Fakta Aneh tentang Kucing",
    "Kenapa Kita Lupa Mimpi Setelah Bangun?",
    "Kenapa Bawang Bikin Mata Perih?",
    "Fakta Aneh tentang Lautan Terdalam",
    "Kenapa Kita Merinding Saat Mendengar Lagu?",
    "Kenapa Waktu Terasa Cepat Saat Senang?"
  ] },
  { name: "Kronologi peristiwa", icon: "\u{1F4DC}", format: "chrono", style: "realdoc", minutes: 10, narration: "dokumenter", titles: [
    "Kronologi Letusan Krakatau 1883",
    "Kronologi Tsunami Aceh 2004",
    "Kronologi Tenggelamnya Kapal Titanic",
    "Kronologi Letusan Gunung Tambora 1815",
    "Kronologi Pendaratan Manusia di Bulan",
    "Kronologi Runtuhnya Kerajaan Majapahit",
    "Kronologi Perang Diponegoro",
    "Kronologi Pembangunan Candi Borobudur",
    "Kronologi Proklamasi Kemerdekaan Indonesia",
    "Kronologi Kebakaran Besar London 1666"
  ] },
  { name: "Cerita rakyat Nusantara", icon: "\u{1F33E}", format: "folk", style: "nusantara", minutes: 5, narration: "dongeng", titles: [
    "Legenda Malin Kundang",
    "Legenda Timun Mas",
    "Legenda Danau Toba",
    "Legenda Sangkuriang dan Tangkuban Perahu",
    "Legenda Roro Jonggrang dan Candi Prambanan",
    "Asal Usul Kota Surabaya",
    "Legenda Keong Mas",
    "Legenda Batu Menangis",
    "Asal Usul Danau Kelimutu",
    "Legenda Bawang Merah Bawang Putih"
  ] },
  { name: "Kisah tokoh & biografi", icon: "\u{1F464}", format: "bio", style: "animepaint", minutes: 10, narration: "inspiratif", titles: [
    "Perjalanan Hidup B.J. Habibie",
    "Kisah Cut Nyak Dhien Melawan Belanda",
    "Kisah Thomas Edison dan 1.000 Kali Gagal",
    "Perjalanan Hidup Ki Hajar Dewantara",
    "Kisah Marie Curie, Ilmuwan Pemberani",
    "Kisah Gajah Mada dan Sumpah Palapa",
    "Perjalanan Hidup R.A. Kartini",
    "Kisah Leonardo da Vinci, Si Jenius Serba Bisa",
    "Kisah Laksamana Cheng Ho Menjelajah Nusantara",
    "Kisah Alexander Graham Bell dan Telepon Pertama"
  ] },
  // Tambahan 4.9 (bukan dari ebook): drama 2 suara ala dracin, pola "dihina + rahasia + balas telak".
  // hidden: disembunyikan dari pilihan sampai fitur dracin selesai dikembangkan.
  { name: "Kisah nabi & rasul", icon: "\u{1F54C}", format: "islami", style: "islami3d", minutes: 8, narration: "tausiyah", titles: [
    "Kisah Nabi Yusuf: Dari Dasar Sumur ke Istana Mesir",
    "Kisah Nabi Nuh dan Kapal di Tengah Daratan",
    "Kisah Nabi Ibrahim dan Api yang Tidak Membakar",
    "Kisah Nabi Musa dan Laut yang Terbelah",
    "Kesabaran Nabi Ayub yang Luar Biasa",
    "Kisah Nabi Yunus di Dalam Perut Ikan",
    "Kerajaan Nabi Sulaiman dan Pasukan Semut",
    "Kisah Nabi Daud Mengalahkan Jalut",
    "Kisah Nabi Isa dan Mukjizatnya Menurut Al-Qur'an",
    "Perjalanan Hijrah Nabi Muhammad dari Makkah ke Madinah"
  ] },
  { name: "Sejarah & ilmuwan Islam", icon: "\u{1F4DC}", format: "story", style: "islamiflat", minutes: 8, narration: "dokumenter", titles: [
    "Al-Khawarizmi, Penemu Dasar Aljabar",
    "Ibnu Sina, Dokter yang Bukunya Dipakai Ratusan Tahun",
    "Baitul Hikmah, Perpustakaan Terbesar Zaman Keemasan",
    "Al-Jazari, Bapak Robotika dari Abad ke-12",
    "Kisah Wali Songo Menyebarkan Islam di Jawa",
    "Perjalanan Laksamana Cheng Ho ke Nusantara",
    "Ibnu Battuta, Pengembara yang Menjelajahi Dunia",
    "Muhammad Al-Fatih dan Takluknya Konstantinopel",
    "Shalahuddin Al-Ayyubi, Panglima yang Dihormati Lawan",
    "Kenapa Peradaban Islam Pernah Memimpin Dunia?"
  ] },
  { name: "Renungan & adab harian", icon: "\u{1F9D5}", format: "islami", style: "islamiface", minutes: 3, narration: "tausiyah", titles: [
    "5 Adab Kecil yang Bikin Rumah Terasa Tenang",
    "Kenapa Doa Ibu Begitu Istimewa?",
    "Saat Rezeki Terasa Sempit, Lakukan Ini",
    "Keutamaan Sholat Subuh yang Jarang Disadari",
    "Adab Bertetangga yang Mulai Dilupakan",
    "Cara Memaafkan Orang yang Pernah Menyakitimu",
    "Sedekah Kecil yang Pahalanya Terus Mengalir",
    "Menjaga Lisan di Zaman Media Sosial",
    "Ketika Hati Terasa Jauh dari Allah",
    "Bekal Menjadi Suami dan Istri yang Saling Menenangkan"
  ] },
  { name: "Mental kuat & stoik", icon: "\u{1F5FF}", format: "facts", style: "statue", minutes: 3, narration: "dokumenter", titles: [
    "7 Kebiasaan Stoik yang Membuatmu Tidak Mudah Goyah",
    "Berhenti Menyenangkan Semua Orang",
    "Cara Marcus Aurelius Menghadapi Hari Buruk",
    "Kenapa Orang Tenang Justru Paling Kuat?",
    "Hal yang Harus Kamu Lepaskan Sebelum Umur 30",
    "Mengapa Otakmu Selalu Memikirkan yang Buruk?",
    "Tanda Kamu Sebenarnya Sedang Bertumbuh",
    "Psikologi di Balik Orang yang Suka Merendahkan",
    "Cara Berhenti Overthinking Malam Hari",
    "Kesepian Bukan Musuhmu"
  ] },
  { name: "Horor cerita fiksi", icon: "\u{1F47B}", format: "horor", style: "horror", minutes: 8, narration: "misteri", titles: [
    "Penghuni Kamar Kos Nomor 13",
    "Malam Terakhir di Pabrik Gula Tua",
    "Suara dari Sumur Belakang Rumah Nenek",
    "KKN di Desa yang Tidak Ada di Peta",
    "Sopir Travel yang Mengantar Penumpang Tak Terlihat",
    "Jaga Malam di Rumah Sakit Lama",
    "Tamu yang Datang Setiap Malam Jumat",
    "Foto Keluarga yang Selalu Bertambah Orangnya",
    "Pendaki yang Pulang Tidak Sama Lagi",
    "Rumah Kontrakan Murah yang Ternyata Ada Syaratnya"
  ] },
  { name: "Drama buah & benda bicara", icon: "\u{1F353}", format: "sinetronlucu", style: "fruit", minutes: 1, narration: "lucu", titles: [
    "Mangga Ditinggal Nikah Pisang",
    "Stroberi Ketahuan Selingkuh di Pasar",
    "Durian Dihina karena Bau, Ternyata Paling Mahal",
    "Tomat dan Cabai Rebutan Tempat di Sambal",
    "Rice Cooker Curhat Tidak Pernah Dicuci",
    "Sandal Jepit Protes Selalu Ditinggal di Masjid",
    "Galon Kosong Dendam ke Penghuni Kos",
    "Colokan Listrik Lelah Dipakai Bareng Bareng",
    "Kulkas Kecewa Isinya Cuma Air",
    "HP Lowbat Merasa Tidak Dihargai"
  ] },
  { name: "Uang & jebakan digital", icon: "\u{1F4B3}", format: "howworks", style: "darktech", minutes: 5, narration: "cepat", titles: [
    "Modus Penipuan APK Undangan Nikah, Begini Cara Kerjanya",
    "Kenapa Pinjol Ilegal Bisa Tahu Semua Kontakmu?",
    "Skema Ponzi Dijelaskan dalam 5 Menit",
    "Kenapa Gaji Selalu Habis Sebelum Akhir Bulan?",
    "Inflasi Dijelaskan dengan Harga Nasi Padang",
    "Cara Kerja Judi Online Membuat Pemainnya Selalu Kalah",
    "Bagaimana Data Pribadimu Bisa Dijual?",
    "Trik Psikologi Diskon yang Membuatmu Belanja",
    "Kenapa Harga Rumah Terus Naik?",
    "Tanda Investasi Bodong yang Wajib Kamu Hafal"
  ] },
  { name: "Teman tidur & cerita tenang", icon: "\u{1F327}\uFE0F", format: "tenang", style: "cozynight", minutes: 15, narration: "dongeng", titles: [
    "Hujan Malam di Desa Kakek",
    "Kisah Penjaga Mercusuar yang Kesepian",
    "Perjalanan Kereta Malam Melintasi Pegunungan",
    "Kedai Teh Kecil di Ujung Hutan",
    "Kucing Tua dan Lampu Teras",
    "Nelayan dan Bintang yang Jatuh",
    "Sehari di Perpustakaan yang Sunyi",
    "Kebun Teh Saat Kabut Turun",
    "Rumah Kayu di Tepi Danau",
    "Cerita Panjang tentang Laut yang Tenang"
  ] },
  { name: "Indonesia tempo dulu", icon: "\u{1F39E}\uFE0F", format: "life", style: "vintagefoto", minutes: 8, narration: "dokumenter", titles: [
    "Seperti Apa Jakarta Saat Masih Bernama Batavia?",
    "Sekolah Zaman Belanda Itu Seperti Apa?",
    "Hidup di Kampung Tahun 1950-an",
    "Sejarah Trem yang Pernah Melintasi Jakarta",
    "Pasar Malam Zaman Dulu",
    "Bioskop Pertama di Hindia Belanda",
    "Cerita Pedagang Jamu Keliling Tempo Dulu",
    "Kehidupan di Perkebunan Teh Zaman Kolonial",
    "Asal Usul Becak di Indonesia",
    "Harga Barang Tahun 1970-an yang Bikin Kaget"
  ] },
  { hidden: true, name: "Drama viral ala dracin (2 suara)", icon: "\u{1F494}", format: "drakor", style: "drakor", minutes: 3, narration: "drama", titles: [
    "Suamiku yang Dihina Keluargaku Ternyata Pemilik Perusahaan",
    "Ditampar di Lobi Kantor, Besoknya Dia Datang Sebagai Istri Bos",
    "Mantanku Meninggalkanku Karena Miskin, 5 Tahun Kemudian Dia Melamar Kerja di Kantorku",
    "Ibu Mertua Mengusirku Saat Hujan, Tanpa Tahu Siapa Ayahku",
    "Dia Pura-pura Jadi Driver Ojol untuk Tahu Siapa yang Tulus Mencintainya",
    "Calon Suamiku Kabur di Hari Pernikahan, Tamu Asing Itu yang Menggantikannya",
    "Kakakku Merebut Tunanganku, Tapi Aku yang Tertawa Terakhir",
    "Dipermalukan di Reuni Karena Datang Naik Motor, Pulangnya Dijemput Mobil Mewah",
    "Aku Menikah Kontrak 1 Tahun, Tapi Dia Menangis Saat Aku Pergi",
    "Gadis Penjual Kopi yang Menolak Cek Satu Miliar dari Ibu Pacarnya",
    "Aku Menikahi Pria Lumpuh Demi Utang Ayah, Ternyata Dia Bisa Berjalan",
    "Cinta Pertamaku Kembali Sebagai Dokter yang Menangani Ibuku",
    "Pacarku Selingkuh dengan Sahabatku, Aku Datang ke Pernikahan Mereka Membawa Kejutan",
    "Anak yang Dititipkan ke Panti Asuhan Kini Membeli Rumah Keluarganya",
    "Satpam yang Selalu Kutraktir Kopi Ternyata Pewaris Gedung Ini"
  ] }
];
var IDEA_CATS = ALL_IDEA_CATS.filter((c) => !c.hidden);

// src/contoh.js
var PILIHAN = [
  ["rambut", "Rambut / penutup kepala", [["pendek", "Pendek"], ["belah", "Belah samping"], ["jabrik", "Jabrik"], ["keriting", "Keriting"], ["botak", "Botak"], ["peci", "Peci"], ["topi", "Topi"], ["bob", "Bob sebahu"], ["panjang", "Panjang"], ["kuncir", "Kuncir"], ["cepol", "Cepol"], ["hijab", "Hijab"]], "gambar"],
  ["warnaRambut", "Warna rambut / hijab", [["#22242c", "Hitam"], ["#5b2e1d", "Cokelat"], ["#b5762a", "Pirang"], ["#8d8f94", "Abu-abu"], ["#f5efe2", "Putih gading"], ["#d94f6b", "Merah muda"], ["#7a1f33", "Marun"], ["#2f6bff", "Biru"], ["#1f3a6b", "Biru dongker"], ["#3f8f6b", "Hijau"], ["#6b4fd9", "Ungu"]], "warna"],
  ["kulit", "Warna kulit", [["#f6c9a4", "Terang"], ["#e8b88f", "Sawo matang"], ["#c48a5e", "Cokelat"], ["#8d5a3b", "Gelap"]], "warna"],
  ["alis", "Alis", [["tipis", "Tipis"], ["sedang", "Sedang"], ["tebal", "Tebal"]], "gambar"],
  ["baju", "Pakaian", [["jas", "Kemeja + dasi"], ["blazer", "Blazer"], ["kemeja", "Kemeja"], ["batik", "Batik"], ["koko", "Baju koko"], ["hoodie", "Hoodie"], ["kaos", "Kaos"]], "gambar"],
  ["warnaBaju", "Warna pakaian", [["#1fa7a0", "Tosca"], ["#f2853d", "Oranye"], ["#e23d4f", "Merah"], ["#2f6bff", "Biru"], ["#6b4fd9", "Ungu"], ["#2c2f3a", "Hitam"], ["#e0a91f", "Kuning"], ["#3f8f6b", "Hijau"], ["#d94f8a", "Merah muda"], ["#f5efe2", "Putih gading"], ["#7a4a2c", "Cokelat"], ["#1f3a6b", "Biru dongker"]], "warna"],
  ["kacamata", "Kacamata", [["", "Tanpa"], ["ya", "Pakai"]], "gambar"]
];
var k = (nama, jk, rambut, warnaRambut, kulit, alis, baju, warnaBaju, kacamata = "") => ({ nama, jk, rambut, warnaRambut, kulit, alis, baju, warnaBaju, kacamata });
var PRESET = [
  k("Raka", "pria", "pendek", "#22242c", "#e8b88f", "sedang", "jas", "#1fa7a0"),
  k("Bima", "pria", "belah", "#22242c", "#c48a5e", "tebal", "batik", "#7a4a2c"),
  k("Dimas", "pria", "jabrik", "#5b2e1d", "#f6c9a4", "sedang", "hoodie", "#6b4fd9"),
  k("Yoga", "pria", "keriting", "#22242c", "#8d5a3b", "tebal", "kaos", "#e0a91f"),
  k("Fajar", "pria", "peci", "#22242c", "#e8b88f", "sedang", "koko", "#f5efe2"),
  k("Ujang", "pria", "topi", "#22242c", "#c48a5e", "sedang", "kaos", "#e23d4f"),
  k("Pak Budi", "pria", "botak", "#8d8f94", "#e8b88f", "tebal", "kemeja", "#2f6bff", "ya"),
  k("Sinta", "wanita", "bob", "#5b2e1d", "#f6c9a4", "sedang", "blazer", "#f2853d"),
  k("Aisyah", "wanita", "hijab", "#7a1f33", "#f6c9a4", "tipis", "blazer", "#d94f8a"),
  k("Laras", "wanita", "panjang", "#22242c", "#e8b88f", "tipis", "batik", "#1f3a6b"),
  k("Dewi", "wanita", "kuncir", "#22242c", "#c48a5e", "sedang", "hoodie", "#1fa7a0"),
  k("Nisa", "wanita", "hijab", "#1f3a6b", "#e8b88f", "sedang", "kemeja", "#3f8f6b", "ya"),
  k("Mei", "wanita", "cepol", "#22242c", "#f6c9a4", "tipis", "kaos", "#d94f8a"),
  k("Bu Rina", "wanita", "bob", "#8d8f94", "#e8b88f", "sedang", "kemeja", "#6b4fd9", "ya")
];
var KET_TEMA = {
  sains: ["Sains / What-if", "Penjelasan sains dan pengandaian 'bagaimana jika'."],
  sejarah: ["Sejarah", "Kisah masa lalu yang diceritakan seperti dongeng."],
  misteri: ["Misteri / Horor", "Gelap, tegang, jawaban ditahan sampai akhir."],
  drama: ["Drama", "Cerita penuh perasaan tentang tokoh dan pilihannya."],
  lucu: ["Lucu / Kartun", "Kejadian konyol yang makin menjadi-jadi."],
  bisnis: ["Bisnis / Uang", "Pelajaran uang dan usaha lewat kisah tokoh."]
};
var KET_STUDIO = {
  berita_malam: ["Berita malam", "Meja siaran, jendela kota malam."],
  berita_pagi: ["Berita pagi", "Meja siaran, kota saat matahari terbit."],
  podcast: ["Podcast hangat", "Dinding bata, lampu neon, suasana santai."],
  lab: ["Lab sains", "Laboratorium dengan molekul melayang."],
  angkasa: ["Luar angkasa", "Kabin pesawat dengan jendela ke galaksi."],
  kelas: ["Ruang kelas", "Papan tulis dan rak buku."]
};
var CONTOH_TEMA = {
  sains: { lokasi: "lab", suasana: "ajaib", cuaca: "cerah", emoji: "\u{1F52C}", kata: "Kenapa bisa?", aksi: "pikir", eks: "bingung", lok2: "angkasa" },
  sejarah: { lokasi: "gurun", suasana: "epik", cuaca: "cerah", emoji: "\u{1F3DB}\uFE0F", kata: "Tahun 1293", aksi: "tunjuk", eks: "serius", lok2: "alam" },
  misteri: { lokasi: "hutan_malam", suasana: "misteri", cuaca: "kunang", emoji: "\u{1F47B}", kata: "Siapa itu?", aksi: "takut", eks: "gugup", lok2: "kota_malam" },
  drama: { lokasi: "kota_malam", suasana: "sedih", cuaca: "hujan", emoji: "\u{1F494}", kata: "Terlambat", aksi: "sedih", eks: "serius", lok2: "rumah" },
  lucu: { lokasi: "alam", suasana: "lucu", cuaca: "cerah", emoji: "\u{1F923}", kata: "Waduh!", aksi: "lompat", eks: "tertawa", lok2: "kota_pagi" },
  bisnis: { lokasi: "kota_pagi", suasana: "santai", cuaca: "cerah", emoji: "\u{1F4B0}", kata: "Modal 0", aksi: "sorak", eks: "semangat", lok2: "rumah" }
};
function specContoh({ gaya, tema, studio, jumlah, pembawa, aksen, acara }) {
  const n = pembawa.map((p) => p.nama);
  if (gaya === "dialog") {
    const solo = String(jumlah) === "1";
    return { gaya: "dialog", contoh: true, judul: "Contoh tampilan", acara: "Tuyul Gerak", studio, solo, pembawa, subtitle: true, adegan: [
      { siapa: "A", narasi: `Halo, saya ${n[0]}. Begini tampilan studionya.`, ekspresi: "senang", gerak: "jelaskan", durasi: 3 },
      { siapa: solo ? "A" : "B", narasi: solo ? "Tulis idemu di atas, lalu klik Lanjut." : `Dan saya ${n[1]}. Tulis idemu, lalu klik Lanjut.`, ekspresi: "semangat", gerak: "jelaskan", durasi: 3 }
    ] };
  }
  const C = CONTOH_TEMA[tema] || CONTOH_TEMA.sains;
  return { gaya: "cerita", contoh: true, tema, aksen: aksen || "#ffd23f", acara: acara || "", judul: "Contoh tampilan", pembawa, subtitle: true, adegan: [
    { narasi: `Ini contoh tampilan. ${n[0]} akan memerankan ceritamu.`, lokasi: C.lokasi, suasana: C.suasana, cuaca: C.cuaca, tokoh: { aksi: C.aksi, ekspresi: C.eks, posisi: "tengah", jarak: "sedang" }, benda: [{ emoji: C.emoji, posisi: "kanan_atas", gerak: "apung" }], teks_layar: C.kata, kamera: "dorong", transisi: "potong", durasi: 3 },
    { narasi: `Kalau perlu, ${n[1]} ikut muncul sebagai tokoh kedua.`, lokasi: C.lok2, suasana: "santai", cuaca: "cerah", tokoh: { aksi: "lambai", ekspresi: "senang", posisi: "kiri", jarak: "sedang" }, teman: { aksi: "bicara", ekspresi: "senang", posisi: "kanan", jarak: "sedang" }, kamera: "geser_kanan", transisi: "sapu", durasi: 3 }
  ] };
}

// src/render.js
import { rawGemini, getCanvasStatus, openCanvas, setCanvasUrl, setCanvasOverride, currentCanvasUrl, CANVAS_URL_SUGIH } from "../lib/canvas.js";
pakaiCanvas(rawGemini);
var simpanChrome = { baca: (k2) => LocalFiles.get(k2) };
async function siapkanTuyul() {
  const conf = await simpanChrome.baca("tk2_remote_config");
  if (conf && conf.data) setCanvasUrl(conf.data.canvasUrl);
  {
    const v = await simpanChrome.baca("tk2_canvas_override");
    $("linkCanvas").value = v == null ? CANVAS_URL_SUGIH : v;
  }
  return true;
}
async function cekCanvas() {
  const p = $("bukaAtur");
  const status = await getCanvasStatus();
  p.dataset.state = status.open ? "ok" : status.connected ? "warn" : "off";
  p.textContent = status.open ? "\u25CF Canvas sudah terbuka" : status.connected ? "\u25CF Canvas belum terbuka" : "\u25CF Chrome belum terhubung";
  p.title = status.open ? "Tab Canvas akan dipakai kembali." : "Klik untuk membuka Canvas di latar belakang.";
  return status.open;
}
var W = 1080;
var H = 1920;
var SW = 1080;
var SH = 1920;
var RASIO = { "9:16": [1080, 1920], "16:9": [1920, 1080], "1:1": [1080, 1080] };
var kAdegan = document.createElement("canvas");
function aturUkuran() {
  [W, H] = RASIO[document.getElementById("rasio").value] || RASIO["9:16"];
  if (layar.width !== W || layar.height !== H) {
    layar.width = W;
    layar.height = H;
  }
  svgLama = "";
}
var $ = (id) => document.getElementById(id);
var layar = $("layar");
var ctx = layar.getContext("2d");
var win = null;
var cssFont = "";
var batal = false;
var sibuk = false;
var fmt = (n, d = 2) => n.toFixed(d).replace(".", ",");
function status(teks, galat = false) {
  const s = $("status");
  s.textContent = teks;
  s.classList.toggle("galat", galat);
}
async function siapkanFont() {
  const css = await (await fetch("fonts/fonts.css")).text();
  const bagian = css.split(/url\(["']?([^"')]+)["']?\)/);
  for (let i = 1; i < bagian.length; i += 2) {
    const blob = await (await fetch("fonts/" + bagian[i])).blob();
    bagian[i] = "url(" + await new Promise((ok) => {
      const r = new FileReader();
      r.onload = () => ok(r.result);
      r.readAsDataURL(blob);
    }) + ")";
  }
  cssFont = bagian.join("");
}
async function muatAdegan(a) {
  $("panggung").innerHTML = "";
  win = null;
  {
    const sp = specKini || contohKini();
    sp.rasio = $("rasio").value;
    window.__SPEC = sp;
  }
  const f = document.createElement("iframe");
  f.src = `scene.html?js=${encodeURIComponent(a.js)}&id=${encodeURIComponent(a.id)}`;
  $("panggung").appendChild(f);
  const mulai2 = performance.now();
  for (; ; ) {
    const w = f.contentWindow;
    if (w && w.sceneError) throw new Error(w.sceneError);
    if (w && w.ready === true) {
      win = w;
      break;
    }
    if (performance.now() - mulai2 > 6e4) throw new Error("Adegan tidak selesai dimuat dalam 60 detik.");
    await new Promise((r) => setTimeout(r, 100));
  }
  await win.document.fonts.ready;
  [SW, SH] = win.UKURAN || [1080, 1920];
  kAdegan.width = SW;
  kAdegan.height = SH;
  aturUkuran();
  return win;
}
var escXml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
var cssAdegan = "";
var svgLama = "";
var gambarLama = null;
function bacaCss(doc) {
  let css = "";
  for (const s of doc.querySelectorAll("style")) css += s.textContent + "\n";
  cssAdegan = cssFont + css + "\nhtml,body{background:transparent !important}";
}
function svgLapisan(doc) {
  const asli = doc.body, salin2 = asli.cloneNode(true);
  const ka = asli.querySelectorAll("canvas"), ks = salin2.querySelectorAll("canvas");
  ks.forEach((k2, i) => {
    if (k2.id === "out" || k2.id === "gl") {
      k2.remove();
      return;
    }
    if (getComputedStyle(ka[i]).display === "none") {
      k2.remove();
      return;
    }
    const im = doc.createElement("img");
    im.src = ka[i].toDataURL();
    for (const at of k2.attributes) if (at.name !== "width" && at.name !== "height") im.setAttribute(at.name, at.value);
    im.width = ka[i].width;
    im.height = ka[i].height;
    k2.replaceWith(im);
  });
  salin2.querySelectorAll("script").forEach((s) => s.remove());
  const badan = new XMLSerializer().serializeToString(salin2);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SW}" height="${SH}"><foreignObject x="0" y="0" width="${SW}" height="${SH}"><html xmlns="http://www.w3.org/1999/xhtml"><head><style>${escXml(cssAdegan)}</style></head>${badan}</html></foreignObject></svg>`;
}
async function gambarFrame(t, fps) {
  await win.renderFrame(t, fps);
  const doc = win.document, out = doc.getElementById("out"), langsung = SW === W && SH === H, c = langsung ? ctx : kAdegan.getContext("2d");
  const filter = win.getComputedStyle(out).filter;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalAlpha = 1;
  c.fillStyle = win.getComputedStyle(doc.body).backgroundColor || "#000";
  c.fillRect(0, 0, SW, SH);
  c.filter = filter && filter !== "none" ? filter : "none";
  c.drawImage(out, 0, 0, SW, SH);
  c.filter = "none";
  const svg = svgLapisan(doc);
  if (svg !== svgLama) {
    const im = new Image();
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    await im.decode();
    svgLama = svg;
    gambarLama = im;
  }
  c.drawImage(gambarLama, 0, 0, SW, SH);
  if (!langsung) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    const kb = Math.max(W / SW, H / SH) * 1.08, kk = Math.min(W / SW, H / SH);
    ctx.filter = "blur(36px) brightness(.5)";
    ctx.drawImage(kAdegan, (W - SW * kb) / 2, (H - SH * kb) / 2, SW * kb, SH * kb);
    ctx.filter = "none";
    ctx.drawImage(kAdegan, (W - SW * kk) / 2, (H - SH * kk) / 2, SW * kk, SH * kk);
  }
  gambarWatermark();
}
function gambarWatermark() {
  const el = $("wmTeks"), teks = el ? el.value.trim() : "";
  if (!teks) return;
  const uk = Math.round(Math.min(W, H) * (+$("wmUkuran").value || 4) / 100), [px, py] = ($("wmPos").value || "2,2").split(",").map(Number), m = Math.round(Math.min(W, H) * 0.045);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = (+$("wmAlfa").value || 70) / 100;
  ctx.font = `800 ${uk}px Inter, system-ui, sans-serif`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  const lw = ctx.measureText(teks).width, bw = lw + uk * 0.9, bh = uk * 1.7, x = px === 0 ? m : px === 1 ? (W - bw) / 2 : W - m - bw, y = py === 0 ? m * 1.6 : py === 1 ? (H - bh) / 2 : H - m * 1.6 - bh;
  if ($("wmLatar").checked) {
    ctx.fillStyle = "rgba(0,0,0,.45)";
    ctx.beginPath();
    ctx.roundRect(x, y, bw, bh, bh / 2);
    ctx.fill();
  }
  ctx.fillStyle = $("wmWarna").value || "#ffffff";
  ctx.fillText(teks, x + uk * 0.45, y + bh / 2 + uk * 0.04);
  ctx.restore();
}
async function pilihCodec(fps, bitrate) {
  const calon = [["avc1.64002A", "avc"], ["avc1.640033", "avc"], ["avc1.4D402A", "avc"], ["vp09.00.40.08", "vp9"]];
  for (const [codec, mux] of calon) {
    const cfg = { codec, width: W, height: H, bitrate, framerate: fps };
    if (mux === "avc") cfg.avc = { format: "avc" };
    try {
      if ((await VideoEncoder.isConfigSupported(cfg)).supported) return { cfg, mux };
    } catch (e) {
    }
  }
  throw new Error("Browser ini tidak punya encoder video yang cocok (H.264 atau VP9).");
}
async function pilihAudio() {
  for (const [codec, mux] of [["mp4a.40.2", "aac"], ["opus", "opus"]]) {
    const cfg = { codec, sampleRate: 48e3, numberOfChannels: 1, bitrate: 128e3 };
    try {
      if ((await AudioEncoder.isConfigSupported(cfg)).supported) return { cfg, mux };
    } catch (e) {
    }
  }
  return null;
}
async function renderMp4(durasi, fps, padaMaju, audio) {
  const n = Math.round(durasi * fps), bitrate = 6e6;
  const { cfg, mux } = await pilihCodec(fps, bitrate);
  const au = audio && "AudioEncoder" in window ? await pilihAudio() : null;
  const muxer = new Muxer({ target: new ArrayBufferTarget(), video: { codec: mux, width: W, height: H, frameRate: fps }, ...au ? { audio: { codec: au.mux, numberOfChannels: 1, sampleRate: 48e3 } } : {}, fastStart: "in-memory" });
  let galat = null;
  const enc = new VideoEncoder({ output: (chunk, meta) => muxer.addVideoChunk(chunk, meta), error: (e) => {
    galat = e;
  } });
  enc.configure(cfg);
  const t0 = performance.now();
  for (let i = 0; i < n; i++) {
    if (batal) {
      enc.close();
      return null;
    }
    if (galat) throw galat;
    await gambarFrame(i / fps, fps);
    const vf = new VideoFrame(layar, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) });
    enc.encode(vf, { keyFrame: i % (fps * 2) === 0 });
    vf.close();
    while (enc.encodeQueueSize > 4) await new Promise((r) => enc.addEventListener("dequeue", r, { once: true }));
    padaMaju(i + 1, n, performance.now() - t0);
  }
  await enc.flush();
  enc.close();
  if (galat) throw galat;
  if (au) {
    const ae = new AudioEncoder({ output: (c, m) => muxer.addAudioChunk(c, m), error: (e) => {
      galat = e;
    } });
    ae.configure(au.cfg);
    const N = Math.round(durasi * 48e3), r = audio.laju / 48e3, src = audio.pcm, blok = 48e3;
    for (let o = 0; o < N; o += blok) {
      const m = Math.min(blok, N - o), buf = new Float32Array(m);
      for (let i = 0; i < m; i++) {
        const x = (o + i) * r, a = Math.floor(x);
        buf[i] = a + 1 < src.length ? src[a] + (src[a + 1] - src[a]) * (x - a) : 0;
      }
      const ad = new AudioData({ format: "f32-planar", sampleRate: 48e3, numberOfFrames: m, numberOfChannels: 1, timestamp: Math.round(o / 48e3 * 1e6), data: buf });
      ae.encode(ad);
      ad.close();
    }
    await ae.flush();
    ae.close();
    if (galat) throw galat;
  }
  muxer.finalize();
  return { blob: new Blob([muxer.target.buffer], { type: "video/mp4" }), codec: cfg.codec, frame: n, ms: performance.now() - t0, suara: au ? au.mux : "" };
}
var simpan = { baca: (k2, d = "") => {
  try {
    return localStorage.getItem("sugih." + k2) ?? d;
  } catch (e) {
    return d;
  }
}, tulis: (k2, v) => {
  try {
    localStorage.setItem("sugih." + k2, v);
  } catch (e) {
  }
} };
var specKini = null;
var KIT = { js: "kit", id: "", nama: "Adegan buatan Gemini" };
var adeganKini = () => $("adegan").value === "kit" || !DAFTAR[$("adegan").value] ? { ...KIT, js: "kitdlg" } : DAFTAR[$("adegan").value];
function kunci(aktif) {
  for (const id of ["render", "adegan", "geser", "buat", "cekKunci", "gaya", "suaraBtn", "suara", "acak", "buatNaskah", "buatVideo", "lama", "nada", "suaraFile", "subtitle", "suara2", "kembang", "dariSuara", "studio", "jumlah", "tema", "kategori", "rasio", "pakaiNaskah", "modeSuara"]) $(id).disabled = !aktif;
  if (aktif) sinkronKartu();
}
async function gantiAdegan() {
  const a = adeganKini();
  sibuk = true;
  kunci(false);
  $("hasil").hidden = true;
  status(`Memuat adegan "${a.nama}"\u2026`);
  let ok = false;
  try {
    await muatAdegan(a);
    bacaCss(win.document);
    svgLama = "";
    const d = Number(win.DUR) || 10;
    $("durasi").value = d.toFixed(1);
    $("geser").max = d;
    $("geser").value = Math.min(1, d / 2);
    await pratinjau();
    status(`Pratinjau siap (${fmt(d, 1)} detik). Geser penggeser di bawah gambar untuk melihat tiap bagian.`);
    ok = true;
  } catch (e) {
    status("Adegan gagal dimuat: " + (e.message || e), true);
    tulis("adegan gagal: " + (e.message || e));
  }
  sibuk = false;
  kunci(true);
  $("render").disabled = !ok;
  return ok;
}
var antre = false;
async function pratinjau() {
  if (!win) return;
  if (antre) return;
  antre = true;
  const t = Number($("geser").value);
  $("detik").textContent = fmt(t) + " dtk";
  try {
    await gambarFrame(t, Number($("fps").value) || 30);
  } finally {
    antre = false;
  }
  if (Number($("geser").value) !== t) pratinjau();
}
async function mulaiRender() {
  if (sibuk || !win) return;
  sibuk = true;
  batal = false;
  const durasi = Math.max(0.2, Number($("durasi").value) || 10), fps = Number($("fps").value) || 30;
  kunci(false);
  $("batal").hidden = false;
  $("maju").hidden = false;
  $("maju").value = 0;
  $("hasil").hidden = true;
  try {
    const h = await renderMp4(durasi, fps, (i, n, ms) => {
      $("maju").value = i / n;
      const sisa = ms / i * (n - i) / 1e3;
      status(`Merender frame ${i} dari ${n}\u2026
Sisa waktu kira-kira ${sisa < 90 ? Math.ceil(sisa) + " detik" : Math.ceil(sisa / 60) + " menit"}.`);
    }, $("adegan").value === "kit" && audioKini && audioKini.spec === specKini ? audioKini : null);
    if (!h) status("Render dibatalkan.");
    else {
      const url2 = URL.createObjectURL(h.blob), a = adeganKini();
      $("video").src = url2;
      $("unduh").href = url2;
      $("unduh").download = `studio-sugih_${a.js}${a.id ? "_" + a.id : ""}.mp4`;
      $("hasil").hidden = false;
      status(`Selesai: ${h.frame} frame dalam ${fmt(h.ms / 1e3, 1)} detik (${fmt(h.blob.size / 1e6, 1)} MB, ${h.codec.startsWith("avc") ? "H.264" : "VP9"}, ${h.suara ? "dengan suara" : "tanpa suara"}).`);
      window.__hasil = { ukuran: h.blob.size, codec: h.codec, frame: h.frame, ms: Math.round(h.ms), suara: h.suara };
      window.__blob = h.blob;
    }
  } catch (e) {
    status("Render gagal: " + (e.message || e), true);
    window.__hasil = { galat: String(e.message || e) };
  }
  kunci(true);
  $("batal").hidden = true;
  $("maju").hidden = true;
  sibuk = false;
}
async function snap(t, lebar = W) {
  while (antre) await new Promise((r) => setTimeout(r, 50));
  antre = true;
  try {
    await gambarFrame(t, 30);
  } finally {
    antre = false;
  }
  if (lebar === W) return layar.toDataURL("image/jpeg", 0.9);
  const k2 = document.createElement("canvas");
  k2.width = lebar;
  k2.height = Math.round(lebar * H / W);
  k2.getContext("2d").drawImage(layar, 0, 0, k2.width, k2.height);
  return k2.toDataURL("image/jpeg", 0.82);
}
window.__snap = (t) => snap(t);
function isiModel(m) {
  const sel = $("model");
  sel.innerHTML = "";
  for (const n of m) {
    const o = document.createElement("option");
    o.value = o.textContent = n;
    sel.appendChild(o);
  }
  const pilih = simpan.baca("model3");
  sel.value = m.includes(pilih) ? pilih : m[0];
}
async function cekKunci() {
  const k2 = $("kunci").value.trim();
  if (!k2) {
    isiModel(await daftarModel(""));
    const ok = await cekCanvas();
    $("ketKunci").textContent = ok ? "Gemini dipakai lewat tab Canvas Tuyul. Tidak perlu API key." : "Tab Canvas belum siap. Klik tombol Canvas di kanan atas, tunggu tampil, lalu coba lagi.";
    return true;
  }
  $("ketKunci").textContent = "Mengecek kunci\u2026";
  try {
    const m = await daftarModel(k2);
    if (!m.length) throw new Error("Kunci valid, tapi tidak ada model Gemini yang bisa dipakai.");
    simpan.tulis("kunci", k2);
    const lama = simpan.baca("model"), sel = $("model");
    sel.innerHTML = "";
    for (const n of m) {
      const o = document.createElement("option");
      o.value = o.textContent = n;
      sel.appendChild(o);
    }
    const pilih = simpan.baca("model3");
    sel.value = m.includes(pilih) ? pilih : m[0];
    $("ketKunci").textContent = `Kunci tersambung. ${m.length} model tersedia.`;
    return true;
  } catch (e) {
    $("ketKunci").textContent = e.message || String(e);
    return false;
  }
}
function tampilSpec(spec) {
  specKini = spec;
  simpan.tulis("spec", JSON.stringify(spec));
  if (!$("adegan").querySelector('option[value="kit"]')) {
    const o = document.createElement("option");
    o.value = "kit";
    o.textContent = "\u2728 " + KIT.nama;
    $("adegan").prepend(o);
  }
  $("adegan").value = "kit";
}
async function buatAdegan() {
  if (sibuk) return;
  const k2 = $("kunci").value.trim(), naskah2 = $("naskah").value.trim();
  if (!k2 || !$("model").value) {
    if (!await cekKunci()) {
      $("atur").open = true;
      status("API key Gemini belum tersambung. Isi di bagian Pengaturan.", true);
      return;
    }
  }
  if (naskah2.length < 40) {
    status("Naskahnya masih kosong atau terlalu pendek.", true);
    return;
  }
  const model = $("model").value, st = (s) => status(s);
  const cadangan = [...$("model").options].map((o) => o.value).filter((m) => /flash/.test(m)).slice(0, 5);
  simpan.tulis("naskah", naskah2);
  $("masalah").textContent = "";
  kunci(false);
  $("buat").textContent = "Menggambar\u2026";
  const specLama = specKini;
  try {
    tulis("=== buat adegan, model " + model);
    const gaya = $("gaya").value, tiga = gaya === "3d", G = GAYA2D[gaya] || GAYA2D["Vektor malam"];
    simpan.tulis("subtitle", $("subtitle").value);
    const tempel = (sp) => {
      sp.subtitle = $("subtitle").value !== "tanpa";
      if (tiga) {
        sp.gaya = "3d";
      } else {
        sp.gaya = "2d";
        sp.gayaNama = gaya;
        sp.aksen = G.aksen;
        sp.terang = G.terang;
      }
      return sp;
    };
    let spec = tempel(await (tiga ? buatSpec : buatSpec2d)({ kunci: k2, model, naskah: naskah2, status: st, cadangan, gayaNama: gaya }));
    tampilSpec(spec);
    if (!await gantiAdegan()) throw new Error("SPEC dari Gemini tidak bisa digambar. " + $("status").textContent);
    const putaran = $("qc").checked ? 2 : 0;
    for (let p = 1; p <= putaran; p++) {
      kunci(false);
      status(`Putaran periksa ${p} dari ${putaran}: memotret adegan\u2026`);
      const R = win.RINGKAS || { adegan: [], catatan: [] };
      let ad = R.adegan;
      if (ad.length > 6) {
        const lg = (ad.length - 1) / 5;
        ad = [0, 1, 2, 3, 4, 5].map((i) => ad[Math.round(i * lg)]);
      }
      const gambar = [];
      for (const a of ad) {
        const t = a.t0 + (a.t1 - a.t0) * 0.72;
        gambar.push({ id: a.id, t, data: (await snap(t, 540)).split(",")[1] });
      }
      let h;
      try {
        h = await periksaSpec({ kunci: k2, model, naskah: naskah2, spec, gambar, catatan: R.catatan, status: st, cadangan });
      } catch (e) {
        tulis(`QC ${p} dilewati: ${e.message || e}`);
        $("masalah").textContent += `Periksa ${p}: dilewati (${e.message || e})
`;
        break;
      }
      const mas = Array.isArray(h.masalah) ? h.masalah.map(String) : [];
      tulis(`QC ${p}: lulus=${h.lulus}, masalah=${JSON.stringify(mas)}`);
      $("masalah").textContent += `Periksa ${p}: ${h.lulus ? "lulus" : mas.length + " masalah diperbaiki"}
` + mas.map((m) => "  \u2022 " + m).join("\n") + (mas.length ? "\n" : "");
      if (h.lulus || !h.spec || typeof h.spec !== "object") break;
      const sebelum = spec;
      spec = tempel(h.spec);
      tampilSpec(spec);
      if (!await gantiAdegan()) {
        tulis("SPEC perbaikan gagal dimuat, kembali ke versi sebelumnya");
        spec = sebelum;
        tampilSpec(spec);
        await gantiAdegan();
        break;
      }
    }
    status(`Adegan dari Gemini siap (${(win.RINGKAS || {}).benda || "?"} bentuk, ${fmt(Number(win.DUR) || 0, 1)} detik).
Geser untuk melihat-lihat, lalu klik "Render ulang" di bagian Lanjutan.`);
    window.__buat = { ok: true };
  } catch (e) {
    tulis("GAGAL: " + (e.message || e));
    if (specLama && specKini !== specLama) {
      tampilSpec(specLama);
      await gantiAdegan();
    }
    status("Gagal membuat adegan: " + (e.message || e) + '\nKlik "Salin log" di bawah lalu kirim ke Claude.', true);
    window.__buat = { ok: false, galat: String(e.message || e) };
  }
  kunci(true);
  $("render").disabled = !win;
  $("buat").textContent = "Gambar ulang";
}
function hitungAmplop(au) {
  const L = Math.round(au.laju / 30), n = Math.floor(au.pcm.length / L), amp = new Array(n);
  let puncak = 1e-6;
  for (let i = 0; i < n; i++) {
    let q = 0;
    for (let k2 = 0; k2 < L; k2++) {
      const v = au.pcm[i * L + k2];
      q += v * v;
    }
    amp[i] = Math.sqrt(q / L);
    if (amp[i] > puncak) puncak = amp[i];
  }
  return amp.map((v, i) => +Math.min(1, (v + (amp[i - 1] || v)) / 2 / (puncak * 0.55)).toFixed(2));
}
var audioKini = null;
async function buatNarasi(berkas = null) {
  if (berkas && !(berkas instanceof Blob)) berkas = null;
  if (sibuk) return;
  if (!specKini || !Array.isArray(specKini.adegan)) {
    status("Belum ada adegan. Buat video dulu.", true);
    return;
  }
  const paragraf = specKini.adegan.map((a) => String(a.narasi || "").trim());
  if (paragraf.some((p) => !p)) {
    status('Adegan ini dibuat sebelum ada fitur suara. Klik "Buat video" lagi supaya narasinya ikut tersimpan.', true);
    window.__suara = { ok: false, galat: "adegan tanpa narasi" };
    return;
  }
  kunci(false);
  $("suaraBtn").textContent = "Membuat suara\u2026";
  simpan.tulis("suara", $("suara").value);
  try {
    let au, asal;
    if (berkas) {
      status("Membaca file suara\u2026");
      tulis(`=== suara dari file ${berkas.name} (${Math.round(berkas.size / 1024)} KB)`);
      const ac = new AudioContext(), buf = await ac.decodeAudioData(await berkas.arrayBuffer());
      ac.close();
      const pcm = new Float32Array(buf.length);
      for (let c = 0; c < buf.numberOfChannels; c++) {
        const d = buf.getChannelData(c);
        for (let i = 0; i < d.length; i++) pcm[i] += d[i] / buf.numberOfChannels;
      }
      au = { pcm, laju: buf.sampleRate };
      asal = "file " + berkas.name;
      tulis(`   audio ${(pcm.length / au.laju).toFixed(1)} detik, ${au.laju} Hz`);
    } else {
      const dlg = specKini.gaya === "dialog" && !specKini.solo ? { nama: namaPembawa(), suara: [$("suara").value, $("suara2").value], baris: specKini.adegan.map((a) => ({ nama: namaPembawa()[a.siapa === "B" ? 1 : 0], teks: String(a.narasi).trim() })) } : null;
      au = await buatSuara({ kunci: $("kunci").value.trim(), paragraf, suara: $("suara").value, status: (s) => status(s), dialog: dlg });
      asal = dlg && au.dua ? `suara ${$("suara").value} dan ${$("suara2").value}` : "suara " + $("suara").value + (dlg && !au.dua ? " (dua suara ditolak Gemini, dipakai satu)" : "");
      simpan.tulis("suara2", $("suara2").value);
    }
    const pot = au.potongan || [{ baris: paragraf.map((_, i) => i), mulai: 0, n: au.pcm.length }], bagi = { adegan: [], pas: true, cara: "" };
    pot.forEach((pt, ci) => {
      const bg = bagiSuara({ pcm: au.pcm.subarray(pt.mulai, pt.mulai + pt.n), laju: au.laju }, pt.baris.map((i) => paragraf[i])), pj = pt.n / au.laju;
      let ak = 0;
      bg.adegan.forEach((x, j) => {
        if (j === bg.adegan.length - 1 && ci < pot.length - 1) x.durasi = Math.max(0.4, pj - ak);
        ak += x.durasi;
        bagi.adegan.push(x);
      });
      bagi.pas = bagi.pas && bg.pas;
      bagi.cara = bg.cara;
    });
    const spec = JSON.parse(JSON.stringify(specKini));
    spec.adegan.forEach((a, i) => {
      if (a.durasi_asli == null) a.durasi_asli = Number(a.durasi) || bagi.adegan[i].durasi;
      a.durasi = +bagi.adegan[i].durasi.toFixed(3);
      a.bicara = bagi.adegan[i].bicara.map((x) => +x.toFixed(3));
    });
    spec.amplop = hitungAmplop(au);
    spec.amplopHz = 30;
    tampilSpec(spec);
    audioKini = { ...au, spec };
    await gantiAdegan();
    status(`Suara siap (${fmt(au.pcm.length / au.laju, 1)} detik, ${asal}). Adegan disesuaikan dengan ucapan${bagi.pas ? "" : " (sebagian pergantian adegan diperkirakan dari panjang teks)"}.
`);
    window.__suara = { ok: true, cara: bagi.cara };
  } catch (e) {
    tulis("SUARA GAGAL: " + (e.message || e));
    status("Gagal memasang suara: " + (e.message || e) + '\nKlik "Salin log" lalu kirim ke Claude.', true);
    window.__suara = { ok: false, galat: String(e.message || e) };
  }
  kunci(true);
  $("render").disabled = !win;
  $("suaraBtn").textContent = "Suara ulang";
}
var modelCadangan = () => [...$("model").options].map((o) => o.value).filter((m) => /flash/.test(m)).slice(0, 5);
async function siapKunci() {
  if ($("kunci").value.trim() && $("model").value) return true;
  if (await cekKunci()) return true;
  $("atur").open = true;
  status("Sambungkan API key Gemini dulu di bagian Pengaturan (paling bawah).", true);
  return false;
}
var halKini = 1;
function halaman(n) {
  halKini = n;
  for (const el of document.querySelectorAll("[data-hal]")) el.hidden = +el.dataset.hal !== n;
  for (const el of document.querySelectorAll("#pil button")) {
    el.classList.toggle("aktif", +el.dataset.ke === n);
    el.classList.toggle("lewat", +el.dataset.ke < n);
  }
  simpan.tulis("hal", n);
}
function langkah(n) {
  halaman({ 1: 1, 2: 3, 3: 4 }[n] || 1);
}
var contohKini = () => specContoh({ gaya: $("gaya").value, tema: $("tema").value, studio: $("studio").value, jumlah: $("jumlah").value, pembawa: bacaPembawa(), aksen: (TEMA_CERITA[$("tema").value] || {}).aksen, acara: (TEMA_CERITA[$("tema").value] || {}).nama });
var tundaSegar = 0;
function segarkan() {
  clearTimeout(tundaSegar);
  tundaSegar = setTimeout(async () => {
    if (sibuk) return;
    const t = $("geser").value, ada = !!specKini;
    await gantiAdegan();
    if (ada) {
      $("geser").value = t;
      pratinjau();
    } else petunjuk();
  }, 250);
}
function petunjuk() {
  if (!specKini) status("Yang tampil di kanan adalah contoh dari pilihanmu. Tulis ide, atur pilihan, lalu ikuti langkah 1 sampai 4.");
}
var KARTU = [];
function kartu(id, { jenis = "gambar", gbr = null, ket = null, kelas = "" } = {}) {
  const sel = $(id);
  if (!sel || sel.dataset.kartu) return;
  sel.dataset.kartu = "1";
  sel.classList.add("tsb");
  const kotak = document.createElement("div");
  kotak.className = `grid j-${jenis} ${kelas}`.trim();
  sel.after(kotak);
  for (const o of sel.options) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "kartu";
    b.dataset.v = o.value;
    b.title = o.textContent;
    if (jenis === "warna") b.style.background = o.value;
    else {
      const g = gbr ? gbr(o.value) : null;
      if (g) {
        const im = document.createElement("img");
        im.src = g;
        im.alt = "";
        im.loading = "lazy";
        b.appendChild(im);
      } else if (g === "") {
        const d = document.createElement("i");
        d.className = "bentuk b" + o.value.replace(":", "x");
        b.appendChild(d);
      }
      const t = document.createElement("span");
      t.className = "nm";
      t.textContent = o.textContent;
      b.appendChild(t);
      const k2 = ket && ket(o.value);
      if (k2) {
        const e = document.createElement("span");
        e.className = "kt";
        e.textContent = k2;
        b.appendChild(e);
      }
    }
    b.onclick = () => {
      if (sel.disabled || sel.value === o.value) return;
      sel.value = o.value;
      sel.dispatchEvent(new Event("change", { bubbles: true }));
      sel.dispatchEvent(new Event("input", { bubbles: true }));
      sinkronKartu();
    };
    kotak.appendChild(b);
  }
  KARTU.push([sel, kotak]);
}
function sinkronKartu() {
  for (const [sel, kotak] of KARTU) for (const b of kotak.children) b.classList.toggle("aktif", b.dataset.v === sel.value);
}
var BAWAAN_PB = [PRESET[0], PRESET[7]];
function bacaPembawa() {
  return [0, 1].map((i) => {
    if (!$(`pb${i}_nama`)) return { ...BAWAAN_PB[i] };
    const o = { nama: ($(`pb${i}_nama`).value.trim() || BAWAAN_PB[i].nama).replace(/[^\p{L}\p{N} ]/gu, "").slice(0, 12) || BAWAAN_PB[i].nama };
    for (const [k2] of PILIHAN) o[k2] = $(`pb${i}_${k2}`).value;
    return o;
  });
}
var namaPembawa = () => bacaPembawa().map((p) => p.nama);
function siapkanKarakter() {
  let tersimpan = [];
  try {
    tersimpan = JSON.parse(simpan.baca("pembawa", "[]")) || [];
  } catch (e) {
  }
  [0, 1].forEach((i) => {
    const d = { ...BAWAAN_PB[i], ...tersimpan[i] || {} }, kol = document.createElement("div");
    kol.className = "kolPb";
    kol.innerHTML = `<h3><span class="no">${i + 1}</span> ${i ? "Tokoh kedua / pembawa 2" : "Tokoh utama / pembawa 1"}</h3><p class="ket">Pilih karakter siap pakai, lalu ubah detailnya kalau mau.</p><div class="grid gambar foto" id="pb${i}_preset"></div><label>Nama<input id="pb${i}_nama" type="text" maxlength="12"></label><details class="rinci"><summary>Ubah detail: rambut, pakaian, warna</summary><div class="isi">` + PILIHAN.map(([k2, l, op]) => `<label>${l}<select id="pb${i}_${k2}">${op.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>`).join("") + `</div></details>`;
    $("kolomKarakter").appendChild(kol);
    $(`pb${i}_nama`).value = d.nama;
    for (const [k2] of PILIHAN) {
      $(`pb${i}_${k2}`).value = d[k2];
      if ($(`pb${i}_${k2}`).selectedIndex < 0) $(`pb${i}_${k2}`).value = BAWAAN_PB[i][k2];
    }
    for (const [k2, , , jenis] of PILIHAN) kartu(`pb${i}_${k2}`, { jenis, kelas: "mini", gbr: jenis === "gambar" ? (v) => `gbr/${k2}-${v || "tanpa"}.jpg` : null });
    PRESET.forEach((p, n) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "kartu";
      b.dataset.n = n;
      b.innerHTML = `<img src="gbr/kar-${n}.jpg" alt=""><span class="nm"></span><span class="kt"></span>`;
      b.children[1].textContent = p.nama;
      b.children[2].textContent = p.jk;
      b.onclick = () => {
        if (sibuk) return;
        $(`pb${i}_nama`).value = p.nama;
        for (const [k2] of PILIHAN) $(`pb${i}_${k2}`).value = p[k2];
        sinkronKartu();
        $("kolomKarakter").dispatchEvent(new Event("input"));
      };
      $(`pb${i}_preset`).appendChild(b);
    });
  });
  const tandai = () => {
    const pb = bacaPembawa();
    [0, 1].forEach((i) => {
      for (const b of $(`pb${i}_preset`).children) {
        const p = PRESET[+b.dataset.n];
        b.classList.toggle("aktif", PILIHAN.every(([k2]) => p[k2] === pb[i][k2]));
      }
    });
  };
  tandai();
  $("kolomKarakter").addEventListener("input", () => {
    simpan.tulis("pembawa", JSON.stringify(bacaPembawa()));
    tandai();
    if (specKini) {
      specKini.pembawa = bacaPembawa();
      simpan.tulis("spec", JSON.stringify(specKini));
    }
    segarkan();
  });
}
async function klikKembang() {
  if (sibuk) return;
  const benih = $("ide").value.trim();
  if (benih.length < 3) {
    status("Ketik dulu topiknya walau cuma satu dua kata, misalnya: kopi, gempa, kucing.", true);
    return;
  }
  sibuk = true;
  kunci(false);
  try {
    const d = await kembangkanIde({ benih, status: (s) => status(s) }), kotak = $("pilihanIde");
    kotak.innerHTML = "";
    for (const x of d) {
      const b = document.createElement("button");
      b.className = "pilihan";
      b.innerHTML = "<b></b><span></span>";
      b.firstChild.textContent = x.judul;
      b.lastChild.textContent = x.sudut;
      b.onclick = () => {
        $("ide").value = x.sudut ? `${x.judul} ${x.sudut}` : x.judul;
        simpan.tulis("ide", $("ide").value);
        kotak.innerHTML = "";
        status('Ide dipilih. Klik "Buat naskah".');
      };
      kotak.appendChild(b);
    }
    status("Pilih salah satu pengembangan ide di bawah kotak ide.");
    window.__kembang = d.length;
  } catch (e) {
    tulis("KEMBANG GAGAL: " + (e.message || e));
    status("Gagal mengembangkan ide: " + (e.message || e), true);
  }
  finally {
    sibuk = false;
    kunci(true);
    $("render").disabled = !win;
  }
}
async function dariSuara(berkas) {
  if (sibuk || !berkas) return false;
  if (!await siapKunci()) return false;
  if (berkas.size > 14e6) {
    status("File suara terlalu besar (maksimal 14 MB). Ubah dulu ke MP3.", true);
    return false;
  }
  sibuk = true;
  kunci(false);
  let ok = false;
  try {
    status("Membaca file suara\u2026");
    tulis(`=== mulai dari file ${berkas.name} (${Math.round(berkas.size / 1024)} KB)`);
    const ab = await berkas.arrayBuffer(), ac = new AudioContext(), buf = await ac.decodeAudioData(ab.slice(0));
    ac.close();
    const pcm = new Float32Array(buf.length);
    for (let c = 0; c < buf.numberOfChannels; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < d.length; i++) pcm[i] += d[i] / buf.numberOfChannels;
    }
    const au = { pcm, laju: buf.sampleRate }, detik = pcm.length / au.laju;
    if (detik > 305) throw new Error("Rekaman lebih dari 5 menit. Potong dulu rekamannya.");
    const u = new Uint8Array(ab);
    let bin = "";
    for (let i = 0; i < u.length; i += 32768) bin += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
    const spec = await dialogDariSuara({ kunci: $("kunci").value.trim(), model: $("model").value, cadangan: modelCadangan(), data: btoa(bin), mime: berkas.type || "audio/mpeg", detik, nama: namaPembawa(), status: (s) => status(s) });
    spec.pembawa = bacaPembawa();
    spec.studio = $("studio").value;
    spec.subtitle = $("subtitle").value !== "tanpa";
    spec.amplop = hitungAmplop(au);
    spec.amplopHz = 30;
    $("jumlah").value = spec.solo ? "1" : "2";
    simpan.tulis("jumlah", $("jumlah").value);
    $("gaya").value = "dialog";
    $("gaya").dispatchEvent(new Event("change"));
    $("barisSuara2").hidden = !!spec.solo;
    $("naskah").value = `JUDUL: ${spec.judul}

` + spec.adegan.map((a) => `${namaPembawa()[a.siapa === "B" ? 1 : 0].toUpperCase()}: ${a.narasi}`).join("\n");
    simpan.tulis("naskah", $("naskah").value);
    $("kotakNaskah").hidden = false;
    langkah(2);
    tampilSpec(spec);
    audioKini = { ...au, spec };
    sibuk = false;
    await gantiAdegan();
    sibuk = true;
    kunci(false);
    ok = true;
    status(`Naskah dan adegan dibuat dari rekaman (${fmt(detik, 1)} detik, ${spec.adegan.length} baris). Periksa di kanan, lalu klik "Buat video". Suara yang dipakai adalah rekaman Anda.`);
  } catch (e) {
    tulis("DARI SUARA GAGAL: " + (e.message || e));
    status("Gagal membuat naskah dari rekaman: " + (e.message || e) + '\nKlik "Salin log" di bagian Lanjutan lalu kirim ke Claude.', true);
  }
  sibuk = false;
  kunci(true);
  $("render").disabled = !win;
  window.__dariSuara = { ok };
  return ok;
}
window.__ujiDariSuara = (b) => dariSuara(b);
async function klikAcak() {
  if (sibuk) return;
  const k2 = $("kategori").value, kat = k2 === "" ? IDEA_CATS : IDEA_CATS.filter((c) => c.name === k2), semua = kat.flatMap((c) => (c.titles || []).map((t) => typeof t === "string" ? t : t.title || t.t || "").filter(Boolean));
  if (!semua.length) {
    status("Kategori ini belum punya judul.", true);
    return;
  }
  let pilih = semua[Math.floor(Math.random() * semua.length)];
  if (semua.length > 1) while (pilih === $("ide").value) pilih = semua[Math.floor(Math.random() * semua.length)];
  $("ide").value = pilih;
  simpan.tulis("ide", pilih);
  $("pilihanIde").innerHTML = "";
  status('Ide terisi. Boleh diubah, lalu klik "Buat naskah".');
}
async function klikNaskah(sendiri = "") {
  if (typeof sendiri !== "string") sendiri = "";
  if (sibuk) return;
  const ide = sendiri ? $("ide").value.trim() || sendiri.slice(0, 80) : $("ide").value.trim();
  if (!sendiri && ide.length < 8) {
    status("Tulis dulu ide videonya di kotak paling atas, atau klik Acak ide.", true);
    return false;
  }
  if (sendiri && sendiri.length < 40) {
    status("Naskahnya masih terlalu pendek. Tulis minimal dua tiga kalimat.", true);
    return false;
  }
  if (!await siapKunci()) return false;
  sibuk = true;
  kunci(false);
  $("buatNaskah").textContent = "Menulis naskah\u2026";
  for (const k2 of ["ide", "lama", "nada"]) simpan.tulis(k2, $(k2).value);
  let ok = false;
  try {
    if ($("gaya").value === "cerita") {
      const spec = await buatCerita({ kunci: $("kunci").value.trim(), model: $("model").value, ide, detik: +$("lama").value, nada: $("nada").value, tema: $("tema").value, nama: namaPembawa(), cadangan: modelCadangan(), status: (s) => status(s), naskah: sendiri });
      spec.subtitle = $("subtitle").value !== "tanpa";
      spec.pembawa = bacaPembawa();
      $("naskah").value = `JUDUL: ${spec.judul}

` + spec.adegan.map((a, i) => `ADEGAN ${i + 1}: ${a.narasi}`).join("\n");
      simpan.tulis("naskah", $("naskah").value);
      $("kotakNaskah").hidden = false;
      langkah(2);
      audioKini = null;
      tampilSpec(spec);
      sibuk = false;
      await gantiAdegan();
      sibuk = true;
      kunci(false);
      ok = true;
      status('Cerita jadi dan bisa dilihat di kanan (masih tanpa suara). Naskahnya boleh diubah bebas. Pilih suaranya, lalu klik "Lanjut".');
    } else if ($("gaya").value === "dialog") {
      const spec = await buatDialog({ kunci: $("kunci").value.trim(), model: $("model").value, ide, detik: +$("lama").value, nada: $("nada").value, nama: namaPembawa(), jumlah: +$("jumlah").value || 2, cadangan: modelCadangan(), status: (s) => status(s), naskah: sendiri });
      spec.subtitle = $("subtitle").value !== "tanpa";
      spec.pembawa = bacaPembawa();
      spec.studio = $("studio").value;
      $("naskah").value = `JUDUL: ${spec.judul}

` + spec.adegan.map((a) => `${namaPembawa()[a.siapa === "B" ? 1 : 0].toUpperCase()}: ${a.narasi}`).join("\n");
      simpan.tulis("naskah", $("naskah").value);
      $("kotakNaskah").hidden = false;
      langkah(2);
      audioKini = null;
      tampilSpec(spec);
      sibuk = false;
      await gantiAdegan();
      sibuk = true;
      kunci(false);
      ok = true;
      status('Dialog jadi dan bisa dilihat di kanan (masih tanpa suara). Naskahnya boleh diubah bebas. Pilih suaranya, lalu klik "Lanjut".');
    } else {
      $("naskah").value = await buatNaskah({ kunci: $("kunci").value.trim(), model: $("model").value, ide, detik: +$("lama").value, nada: $("nada").value, cadangan: modelCadangan(), status: (s) => status(s) });
      simpan.tulis("naskah", $("naskah").value);
      $("kotakNaskah").hidden = false;
      langkah(2);
      ok = true;
      status('Naskah jadi. Baca dan ubah kalau perlu, lalu klik "Buat video".');
    }
  } catch (e) {
    tulis("NASKAH GAGAL: " + (e.message || e));
    status("Gagal menulis naskah: " + (e.message || e) + '\nKlik "Salin log" di bagian Lanjutan lalu kirim ke Claude.', true);
  }
  sibuk = false;
  kunci(true);
  $("render").disabled = !win;
  $("buatNaskah").textContent = "Buat naskah";
  window.__naskah = { ok };
  return ok;
}
var berkasSuara = null;
async function klikVideo() {
  if (sibuk) return;
  const pakaiFile = $("modeSuara").value === "file";
  if (pakaiFile && !berkasSuara && !(specKini && specKini.suaraSendiri)) {
    halaman(3);
    status("Kamu memilih suara dari file, tapi filenya belum dipilih. Pilih file suaranya di langkah 3, atau ganti ke suara otomatis.", true);
    return;
  }
  if (!pakaiFile && !await siapKunci()) return;
  $("buatVideo").textContent = "Sedang membuat video\u2026";
  $("hasil").hidden = true;
  window.__buat = null;
  window.__suara = null;
  langkah(3);
  if ($("gaya").value === "dialog" || $("gaya").value === "cerita") {
    if (!specKini || specKini.gaya !== $("gaya").value) {
      status('Klik "Buat naskah" dulu supaya naskah untuk format ini dibuat.', true);
      $("buatVideo").textContent = "Buat video";
      return;
    }
    const barisNaskah = () => $("naskah").value.split("\n").map((x) => x.trim()).filter((x) => x && !/^JUDUL\s*:/i.test(x)).map((x) => x.match(/^([^:]{1,20}):\s*(.+)$/)).filter(Boolean);
    if (specKini.suaraSendiri) {
      if (!audioKini || audioKini.spec !== specKini) {
        status("File suaranya perlu diunggah lagi (halaman sempat dimuat ulang). Pilih lagi filenya di langkah 1.", true);
        $("buatVideo").textContent = "Buat video";
        return;
      }
      const br2 = barisNaskah();
      if (br2.length === specKini.adegan.length) br2.forEach((m, i) => {
        specKini.adegan[i].narasi = m[2];
      });
      specKini.subtitle = $("subtitle").value !== "tanpa";
      specKini.pembawa = bacaPembawa();
      specKini.studio = $("studio").value;
      simpan.tulis("spec", JSON.stringify(specKini));
      await gantiAdegan();
      await mulaiRender();
      $("buatVideo").textContent = "Buat video";
      return;
    }
    const spec = JSON.parse(JSON.stringify(specKini)), br = $("naskah").value.split("\n").map((x) => x.trim()).filter((x) => x && !/^JUDUL\s*:/i.test(x)).map((x) => x.match(/^([^:]{1,20}):\s*(.+)$/)).filter(Boolean);
    if (br.length === spec.adegan.length) br.forEach((m, i) => {
      spec.adegan[i].narasi = m[2];
    });
    else {
      tulis(`naskah diubah jadi ${br.length} baris (asli ${spec.adegan.length}); adegan disusun ulang`);
      $("buatVideo").textContent = "Buat video";
      const teks = $("naskah").value.split("\n").map((x) => x.trim().replace(/^ADEGAN\s*\d+\s*:\s*/i, "")).filter((x) => x && !/^JUDUL\s*:/i.test(x)).join("\n");
      if (!await klikNaskah(teks)) return;
      return klikVideo();
    }
    for (const a of spec.adegan) {
      delete a.durasi;
      delete a.bicara;
      delete a.durasi_asli;
    }
    delete spec.amplop;
    spec.pembawa = bacaPembawa();
    spec.studio = $("studio").value;
    spec.subtitle = $("subtitle").value !== "tanpa";
    audioKini = null;
    tampilSpec(spec);
    await gantiAdegan();
    window.__buat = { ok: true };
  } else await buatAdegan();
  if (window.__buat && window.__buat.ok) {
    let catatan = "";
    await buatNarasi($("modeSuara").value === "file" && berkasSuara ? berkasSuara : void 0);
    if (!window.__suara || !window.__suara.ok) catatan = "\nSuara gagal dibuat, jadi videonya tanpa suara. " + ((window.__suara || {}).galat || "");
    await mulaiRender();
    if (catatan) status($("status").textContent + catatan, true);
  }
  $("buatVideo").textContent = "Buat video";
}
function projekBaru() {
  if (sibuk) return;
  if ((specKini || $("naskah").value.trim()) && !confirm("Mulai projek baru? Ide, naskah, dan video yang sekarang akan dihapus dari halaman ini. Video yang sudah diunduh tetap aman.")) return;
  for (const k2 of ["ide", "naskah", "spec"]) {
    try {
      localStorage.removeItem("sugih." + k2);
    } catch (e) {
    }
  }
  specKini = null;
  audioKini = null;
  win = null;
  window.__SPEC = null;
  svgLama = "";
  gambarLama = null;
  $("pilihanIde").innerHTML = "";
  $("ide").value = "";
  $("naskah").value = "";
  $("kotakNaskah").hidden = true;
  berkasSuara = null;
  $("namaSuara").textContent = "";
  $("naskahSendiri").value = "";
  $("masalah").textContent = "";
  $("hasil").hidden = true;
  try {
    URL.revokeObjectURL($("video").src);
  } catch (e) {
  }
  $("video").removeAttribute("src");
  $("video").load();
  $("unduh").removeAttribute("href");
  $("panggung").innerHTML = "";
  const o = $("adegan").querySelector('option[value="kit"]');
  if (o) o.remove();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, W, H);
  $("render").disabled = true;
  langkah(1);
  log.length = 0;
  $("ide").focus();
  segarkan();
}
async function salin(teks, tombol) {
  try {
    await navigator.clipboard.writeText(teks);
    const l = tombol.textContent;
    tombol.textContent = "Tersalin \u2713";
    setTimeout(() => {
      tombol.textContent = l;
    }, 1500);
  } catch (e) {
    status("Tidak bisa menyalin: " + e, true);
  }
}
function teksSuara() {
  if (!specKini) return "";
  const n = namaPembawa();
  return specKini.adegan.map((a) => (specKini.gaya === "dialog" && !specKini.solo ? `${n[a.siapa === "B" ? 1 : 0]}: ` : "") + String(a.narasi || "").trim()).join("\n");
}
function gantiSuara() {
  const f = $("modeSuara").value === "file";
  $("kotakGemini").hidden = f;
  $("kotakFile").hidden = !f;
  simpan.tulis("modeSuara", $("modeSuara").value);
}
function isiSaran() {
  const k2 = $("kategori").value, kat = k2 === "" ? IDEA_CATS : IDEA_CATS.filter((c) => c.name === k2), semua = kat.flatMap((c) => (c.titles || []).map((t) => typeof t === "string" ? t : t.title || t.t || "").filter(Boolean)), kotak = $("saran");
  kotak.innerHTML = "";
  for (let i = 0; i < 4 && semua.length; i++) {
    const t = semua.splice(Math.floor(Math.random() * semua.length), 1)[0], b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = "\u{1F4A1} " + t;
    b.title = t;
    b.onclick = () => {
      $("ide").value = t;
      simpan.tulis("ide", t);
    };
    kotak.appendChild(b);
  }
}
function siapkanPanel() {
  for (const b of document.querySelectorAll("#pil button, [data-ke]")) b.addEventListener("click", () => {
    if (!sibuk || +b.dataset.ke) halaman(+b.dataset.ke);
  });
  $("rasio").value = simpan.baca("rasio", "9:16");
  if (!$("rasio").value) $("rasio").value = "9:16";
  aturUkuran();
  $("rasio").addEventListener("change", () => {
    simpan.tulis("rasio", $("rasio").value);
    $("ketRasio").hidden = !($("rasio").value !== "9:16" && $("gaya").value === "dialog");
    segarkan();
  });
  for (const id of ["gaya", "tema", "studio", "jumlah"]) $(id).addEventListener("change", () => {
    $("ketRasio").hidden = !($("rasio").value !== "9:16" && $("gaya").value === "dialog");
    if (!specKini) segarkan();
  });
  $("ketRasio").hidden = !($("rasio").value !== "9:16" && $("gaya").value === "dialog");
  kartu("gaya", { gbr: (v) => `gbr/gaya-${v}.jpg`, ket: (v) => ({ cerita: "Narator bercerita, tokoh kartun memerankannya di berbagai tempat.", dialog: "Satu atau dua pembawa acara membahas topik di studio." })[v], kelas: "besar" });
  kartu("tema", { gbr: (v) => `gbr/tema-${v}.jpg`, ket: (v) => (KET_TEMA[v] || [])[1] });
  kartu("studio", { gbr: (v) => `gbr/studio-${v}.jpg`, ket: (v) => (KET_STUDIO[v] || [])[1] });
  kartu("jumlah", { gbr: (v) => `gbr/jumlah-${v}.jpg` });
  kartu("rasio", { gbr: () => "", ket: (v) => ({ "9:16": "Reels, TikTok, Shorts", "16:9": "YouTube", "1:1": "Feed Instagram" })[v], kelas: "rasio" });
  for (const id of ["lama", "nada", "subtitle", "suara", "suara2", "modeSuara", "modeNaskah", "fps"]) kartu(id, { jenis: "chip" });
  $("modeSuara").value = simpan.baca("modeSuara", "gemini");
  if (!$("modeSuara").value) $("modeSuara").value = "gemini";
  $("modeSuara").addEventListener("change", gantiSuara);
  gantiSuara();
  const gantiNaskah = () => {
    for (const el of document.querySelectorAll("[data-mode]")) el.hidden = el.dataset.mode !== $("modeNaskah").value;
  };
  $("modeNaskah").addEventListener("change", gantiNaskah);
  gantiNaskah();
  $("pakaiNaskah").onclick = () => klikNaskah($("naskahSendiri").value.trim());
  $("salinSuara").onclick = () => {
    const t = teksSuara();
    if (!t) {
      status("Belum ada naskah. Buat naskahnya dulu.", true);
      return;
    }
    salin(t, $("salinSuara"));
  };
  $("bukaStudio").onclick = () => window.open("https://aistudio.google.com/generate-speech", "_blank");
  $("bukaAtur").onclick = async () => {
    if (await cekCanvas()) {
      $("atur").open = true;
      $("atur").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    try { await openCanvas(); await cekCanvas(); }
    catch (e) { $("ketLink").textContent = e.message; }
  };
  $("simpanLink").onclick = () => {
    const v = $("linkCanvas").value.trim();
    if (v && !/^https:\/\/(gemini\.google\.com\/share\/|share\.gemini\.google\/)[\w-]+$/.test(v)) {
      $("ketLink").textContent = "Link harus berbentuk https://share.gemini.google/\u2026 atau https://gemini.google.com/share/\u2026";
      return;
    }
    setCanvasOverride(v);
    $("ketLink").textContent = v ? "Tersimpan. Tuyul dan Tuyul Gerak sekarang membuka Canvas ini." : "Dihapus. Kembali ke link Canvas dari server: " + currentCanvasUrl();
    cekCanvas();
  };
  setInterval(cekCanvas, 8e3);
  cekCanvas();
  for (const id of ["wmTeks", "wmUkuran", "wmAlfa", "wmWarna", "wmPos"]) {
    const v = simpan.baca(id, null);
    if (v != null && v !== "") $(id).value = v;
  }
  $("wmLatar").checked = simpan.baca("wmLatar", "1") === "1";
  const wm = () => {
    for (const id of ["wmTeks", "wmUkuran", "wmAlfa", "wmWarna", "wmPos"]) simpan.tulis(id, $(id).value);
    simpan.tulis("wmLatar", $("wmLatar").checked ? "1" : "0");
    $("wmUkuranK").textContent = $("wmUkuran").value + "%";
    $("wmAlfaK").textContent = $("wmAlfa").value + "%";
    for (const b of $("wmGrid").children) b.classList.toggle("aktif", b.dataset.p === $("wmPos").value);
    if (!sibuk) pratinjau();
  };
  for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.p = `${x},${y}`;
    b.title = ["kiri", "tengah", "kanan"][x] + " " + ["atas", "tengah", "bawah"][y];
    b.onclick = () => {
      $("wmPos").value = b.dataset.p;
      wm();
    };
    $("wmGrid").appendChild(b);
  }
  for (const id of ["wmTeks", "wmUkuran", "wmAlfa", "wmWarna", "wmLatar"]) $(id).addEventListener("input", wm);
  wm();
  $("kategori").addEventListener("change", isiSaran);
  isiSaran();
  $("versi").textContent = "v5.6.0-local";
  halaman(1);
  sinkronKartu();
}
async function mulai() {
  const sel = $("adegan");
  const pustaka = new URLSearchParams(location.search).has("pustaka");
  if (pustaka) {
    DAFTAR.forEach((a, i) => {
      const o = document.createElement("option");
      o.value = i;
      o.textContent = a.nama;
      sel.appendChild(o);
    });
    $("barisAdegan").hidden = false;
  }
  sel.onchange = gantiAdegan;
  $("geser").oninput = pratinjau;
  $("render").onclick = mulaiRender;
  $("batal").onclick = () => {
    batal = true;
  };
  $("cekKunci").onclick = cekKunci;
  $("model").onchange = () => simpan.tulis("model3", $("model").value);
  $("buat").onclick = buatAdegan;
  $("baru").onclick = projekBaru;
  siapkanKarakter();
  $("kembang").onclick = klikKembang;
  $("dariSuara").onchange = () => {
    const f = $("dariSuara").files[0];
    $("dariSuara").value = "";
    if (f) dariSuara(f);
  };
  $("acak").onclick = klikAcak;
  $("buatNaskah").onclick = klikNaskah;
  $("buatVideo").onclick = klikVideo;
  for (const n of Object.keys(NADA)) {
    const o = document.createElement("option");
    o.value = o.textContent = n;
    $("nada").appendChild(o);
  }
  $("ide").value = simpan.baca("ide");
  $("lama").value = simpan.baca("lama", "45");
  $("nada").value = simpan.baca("nada", "Edukasi santai");
  $("naskah").oninput = () => simpan.tulis("naskah", $("naskah").value);
  $("suaraBtn").onclick = () => buatNarasi();
  $("suaraFile").onchange = () => {
    const f = $("suaraFile").files[0];
    $("suaraFile").value = "";
    if (f) {
      berkasSuara = f;
      $("namaSuara").textContent = "Dipakai: " + f.name;
      $("modeSuara").value = "file";
      sinkronKartu();
      gantiSuara();
    }
  };
  for (const [n, k2] of SUARA) {
    const o = document.createElement("option");
    o.value = n;
    o.textContent = `${n} (${k2})`;
    $("suara").appendChild(o);
  }
  $("suara").value = simpan.baca("suara", "Charon");
  $("salinLog").onclick = () => salin(log.join("\n") + "\n\nSTATUS: " + $("status").textContent + "\nCATATAN MESIN: " + JSON.stringify(win && win.RINGKAS || null), $("salinLog"));
  $("salinSpec").onclick = () => salin(JSON.stringify(specKini, null, 1), $("salinSpec"));
  $("naskah").value = simpan.baca("naskah", "");
  $("kotakNaskah").hidden = !$("naskah").value.trim();
  {
    const o = document.createElement("option");
    o.value = "dialog";
    o.textContent = "Dialog dua pembawa acara";
    $("gaya").appendChild(o);
  }
  for (const [n, k2] of SUARA) {
    const o = document.createElement("option");
    o.value = n;
    o.textContent = `${n} (${k2})`;
    $("suara2").appendChild(o);
  }
  $("suara2").value = simpan.baca("suara2", "Kore");
  const gantiGaya = () => {
    $("barisSuara2").hidden = $("gaya").value !== "dialog" || $("jumlah").value === "1";
  };
  $("jumlah").addEventListener("change", () => {
    simpan.tulis("jumlah", $("jumlah").value);
    gantiGaya();
  });
  $("studio").addEventListener("change", async () => {
    simpan.tulis("studio", $("studio").value);
    if (sibuk || !specKini) return;
    if (specKini.gaya !== "dialog") return;
    specKini.studio = $("studio").value;
    simpan.tulis("spec", JSON.stringify(specKini));
    const t = $("geser").value;
    await gantiAdegan();
    $("geser").value = t;
    pratinjau();
  });
  for (const [v, t] of [["cerita", "Animasi cerita (tokoh memerankan cerita)"], ["dialog", "Pembawa acara di studio"]]) {
    if (![...$("gaya").options].some((o) => o.value === v)) {
      const o = document.createElement("option");
      o.value = v;
      o.textContent = t;
      v === "cerita" ? $("gaya").prepend(o) : $("gaya").appendChild(o);
    } else [...$("gaya").options].find((o) => o.value === v).textContent = t;
  }
  for (const [v, T] of Object.entries(TEMA_CERITA)) {
    const o = document.createElement("option");
    o.value = v;
    o.textContent = T.nama;
    $("tema").appendChild(o);
  }
  {
    const o = document.createElement("option");
    o.value = "";
    o.textContent = "Semua kategori";
    $("kategori").appendChild(o);
    for (const c of IDEA_CATS) {
      const q = document.createElement("option");
      q.value = c.name;
      q.textContent = `${c.icon || ""} ${c.name}`.trim();
      $("kategori").appendChild(q);
    }
  }
  $("tema").value = simpan.baca("tema", "sains");
  $("tema").addEventListener("change", () => simpan.tulis("tema", $("tema").value));
  $("kategori").value = simpan.baca("kategori", "");
  $("kategori").addEventListener("change", () => simpan.tulis("kategori", $("kategori").value));
  const gantiFormat = () => {
    const dlg = $("gaya").value === "dialog";
    $("barisStudio").hidden = !dlg;
    $("labelTema").hidden = dlg;
    $("barisSuara2").hidden = !dlg || $("jumlah").value === "1";
    simpan.tulis("format", $("gaya").value);
  };
  $("gaya").value = simpan.baca("format", "cerita");
  if (!$("gaya").value) $("gaya").value = "cerita";
  $("gaya").addEventListener("change", gantiFormat);
  $("studio").value = simpan.baca("studio", "berita_malam");
  if (!$("studio").value) $("studio").value = "berita_malam";
  $("jumlah").value = simpan.baca("jumlah", "2");
  $("gaya").addEventListener("change", () => simpan.tulis("gaya4", $("gaya").value));
  gantiGaya();
  $("subtitle").value = simpan.baca("subtitle", "sorot");
  gantiFormat();
  $("kunci").value = "";
  if (!await siapkanTuyul()) return;
  if (!("VideoEncoder" in window)) {
    status("Browser ini belum mendukung WebCodecs. Pakai Chrome versi terbaru.", true);
    return;
  }
  await siapkanFont();
  siapkanPanel();
  try {
    const s = JSON.parse(simpan.baca("spec", "null"));
    if (s && typeof s === "object" && (s.gaya === "dialog" || s.gaya === "cerita")) tampilSpec(s);
  } catch (e) {
  }
  cekKunci();
  const auto = new URLSearchParams(location.search).get("auto");
  if (auto) {
    const [i, d, f] = auto.split(":");
    if (i === "buat") {
      await cekKunci();
      await buatAdegan();
      if (!window.__buat.ok) {
        window.__hasil = { galat: window.__buat.galat };
        return;
      }
      if (new URLSearchParams(location.search).get("suara")) {
        await buatNarasi();
        if (!window.__suara.ok) {
          window.__hasil = { galat: window.__suara.galat };
          return;
        }
      }
    } else if (i === "video") {
      await cekKunci();
      $("ide").value = "Kenapa burung bisa terbang jauh tanpa GPS?";
      if (!await klikNaskah()) {
        window.__hasil = { galat: "naskah gagal" };
        return;
      }
      await klikVideo();
      if (!window.__hasil) window.__hasil = { galat: $("status").textContent };
      return;
    } else {
      sel.value = i;
      await gantiAdegan();
    }
    if (d !== "0") $("durasi").value = d;
    $("fps").value = f;
    await mulaiRender();
    return;
  }
  await gantiAdegan();
  petunjuk();
}
mulai();
