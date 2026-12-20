<?php
/* Заявка с сайта: письмо на почту из админки (Контакты → «Куда приходят заявки») + копия на сервере. */
declare(strict_types=1);
require __DIR__ . '/lib.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { fail('Нужен POST', 405); }
same_origin();

$ip = client_ip();
if (!rate_limit('lead_' . $ip, 6, 600)) { fail('Слишком много заявок подряд. Позвоните, пожалуйста, или попробуйте через 10 минут.', 429); }

$subject = trim((string)($_POST['subject'] ?? 'Заявка с сайта'));
$subject = mb_substr(preg_replace('/[\r\n]+/', ' ', $subject), 0, 120);
$fields = json_decode((string)($_POST['fields'] ?? '{}'), true);
if (!is_array($fields)) { fail('Неверные данные формы'); }

/* приводим поля к строкам и ограничиваем размер */
$clean = [];
foreach ($fields as $k => $v) {
  if (count($clean) >= 40) { break; }
  $k = mb_substr(trim((string)$k), 0, 80);
  $v = mb_substr(trim(is_scalar($v) ? (string)$v : json_encode($v, JSON_UNESCAPED_UNICODE)), 0, 5000);
  if ($k !== '' && $v !== '') { $clean[$k] = $v; }
}
$phone = preg_replace('/\D/', '', $clean['Телефон'] ?? '');
if (strlen($phone) < 10) { fail('Укажите телефон — по нему Пётр с вами свяжется.'); }

/* вложение (планировка): до 10 МБ, только картинки и PDF */
$file = null;
if (!empty($_FILES['file']) && ($_FILES['file']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE) {
  $f = $_FILES['file'];
  if ($f['error'] !== UPLOAD_ERR_OK) { fail('Файл не загрузился. Пришлите его в мессенджер после звонка.'); }
  if ($f['size'] > 10 * 1024 * 1024) { fail('Файл больше 10 МБ — пришлите его в мессенджер после звонка.'); }
  $type = (new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']) ?: '';
  $allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif', 'application/pdf'];
  if (!in_array($type, $allowed, true)) { fail('Можно приложить фото (JPG, PNG, HEIC) или PDF.'); }
  $name = preg_replace('/[^\p{L}\p{N}._ -]+/u', '_', basename((string)$f['name'])) ?: 'file';
  $file = ['path' => $f['tmp_name'], 'type' => $type, 'name' => mb_substr($name, 0, 100)];
}

$c = content_data() ?? [];
$to = trim((string)($c['contacts']['leadEmail'] ?? '')) ?: trim((string)($c['contacts']['email'] ?? ''));
if (!filter_var($to, FILTER_VALIDATE_EMAIL)) { $to = 'pstatov@yandex.ru'; }

$when = date('d.m.Y H:i');
$rows = '';
foreach ($clean as $k => $v) {
  $val = h($v);
  if ($k === 'Страница' && preg_match('~^https://~', $v)) { $val = '<a href="' . h($v) . '">' . h($v) . '</a>'; }
  $rows .= '<tr><td style="padding:6px 10px;border:1px solid #ddd;color:#555;vertical-align:top;white-space:nowrap">' . h($k)
    . '</td><td style="padding:6px 10px;border:1px solid #ddd;white-space:pre-line">' . $val . '</td></tr>';
}
$tel = '+' . (strlen($phone) === 10 ? '7' . $phone : preg_replace('/^8/', '7', $phone));
$html = '<div style="font:15px/1.45 Arial,sans-serif;color:#111">'
  . '<p style="font-size:18px;margin:0 0 6px"><b>' . h($subject) . '</b></p>'
  . '<p style="margin:0 0 12px;color:#555">' . $when . ' · <a href="tel:' . h($tel) . '">' . h($clean['Телефон']) . '</a></p>'
  . '<table style="border-collapse:collapse">' . $rows . '</table>'
  . ($file ? '<p style="color:#555">Во вложении: ' . h($file['name']) . '</p>' : '') . '</div>';

/* копия заявки на сервере — на случай, если письмо потеряется */
$id = date('Ymd-His') . '-' . bin2hex(random_bytes(3));
$rec = ['id' => $id, 'time' => date('c'), 'subject' => $subject, 'fields' => $clean, 'file' => $file['name'] ?? null];
if ($file) { @copy($file['path'], priv('leads/files') . '/' . $id . '-' . $file['name']); }
@file_put_contents(priv('leads') . '/' . date('Y-m') . '.jsonl', json_encode($rec, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);

$replyTo = $clean['Почта для ответа'] ?? null;
if (!send_mail($to, $subject, $html, $replyTo, $file)) {
  fail('Не получилось отправить письмо', 502);
}
out(['ok' => true]);
