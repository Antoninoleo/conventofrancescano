// Convento Francescano — guarded migration. Runs only for the cf01…cf12
// Custom Elements deliberately added in the Wix editor. Existing Home stays intact.
import { wirePage } from 'public/cf-content.js';
$w.onReady(async function () {
  await wirePage($w, 'home', { header: false, footer: false });
});
