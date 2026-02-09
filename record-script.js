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
        console.log("Starting rrweb recording...");
        let events = []; // We will store events here

        /* 
           rrweb record configuration:
           - emit: callback for each event
           - maskAllInputs: true (mask input values)
           - inlineImages: true (capture images as data URI to ensure replayability)
           - recordCanvas: true (capture canvas content via serialization)
           - collectFonts: true (attempt to capture fonts for better fidelity)
        */
        const stopFn = rrweb.record({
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
            stopFn(); // Stop recording
            console.log("Recording stopped. Preparing download...");
            // Download the events array directly. Replayers typically expect an array of events or { events: [...] }
            // The standard rrweb replayer takes an array of events.
            downloadObjectAsJson(events, "rrweb-events-" + Date.now());
        }, 30000);
    }

    // Check if rrweb is already loaded
    if (typeof rrweb === 'undefined') {
        console.log("rrweb not detected. Loading from CDN...");
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/rrweb@latest/dist/rrweb.min.js';
        script.onload = () => {
            console.log("rrweb loaded successfully.");
            startRecording();
        };
        script.onerror = () => {
            console.error("Failed to load rrweb from CDN.");
        };
        document.head.appendChild(script);
    } else {
        // rrweb is already present
        startRecording();
    }
})();
