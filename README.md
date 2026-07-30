# Pavan Kumar | Developer Portfolio

A sleek, premium, and fully responsive developer portfolio website designed for full-stack developers. Built using clean HTML, modern CSS variables, and native JavaScript.

## 🚀 Live Demo & Visuals
*   **Design Theme**: Cyberpunk-inspired sleek dark mode with neon accents (`#00f0d1`).
*   **Typography**: Clean font pairing using Google Fonts: *Outfit* (headings/body) and *Fira Code* (monospaced tags/code snippets).
*   **Interactions**: Custom particle/glow dot background effects, smooth scroll navigation, and intersection-based scroll reveal animations.

---

## 🛠️ Features & Tech Stack

### Frontend & Styling
*   **HTML5 & CSS3**: Structured semantic markup and maximum customization using Vanilla CSS custom properties (CSS variables).
*   **Responsive Layout**: Custom media queries ensuring a fluid layout on Mobile, Tablet, and Desktop screens.
*   **Interactive Skills Section**: Dynamic tab-switching panel categorizing skills into Frontend, Backend, and Tools & Cloud.
*   **Scroll Animations**: Intersection Observer API for staggered, clean element reveal effects.

### Backend Integrations
*   **Google Sheets Database**: Contact form integrated directly with Google Sheets (via Google Apps Script) to store submissions automatically in a spreadsheet.
*   **Intelligent Mailto Fallback**: Instant client-side verification with automatic fallback to standard email clients (`mailto:`) if network requests fail.

---

## 📂 Project Structure

```text
├── index.html          # Core structure, SEO tags, and page sections
├── styles.css          # Design system, CSS variables, utility classes, and layout
├── main.js            # Typing effects, particle animations, and form logic
└── Kattamuripavan.png  # Hero profile image
```

---

## ⚙️ Google Sheets Integration Setup

To store your contact form submissions in a spreadsheet, follow these steps:

1.  **Create a Google Sheet**: Create a new spreadsheet and name the first row columns: `Timestamp`, `Name`, `Email`, `Subject`, `Message`.
2.  **Add Apps Script**: Go to `Extensions > Apps Script`, delete the default template, and paste:
    ```javascript
    function doPost(e) {
      var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
      var newRow = sheet.getLastRow() + 1;
      var rowData = [new Date(), e.parameter.name || '', e.parameter.email || '', e.parameter.subject || '', e.parameter.message || ''];
      sheet.appendRow(rowData);
      return ContentService.createTextOutput(JSON.stringify({ result: 'success', row: newRow }))
        .setMimeType(ContentService.MimeType.JSON)
        .setHeaders({ 'Access-Control-Allow-Origin': '*' });
    }
    ```
3.  **Deploy**: Click `Deploy > New deployment`. Choose **Web app**, set execute as **Me**, and access to **Anyone**. Deploy and copy the Web App URL.
4.  **Connect JS**: Open `main.js` and paste the URL in the `GOOGLE_SHEET_URL` variable at the top:
    ```javascript
    const GOOGLE_SHEET_URL = 'YOUR_DEPLOYED_URL_HERE';
    ```

---

## 📝 License
Built with passion by **Kattamuri Venkata Nageswara Pavan Kumar**. All rights reserved.
