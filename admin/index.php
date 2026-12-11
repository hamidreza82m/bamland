<?php
session_start();
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('Content-Type: text/html; charset=utf-8');

/* رمز ورود — در صورت نیاز تغییر دهید */
$ADMIN_PASSWORD = '@hesamF';

if (isset($_GET['logout'])) {
    unset($_SESSION['bamland_admin']);
    header('Location: index.php');
    exit;
}

if (empty($_SESSION['bamland_admin'])) {
    $error = '';
    if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['password'])) {
        if ($_POST['password'] === $ADMIN_PASSWORD) {
            $_SESSION['bamland_admin'] = true;
            header('Location: index.php');
            exit;
        }
        $error = 'رمز عبور اشتباه است';
    }
    ?>
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <title>ورود · مدیریت بام‌لند</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="login-page">
    <div class="login-box">
      <h1>پنل مدیریت بام‌لند</h1>
      <p>برای ویرایش منو وارد شوید</p>
      <form method="post" autocomplete="current-password">
        <input type="password" name="password" placeholder="رمز عبور" autofocus required>
        <button type="submit">ورود</button>
      </form>
      <?php if ($error): ?><p class="login-error"><?= htmlspecialchars($error) ?></p><?php endif; ?>
    </div>
  </div>
<script>
(function () {
  try {
    localStorage.removeItem('bamland_menu');
    localStorage.removeItem('bamland_menu_ts');
  } catch (e) {}
  if (navigator.serviceWorker && navigator.serviceWorker.controller) {
    navigator.serviceWorker.controller.postMessage({ type: 'PURGE_MENU' });
  }
  // also try to clear Cache Storage menu entries
  if (window.caches && caches.keys) {
    caches.keys().then(function (keys) {
      keys.forEach(function (k) {
        caches.open(k).then(function (c) {
          c.keys().then(function (reqs) {
            reqs.forEach(function (req) {
              if (/menu\.json/i.test(req.url)) c.delete(req);
            });
          });
        });
      });
    });
  }
})();
</script>
</body>
</html>
    <?php
    exit;
}

$jsonFile = dirname(__DIR__) . '/data/menu.json';
$data = file_exists($jsonFile)
    ? json_decode(file_get_contents($jsonFile), true)
    : ['items' => [], 'gallery' => [], 'categories' => []];
if (!is_array($data)) $data = ['items' => [], 'gallery' => []];
$items = $data['items'] ?? [];
$gallery = $data['gallery'] ?? [];
$categories = $data['categories'] ?? [
    'pizza' => ['name' => 'پیتزا ایتالیایی'],
    'burgers' => ['name' => 'برگر'],
    'pasta' => ['name' => 'پاستا'],
    'salads' => ['name' => 'سالاد'],
    'appetizers' => ['name' => 'پیش‌غذا'],
    'hot_drinks' => ['name' => 'نوشیدنی گرم'],
    'tea' => ['name' => 'چای'],
    'milkshake' => ['name' => 'میلک شیک'],
    'herbal' => ['name' => 'دمنوش'],
    'desserts' => ['name' => 'دسر'],
];

function cat_name($categories, $id) {
    return $categories[$id]['name'] ?? $id;
}
function fmt_price($n) {
    return number_format((int)$n) . ' تومان';
}
function has_discount($it) {
    if (empty($it['discount_percent']) || (int)$it['discount_percent'] <= 0) return false;
    if (empty($it['discount_until'])) return true;
    return strtotime($it['discount_until']) > time();
}
function final_price($it) {
    if (!has_discount($it)) return (int)$it['price'];
    return (int)round($it['price'] * (100 - (int)$it['discount_percent']) / 100);
}

