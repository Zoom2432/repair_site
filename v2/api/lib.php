<?php
/* Общие функции для api/*.php. Напрямую не открывается (см. api/.htaccess). */
declare(strict_types=1);
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === 'lib.php') { http_response_code(404); exit; }

const SITE_HOST = 'statov.ru';
define('DOCROOT', dirname(__DIR__));                 // ~/www/statov.ru
define('PRIV', dirname(DOCROOT, 2) . '/statov-private'); // ~/statov-private — вне сайта, из интернета не видна
define('CONTENT_FILE', DOCROOT . '/data/content.js');

function priv(string $sub = ''): string {
  $d = PRIV . ($sub === '' ? '' : '/' . $sub);
  if (!is_dir($d)) { @mkdir($d, 0700, true); }
  return $d;
}

function out($data, int $code = 200): void {
  http_response_code($code);
  header('Content-Type: application/json; charset=utf-8');
  header('Cache-Control: no-store');
  header('X-Content-Type-Options: nosniff');
  echo json_encode($data, JSON_UNESCAPED_UNICODE);
  exit;
}
function fail(string $msg, int $code = 400, array $extra = []): void { out(['ok' => false, 'error' => $msg] + $extra, $code); }

function client_ip(): string { return $_SERVER['HTTP_X_REAL_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0'; }

/* Запросы только с нашего сайта (защита от подделки запросов с чужих страниц) */
function same_origin(): void {
  $o = $_SERVER['HTTP_ORIGIN'] ?? '';
  if ($o === '') { $o = $_SERVER['HTTP_REFERER'] ?? ''; }
  if ($o === '') { return; }
  $h = parse_url($o, PHP_URL_HOST) ?: '';
  if ($h !== SITE_HOST && $h !== 'www.' . SITE_HOST) { fail('Запрос не с сайта', 403); }
}

/* Ограничение частоты: не больше $max событий за $sec секунд с одного адреса */
function rate_limit(string $key, int $max, int $sec): bool {
  $f = priv('rate') . '/' . preg_replace('/[^a-z0-9_.-]/i', '_', $key) . '.json';
  $now = time();
  $fh = fopen($f, 'c+');
  if (!$fh) { return true; }
  flock($fh, LOCK_EX);
  $list = json_decode(stream_get_contents($fh) ?: '[]', true) ?: [];
  $list = array_values(array_filter($list, fn($t) => $t > $now - $sec));
  $okay = count($list) < $max;
  if ($okay) { $list[] = $now; }
  ftruncate($fh, 0); rewind($fh); fwrite($fh, json_encode($list));
  flock($fh, LOCK_UN); fclose($fh);
  return $okay;
}

/* Данные сайта (то, что правится в админке) */
function content_text(): string { return (string)@file_get_contents(CONTENT_FILE); }
function content_data(?string $txt = null): ?array {
  $txt = $txt ?? content_text();
  $i = strpos($txt, 'window.CONTENT');
  if ($i === false) { return null; }
  $a = strpos($txt, '{', $i); $b = strrpos($txt, '}');
  if ($a === false || $b === false) { return null; }
  $d = json_decode(substr($txt, $a, $b - $a + 1), true);
  return is_array($d) ? $d : null;
}

function h(string $s): string { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }

/* Письмо (с вложением или без) через почту хостинга */
function send_mail(string $to, string $subject, string $html, ?string $replyTo = null, ?array $file = null): bool {
  $from = 'info@' . SITE_HOST;
  $enc = fn($s) => '=?UTF-8?B?' . base64_encode($s) . '?=';
  $headers = ['From: ' . $enc('Сайт ' . SITE_HOST) . " <$from>", 'MIME-Version: 1.0'];
  if ($replyTo && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) { $headers[] = "Reply-To: $replyTo"; }
  if ($file) {
    $bnd = 'b' . bin2hex(random_bytes(12));
    $headers[] = "Content-Type: multipart/mixed; boundary=\"$bnd\"";
    $body = "--$bnd\r\nContent-Type: text/html; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
      . chunk_split(base64_encode($html))
      . "--$bnd\r\nContent-Type: " . $file['type'] . '; name="' . $enc($file['name']) . "\"\r\n"
      . "Content-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"" . $enc($file['name']) . "\"\r\n\r\n"
      . chunk_split(base64_encode((string)file_get_contents($file['path'])))
      . "--$bnd--\r\n";
  } else {
    $headers[] = 'Content-Type: text/html; charset=utf-8';
    $headers[] = 'Content-Transfer-Encoding: base64';
    $body = chunk_split(base64_encode($html));
  }
  return mail($to, $enc($subject), $body, implode("\r\n", $headers), '-f ' . $from);
}
