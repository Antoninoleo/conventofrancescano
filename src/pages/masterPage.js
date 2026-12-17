// The code in this file will load on every page of your site

$w.onReady(function () {
	// Write your code here


$w('#button13').onClick((event) => {import wixWindow from 'wix-window';

$w.onReady(function () {
    $w("#button13").onClick(() => {
        wixWindow.openLightbox("PRENOTAZIONE", {
            "url": "https://convento-francescano.amenitiz.io/it/booking/room#DatesGuests-BE"
        });
    });
});
        
})