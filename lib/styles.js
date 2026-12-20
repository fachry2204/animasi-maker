/**
 * Gaya visual untuk video narasi panjang (slideshow gambar mengikuti voice over).
 * Teks "style" dikirim ke Flow apa adanya di dalam prompt JSON, jadi ditulis dalam bahasa Inggris.
 * "character" = deskripsi tokoh utama yang ditempel di setiap scene supaya tokohnya konsisten.
 * faceless = tokoh tanpa wajah, nonHuman = tanpa manusia.
 * Tambah gaya baru = tambah 1 objek di sini.
 */
export const STYLES = [
  {
    id: "caveman",
    cat: "2D Doodle",
    name: "Doodle Manusia Gua",
    hint: "Sejarah penemuan: \"How did humans invent bread?\". Gaya channel Neon Rush.",
    swatch: ["#e8a33d", "#6b4a2b"],
    style: "A clean hand-drawn 2D doodle cartoon still, in the look of a modern doodle explainer video. Thick black outlines, flat warm colors, simple prehistoric landscapes (grassland, caves, rocks, campfires), soft paper texture, no gradients, no photorealism",
    character: "a cheerful caveman with big shaggy brown hair and beard, round white face with dot eyes, wearing a ragged orange fur tunic, barefoot",
    textCard: { bg: "#f4ead7", ink: "#2b2118", font: "'Patrick Hand', 'Comic Sans MS', cursive" }
  },
  {
    id: "stickman",
    cat: "2D Doodle",
    name: "Stickman Putih",
    hint: "Explainer kehidupan sehari-hari, psikologi, fakta unik.",
    swatch: ["#ffffff", "#2f7de1"],
    style: "A clean hand-drawn 2D stick-figure cartoon still on a light background, modern doodle explainer style. Bold black lines, white round heads, flat accent colors (blue, yellow, orange), minimal background props, lots of empty space",
    character: "a simple stick figure with a big round white head, small dot eyes, expressive eyebrows, black line body",
    textCard: { bg: "#ffffff", ink: "#111111", font: "'Patrick Hand', 'Comic Sans MS', cursive" }
  },
  {
    id: "bible3d",
    cat: "3D",
    name: "Kisah Kitab 3D",
    hint: "Sejarah & peradaban kuno (Mesir, Babilonia, Romawi) gaya film animasi 3D.",
    swatch: ["#d9a441", "#3a2a1a"],
    style: "A cinematic 3D animated film still, stylized characters with soft subsurface skin, ancient Middle East and Egypt setting, warm golden torchlight, rich fabrics, epic composition, shallow depth of field",
    character: "",
    textCard: { bg: "#1b140d", ink: "#f3dfb0", font: "Georgia, 'Times New Roman', serif" }
  },
  {
    id: "historymap",
    cat: "2D Ilustrasi",
    name: "Sejarah Kartun Flat",
    hint: "Sejarah perang, kerajaan, tokoh dunia. Ilustrasi flat dengan peta.",
    swatch: ["#c0392b", "#f1e3c6"],
    style: "A flat 2D vector illustration still in the style of an animated history documentary. Muted vintage palette, parchment texture, simple characters with no mouths, occasional old maps and arrows",
    character: "",
    textCard: { bg: "#efe2c4", ink: "#3b2a1a", font: "Georgia, 'Times New Roman', serif" }
  },
  {
    id: "kids",
    cat: "Anak",
    name: "Kartun Anak Ceria",
    hint: "Dongeng & edukasi anak berbahasa Indonesia.",
    swatch: ["#ffcf3f", "#4cc2ff"],
    style: "A bright 2D children's book cartoon still, rounded shapes, thick soft outlines, cheerful saturated colors, cute expressive characters, simple friendly backgrounds",
    character: "",
    textCard: { bg: "#fff6d8", ink: "#1d3557", font: "'Baloo 2', 'Comic Sans MS', cursive" }
  },
  {
    id: "horror",
    cat: "Misteri",
    name: "Misteri Gelap",
    hint: "Cerita misteri, urban legend, true crime ringan.",
    swatch: ["#1f2633", "#b23a3a"],
    style: "A dark moody 2D illustrated still, graphic novel look, heavy shadows, limited palette of deep blue, black and blood red, grainy texture, cinematic framing, no gore",
    character: "",
    textCard: { bg: "#0d0f14", ink: "#e9e2d0", font: "Georgia, 'Times New Roman', serif" }
  },
  {
    id: "spaceinfo",
    cat: "2D Ilustrasi",
    name: "Sains Flat Neon",
    hint: "Sains, luar angkasa, tubuh manusia. Gaya explainer sains populer, warna terang.",
    swatch: ["#1b1f4b", "#ff4f8b"],
    style: "A vibrant flat vector illustration still in the style of a popular science explainer channel. Bold saturated colors on a dark navy background, soft gradients, rounded geometric shapes, cute simple creatures and planets, clean composition, no outlines",
    character: "",
    textCard: { bg: "#1b1f4b", ink: "#ffe14f", font: "'Baloo 2', system-ui, sans-serif" }
  },
  {
    id: "animepaint",
    cat: "Anime",
    name: "Anime Lukis Lembut",
    hint: "Kisah emosional, motivasi, cerita kehidupan. Latar lukisan cat air ala film anime.",
    swatch: ["#8fc7e8", "#f6d6a8"],
    style: "A hand-painted anime film still, soft watercolor backgrounds, warm natural light, lush detailed scenery, gentle expressive characters, nostalgic peaceful mood, cinematic wide framing",
    character: "",
    textCard: { bg: "#f7efe1", ink: "#2d3b4f", font: "Georgia, 'Times New Roman', serif" }
  },
  {
    id: "animedark",
    cat: "Anime",
    name: "Anime Sinematik Aksi",
    hint: "Sejarah perang, legenda, tokoh kuat. Garis tajam, kontras tinggi.",
    swatch: ["#111827", "#e11d48"],
    style: "A dramatic cinematic anime still, sharp clean line art, high contrast lighting, dynamic camera angles, intense expressions, detailed costumes, glowing rim light, epic atmosphere",
    character: "",
    textCard: { bg: "#0b0f19", ink: "#f43f5e", font: "Impact, 'Arial Black', sans-serif" }
  },
  {
    id: "clay",
    cat: "3D",
    name: "3D Clay Lucu",
    hint: "Edukasi ringan, resep, tips harian. Tokoh seperti mainan plastisin.",
    swatch: ["#f4a261", "#2a9d8f"],
    style: "A cute 3D claymation still, characters and props made of soft modeling clay with visible fingerprints, rounded chunky shapes, pastel colors, miniature diorama set, soft studio lighting, shallow depth of field",
    character: "",
    textCard: { bg: "#fde7d3", ink: "#264653", font: "'Baloo 2', 'Comic Sans MS', cursive" }
  },
  {
    id: "toy3d",
    cat: "3D",
    name: "3D Kartun Pixar-like",
    hint: "Dongeng, cerita hewan, kisah lucu. Gaya film animasi 3D keluarga.",
    swatch: ["#ffb703", "#219ebc"],
    style: "A high-quality 3D animated family film still, stylized characters with big expressive eyes, soft subsurface shading, vibrant colors, warm global illumination, playful composition",
    character: "",
    textCard: { bg: "#fff4d6", ink: "#023047", font: "'Baloo 2', 'Comic Sans MS', cursive" }
  },
  {
    id: "brick",
    cat: "3D",
    name: "Mainan Balok Plastik",
    hint: "Sejarah perang & peristiwa besar versi mainan balok (sedang viral di Shorts).",
    swatch: ["#e63946", "#ffd166"],
    style: "A 3D render still of a scene built from colorful plastic toy bricks and minifigure-style toy people, glossy plastic, studded surfaces, miniature photography look, tilt-shift depth of field, no brand logos",
    character: "",
    textCard: { bg: "#ffd166", ink: "#1d1d1d", font: "Impact, 'Arial Black', sans-serif" }
  },
  {
    id: "drakor",
    hidden: true, // disembunyikan dari pilihan sampai fitur dracin selesai; project lama tetap bisa memakainya
    cat: "Realis",
    name: "Drama Sinematik Viral",
    hint: "Drama 2 suara ala dracin: dihina, rahasia terbongkar, balas telak. Wajah & tempat Indonesia.",
    swatch: ["#e8b04a", "#3a1424"],
    style: "A cinematic photorealistic still from a viral vertical short drama, Indonesian characters in Indonesian settings (luxury Jakarta mansions, glass offices, wedding halls, hospital corridors, rainy streets, simple kampung houses). Dramatic high-contrast lighting with colored accent light, rich saturated color grade, tight framing, very expressive faces with visible emotion, shallow depth of field, 35mm lens, crisp detail",
    avoid: "watermark, signature, subtitles, any text, Korean letters, Hangul, Chinese characters, cartoon, illustration, extra limbs, extra fingers, distorted faces, blank expressionless faces, real celebrities",
    character: "",
    textCard: { bg: "#0e1116", ink: "#f4efe6", font: "'Helvetica Neue', Arial, sans-serif" }
  },
  {
    id: "realdoc",
    cat: "Realis",
    name: "Dokumenter Sinematik",
    hint: "Sejarah, true story, biografi. Seperti foto film dokumenter.",
    swatch: ["#3d3a35", "#c8a96a"],
    style: "A cinematic photorealistic documentary film still, natural film grain, anamorphic lens, moody desaturated color grade, realistic lighting, historically accurate costumes and settings, no text",
    avoid: "watermark, signature, subtitles, cartoon, illustration, extra limbs, distorted faces, real celebrities",
    character: "",
    textCard: { bg: "#0f0f0f", ink: "#e8dcc2", font: "Georgia, 'Times New Roman', serif" }
  },
  {
    id: "oilpaint",
    cat: "Realis",
    name: "Lukisan Minyak Klasik",
    hint: "Mitologi, kerajaan kuno, sejarah Eropa. Seperti lukisan museum.",
    swatch: ["#5a3d2b", "#d4a373"],
    style: "A classical oil painting still in the style of old master paintings, rich textured brushstrokes, dramatic chiaroscuro lighting, warm earthy palette, epic historical composition",
    avoid: "watermark, signature, subtitles, frame, photo, 3D render, extra limbs",
    character: "",
    textCard: { bg: "#2b1d14", ink: "#e9c46a", font: "Georgia, 'Times New Roman', serif" }
  },
  {
    id: "comic",
    cat: "2D Ilustrasi",
    name: "Komik / Manhwa",
    hint: "Kisah drama, balas dendam, cerita viral Reddit. Panel komik berwarna.",
    swatch: ["#ff006e", "#3a86ff"],
    style: "A full-color webtoon manhwa comic panel still, clean digital line art, cel shading, expressive dramatic faces, vivid colors, dynamic composition, no speech bubbles",
    character: "",
    textCard: { bg: "#ffffff", ink: "#ff006e", font: "Impact, 'Arial Black', sans-serif" }
  },
  {
    id: "pixel",
    cat: "2D Ilustrasi",
    name: "Pixel Art Retro",
    hint: "Fakta game, teknologi, cerita lucu. Gaya game 16-bit.",
    swatch: ["#2b2d42", "#06d6a0"],
    style: "A detailed 16-bit pixel art still, retro video game look, limited vibrant palette, crisp pixels, side-view or isometric scene, charming tiny characters",
    character: "",
    textCard: { bg: "#2b2d42", ink: "#06d6a0", font: "'Courier New', monospace" }
  },
  {
    id: "papercut",
    cat: "2D Ilustrasi",
    name: "Kolase Kertas",
    hint: "Psikologi, motivasi, fakta unik. Potongan kertas berlapis ala video essay.",
    swatch: ["#e9d8a6", "#ee9b00"],
    style: "A layered paper cut-out collage still, textured craft paper, visible paper edges and soft drop shadows, vintage magazine cutouts, muted warm palette, handmade stop-motion look",
    character: "",
    textCard: { bg: "#e9d8a6", ink: "#3d2c1e", font: "Georgia, 'Times New Roman', serif" }
  },
  {
    id: "nusantara",
    cat: "Lokal",
    name: "Cerita Rakyat Nusantara",
    hint: "Legenda & cerita rakyat Indonesia (Malin Kundang, Timun Mas). Nuansa batik & wayang.",
    swatch: ["#7f3b08", "#e6b655"],
    style: "A rich 2D illustration still inspired by Indonesian folklore art, batik patterns and wayang shadow puppet motifs in the borders and costumes, warm earthy palette of brown, gold and deep red, tropical village and palace settings",
    character: "",
    textCard: { bg: "#3b1f0b", ink: "#f2c46d", font: "Georgia, 'Times New Roman', serif" }
  },
  {"id":"islami3d","cat":"Islami","name":"Kisah Islami 3D","hint":"Kisah nabi dan sejarah Islam. Nabi tampil sebagai cahaya, tanpa wajah.","swatch":["#d9a441","#123a4f"],"style":"A cinematic 3D animated film still, warm golden desert light, ancient Arabian towns, tents and date palms, rich soft fabrics, volumetric light rays, reverent peaceful mood, epic composition","character":"a humble traveler in a simple cream robe and turban, seen from behind","avoid":"watermark, signature, subtitles, extra limbs, Arabic letters, Quran text, calligraphy text, any text","textCard":{"bg":"#0f2d3d","ink":"#f2d48a","font":"Georgia, 'Times New Roman', serif"}},
  {"id":"islamiface","cat":"Islami","name":"Islami Tanpa Wajah","hint":"Renungan, adab, dan keluarga muslim. Karakter berhijab dan bersarung tanpa wajah.","swatch":["#f6d6c8","#3f8f7f"],"style":"A soft flat 2D illustration still in pastel colors, faceless Muslim characters with smooth blank faces and no eyes, nose or mouth, modest clothing with hijab, peci and sarong, cozy Indonesian home and mosque backgrounds, gentle shadows","character":"a young Muslim woman in a soft sage hijab and cream dress, smooth blank face with no features","faceless":true,"avoid":"watermark, signature, subtitles, eyes, nose, mouth, facial features, extra limbs, photorealism, Arabic letters, Quran text, calligraphy text, any text","textCard":{"bg":"#fbf1e6","ink":"#2f5d54","font":"Georgia, 'Times New Roman', serif"}},
  {"id":"islamilight","cat":"Islami","name":"Cahaya & Ornamen Islami","hint":"Doa, hadits, dan motivasi. Tanpa orang, hanya lentera, masjid, dan pola geometris.","swatch":["#1b2a5a","#e3b75f"],"style":"A serene digital painting still with no people, glowing lanterns, mosque domes under a starry night sky, Islamic geometric patterns in gold and deep blue, soft volumetric light, drifting dust of light, peaceful spiritual mood","character":"no people, only light, architecture and nature","nonHuman":true,"avoid":"watermark, signature, subtitles, people, faces, Arabic letters, Quran text, calligraphy text, any text","textCard":{"bg":"#101a3d","ink":"#f0cf85","font":"Georgia, 'Times New Roman', serif"}},
  {"id":"islamiflat","cat":"Islami","name":"Sejarah Islam Ilustrasi","hint":"Peradaban Islam, ilmuwan Muslim, dan Wali Songo gaya ilustrasi buku sejarah.","swatch":["#b98b4e","#245c5c"],"style":"A detailed 2D storybook illustration still in the look of a Persian miniature crossed with a modern history book, parchment texture, teal and gold palette, domes, libraries and caravans, elegant linework","character":"a scholar in a teal robe and white turban holding a book","avoid":"watermark, signature, subtitles, photorealism, extra limbs, Arabic letters, Quran text, calligraphy text, any text","textCard":{"bg":"#f1e4c8","ink":"#245c5c","font":"Georgia, 'Times New Roman', serif"}},
  {"id":"facelessflat","cat":"Tanpa Wajah","name":"Karakter Tanpa Wajah","hint":"Psikologi, self improvement, dan cerita harian. Orang bersih tanpa wajah.","swatch":["#f5f1ea","#e26d5a"],"style":"A minimal modern flat vector illustration still, faceless people with smooth blank heads and no facial features, clean geometric bodies, limited palette of cream, coral and navy, simple everyday props, generous empty space, soft long shadows","character":"a young person in a coral hoodie and navy trousers, smooth blank face with no features","faceless":true,"avoid":"watermark, signature, subtitles, eyes, nose, mouth, facial features, photorealism, extra limbs","textCard":{"bg":"#f5f1ea","ink":"#22304a","font":"'Plus Jakarta Sans', system-ui, sans-serif"}},
  {"id":"silhouette","cat":"Tanpa Wajah","name":"Siluet Sinematik","hint":"Kisah nyata, motivasi gelap, dan cerita haru. Wajah tertutup bayangan.","swatch":["#f08a3c","#14131f"],"style":"A cinematic backlit silhouette still, figures rendered as solid black shapes against a dramatic sunset or foggy glow, faces fully in shadow, strong rim light, long shadows, atmospheric haze, minimal composition","character":"a lone figure in a long coat, entirely in black silhouette","faceless":true,"avoid":"watermark, signature, subtitles, visible facial features, extra limbs","textCard":{"bg":"#14131f","ink":"#f6b26b","font":"'Bebas Neue', Impact, sans-serif"}},
  {"id":"statue","cat":"Tanpa Wajah","name":"Patung Stoik","hint":"Stoik, filsafat, dan mental kuat. Patung marmer di latar gelap.","swatch":["#d8d4cc","#111111"],"style":"A dramatic dark still of a classical white marble statue under a single hard spotlight, deep black background, fine cracks in the stone, drifting smoke and dust, high contrast, cinematic and powerful","character":"a classical bearded marble statue with a stern expression","nonHuman":true,"avoid":"watermark, signature, subtitles, living people, cartoon, extra limbs","textCard":{"bg":"#0d0d0d","ink":"#e8e4dc","font":"'Cinzel', Georgia, serif"}},
  {"id":"fruit","cat":"Viral","name":"Drama Buah 3D","hint":"Sinetron buah bicara yang lagi ramai di TikTok dan Reels. Lucu dan ramah keluarga.","swatch":["#ff5d73","#ffd23f"],"style":"A glossy 3D animated film still of anthropomorphic talking fruits with big expressive cartoon eyes, tiny arms and legs, a miniature soap-opera set in a colorful Indonesian kitchen and market, bright soft studio light, shallow depth of field, playful and family friendly","character":"a cute strawberry character with big glossy eyes and a tiny pink scarf","nonHuman":true,"avoid":"watermark, signature, subtitles, human characters, sexual content, gore, extra limbs","textCard":{"bg":"#ffe9ec","ink":"#c92a4b","font":"'Lilita One', Impact, sans-serif"}},
  {"id":"talkingobject","cat":"Viral","name":"Benda Bicara 3D","hint":"Benda sehari-hari yang curhat dan menyindir. Format pendek yang mudah viral.","swatch":["#42c6ff","#ffb347"],"style":"A polished 3D animated film still of an everyday object brought to life with a big expressive cartoon face, huge eyes and a talking mouth, placed in its real everyday setting, soft studio lighting, vivid colors, slightly exaggerated proportions, close and funny framing","character":"a dented rice cooker with big tired eyes and a sarcastic mouth","nonHuman":true,"avoid":"watermark, signature, subtitles, human characters, extra limbs","textCard":{"bg":"#eaf7ff","ink":"#114b6e","font":"'Fredoka', system-ui, sans-serif"}},
  {"id":"cozynight","cat":"Tenang","name":"Malam Tenang","hint":"Cerita pengantar tidur dan relaksasi. Durasi tonton panjang.","swatch":["#27345e","#f4c98b"],"style":"A cozy hand-painted animated film still at night, gentle rain on a wooden village house, warm lamp light through small windows, soft mist and fireflies, calm muted blues with warm amber accents, slow peaceful mood, no harsh contrast","character":"an old cat curled up beside a warm lamp","avoid":"watermark, signature, subtitles, scary elements, harsh light, extra limbs","textCard":{"bg":"#1c2545","ink":"#f4d7a8","font":"Georgia, 'Times New Roman', serif"}},
  {"id":"videoessay","cat":"Edukasi","name":"Video Essay Kolase","hint":"Penjelasan ekonomi, teknologi, dan berita gaya video essay.","swatch":["#f7d13d","#1e1e1e"],"style":"A bold editorial video-essay collage still, cut-out halftone photos, torn newspaper paper, hand-drawn yellow arrows and circles, simple charts, flat black and yellow accent colors, clean magazine layout","character":"a cut-out halftone figure in a dark suit","avoid":"watermark, signature, subtitles, long readable text, extra limbs","textCard":{"bg":"#f7d13d","ink":"#1e1e1e","font":"'Archivo Black', Impact, sans-serif"}},
  {"id":"darktech","cat":"Edukasi","name":"Infografis Gelap 3D","hint":"Uang, penipuan online, dan keamanan digital. Topik dengan nilai iklan tinggi.","swatch":["#22d3ee","#0b1220"],"style":"A sleek dark 3D isometric explainer still, glowing cyan and emerald data lines, floating phones, coins and shields on a matte black background, clean minimal composition, subtle reflections, modern tech documentary mood","character":"a small hooded figure made of glowing cyan lines","avoid":"watermark, signature, subtitles, readable numbers, brand logos, extra limbs","textCard":{"bg":"#0b1220","ink":"#67e8f9","font":"'Orbitron', system-ui, sans-serif"}},
  {"id":"vintagefoto","cat":"Realis","name":"Foto Tempo Dulu","hint":"Indonesia tempo dulu seperti foto lama yang diwarnai ulang. Untuk ilustrasi, bukan arsip asli.","swatch":["#c2a878","#4a3b2a"],"style":"A hand-colorized vintage photograph still from early twentieth century Indonesia, soft film grain, faded warm colors, slight scratches and vignette, period clothing and streets, documentary mood","character":"an Indonesian villager in a batik sarong and woven hat","avoid":"watermark, signature, subtitles, modern objects, frames, extra limbs","textCard":{"bg":"#2f261b","ink":"#e6d3a8","font":"Georgia, 'Times New Roman', serif"}}
  ,{
    id: "realuniversal", cat: "Realis", name: "Foto Realistis Universal",
    hint: "Biografi, kisah nyata dan sejarah dunia. Wajah, tempat dan zaman mengikuti cerita.",
    swatch: ["#e3bd91", "#41566d"],
    style: "Photorealistic cinematic still with authentic diverse adult subjects, natural skin texture, believable anatomy, realistic locations, period-accurate clothing and props, subtle film grain and natural light; match the story's geographic location and historical era",
    character: "", figure: "photo", avoid: "watermark, signature, subtitles, cartoon, extra limbs, anachronisms",
    textCard: { bg: "#202a35", ink: "#f7e2bc", font: "Georgia, serif" }
  }, {
    id: "voxelgame", cat: "3D", name: "Game Balok 3D",
    hint: "Petualangan, fakta unik, dan edukasi ringan. Dunia voxel berwarna cerah.",
    swatch: ["#71bd49", "#4bb6e8"],
    style: "Colorful voxel game still with cubic terrain, block-shaped figures, crisp square textures, chunky geometry, bright daylight and playful spatial composition",
    character: "", figure: "symbol", figureRule: "All people are block-shaped voxel characters with square heads and simple faces", figureFace: "through body pose and simple pixel facial expressions", figureAvoid: "realistic flesh, rounded photorealistic bodies",
    textCard: { bg: "#234532", ink: "#f2e68e", font: "'Courier New', monospace" }
  }, {
    id: "isominiature", cat: "3D", name: "Isometrik Miniatur",
    hint: "Bisnis, kota, sejarah dan penjelasan proses. Dunia mini dari sudut isometrik.",
    swatch: ["#a9e1db", "#e8a878"],
    style: "Clean isometric miniature diorama, orthographic elevated three-quarter camera, small detailed buildings and props, matte pastel materials, soft ambient shadows, simple coherent layout",
    character: "", textCard: { bg: "#e9f6f3", ink: "#24545a", font: "system-ui, sans-serif" }
  }, {
    id: "stickmanclothes", cat: "2D Doodle", name: "Stickman Berbaju",
    hint: "Profesi, edukasi, dan cerita sehari-hari. Stickman dengan pakaian sesuai peran.",
    swatch: ["#f4f1e8", "#5085b0"],
    style: "Minimal hand-drawn stick figure illustration on white paper, round heads, thin black line limbs, simple expressive faces and flat colored clothing appropriate to each person's role, sparse props",
    character: "", figure: "symbol", figureRule: "Every person is a simple stick figure wearing recognizable role-appropriate clothing", figureFace: "through simple dot eyes, eyebrows and posture", figureAvoid: "realistic anatomy, photorealism, 3D",
    textCard: { bg: "#faf8ee", ink: "#26384a", font: "system-ui, sans-serif" }
  }, {
    id: "mangaink", cat: "2D Ilustrasi", name: "Manga Hitam Putih",
    hint: "Detektif, horor, dan drama intens. Tinta hitam serta tekstur screentone.",
    swatch: ["#f2f2eb", "#171717"],
    style: "Black and white manga illustration, expressive ink linework, stark blacks, delicate crosshatching, halftone screentones, dramatic framing, single scene without comic panels",
    character: "", textCard: { bg: "#f5f4ee", ink: "#181818", font: "Impact, sans-serif" }
  }, {
    id: "filmnoir", cat: "Realis", name: "Film Noir",
    hint: "Kriminal, investigasi, misteri perkotaan. Fotografi monokrom berkontras tinggi.",
    swatch: ["#11151b", "#b7bec7"],
    style: "Classic monochrome film noir cinematography, realistic subjects, high contrast chiaroscuro, directional light, deep shadows, atmospheric haze and restrained film grain, period and location appropriate to the narrative",
    character: "", figure: "photo", avoid: "watermark, subtitles, color tint, illustration, extra limbs",
    textCard: { bg: "#16191e", ink: "#f0eee8", font: "Georgia, serif" }
  }, {
    id: "feltstopmotion", cat: "3D", name: "Stop-motion Kain Flanel",
    hint: "Dongeng, keluarga, dan edukasi. Boneka kain dengan jahitan dan serat wol.",
    swatch: ["#e4ae83", "#799d87"],
    style: "Handcrafted felt and wool stop-motion puppet still, visible stitched seams and fluffy textile fibers, tactile miniature sets, soft diffuse studio lighting, charming deliberately handmade shapes",
    character: "", textCard: { bg: "#f7e6d4", ink: "#6a493a", font: "Georgia, serif" }
  }, {
    id: "rubberhose", cat: "2D Doodle", name: "Kartun Klasik 1930-an",
    hint: "Komedi dan nostalgia. Kartun klasik dengan gerakan lentur dan garis tinta.",
    swatch: ["#e5d0a7", "#322d27"],
    style: "Original 1930s rubber-hose cartoon still, rounded simple shapes, flowing noodle-like limbs, expressive eyes, hand-inked outlines, warm sepia paper and small film grain, vintage composition",
    character: "", textCard: { bg: "#f0dfbb", ink: "#392d21", font: "Georgia, serif" }
  }, {
    id: "technicalcutaway", cat: "Edukasi", name: "Ilustrasi Teknik Cutaway",
    hint: "Mesin, penemuan, anatomi dan cara kerja benda. Potongan teknis yang jelas.",
    swatch: ["#e4f1ef", "#346b91"],
    style: "Precise educational technical cutaway illustration showing visible internal mechanisms appropriate to the subject, fine drawing lines, restrained blue accents, clear spatial relationships, clean pale blueprint background, no invented labels",
    character: "", avoid: "watermark, signature, subtitles, illegible labels, decorative clutter",
    textCard: { bg: "#eaf4f5", ink: "#214d67", font: "system-ui, sans-serif" }
  }, {
    id: "urbansketch", cat: "2D Ilustrasi", name: "Sketsa Tinta & Cat Air",
    hint: "Perjalanan, budaya, dan suasana kota. Ilustrasi buku sketsa dengan tinta dan cat air.",
    swatch: ["#f2e7d1", "#6f9293"],
    style: "Travel sketch illustration with lively fine pen contours, transparent watercolor washes, textured ivory paper, selective architectural detail, natural restrained colors and observational composition",
    character: "", textCard: { bg: "#f7efdf", ink: "#334b50", font: "Georgia, serif" }
  }, {
    id: "lowpoly", cat: "3D", name: "Low Poly Sinematik",
    hint: "Petualangan, geografi, dan cerita fantasi. Bentuk geometris dengan cahaya sinematik.",
    swatch: ["#c08a71", "#466a79"],
    style: "Stylized low-poly 3D still, deliberate triangular polygon facets, flat shaded geometric landscapes and figures, coherent color palette, cinematic atmospheric perspective and soft dramatic light",
    character: "", textCard: { bg: "#263b48", ink: "#f6d5a5", font: "system-ui, sans-serif" }
  }, {
    id: "shadowpuppet", cat: "Lokal", name: "Teater Wayang Bayangan",
    hint: "Legenda dan kisah budaya. Siluet wayang berornamen di layar bercahaya.",
    swatch: ["#e0aa58", "#34231d"],
    style: "Traditional Indonesian shadow puppet theatre inspired illustration, intricate flat leather puppet silhouettes and ornamental cutouts, warm amber backlit screen, graceful distinct poses, layered translucent shadows",
    character: "", figure: "symbol", figureRule: "Every figure is a flat articulated shadow puppet", figureFace: "through puppet pose and silhouette", figureAvoid: "photorealistic bodies, 3D skin, modern costumes unless needed by the story",
    textCard: { bg: "#38291d", ink: "#f4d299", font: "Georgia, serif" }
  }
];

