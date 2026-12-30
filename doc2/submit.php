<?php
declare(strict_types=1);

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.html');
    exit;
}

function clean(string $key): string {
    return trim((string)($_POST[$key] ?? ''));
}

function esc(string $value): string {
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

$fullName = clean('fullName');
$dateOfBirth = clean('dateOfBirth');
$gender = clean('gender');
$nationality = clean('nationality');
$email = clean('email');
$phone = clean('phone');
$streetAddress = clean('streetAddress');
$city = clean('city');
$state = clean('state');
$postalCode = clean('postalCode');
$country = clean('country');
$applicationType = clean('applicationType');
$program = clean('program');
$intakeTerm = clean('intakeTerm');
$studyMode = clean('studyMode');
$previousInstitution = clean('previousInstitution');
$gpa = clean('gpa');
$statement = clean('statementOfPurpose');
$declaration = clean('declaration');
$skills = isset($_POST['skills']) && is_array($_POST['skills'])
    ? array_map('strval', $_POST['skills'])
    : [];

$errors = [];
if (mb_strlen($fullName) < 2) $errors[] = 'Full legal name is required.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'A valid email address is required.';
if (strlen(preg_replace('/\D/', '', $phone)) < 7) $errors[] = 'A valid phone number is required.';
if (mb_strlen($statement) < 40) $errors[] = 'Statement of purpose must be at least 40 characters.';
if ($declaration !== 'yes') $errors[] = 'You must accept the declaration.';

if (!empty($errors)) {
    http_response_code(422);
    echo '<div class="alert"><strong>Please correct the following:</strong><ul>';
    foreach ($errors as $err) {
        echo '<li>' . esc($err) . '</li>';
    }
    echo '</ul></div>';
    exit;
}

$fees = [
    'Undergraduate' => 45,
    'Postgraduate' => 65,
    'Certificate & Workshop' => 25,
    'Research Fellowship' => 0,
];
$feeUsd = $fees[$applicationType] ?? 45;
$feeDisplay = $feeUsd === 0 ? 'Waived ($0.00)' : '$' . number_format($feeUsd, 2) . ' USD';
$referenceId = 'MRD-' . date('Y') . '-' . random_int(1000, 9999) . strtoupper(bin2hex(random_bytes(1)));
$submittedAt = date('F j, Y \a\t H:i T');
$skillsText = count($skills) > 0 ? implode(' · ', array_map('esc', $skills)) : 'None specified';

$isAjax = isset($_POST['ajax']) && $_POST['ajax'] === '1';

if (!$isAjax): ?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Application Dossier — <?= esc($referenceId) ?></title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="container">
<?php endif; ?>

<article class="dossier">
  <div class="dossier-head">
    <div>
      <p class="kicker">Meridian Institute &middot; Office of Admissions</p>
      <h1 style="font-size:28px;margin:0 0 6px;"><?= esc($fullName) ?></h1>
      <p class="ref-code">Reference ID: <?= esc($referenceId) ?> &middot; Submitted <?= esc($submittedAt) ?></p>
    </div>
    <span class="stamp">Application Received</span>
  </div>

  <h2>01. Personal Details</h2>
  <dl class="dossier-dl">
    <div><dt>Date of Birth</dt><dd><?= esc($dateOfBirth) ?></dd></div>
    <div><dt>Gender</dt><dd><?= esc($gender) ?></dd></div>
    <div><dt>Nationality</dt><dd><?= esc($nationality) ?></dd></div>
    <div><dt>Application Fee</dt><dd><?= esc($feeDisplay) ?></dd></div>
  </dl>

  <h2>02. Contact &amp; Address</h2>
  <dl class="dossier-dl">
    <div><dt>Email Address</dt><dd><?= esc($email) ?></dd></div>
    <div><dt>Phone Number</dt><dd><?= esc($phone) ?></dd></div>
    <div class="span-2"><dt>Residential Address</dt><dd><?= esc("$streetAddress, $city, $state $postalCode, $country") ?></dd></div>
  </dl>

  <h2>03. Program &amp; Academic Background</h2>
  <dl class="dossier-dl">
    <div><dt>Application Type</dt><dd><?= esc($applicationType) ?></dd></div>
    <div><dt>Preferred Program</dt><dd><?= esc($program) ?></dd></div>
    <div><dt>Intake &amp; Mode</dt><dd><?= esc("$intakeTerm · $studyMode") ?></dd></div>
    <div><dt>Previous Institution</dt><dd><?= esc($previousInstitution) ?> (GPA: <?= esc($gpa) ?>)</dd></div>
    <div class="span-2"><dt>Technical Skills</dt><dd><?= $skillsText ?></dd></div>
  </dl>

  <h2>04. Statement of Purpose</h2>
  <p style="font-family:Georgia,serif;font-size:15px;line-height:1.7;color:#27272a;white-space:pre-wrap;"><?= esc($statement) ?></p>

  <div class="actions no-print" style="margin-top:32px;">
    <button type="button" id="editAgainBtn" class="btn-secondary">Back to Form</button>
    <button type="button" onclick="window.print()" class="btn-primary">Print / Save PDF</button>
  </div>
</article>

<?php if (!$isAjax): ?>
  </main>
</body>
</html>
<?php endif; ?>
