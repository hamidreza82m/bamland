<?php
session_start();
header('Content-Type: text/html; charset=utf-8');

if (empty($_SESSION['bamland_admin'])) {
    http_response_code(403);
    die('دسترسی غیرمجاز');
}

$jsonFile = dirname(__DIR__) . '/data/menu.json';
$uploadDir = dirname(__DIR__) . '/uploads/';
if (!is_dir($uploadDir)) {
    @mkdir($uploadDir, 0755, true);
}

function load_menu($path) {
    if (!file_exists($path)) {
        return [
            'version' => 2,
            'updatedAt' => date('c'),
            'gallery' => [],
            'categories' => default_categories(),
            'items' => [],
        ];
    }
    $raw = file_get_contents($path);
    $data = json_decode($raw, true);
    if (!is_array($data)) {
        $data = ['items' => []];
    }
    if (!isset($data['items']) || !is_array($data['items'])) $data['items'] = [];
    if (!isset($data['gallery']) || !is_array($data['gallery'])) $data['gallery'] = [];
    if (empty($data['categories'])) $data['categories'] = default_categories();
    return $data;
}

function default_categories() {
    return [
        'pizza' => ['id' => 'pizza', 'name' => 'پیتزا ایتالیایی', 'order' => 1],
        'burgers' => ['id' => 'burgers', 'name' => 'برگر', 'order' => 2],
        'pasta' => ['id' => 'pasta', 'name' => 'پاستا', 'order' => 3],
        'salads' => ['id' => 'salads', 'name' => 'سالاد', 'order' => 4],
        'appetizers' => ['id' => 'appetizers', 'name' => 'پیش‌غذا', 'order' => 5],
        'hot_drinks' => ['id' => 'hot_drinks', 'name' => 'نوشیدنی گرم', 'order' => 10],
        'tea' => ['id' => 'tea', 'name' => 'چای', 'order' => 11],
        'milkshake' => ['id' => 'milkshake', 'name' => 'میلک شیک', 'order' => 12],
        'herbal' => ['id' => 'herbal', 'name' => 'دمنوش', 'order' => 13],
        'desserts' => ['id' => 'desserts', 'name' => 'دسر', 'order' => 14],
    ];
}

function save_menu($path, $data) {
    $data['updatedAt'] = date('c');
    $data['version'] = isset($data['version']) ? $data['version'] : 2;
    $json = json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($json === false) {
        return false;
    }
    $ok = file_put_contents($path, $json . "\n", LOCK_EX);
    if (function_exists('clearstatcache')) {
        clearstatcache(true, $path);
    }
    return $ok !== false;
}

function upload_image($file) {
    if (!$file || !isset($file['tmp_name']) || $file['error'] !== UPLOAD_ERR_OK) {
        return '';
    }
    if ($file['size'] > 8 * 1024 * 1024) {
        return '';
    }
    $finfo = @finfo_open(FILEINFO_MIME_TYPE);
    $mime = $finfo ? finfo_file($finfo, $file['tmp_name']) : '';
    if ($finfo) finfo_close($finfo);
    $allowed = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/gif' => 'gif'];
    if (!isset($allowed[$mime])) {
        // fallback by extension
        $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        if (!in_array($ext, ['jpg', 'jpeg', 'png', 'webp', 'gif'], true)) return '';
        $mime = $ext === 'jpg' || $ext === 'jpeg' ? 'image/jpeg' : 'image/' . ($ext === 'jpeg' ? 'jpeg' : $ext);
    }
    $dir = dirname(__DIR__) . '/uploads';
    if (!is_dir($dir)) @mkdir($dir, 0755, true);
    $base = bin2hex(random_bytes(8));

    // Compress & resize with GD when available
    if (function_exists('imagecreatetruecolor')) {
        $src = null;
        if ($mime === 'image/jpeg' && function_exists('imagecreatefromjpeg')) $src = @imagecreatefromjpeg($file['tmp_name']);
        elseif ($mime === 'image/png' && function_exists('imagecreatefrompng')) $src = @imagecreatefrompng($file['tmp_name']);
        elseif ($mime === 'image/webp' && function_exists('imagecreatefromwebp')) $src = @imagecreatefromwebp($file['tmp_name']);
        elseif ($mime === 'image/gif' && function_exists('imagecreatefromgif')) $src = @imagecreatefromgif($file['tmp_name']);

        if ($src) {
            $w = imagesx($src);
            $h = imagesy($src);
            $maxW = 1400;
            $maxH = 1400;
            $scale = 1.0;
            if ($w > $maxW || $h > $maxH) {
                $scale = min($maxW / $w, $maxH / $h);
            }
            $nw = max(1, (int)round($w * $scale));
            $nh = max(1, (int)round($h * $scale));
            $dst = imagecreatetruecolor($nw, $nh);
            imagealphablending($dst, false);
            imagesavealpha($dst, true);
            $transparent = imagecolorallocatealpha($dst, 0, 0, 0, 127);
            imagefilledrectangle($dst, 0, 0, $nw, $nh, $transparent);
            imagecopyresampled($dst, $src, 0, 0, 0, 0, $nw, $nh, $w, $h);

            $destRel = 'uploads/' . $base . '.webp';
            $destAbs = dirname(__DIR__) . '/' . $destRel;
            $ok = false;
            if (function_exists('imagewebp')) {
                $ok = @imagewebp($dst, $destAbs, 78);
            }
            if (!$ok) {
                $destRel = 'uploads/' . $base . '.jpg';
                $destAbs = dirname(__DIR__) . '/' . $destRel;
                // flatten alpha for jpeg
                $bg = imagecreatetruecolor($nw, $nh);
                $white = imagecolorallocate($bg, 255, 255, 255);
                imagefilledrectangle($bg, 0, 0, $nw, $nh, $white);
                imagecopy($bg, $dst, 0, 0, 0, 0, $nw, $nh);
                $ok = @imagejpeg($bg, $destAbs, 82);
                imagedestroy($bg);
            }
            imagedestroy($dst);
            imagedestroy($src);
            if ($ok) return $destRel;
        }
    }

    // Fallback: store original with safe name
    $ext = $allowed[$mime] ?? 'jpg';
    $destRel = 'uploads/' . $base . '.' . $ext;
    $destAbs = dirname(__DIR__) . '/' . $destRel;
    if (!@move_uploaded_file($file['tmp_name'], $destAbs)) return '';
    return $destRel;
}

