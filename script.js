// Local database simulation mirroring your relational database schema
const databaseArtwork = {
    "1950": {
        title: "Flavian Amphitheatre (Colosseum)",
        desc: "Commissioned under Emperor Vespasian around 70-72 AD and completed under Titus in 80 AD. It stands as an iconic monument of Roman engineering and imperial power, originally capable of hosting over 50,000 spectators for public spectacles.",
        socialComments: [
            { user: "@Chiara_Com", text: "The golden hour reflections on these ancient arches are absolutely magical! Makes me feel connected to the city instantly. #RomeSunsets", likes: 12 },
            { user: "@Archeo_Native", text: "Discovered this hidden gallery view through the app, absolutely worth checking out during the weekend! 🙌", likes: 8 }
        ],
        oralLegacies: [
            { user: "@Pietro_Teacher", text: "🎤 [Oral Story] My grandfather used to describe how the entire tramway and houses surrounding the arena looked back in the early 1950s. A piece of neighborhood history that must be preserved." }
        ]
    }
};

let currentCode = "";
let isRecording = false;
let simulatedAudioBlob = null;

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(screenId).classList.remove('hidden');
}

// --- FLOW A: CHIARA'S SOCIAL QR FLOW ---
function triggerQrScan() {
    // Simulates instantly scanning a valid QR linked to Colosseum (1950)
    renderSocialFeed(databaseArtwork["1950"].socialComments);
    showScreen('screen-social-wall');
}

function renderSocialFeed(comments) {
    const feed = document.getElementById('social-comments-feed');
    feed.innerHTML = "";
    comments.forEach(c => {
        feed.innerHTML += `
            <div class="card">
                <div class="card-header">
                    <span>${c.user}</span>
                    <span>❤️ ${c.likes}</span>
                </div>
                <div class="card-body">
                    <p>${c.text}</p>
                </div>
            </div>
        `;
    });
}

function publishSocialPost() {
    const text = document.getElementById('text-contribution').value;
    if (!text) {
        alert("Please write something before publishing.");
        return;
    }

    // Insert new comment into Chiara's social feed array
    databaseArtwork["1950"].socialComments.unshift({
        user: "@New_Visitor",
        text: text,
        likes: 0
    });

    document.getElementById('text-contribution').value = "";
    renderSocialFeed(databaseArtwork["1950"].socialComments);
    showScreen('screen-social-wall');
}


// --- FLOW B: PIETRO'S MANUAL CODE & TEXT FLOW ---
function pressKey(num) {
    if (currentCode.length < 4) {
        currentCode += num;
        document.getElementById('code-input').value = currentCode;
    }
}

function clearKey() {
    currentCode = "";
    document.getElementById('code-input').value = "";
}

function submitCode() {
    if (databaseArtwork[currentCode]) {
        // Loads extended text curation (No social media elements)
        const artwork = databaseArtwork[currentCode];
        document.getElementById('artwork-title').innerText = artwork.title;
        document.getElementById('artwork-desc').innerText = artwork.desc;
        showScreen('screen-text-wall');
    } else {
        alert("Artwork code not found. Please type the test code: 1950");
        clearKey();
    }
}

// Wizard of Oz voice recording simulation
function toggleRecording() {
    const mic = document.getElementById('btn-mic');
    const status = document.getElementById('recording-status');
    
    if (!isRecording) {
        isRecording = true;
        mic.classList.add('recording');
        status.innerText = "Recording oral memory... Tap again to stop.";
    } else {
        isRecording = false;
        mic.classList.remove('recording');
        status.innerText = "Recording captured successfully!";
        
        // Show protection audio controller
        document.getElementById('audio-player-container').classList.remove('hidden');
        const audio = document.getElementById('audio-playback');
        audio.src = "https://www.w3schools.com/html/horse.mp3"; // Fake feedback audio file
        simulatedAudioBlob = true;
    }
}

function deleteAudio() {
    document.getElementById('audio-player-container').classList.add('hidden');
    document.getElementById('recording-status').innerText = "Tap to record";
    simulatedAudioBlob = null;
}

function publishVoiceLegacy() {
    if (!simulatedAudioBlob) {
        alert("Please record an oral story before saving.");
        return;
    }

    // Successfully push into the oral legacies array (Internal database architecture)
    databaseArtwork["1950"].oralLegacies.unshift({
        user: "@Senior_Citizen",
        text: "🎤 [Oral Story] Newly added community audio entry."
    });

    alert("Your oral history has been safely stored inside the museum's local digital archives.");
    deleteAudio();
    showScreen('screen-text-wall');
}