// Cara aturan wajah Indonesia berlaku per gaya.
// symbol = tokohnya simbol (stickman, siluet, mainan): bentuk tubuh mengikuti gaya, Indonesia hanya lewat latar dan properti.
// photo = foto realistis: wajah Indonesia natural dan beragam, anatomi dijaga. Gaya lain memakai aturan ilustrasi.
const FIGURES = {
  stickman: {
    figure: "symbol",
    figureRule: "Every person is a simple stick figure: a big round white head, small dot eyes, eyebrows, and thin black single-line arms, legs and torso. Never give a person a real body",
    figureFace: "shown only with eyebrows, dot eyes and the pose of the line arms",
    figureAvoid: "realistic human body, muscles, fleshy limbs, thick arms or legs, skin color, brown skin, realistic face, nose, lips, hair, realistic clothing, photorealism, anime, 3D"
  },
  caveman: {
    figure: "symbol",
    figureRule: "Every person is drawn as a simple doodle cartoon character with a round white face and dot eyes, the same drawing style in every picture",
    figureFace: "shown with simple dot eyes, eyebrows and a big doodle pose",
    figureAvoid: "realistic human body, realistic face, realistic skin, photorealism, 3D"
  },
  silhouette: {
    figure: "symbol",
    figureRule: "Every person is a solid black silhouette with no visible skin, face or clothing color",
    figureFace: "shown only through the outline and pose of the body",
    figureAvoid: "visible skin, visible clothing color, lit faces"
  },
  brick: {
    figure: "symbol",
    figureRule: "Every person is a plastic minifigure-style toy with a simple printed face",
    figureFace: "shown with a simple printed toy face and the pose of the toy",
    figureAvoid: "real people, realistic skin, realistic human body"
  },
  darktech: {
    figure: "symbol",
    figureRule: "Every person is a small hooded figure made of glowing cyan lines, with no visible face or skin",
    figureFace: "shown only through the pose of the figure",
    figureAvoid: "real people, realistic skin, realistic face"
  },
  drakor: { figure: "photo", bigEmotion: true },
  realdoc: { figure: "photo" },
  vintagefoto: { figure: "photo" }
};
for (const st of STYLES) Object.assign(st, FIGURES[st.id]);

export function getStyle(id) {
  return STYLES.find((s) => s.id === id) || STYLES[0];
}

export const STYLE_CATS = ["Semua", ...new Set(STYLES.map((s) => s.cat))];
