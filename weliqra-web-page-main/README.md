# Weliqra

A six-page agency website built with React, TypeScript, TanStack Start, Tailwind v4, GSAP, Motion, Lenis and React Three Fiber. TanStack’s native file routing is used in place of React Router to retain Lovable hosting compatibility.

## Public contact details

Edit `src/lib/site-config.ts` to set the WhatsApp number (country code + number, no spaces), verified email, phone, office address and business hours. Phone/WhatsApp are intentionally unconfigured. The email and hours are draft examples, not verified business information. Update the map query in `contact-page.tsx` when the exact office address is available. Social links currently go to platform homepages; supply agency profile URLs before publishing. Portfolio examples, metrics, team images and articles are illustrative editorial content, not verified client results. Genuine testimonials have not been fabricated. The carousel displays agency perspectives instead.

## Connect enquiries to Google Sheets

1. Create a Google Sheet and name its tab `Enquiries`.
2. Add the columns: Timestamp, Name, Email, Phone, Service, Budget, Message.
3. Open Extensions → Apps Script and paste the script below. Replace `YOUR_SPREADSHEET_ID` with the ID in your sheet URL.
4. Deploy → New deployment → Web app. Execute as yourself; allow access to Anyone. Authorize and copy the `/exec` URL.
5. Set the public project environment variable `VITE_GOOGLE_SCRIPT_URL` to that URL and redeploy.
6. Submit a real enquiry and verify its row in the sheet. Keep this sheet private.

```javascript
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var data = JSON.parse(e.postData.contents);
    if (!data.name || !data.email || !data.service || !data.message) {
      throw new Error('Required fields missing');
    }
    var sheet = SpreadsheetApp.openById('YOUR_SPREADSHEET_ID').getSheetByName('Enquiries');
    if (!sheet) throw new Error('Enquiries tab not found');
    function safe(value) {
      var text = String(value || '').slice(0, 10000);
      return /^[=+\-@]/.test(text) ? "'" + text : text;
    }
    sheet.appendRow([
      data.timestamp || new Date().toISOString(), safe(data.name), safe(data.email),
      safe(data.phone), safe(data.service), safe(data.budget), safe(data.message)
    ]);
    return ContentService.createTextOutput(JSON.stringify({success:true})).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({success:false})).setMimeType(ContentService.MimeType.JSON);
  } finally { lock.releaseLock(); }
}
```

The browser sends JSON using `text/plain` to avoid a CORS preflight and only displays success after a readable `{success:true}` response. If your deployment blocks cross-origin response access, an opaque `no-cors` request cannot confirm row delivery, so it must not be treated as success. Use a verified server relay through Lovable Cloud for that deployment rather than hiding failures. The URL is public and should never contain private credentials. A public Apps Script endpoint may need abuse protections for production.

Newsletter signup currently shows an honest unavailable notice; connect an email service before accepting subscribers. No enquiries are saved locally.

## Development and verification

`bun install` · `bun run dev` · `bunx vitest run`

Animations respect reduced motion. The connection scene is lazy-loaded after hydration and unmounted off screen. Mobile navigation, article/project dialogs and form fields are keyboard-accessible.