$tab = $_GET['tab'] ?? 'items';
$msg = '';
if (isset($_GET['ok'])) {
    $map = [
        'added' => 'آیتم با موفقیت اضافه شد.',
        'edited' => 'آیتم ویرایش شد.',
        'deleted' => 'آیتم حذف شد.',
        'gallery_added' => 'عکس به گالری اضافه شد.',
        'gallery_deleted' => 'عکس از گالری حذف شد.',
    ];
    $msg = $map[$_GET['ok']] ?? 'انجام شد.';
}
$err = '';
if (isset($_GET['err'])) {
    $emap = [
        'name' => 'نام آیتم الزامی است.',
        'no_image' => 'برای گالری باید عکس آپلود شود یا آدرس وارد شود.',
    ];
    $err = $emap[$_GET['err']] ?? 'خطا در ذخیره.';
}
?>
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <title>مدیریت منو · بام‌لند</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
<div class="admin-wrap">

  <header class="admin-header">
    <h1>مدیریت منوی بام‌لند</h1>
    <div class="links">
      <a href="../index.html" target="_blank">مشاهده سایت</a>
      <a href="?logout=1">خروج</a>
    </div>
  </header>

  <?php if ($msg): ?><div class="alert alert-ok"><?= htmlspecialchars($msg) ?></div><?php endif; ?>
  <?php if ($err): ?><div class="alert alert-err"><?= htmlspecialchars($err) ?></div><?php endif; ?>

  <div class="alert alert-info">
    تغییرات همین‌جا مستقیم داخل فایل <code>data/menu.json</code> ذخیره می‌شود.
    اگر عکس آپلود می‌کنید در پوشه <code>uploads/</code> قرار می‌گیرد.
  </div>

  <div class="tabs">
    <button type="button" class="<?= $tab === 'items' ? 'active' : '' ?>" data-tab="items">آیتم‌های منو</button>
    <button type="button" class="<?= $tab === 'add' ? 'active' : '' ?>" data-tab="add">افزودن آیتم</button>
    <button type="button" class="<?= $tab === 'gallery' ? 'active' : '' ?>" data-tab="gallery">گالری</button>
  </div>

  <!-- لیست آیتم‌ها -->
  <div class="panel <?= $tab === 'items' ? 'active' : '' ?>" id="panel-items">
    <div class="card">
      <h2>لیست آیتم‌ها (<?= count($items) ?>)</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>عکس</th>
              <th>نام</th>
              <th>دسته</th>
              <th>قیمت</th>
              <th>تخفیف</th>
              <th>وضعیت</th>
              <th>عملیات</th>
            </tr>
          </thead>
          <tbody>
          <?php if (!$items): ?>
            <tr><td colspan="7" class="empty">هنوز آیتمی ثبت نشده. از تب «افزودن آیتم» شروع کنید.</td></tr>
          <?php else: foreach ($items as $it):
            $photo = $it['photo'] ?? '';
            $src = $photo !== '' ? '../' . ltrim($photo, '/') : '';
          ?>
            <tr>
              <td>
                <?php if ($src): ?>
                  <img class="thumb" src="<?= htmlspecialchars($src) ?>" alt="">
                <?php else: ?>
                  <div class="thumb" style="display:grid;place-items:center;font-size:0.7rem;color:#666">—</div>
                <?php endif; ?>
              </td>
              <td class="name-cell"><?= htmlspecialchars($it['name']) ?><?= !empty($it['spicy']) ? ' · تند' : '' ?></td>
              <td><span class="cat-pill"><?= htmlspecialchars(cat_name($categories, $it['category'] ?? '')) ?></span></td>
              <td class="price-cell"><?= fmt_price($it['price'] ?? 0) ?></td>
              <td>
                <?php if (has_discount($it)): ?>
                  <span class="badge badge-disc"><?= (int)$it['discount_percent'] ?>٪ → <?= fmt_price(final_price($it)) ?></span>
                <?php else: ?>
                  <span class="badge badge-off">—</span>
                <?php endif; ?>
              </td>
              <td>
                <?= ($it['available'] ?? true) ? '<span class="badge badge-on">موجود</span>' : '<span class="badge badge-off">ناموجود</span>' ?>
              </td>
              <td class="actions">
                <button type="button" class="btn btn-sm btn-edit"
                  data-id="<?= htmlspecialchars($it['id']) ?>"
                  data-name="<?= htmlspecialchars($it['name']) ?>"
                  data-category="<?= htmlspecialchars($it['category'] ?? 'pizza') ?>"
                  data-price="<?= (int)($it['price'] ?? 0) ?>"
                  data-description="<?= htmlspecialchars($it['description'] ?? '') ?>"
                  data-keywords="<?= htmlspecialchars($it['keywords'] ?? '') ?>"
                  data-photo="<?= htmlspecialchars($it['photo'] ?? '') ?>"
                  data-spicy="<?= !empty($it['spicy']) ? '1' : '0' ?>"
                  data-available="<?= ($it['available'] ?? true) ? '1' : '0' ?>"
                  data-discount="<?= (int)($it['discount_percent'] ?? 0) ?>"
                  data-until="<?= htmlspecialchars(isset($it['discount_until']) ? substr($it['discount_until'], 0, 10) : '') ?>"
                >ویرایش</button>
                <a class="btn btn-sm btn-danger" href="save.php?action=delete&id=<?= urlencode($it['id']) ?>"
                   onclick="return confirm('حذف «<?= htmlspecialchars($it['name'], ENT_QUOTES) ?>»؟')">حذف</a>
              </td>
            </tr>
          <?php endforeach; endif; ?>
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <!-- افزودن -->
  <div class="panel <?= $tab === 'add' ? 'active' : '' ?>" id="panel-add">
    <div class="card">
      <h2>افزودن آیتم جدید</h2>
      <form method="post" action="save.php" enctype="multipart/form-data">
        <input type="hidden" name="action" value="add">
        <div class="form-grid cols-2">
          <div>
            <label>نام *</label>
            <input type="text" name="name" required placeholder="مثلاً پیتزا مارگاریتا">
          </div>
          <div>
            <label>دسته</label>
            <select name="category">
              <?php foreach ($categories as $cid => $c): ?>
                <option value="<?= htmlspecialchars($cid) ?>"><?= htmlspecialchars($c['name']) ?></option>
              <?php endforeach; ?>
            </select>
          </div>
          <div>
            <label>قیمت (تومان)</label>
            <input type="number" name="price" min="0" step="1000" value="0">
          </div>
          <div>
            <label>درصد تخفیف</label>
            <input type="number" name="discount_percent" min="0" max="90" value="0">
          </div>
          <div>
            <label>انقضای تخفیف</label>
            <input type="date" name="discount_until">
          </div>
          <div>
            <label>عکس (آپلود)</label>
            <input type="file" name="image" accept="image/*">
          </div>
        </div>
        <div style="margin-top:12px">
          <label>یا آدرس عکس</label>
          <input type="text" name="photo" placeholder="uploads/... یا assets/img/...">
        </div>
        <div style="margin-top:12px">
          <label>توضیحات</label>
          <textarea name="description" placeholder="مواد و توضیح کوتاه"></textarea>
          <label style="margin-top:12px;display:block">کلمات پنهان جستجو</label>
          <input type="text" name="keywords" placeholder="مثلاً: نان سیر، سیر، garlic bread">
          <p class="hint" style="margin-top:6px;font-size:0.8rem;opacity:.75;line-height:1.65">
            با ویرگول جدا کنید. در سایت دیده نمی‌شود؛ فقط وقتی کسی جستجو کند آیتم را پیدا می‌کند.
            مثال: نام آیتم «کانفیت» و کلمات: <b>نان سیر</b>
          </p>
        </div>
        <div class="form-grid cols-2" style="margin-top:10px">
          <div class="chk"><input type="checkbox" name="spicy" id="add-spicy" value="1"><label for="add-spicy">تند</label></div>
          <div class="chk"><input type="checkbox" name="available" id="add-avail" value="1" checked><label for="add-avail">موجود</label></div>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">ذخیره آیتم</button>
        </div>
      </form>
    </div>
  </div>

  <!-- گالری -->
  <div class="panel <?= $tab === 'gallery' ? 'active' : '' ?>" id="panel-gallery">
    <div class="card">
      <h2>گالری صفحه اصلی</h2>
      <?php if (!$gallery): ?>
        <p class="empty">گالری خالی است.</p>
      <?php else: foreach ($gallery as $g):
        $gs = '../' . ltrim($g['src'] ?? '', '/');
      ?>
        <div class="g-row">
          <img src="<?= htmlspecialchars($gs) ?>" alt="" onerror="this.style.opacity=.3">
          <div class="meta">
            <strong><?= htmlspecialchars($g['title'] ?? '') ?></strong>
            <span><?= htmlspecialchars($g['src'] ?? '') ?></span>
          </div>
          <a class="btn btn-sm btn-danger" href="save.php?action=delete_gallery&id=<?= urlencode($g['id'] ?? '') ?>"
             onclick="return confirm('حذف از گالری؟')">حذف</a>
        </div>
      <?php endforeach; endif; ?>
    </div>
    <div class="card">
      <h2>افزودن به گالری</h2>
      <form method="post" action="save.php" enctype="multipart/form-data">
        <input type="hidden" name="action" value="add_gallery">
        <div class="hint-box" style="background:rgba(31,107,69,0.08);border:1px solid rgba(31,107,69,0.2);border-radius:12px;padding:12px 14px;margin-bottom:14px;font-size:0.84rem;line-height:1.7;color:#3d4f44">
          <strong>حجم استاندارد گالری:</strong>
          عرض حدود <b>۱۲۰۰px</b> · نسبت نزدیک ۱۶:۱۰ یا ۴:۳ · فرمت JPG/PNG/WebP ·
          حجم خام ترجیحاً زیر <b>۱MB</b> (سیستم خودش فشرده می‌کند تا حدود ۲۰۰–۴۰۰KB).
        </div>
        <div class="form-grid cols-2">
          <div>
            <label>عنوان</label>
            <input type="text" name="title" placeholder="مثلاً فضای داخلی">
          </div>
          <div>
            <label>آپلود عکس</label>
          <p class="hint" style="margin:6px 0 10px;font-size:0.82rem;color:#8a7a5a;line-height:1.6">
            حجم استاندارد گالری: <strong>عرض حدود ۱۲۰۰px</strong>، فرمت JPG/WebP، حجم نهایی ترجیحاً زیر <strong>۳۰۰KB</strong>.
            سیستم هنگام آپلود به‌صورت خودکار فشرده‌سازی و تبدیل به WebP انجام می‌دهد.
          </p>
            <input type="file" name="image" accept="image/*">
          </div>
        </div>
        <div style="margin-top:12px">
          <label>یا آدرس عکس</label>
          <input type="text" name="src" placeholder="assets/img/hero-bg.jpg">
        </div>
        <div style="margin-top:12px">
          <label>متن جایگزین</label>
          <input type="text" name="alt" placeholder="توضیح کوتاه برای سئو">
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">افزودن به گالری</button>
        </div>
      </form>
    </div>
  </div>

