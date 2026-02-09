import { record } from 'rrweb';

(function () {
    function downloadObjectAsJson(exportObj, exportName) {
        const blob = new Blob([JSON.stringify(exportObj)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = exportName + ".json";
        document.body.appendChild(a); // required for firefox
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    function startRecording() {
        console.log("Starting rrweb recording (bundled)...");
        let events = [];

        const stopFn = record({
            emit(event) {
                events.push(event);
            },
            maskAllInputs: true,
            inlineImages: true,
            recordCanvas: true,
            collectFonts: true,
        });

        console.log("Recording in progress... (will auto-download in 30s)");

        setTimeout(() => {
            stopFn();
            console.log("Recording stopped. Downloading...");
            downloadObjectAsJson(events, "rrweb-events-" + Date.now());
        }, 30000);
    }

    startRecording();
})();
