<?php
/* Задать пароль админки. Запускается только на сервере по SSH (из интернета не открывается):
   php ~/www/statov.ru/api/setpass.php
   Пароль вводится в терминале и не отображается; на сервере хранится только хэш. */
declare(strict_types=1);
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }

$priv = dirname(__DIR__, 3) . '/statov-private';
if (!is_dir($priv)) { mkdir($priv, 0700, true); }

function ask(string $q): string {
  fwrite(STDOUT, $q);
  @shell_exec('stty -echo 2>/dev/null');
  $v = rtrim((string)fgets(STDIN), "\r\n");
  @shell_exec('stty echo 2>/dev/null');
  fwrite(STDOUT, "\n");
  return $v;
}
$p1 = ask('Новый пароль админки (не короче 10 символов): ');
if (mb_strlen($p1) < 10) { fwrite(STDERR, "Пароль короче 10 символов. Ничего не изменено.\n"); exit(1); }
$p2 = ask('Повторите пароль: ');
if ($p1 !== $p2) { fwrite(STDERR, "Пароли не совпадают. Ничего не изменено.\n"); exit(1); }

$f = $priv . '/admin.json';
$c = json_decode((string)@file_get_contents($f), true) ?: [];
$c['hash'] = password_hash($p1, PASSWORD_DEFAULT);
$c['pv'] = bin2hex(random_bytes(8));
$c['changed'] = date('c');
file_put_contents($f, json_encode($c), LOCK_EX);
chmod($f, 0600);
fwrite(STDOUT, "Готово: пароль задан. Вход: https://statov.ru/admin.html\n");
