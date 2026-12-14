<?php
/**
 * Lost & Found System - Vanilla PHP Form Handler
 * รับข้อมูลจากแบบฟอร์มแจ้งของหาย / พบของ (index.html)
 * ตรวจสอบความถูกต้องฝั่ง Server และแสดงผลข้อมูลที่ส่งมา
 * หมายเหตุ: ยังไม่มีการเชื่อมต่อ MySQL หรือ Database จริง
 */

declare(strict_types=1);

/**
 * ป้องกัน XSS ด้วย htmlspecialchars ก่อนแสดงข้อความของผู้ใช้ใน HTML
 */
function e(?string $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

/**
 * ตรวจสอบความถูกต้องของข้อมูลที่ส่งมาจากฟอร์ม (Server-side Validation)
 *
 * @return array{isValid: bool, errors: array<string, string>, data: array<string, string>, imageInfo: ?array<string, string>}
 */
function validatePostData(array $post, array $files): array
{
    $errors = [];

    $type = trim((string) ($post['type'] ?? ''));
    $title = trim((string) ($post['title'] ?? ''));
    $category = trim((string) ($post['category'] ?? ''));
    $color = trim((string) ($post['color'] ?? ''));
    $location = trim((string) ($post['location'] ?? ''));
    $specificLocation = trim((string) ($post['specific_location'] ?? ''));
    $date = trim((string) ($post['date'] ?? ''));
    $time = trim((string) ($post['time'] ?? ''));
    $description = trim((string) ($post['description'] ?? ''));

    // 1. ตรวจสอบประเภทประกาศ
    if (!in_array($type, ['lost', 'found'], true)) {
        $errors['type'] = 'กรุณาเลือกประเภทประกาศ (แจ้งของหาย หรือ แจ้งพบของ)';
    }

    // 2. ตรวจสอบชื่อสิ่งของ
    if (mb_strlen($title, 'UTF-8') < 3) {
        $errors['title'] = 'กรุณาระบุชื่อสิ่งของให้ชัดเจน (อย่างน้อย 3 ตัวอักษร)';
    }

    // 3. ตรวจสอบหมวดหมู่
    if ($category === '' || $category === 'ทั้งหมด') {
        $errors['category'] = 'กรุณาเลือกหมวดหมู่สิ่งของ';
    }

    // 4. ตรวจสอบสถานที่
    if (mb_strlen($location, 'UTF-8') < 2) {
        $errors['location'] = 'กรุณาระบุสถานที่ที่เกิดเหตุ / พบของ';
    }

    // 5. ตรวจสอบวันที่ (ต้องเป็นรูปแบบ YYYY-MM-DD และไม่ใช่วันในอนาคต)
    if ($date === '') {
        $errors['date'] = 'กรุณาระบุวันที่โดยประมาณ';
    } else {
        $parsedDate = DateTime::createFromFormat('Y-m-d', $date);
        $isValidFormat = $parsedDate && $parsedDate->format('Y-m-d') === $date;
        if (!$isValidFormat) {
            $errors['date'] = 'รูปแบบวันที่ไม่ถูกต้อง';
        } elseif ($date > date('Y-m-d')) {
            $errors['date'] = 'วันที่ไม่สามารถเป็นวันในอนาคตได้';
        }
    }

    // 6. ตรวจสอบเวลา (ถ้ามีกรอกมา)
    if ($time !== '') {
        $parsedTime = DateTime::createFromFormat('H:i', $time);
        if (!$parsedTime || $parsedTime->format('H:i') !== $time) {
            $errors['time'] = 'รูปแบบเวลาไม่ถูกต้อง';
        }
    }

    // 7. ตรวจสอบรายละเอียดเพิ่มเติม
    if (mb_strlen($description, 'UTF-8') < 10) {
        $errors['description'] = 'กรุณากรอกรายละเอียดและลักษณะเด่น (อย่างน้อย 10 ตัวอักษร)';
    }

    // 8. ตรวจสอบไฟล์รูปภาพ (ถ้าผู้ใช้แนบมา - ไม่ได้บันทึกลงดิสก์จริง)
    $imageInfo = null;
    if (isset($files['image']) && $files['image']['error'] !== UPLOAD_ERR_NO_FILE) {
        $file = $files['image'];
        $maxSizeBytes = 5 * 1024 * 1024; // 5MB
        $allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp'];

        if ($file['error'] !== UPLOAD_ERR_OK) {
            $errors['image'] = 'เกิดข้อผิดพลาดในการอัปโหลดไฟล์รูปภาพ';
        } elseif ($file['size'] > $maxSizeBytes) {
            $errors['image'] = 'ขนาดไฟล์รูปภาพต้องไม่เกิน 5MB';
        } else {
            $ext = strtolower(pathinfo((string) $file['name'], PATHINFO_EXTENSION));
            if (!in_array($ext, $allowedExtensions, true)) {
                $errors['image'] = 'รองรับเฉพาะไฟล์รูปภาพ JPG, PNG, GIF หรือ WEBP เท่านั้น';
            } else {
                $imageInfo = [
                    'name' => (string) $file['name'],
                    'size_kb' => number_format($file['size'] / 1024, 2) . ' KB',
                    'type' => (string) ($file['type'] ?: 'image/' . $ext),
                ];
            }
        }
    }

    return [
        'isValid' => count($errors) === 0,
        'errors' => $errors,
        'data' => [
            'type' => $type,
            'title' => $title,
            'category' => $category,
            'color' => $color,
            'location' => $location,
            'specific_location' => $specificLocation,
            'date' => $date,
            'time' => $time !== '' ? $time : '12:00',
            'description' => $description,
        ],
        'imageInfo' => $imageInfo,
    ];
}

$isPostRequest = ($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST';
$result = $isPostRequest ? validatePostData($_POST, $_FILES) : null;
?>
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>ผลการส่งข้อมูล - Lost &amp; Found System</title>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>

  <div class="dev-banner">
    <span class="pill">PHP Form Handler</span>
    <span>ประมวลผลข้อมูลฝั่ง Server ด้วย Vanilla PHP (ไม่มี Database)</span>
  </div>

  <div class="app-container">
    <header class="app-header">
      <div class="header-left">
        <a href="index.html" class="btn-header-back" title="กลับหน้าหลัก" style="text-decoration: none;">←</a>
        <div class="header-logo">
          <div class="header-logo-icon">🌿</div>
          <span>Lost &amp; Found</span>
        </div>
      </div>
    </header>

    <main class="main-content" style="padding: 16px;">
      <?php if (!$isPostRequest): ?>
        <div class="alert-box alert-warning" style="margin-bottom: 16px;">
          <span>⚠️</span>
          <div>
            <strong>ไม่พบการส่งข้อมูลแบบ POST</strong><br>
            กรุณากรอกและส่งข้อมูลผ่านแบบฟอร์มในหน้าแรก
          </div>
        </div>
        <a href="index.html" class="btn btn-primary btn-block btn-lg" style="text-decoration: none; text-align: center;">
          กลับไปหน้าแบบฟอร์ม
        </a>

      <?php elseif (!$result['isValid']): ?>
        <h2 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: var(--danger, #dc2626);">
          ❌ ข้อมูลไม่ผ่านการตรวจสอบฝั่ง Server
        </h2>
        <div class="alert-box alert-warning" style="margin-bottom: 16px;">
          <span>⚠️</span>
          <div>
            <strong>พบข้อผิดพลาด <?= count($result['errors']) ?> รายการ:</strong>
            <ul style="margin: 8px 0 0 18px; padding: 0;">
              <?php foreach ($result['errors'] as $errorMessage): ?>
                <li><?= e($errorMessage) ?></li>
              <?php endforeach; ?>
            </ul>
          </div>
        </div>
        <a href="index.html" class="btn btn-secondary btn-block btn-lg" style="text-decoration: none; text-align: center;">
          ← กลับไปแก้ไขข้อมูล
        </a>

      <?php else: ?>
        <?php $data = $result['data']; ?>
        <h2 style="font-size: 18px; font-weight: 700; margin-bottom: 12px;">
          ✅ PHP ได้รับและตรวจสอบข้อมูลเรียบร้อยแล้ว
        </h2>

        <div class="simulation-disclaimer" style="margin-bottom: 14px;">
          <span>ℹ️</span>
          <span><strong>หมายเหตุ:</strong> หน้านี้เป็นการประมวลผลและแสดงผลด้วย Vanilla PHP เท่านั้น <strong>ข้อมูลยังไม่ได้ถูกบันทึกลง Database จริง</strong></span>
        </div>

        <div class="review-summary-card">
          <div class="review-row">
            <span class="review-label">ประเภทประกาศ:</span>
            <span class="review-val">
              <?= $data['type'] === 'lost' ? '🔴 แจ้งของหาย' : '🟢 แจ้งพบของ' ?>
            </span>
          </div>
          <div class="review-row">
            <span class="review-label">ชื่อสิ่งของ:</span>
            <span class="review-val"><?= e($data['title']) ?></span>
          </div>
          <div class="review-row">
            <span class="review-label">หมวดหมู่:</span>
            <span class="review-val"><?= e($data['category']) ?></span>
          </div>
          <div class="review-row">
            <span class="review-label">สี / ลักษณะเด่น:</span>
            <span class="review-val"><?= $data['color'] !== '' ? e($data['color']) : '-' ?></span>
          </div>
          <div class="review-row">
            <span class="review-label">สถานที่:</span>
            <span class="review-val">
              <?= e($data['location']) ?>
              <?php if ($data['specific_location'] !== ''): ?>
                (<?= e($data['specific_location']) ?>)
              <?php endif; ?>
            </span>
          </div>
          <div class="review-row">
            <span class="review-label">วันเวลา:</span>
            <span class="review-val"><?= e($data['date']) ?> เวลา <?= e($data['time']) ?> น.</span>
          </div>
          <div class="review-row">
            <span class="review-label">รายละเอียด:</span>
            <span class="review-val"><?= nl2br(e($data['description'])) ?></span>
          </div>
          <div class="review-row">
            <span class="review-label">ไฟล์รูปภาพที่แนบ:</span>
            <span class="review-val">
              <?php if ($result['imageInfo'] !== null): ?>
                <?= e($result['imageInfo']['name']) ?> (<?= e($result['imageInfo']['size_kb']) ?>)
              <?php else: ?>
                ไม่ได้แนบไฟล์
              <?php endif; ?>
            </span>
          </div>
        </div>

        <div style="margin-top: 16px;">
          <a href="index.html" class="btn btn-primary btn-block btn-lg" style="text-decoration: none; text-align: center;">
            ← กลับสู่หน้าหลัก
          </a>
        </div>
      <?php endif; ?>
    </main>
  </div>

</body>
</html>