$data = load_menu($jsonFile);
$action = $_POST['action'] ?? $_GET['action'] ?? '';

// --- حذف آیتم ---
if ($action === 'delete') {
    $id = trim((string)($_GET['id'] ?? $_POST['id'] ?? ''));
    $before = count($data['items']);
    $data['items'] = array_values(array_filter($data['items'], function ($it) use ($id) {
        $iid = trim((string)($it['id'] ?? ''));
        // strict + loose (numeric strings)
        if ($iid === $id) return false;
        if ($iid !== '' && $id !== '' && (string)intval($iid) === (string)intval($id) && ctype_digit($iid) && ctype_digit($id)) return false;
        return true;
    }));
    $after = count($data['items']);
    if (!save_menu($jsonFile, $data)) {
        header('Location: index.php?err=save');
        exit;
    }
    header('Location: index.php?ok=deleted&n=' . max(0, $before - $after));
    exit;
}

// --- حذف گالری ---
if ($action === 'delete_gallery') {
    $id = (string)($_GET['id'] ?? '');
    $removed = null;
    $kept = [];
    foreach ($data['gallery'] as $g) {
        if ((string)($g['id'] ?? '') === $id) {
            $removed = $g;
            continue;
        }
        $kept[] = $g;
    }
    $data['gallery'] = array_values($kept);
    // delete file from uploads/ if local
    if ($removed && !empty($removed['src'])) {
        $src = str_replace('\\', '/', (string)$removed['src']);
        $src = ltrim($src, '/');
        if (strpos($src, 'uploads/') === 0) {
            $abs = dirname(__DIR__) . '/' . $src;
            $uploadsRoot = realpath(dirname(__DIR__) . '/uploads');
            $real = realpath($abs);
            if ($real && $uploadsRoot && strpos($real, $uploadsRoot) === 0 && is_file($real)) {
                @unlink($real);
            }
        }
    }
    save_menu($jsonFile, $data);
    header('Location: index.php?tab=gallery&ok=gallery_deleted');
    exit;
}

// --- افزودن گالری ---
if ($action === 'add_gallery') {
    $title = trim($_POST['title'] ?? '');
    $src = trim($_POST['src'] ?? '');
    $alt = trim($_POST['alt'] ?? $title);
    $img = upload_image($_FILES['image'] ?? null);
    if ($img) {
        $src = $img;
    }
    if ($src === '') {
        header('Location: index.php?tab=gallery&err=no_image');
        exit;
    }
    $data['gallery'][] = [
        'id' => 'g' . time(),
        'title' => $title,
        'src' => $src,
        'alt' => $alt !== '' ? $alt : $title,
    ];
    save_menu($jsonFile, $data);
    header('Location: index.php?tab=gallery&ok=gallery_added');
    exit;
}

// --- افزودن / ویرایش آیتم ---
if ($action === 'add' || $action === 'edit') {
    $id = trim($_POST['id'] ?? '');
    $name = trim($_POST['name'] ?? '');
    $category = trim($_POST['category'] ?? 'pizza');
    $price = (int)($_POST['price'] ?? 0);
    $description = trim($_POST['description'] ?? '');
    $keywords = trim($_POST['keywords'] ?? '');
    $spicy = isset($_POST['spicy']);
    $available = isset($_POST['available']);
    $discount_percent = (int)($_POST['discount_percent'] ?? 0);
    $discount_until = trim($_POST['discount_until'] ?? '');
    $photo = trim($_POST['photo'] ?? '');

    $uploaded = upload_image($_FILES['image'] ?? null);
    if ($uploaded) {
        $photo = $uploaded;
    }

    if ($name === '') {
        header('Location: index.php?err=name');
        exit;
    }

    $item = [
        'id' => $id !== '' ? $id : ('i' . time()),
        'name' => $name,
        'category' => $category,
        'price' => $price,
        'description' => $description,
        'keywords' => $keywords,
        'photo' => $photo,
        'spicy' => $spicy,
        'available' => $available,
        'discount_percent' => max(0, min(90, $discount_percent)),
        'discount_until' => $discount_until !== '' ? ($discount_until . (strlen($discount_until) <= 10 ? 'T23:59:59' : '')) : null,
    ];

    if ($action === 'edit') {
        $found = false;
        foreach ($data['items'] as $i => $old) {
            if ((string)$old['id'] === (string)$item['id']) {
                // keep old photo if no new one
                if ($item['photo'] === '' && !empty($old['photo'])) {
                    $item['photo'] = $old['photo'];
                }
                $data['items'][$i] = $item;
                $found = true;
                break;
            }
        }
        if (!$found) {
            $data['items'][] = $item;
        }
        save_menu($jsonFile, $data);
        header('Location: index.php?ok=edited');
        exit;
    }

    $data['items'][] = $item;
    save_menu($jsonFile, $data);
    header('Location: index.php?ok=added');
    exit;
}

header('Location: index.php');
exit;
