# IIIT Bhopal QR-Tagged Lost & Found Board

A responsive static website concept for the IIIT Bhopal campus. It includes a searchable lost-and-found feed, a report form, and a QR sticker generator.

## Student project details
- **Name:** Sarvadanand Vishwakarma
- **Scholar number:** 26U010047
- **Branch:** ECE - 1
- **Course:** FOCP - ECE 1003

## Run locally
Open `index.html` in a modern browser. An internet connection is needed to load the QR-code and Google Fonts CDN resources.

## Publish on GitHub Pages
1. Create a new GitHub repository.
2. Extract this ZIP file.
3. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
4. Open **Settings → Pages** in the repository.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and `/ (root)`, then save.
7. Wait for GitHub Pages to publish the site; the Pages section will show its URL.

## Important project limitations
- This is a front-end demonstration. Reports are stored in the browser's `localStorage`, so they do **not** automatically appear on other students' devices. A shared live campus board needs a backend/database and appropriate moderation.
- Do not post sensitive personal information. The contact details entered into a report are displayed on that browser's board and would be public if a shared backend were added.
- The QR generator creates a QR code containing the return message typed into the field. For a production version, use a privacy-safe contact relay or a campus-managed item ID rather than embedding private contact information.
- Sample posts are illustrative demo content, not verified campus reports.
