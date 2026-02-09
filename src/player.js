import rrwebPlayer from 'rrweb-player';
import 'rrweb-player/dist/style.css';

document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('jsonFile');
    const playerContainer = document.getElementById('player-container');
    let replayerInstance = null;

    fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (!file) {
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const events = JSON.parse(e.target.result);

                // Cleanup previous player if exists
                if (replayerInstance) {
                    playerContainer.innerHTML = '';
                    replayerInstance = null;
                } else {
                    playerContainer.innerHTML = '';
                }

                replayerInstance = new rrwebPlayer({
                    target: playerContainer,
                    props: {
                        events,
                        width: playerContainer.clientWidth,
                        height: playerContainer.clientHeight,
                        autoPlay: true,
                    },
                });

            } catch (error) {
                console.error("Error parsing JSON or initializing player:", error);
                alert("Failed to load recording. Please ensure it's a valid JSON file.");
                playerContainer.innerHTML = '<div class="placeholder" style="color:red">Error loading file</div>';
            }
        };
        reader.readAsText(file);
    });
});
