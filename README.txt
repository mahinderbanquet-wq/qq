MAHINDER BANQUET – BILLING SOFTWARE (STARTER PROJECT)

WHAT IS INCLUDED
- Separate Client Details, Event Details, and Banquet & Payment Details sections.
- Firm name, address and phone number shown at the top.
- Booking Date is in the top header, not inside the booking form.
- Two separate print actions: Customer Copy and Banquet Copy.
- Saved bookings, edit/open, delete, and JSON backup export/import.
- Offline-capable installable web app (PWA).

HOW TO USE
1. Extract the ZIP file.
2. Open index.html in a modern browser (Chrome or Edge recommended).
3. Select “Edit firm details” and enter your actual address and phone number.
4. Fill the booking form and press “Save booking”.
5. Use “Print Customer Copy” or “Print Banquet Copy” to print the corresponding copy.
6. Use “Export backup” regularly to save your bookings as a JSON file.

ANDROID INSTALL
For easiest use, host these files on a secure static website (for example GitHub Pages), open that website in Chrome on Android, then use Chrome menu > Add to Home screen / Install app if offered.

IMPORTANT DATA NOTE
This starter version stores data in the browser on the device. Clearing browser/site data can remove saved bookings. Export backups regularly. This ZIP is a working offline-capable web app project; it is not yet a compiled Android APK.

PRINTING
The browser print dialog lets you choose a printer or Save as PDF. Customer and Banquet print actions show different copy labels/sections, and the Booking Date is printed in the header.

PRINT LAYOUT UPDATE
- A4 portrait print layout with larger, bold text.
- Stacked Client Details, Event Details, and Banquet & Payment Details sections.
- Customer Name and Customer Signature lines below the details.
- Acknowledgement at the bottom: “Terms and conditions are mentioned on the backside.”

GITHUB WORKFLOW
The .github/workflows/main.yml file is included in this ZIP.
Upload all files and folders in this ZIP to the root of your GitHub repository.
Keep app.js, manifest.webmanifest, sw.js, index.html, and the .github folder together.
For GitHub Pages, enable Pages and set its source to GitHub Actions. A private repository on GitHub Free may require changing repository visibility to public for Pages.