</div>

<!-- مودال ویرایش -->
<div class="modal-backdrop" id="editModal">
  <div class="modal">
    <button type="button" class="modal-close" id="closeModal" aria-label="بستن">&times;</button>
    <h3>ویرایش آیتم</h3>
    <form method="post" action="save.php" enctype="multipart/form-data">
      <input type="hidden" name="action" value="edit">
      <input type="hidden" name="id" id="edit-id">
      <div class="form-grid cols-2">
        <div>
          <label>نام *</label>
          <input type="text" name="name" id="edit-name" required>
        </div>
        <div>
          <label>دسته</label>
          <select name="category" id="edit-category">
            <?php foreach ($categories as $cid => $c): ?>
              <option value="<?= htmlspecialchars($cid) ?>"><?= htmlspecialchars($c['name']) ?></option>
            <?php endforeach; ?>
          </select>
        </div>
        <div>
          <label>قیمت (تومان)</label>
          <input type="number" name="price" id="edit-price" min="0" step="1000">
        </div>
        <div>
          <label>درصد تخفیف</label>
          <input type="number" name="discount_percent" id="edit-discount" min="0" max="90">
        </div>
        <div>
          <label>انقضای تخفیف</label>
          <input type="date" name="discount_until" id="edit-until">
        </div>
        <div>
          <label>عکس جدید (اختیاری)</label>
          <input type="file" name="image" accept="image/*">
        </div>
      </div>
      <div style="margin-top:12px">
        <label>آدرس عکس فعلی / جایگزین</label>
        <input type="text" name="photo" id="edit-photo">
      </div>
      <div style="margin-top:12px">
        <label>توضیحات</label>
        <textarea name="description" id="edit-description"></textarea>
        <label style="margin-top:12px;display:block">کلمات پنهان جستجو</label>
        <input type="text" name="keywords" id="edit-keywords" placeholder="مثلاً: نان سیر، سیر">
        <p class="hint" style="margin-top:6px;font-size:0.8rem;opacity:.75;line-height:1.65">با ویرگول جدا کنید · فقط برای جستجو</p>
      </div>
      <div class="form-grid cols-2" style="margin-top:10px">
        <div class="chk"><input type="checkbox" name="spicy" id="edit-spicy" value="1"><label for="edit-spicy">تند</label></div>
        <div class="chk"><input type="checkbox" name="available" id="edit-available" value="1"><label for="edit-available">موجود</label></div>
      </div>
      <div class="form-actions">
        <button type="submit" class="btn btn-primary">ذخیره تغییرات</button>
        <button type="button" class="btn" id="cancelModal">انصراف</button>
      </div>
    </form>
  </div>
