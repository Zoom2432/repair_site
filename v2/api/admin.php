<?php
/* API админки: вход по паролю, загрузка и сохранение данных сайта и фото.
   Пароль хранится только в виде хэша в ~/statov-private/admin.json (задаётся командой api/setpass.php по SSH). */
declare(strict_types=1);
require __DIR__ . '/lib.php';

same_origin();
header('X-Robots-Tag: noindex');

/* сессия: свои файлы в закрытой папке, cookie только по https и только для нашего сайта */
session_save_path(priv('sessions'));
ini_set('session.gc_maxlifetime', (string)(30 * 86400));
session_name('statov_adm');
session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Strict']);
session_start();

$a = $_GET['a'] ?? '';
$post = $_SERVER['REQUEST_METHOD'] === 'POST';
/* все изменяющие запросы — только POST и только из админки (свой заголовок не подделать с чужого сайта) */
if ($post && ($_SERVER['HTTP_X_ADMIN'] ?? '') !== '1') { fail('Запрос не из админки', 403); }

function admin_cfg(): array { return json_decode((string)@file_get_contents(PRIV . '/admin.json'), true) ?: []; }
function authed(): bool {
  $c = admin_cfg();
  return !empty($_SESSION['ok']) && ($_SESSION['pv'] ?? '') === ($c['pv'] ?? '-');
}
function need_auth(): void { if (!authed()) { fail('Нужно войти', 401); } }
function version(string $txt): string { return substr(sha1($txt), 0, 16); }

/* пути фото: только media/objects/<адрес объекта>/<номер>[-md|-sm].jpg */
const PHOTO_RE = '~^media/objects/[a-z0-9][a-z0-9-]{0,60}/[0-9]{1,4}(-md|-sm)?\.jpg$~';

switch ($a) {

case 'status':
  out(['ok' => true, 'auth' => authed(), 'hasPassword' => !empty(admin_cfg()['hash'])]);

case 'login':
  if (!$post) { fail('Нужен POST', 405); }
  $ip = client_ip();
  if (!rate_limit('login_' . $ip, 8, 900) || !rate_limit('login_all', 40, 900)) {
    fail('Слишком много попыток входа. Подождите 15 минут.', 429);
  }
  $c = admin_cfg();
  if (empty($c['hash'])) { fail('Пароль ещё не задан', 409); }
  $pass = (string)($_POST['password'] ?? '');
  usleep(300000); // небольшая пауза против перебора
  if (!password_verify($pass, $c['hash'])) { fail('Неверный пароль', 403); }
  session_regenerate_id(true);
  $_SESSION['ok'] = 1; $_SESSION['pv'] = $c['pv'] ?? '';
  if (!empty($_POST['remember'])) { // «запомнить» — cookie на 30 дней
    setcookie(session_name(), session_id(), ['expires' => time() + 30 * 86400, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Strict']);
  }
  out(['ok' => true]);

case 'logout':
  $_SESSION = []; session_destroy();
  setcookie(session_name(), '', ['expires' => time() - 3600, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Strict']);
  out(['ok' => true]);

case 'load':
  need_auth();
  $txt = content_text();
  if ($txt === '') { fail('Не найден файл data/content.js', 500); }
  out(['ok' => true, 'content' => $txt, 'version' => version($txt)]);

case 'password':
  if (!$post) { fail('Нужен POST', 405); }
  need_auth();
  $p = (string)($_POST['password'] ?? '');
  if (mb_strlen($p) < 10) { fail('Пароль должен быть не короче 10 символов.'); }
  $c = admin_cfg();
  $c['hash'] = password_hash($p, PASSWORD_DEFAULT);
  $c['pv'] = bin2hex(random_bytes(8));     // новый пароль — выходят все другие устройства
  $c['changed'] = date('c');
  file_put_contents(PRIV . '/admin.json', json_encode($c), LOCK_EX); @chmod(PRIV . '/admin.json', 0600);
  $_SESSION['pv'] = $c['pv'];
  out(['ok' => true]);

case 'save':
  if (!$post) { fail('Нужен POST', 405); }
  need_auth();
  $txt = (string)($_POST['content'] ?? '');
  $base = (string)($_POST['base'] ?? '');
  $force = !empty($_POST['force']);
  if (strlen($txt) > 5 * 1024 * 1024 || content_data($txt) === null) { fail('Данные повреждены, сохранение отменено.'); }

  $lock = fopen(priv() . '/save.lock', 'c'); flock($lock, LOCK_EX);
  $cur = content_text();
  if (!$force && $base !== version($cur)) { fail('conflict', 409, ['conflict' => true]); }

  /* фото: проверяем все до записи */
  $files = [];
  foreach ($_FILES['photo']['name'] ?? [] as $i => $_) {
    $path = (string)($_POST['photoPath'][$i] ?? '');
    if (!preg_match(PHOTO_RE, $path)) { fail('Неверное имя фото: ' . $path); }
    if (($_FILES['photo']['error'][$i] ?? 1) !== UPLOAD_ERR_OK) { fail('Фото не загрузилось: ' . $path); }
    $tmp = $_FILES['photo']['tmp_name'][$i];
    $info = @getimagesize($tmp);
    if (!$info || $info[2] !== IMAGETYPE_JPEG) { fail('Файл не похож на фото JPEG: ' . $path); }
    $files[] = [$tmp, $path];
  }
  $del = json_decode((string)($_POST['del'] ?? '[]'), true) ?: [];

  /* резервная копия текущей версии (храним 200 последних) */
  $bk = priv('backups');
  if ($cur !== '') { file_put_contents($bk . '/content-' . date('Ymd-His') . '.js', $cur); }
  $old = glob($bk . '/content-*.js') ?: []; sort($old);
  foreach (array_slice($old, 0, max(0, count($old) - 200)) as $f) { @unlink($f); }

  foreach ($files as [$tmp, $path]) {
    $dst = DOCROOT . '/' . $path;
    if (!is_dir(dirname($dst))) { mkdir(dirname($dst), 0755, true); }
    if (!move_uploaded_file($tmp, $dst)) { fail('Не удалось сохранить фото: ' . $path, 500); }
    @chmod($dst, 0644);
  }
  foreach ($del as $path) {
    if (is_string($path) && preg_match(PHOTO_RE, $path)) {
      $f = DOCROOT . '/' . $path;
      if (is_file($f)) { @unlink($f); }
      $dir = dirname($f);
      if (is_dir($dir) && count(scandir($dir)) === 2) { @rmdir($dir); }
    }
  }
  /* сам файл данных — через временный, чтобы сайт никогда не увидел половину файла */
  $tmpc = CONTENT_FILE . '.tmp';
  file_put_contents($tmpc, $txt); @chmod($tmpc, 0644);
  rename($tmpc, CONTENT_FILE);
  flock($lock, LOCK_UN);
  out(['ok' => true, 'version' => version($txt)]);

default:
  fail('Неизвестное действие', 404);
}
