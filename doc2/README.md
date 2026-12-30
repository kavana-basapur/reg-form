# Assignment 2 — Online Application & Registration Form

Stack included in this package:
- HTML5 (`index.html`) — semantic form structure
- CSS3 (`style.css`) — editorial institutional styling and print rules
- JavaScript & jQuery (`script.js`) — live validation, dynamic dropdowns, and AJAX submit
- PHP 8+ (`submit.php`) — server-side validation, XSS sanitization, and formatted confirmation dossier

## Run Locally
1. Place all four files (`index.html`, `style.css`, `script.js`, `submit.php`) inside a folder.
2. Start PHP's built-in server:
   ```bash
   php -S localhost:8000
   ```
3. Open `http://localhost:8000` in your browser.
   (Alternatively, copy the folder into XAMPP `htdocs/` and visit `http://localhost/<folder>`.)

## Host on a Cloud Platform
- **InfinityFree / Free PHP Hosting**: Upload the four files into `htdocs/` via File Manager or FTP.
- **Render / Railway / Cloud Run**: Use a `php:8.2-apache` Dockerfile copying these files into `/var/www/html/`.
- **This Live App**: Runs directly in the browser on Google Cloud Run with a Node/Express backend mirroring `submit.php`.