</div>

<script>
(function () {
  var tabs = document.querySelectorAll('.tabs button');
  var panels = {
    items: document.getElementById('panel-items'),
    add: document.getElementById('panel-add'),
    gallery: document.getElementById('panel-gallery')
  };
  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var t = btn.getAttribute('data-tab');
      tabs.forEach(function (b) { b.classList.toggle('active', b === btn); });
      Object.keys(panels).forEach(function (k) {
        panels[k].classList.toggle('active', k === t);
      });
      history.replaceState(null, '', '?tab=' + t);
    });
  });

  var modal = document.getElementById('editModal');
  function closeModal() { modal.classList.remove('open'); }
  document.getElementById('closeModal').addEventListener('click', closeModal);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });

  document.querySelectorAll('.btn-edit').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.getElementById('edit-id').value = btn.dataset.id || '';
      document.getElementById('edit-name').value = btn.dataset.name || '';
      document.getElementById('edit-category').value = btn.dataset.category || 'pizza';
      document.getElementById('edit-price').value = btn.dataset.price || 0;
      document.getElementById('edit-description').value = btn.dataset.description || '';
      document.getElementById('edit-keywords').value = btn.dataset.keywords || '';
      document.getElementById('edit-photo').value = btn.dataset.photo || '';
      document.getElementById('edit-discount').value = btn.dataset.discount || 0;
      document.getElementById('edit-until').value = btn.dataset.until || '';
      document.getElementById('edit-spicy').checked = btn.dataset.spicy === '1';
      document.getElementById('edit-available').checked = btn.dataset.available === '1';
      modal.classList.add('open');
    });
  });
})();
</script>
<script>
(function () {
  try {
    localStorage.removeItem('bamland_menu');
    localStorage.removeItem('bamland_menu_ts');
  } catch (e) {}
  if (navigator.serviceWorker && navigator.serviceWorker.controller) {
    navigator.serviceWorker.controller.postMessage({ type: 'PURGE_MENU' });
  }
  // also try to clear Cache Storage menu entries
  if (window.caches && caches.keys) {
    caches.keys().then(function (keys) {
      keys.forEach(function (k) {
        caches.open(k).then(function (c) {
          c.keys().then(function (reqs) {
            reqs.forEach(function (req) {
              if (/menu\.json/i.test(req.url)) c.delete(req);
            });
          });
        });
      });
    });
  }
})();
</script>
</body>
</html>
