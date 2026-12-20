<?php
// Router for the optional PHP development server.
$path = rawurldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));
if (preg_match('~(?:^|/)(?:data|tests|\.git)(?:/|$)~i', $path)) {
    http_response_code(403); exit('Forbidden');
}
return false;
