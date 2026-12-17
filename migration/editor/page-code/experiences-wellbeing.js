// Paste into the actual Wix page's Velo file. Merge with existing logic.
import { wirePage } from 'public/cf-content.js';
$w.onReady(async function () {
  await wirePage($w, "experiences/wellbeing", { header: false, footer: false });
});
