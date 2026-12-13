<?php
declare(strict_types=1);
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: private, no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');
header('X-Frame-Options: SAMEORIGIN');
header("Content-Security-Policy: default-src 'self'; base-uri 'self'; frame-ancestors 'self'; object-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; media-src 'self' blob: data:; connect-src 'self'");

$config = json_decode(base64_decode('__PUBLIC_SETTINGS__'), false, 512, JSON_THROW_ON_ERROR);
$now = (int) floor(microtime(true) * 1000);
$launch = $config->launch;
$deadline = __LAUNCH_MS__;
$waiting = $launch->enabled && (!$deadline || $now < $deadline);
if ($waiting) {
    // The browser gets only the launch presentation until the server opens the site.
    $fields = ['general','branding','theme','design','launch','discord','mascot',
               'seasonal','audio','cursor','animations'];
    $view = (object) array_intersect_key((array) $config, array_flip($fields));
    $view->sections = new stdClass();
    $view->copy = (object) ['launch'=>$config->copy->launch, 'mascot'=>$config->copy->mascot,
                             'status'=>new stdClass()];
    $title = $launch->title;
    $description = $launch->mode === 'timer' ? '' : $launch->message;
} else {
    $view = $config;
    $title = implode(' ', $config->hero->titleLines);
    $description = $config->hero->description;
}
$view->launch->enabled = $waiting;
$view->serverTime = $now;
function escapeText(string $value): string {
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}
?>
__DOCUMENT__
