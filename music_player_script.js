// Document Node Extraction Mapping
const audioEngine = document.getElementById('audio-engine');
const playPauseBtn = document.getElementById('btn-play-pause');
const prevBtn = document.getElementById('btn-prev');
const nextBtn = document.getElementById('btn-next');
const trackTitle = document.getElementById('track-title');
const trackArtist = document.getElementById('track-artist');
const liveProgress = document.getElementById('live-progress');
const timelineClickZone = document.getElementById('timeline-click-zone');
const timeCurrent = document.getElementById('time-current');
const timeDuration = document.getElementById('time-duration');
const volumeFader = document.getElementById('volume-fader');
const vinylGraphic = document.getElementById('vinyl');

// 📦 Playlist Data Structures array mapping to files (Bonus Requirement Component)
const digitalPlaylist = [
    { filename: 'track1', title: 'Summer Ambient Lofi', artist: 'Lo-Fi Chill Hop Beats' },
    { filename: 'track2', title: 'Synthwave Neon Horizon', artist: 'Retro Waves Audio Corporation' },
    { filename: 'track3', title: 'Tech Minimal Progression', artist: 'Code Architecture Sound System' }
];

// Tracking state references
let currentTrackIndex = 0;
let trackIsActive = false;

// Initialize Core Context Properties
function loadMediaTrack(trackObject) {
    trackTitle.innerText = trackObject.title;
    trackArtist.innerText = trackObject.artist;
    audioEngine.src = `songs/${trackObject.filename}.mp3`;
    
    // Reset layout UI elements to pristine condition
    liveProgress.style.width = '0%';
    timeCurrent.innerText = '0:00';
    timeDuration.innerText = '0:00';
}

// Media Event Handlers
function invokePlayback() {
    trackIsActive = true;
    playPauseBtn.innerText = '⏸';
    vinylGraphic.style.animation = 'continuousRotation 4s linear infinite';
    audioEngine.play().catch(err => console.log("Audio Engine context awaits manual user engagement trigger event first."));
}

function invokePause() {
    trackIsActive = false;
    playPauseBtn.innerText = '▶';
    vinylGraphic.style.animation = 'none';
    audioEngine.pause();
}

// Trigger Navigation Commands
function sequentialTrackForward() {
    currentTrackIndex = (currentTrackIndex + 1) % digitalPlaylist.length;
    loadMediaTrack(digitalPlaylist[currentTrackIndex]);
    invokePlayback();
}

function sequentialTrackBackward() {
    currentTrackIndex = (currentTrackIndex - 1 + digitalPlaylist.length) % digitalPlaylist.length;
    loadMediaTrack(digitalPlaylist[currentTrackIndex]);
    invokePlayback();
}

// Interactive Event Listener Assignments
playPauseBtn.addEventListener('click', () => {
    trackIsActive ? invokePause() : invokePlayback();
});

prevBtn.addEventListener('click', sequentialTrackBackward);
nextBtn.addEventListener('click', sequentialTrackForward);

// Audio Engine Dynamic Clock Computations
audioEngine.addEventListener('timeupdate', (event) => {
    const { duration, currentTime } = event.srcElement;
    if (!duration) return;

    // Direct linear scaling mapping rendering
    const spatialPercentage = (currentTime / duration) * 100;
    liveProgress.style.width = `${spatialPercentage}%`;

    // Operational minute and second computation maps
    const clockCurrentMinutes = Math.floor(currentTime / 60);
    const clockCurrentSeconds = Math.floor(currentTime % 60).toString().padStart(2, '0');
    const clockDurationMinutes = Math.floor(duration / 60);
    const clockDurationSeconds = Math.floor(duration % 60).toString().padStart(2, '0');

    timeCurrent.innerText = `${clockCurrentMinutes}:${clockCurrentSeconds}`;
    timeDuration.innerText = `${clockDurationMinutes}:${clockDurationSeconds}`;
});

// Structural Matrix Translation for Seek Interactivity
timelineClickZone.addEventListener('click', (event) => {
    const totalRenderedWidth = timelineClickZone.clientWidth;
    const clickSpatialOffset = event.offsetX;
    const globalMediaDuration = audioEngine.duration;

    if (globalMediaDuration) {
        audioEngine.currentTime = (clickSpatialOffset / totalRenderedWidth) * globalMediaDuration;
    }
});

// Linear Volume Deck Input Manipulation
volumeFader.addEventListener('input', (event) => {
    audioEngine.volume = event.target.value;
});

// 🔄 Continuous Automation Autoplay Loop Implementation (Bonus Requirement Component)
audioEngine.addEventListener('ended', sequentialTrackForward);

// Core Initialize Boot Sequence Invocation
loadMediaTrack(digitalPlaylist[currentTrackIndex]);