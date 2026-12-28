# GPA Consultancy — Form Email Setup

The website forms now use the GPA Consultancy cPanel/PHP endpoint instead of FormSubmit.

## cPanel deployment

1. Build the Vite project with `npm run build`.
2. Upload the **contents of `dist/`** to the website document root on cPanel.
3. Make sure `api/submit-form.php` exists at:
   `https://gpaconsultancy.com/api/submit-form.php`
4. The endpoint sends website submissions to `info@gpaconsultancy.com` using the hosting server's PHP mail service.
5. The sender is `no-reply@gpaconsultancy.com`; the visitor's email is used as `Reply-To`.

The PHP endpoint allows the local Vite origin (`localhost:5174`) so the live endpoint can also be tested from the local development site after the PHP file is uploaded to cPanel.

## Important

PHP must be supported/enabled by the cPanel hosting account and the server must permit `mail()`. If the endpoint returns a server-mail error, check the hosting account's email/PHP mail configuration.
