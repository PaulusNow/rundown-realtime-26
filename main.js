// Firebase Config
const firebaseConfig = {
    apiKey: "AIzaSyA50NLn-WPpM_vFaUXLXHscwA44AgZg5zQ",
    authDomain: "retreat-ai-2026.firebaseapp.com",
    databaseURL: "https://retreat-ai-2026-default-rtdb.firebaseio.com",
    projectId: "retreat-ai-2026",
    storageBucket: "retreat-ai-2026.firebasestorage.app",
    messagingSenderId: "568120316804",
    appId: "1:568120316804:web:f3ece438ae77ea21c483d1"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// ========== DATE CONFIGURATION ==========
const TESTING_MODE = true;

let EVENT_DATES = {
    day1: new Date(2026, 2, 20),
    day2: new Date(2026, 2, 21),
    day3: new Date(2026, 2, 22)
};

if (TESTING_MODE) {
    EVENT_DATES = {
        day1: new Date(2026, 2, 6),
        day2: new Date(2026, 2, 7),
        day3: new Date(2026, 2, 8)
    };
}

// ========== TIMELINE DATA ==========
const TIMELINE_DATA = {
    day1: {
        title: "DAY 1",
        date: EVENT_DATES.day1,
        items: [
            { start: "08:30", end: "09:30", title: "Berkumpul di gereja", location: "Gereja" },
            { start: "09:30", end: "10:00", title: "Persiapan Keberangkatan", location: "Gereja" },
            { start: "10:00", end: "12:00", title: "Perjalanan ke tempat retreat", location: "Bus" },
            { start: "12:00", end: "13:00", title: "Registrasi Peserta + Check In", location: "Lobby" },
            { start: "13:00", end: "15:00", title: "Free Time", location: "Area Retreat" },
            { start: "15:00", end: "16:00", title: "Snack Break + Photobooth", location: "Hall" },
            { start: "16:00", end: "16:15", title: "Opening", location: "Main Hall" },
            { start: "16:15", end: "18:30", title: "Session 1", location: "Main Hall" },
            { start: "18:30", end: "19:30", title: "Makan Malam", location: "Dining Room" },
            { start: "19:30", end: "20:30", title: "Game Malam", location: "Outdoor" },
            { start: "20:30", end: "21:00", title: "Doa Malam", location: "Chapel" },
            { start: "21:00", end: "21:00", title: "Istirahat", location: "Kamar" }
        ]
    },
    day2: {
        title: "DAY 2",
        date: EVENT_DATES.day2,
        items: [
            { start: "05:00", end: "05:15", title: "Berkumpul di Hall", location: "Main Hall" },
            { start: "05:15", end: "05:45", title: "Doa Pagi", location: "Chapel" },
            { start: "05:45", end: "06:00", title: "Mobilisasi ke lapangan", location: "Lapangan" },
            { start: "06:00", end: "06:30", title: "Senam Pagi", location: "Lapangan" },
            { start: "06:30", end: "07:00", title: "Rally Games", location: "Lapangan" },
            { start: "07:00", end: "08:00", title: "Tournament", location: "Lapangan" },
            { start: "08:00", end: "09:00", title: "Makan Pagi", location: "Dining Room" },
            { start: "09:00", end: "10:00", title: "Persiapan Pribadi", location: "Kamar" },
            { start: "10:00", end: "12:15", title: "Session 2 + Snack Break", location: "Main Hall" },
            { start: "12:15", end: "13:15", title: "Makan Siang", location: "Dining Room" },
            { start: "13:15", end: "15:30", title: "Free Time", location: "Area Retreat" },
            { start: "15:30", end: "16:00", title: "Snack Break", location: "Hall" },
            { start: "16:00", end: "18:15", title: "Session 3", location: "Main Hall" },
            { start: "18:15", end: "19:15", title: "Makan Malam", location: "Dining Room" },
            { start: "19:15", end: "20:30", title: "Sesi QnA", location: "Main Hall" },
            { start: "20:30", end: "21:00", title: "Doa Malam", location: "Chapel" },
            { start: "21:00", end: "21:00", title: "Istirahat", location: "Kamar" }
        ]
    },
    day3: {
        title: "DAY 3",
        date: EVENT_DATES.day3,
        items: [
            { start: "05:00", end: "05:15", title: "Berkumpul di Hall", location: "Main Hall" },
            { start: "05:15", end: "05:45", title: "Doa Pagi", location: "Chapel" },
            { start: "05:45", end: "06:00", title: "Mobilisasi ke lapangan", location: "Lapangan" },
            { start: "06:00", end: "08:00", title: "Outbound", location: "Lapangan" },
            { start: "08:00", end: "09:00", title: "Makan Pagi", location: "Dining Room" },
            { start: "09:00", end: "10:00", title: "Persiapan Pribadi", location: "Kamar" },
            { start: "10:00", end: "11:30", title: "Closing + Snack Break", location: "Main Hall" },
            { start: "11:30", end: "12:00", title: "Check Out", location: "Lobby" },
            { start: "12:00", end: "13:00", title: "Makan Siang", location: "Dining Room" },
            { start: "13:00", end: "13:00", title: "Pulang", location: "Bus" }
        ]
    }
};

// ========== NOTIFICATION ==========
let notificationEnabled = false;

function requestNotificationPermission() {
    if (!("Notification" in window)) {
        alert("Browser tidak mendukung notifikasi");
        return;
    }

    if (Notification.permission === "granted") {
        notificationEnabled = true;
        document.getElementById('notificationBtn').classList.add('enabled');
    } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then(permission => {
            if (permission === "granted") {
                notificationEnabled = true;
                document.getElementById('notificationBtn').classList.add('enabled');
            }
        });
    }
}

// ========== GLITCH EFFECT ==========
setInterval(() => {
    const glitchText = document.querySelector('.glitch-text');
    if (glitchText) {
        glitchText.classList.add('glitch-active');
        setTimeout(() => {
            glitchText.classList.remove('glitch-active');
        }, 300);
    }
}, 5000);

// ========== HELPER FUNCTIONS ==========
function getCurrentDay() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (today.getTime() === EVENT_DATES.day1.getTime()) return 1;
    if (today.getTime() === EVENT_DATES.day2.getTime()) return 2;
    if (today.getTime() === EVENT_DATES.day3.getTime()) return 3;
    if (today < EVENT_DATES.day1) return 0;
    if (today > EVENT_DATES.day3) return 4;
    return 1;
}

function getDayStatus(day) {
    const currentDay = getCurrentDay();
    if (currentDay === 0) return 'upcoming';
    if (currentDay === 4) return 'completed';
    if (day < currentDay) return 'completed';
    if (day === currentDay) return 'live';
    return 'upcoming';
}

function getEventStatus(eventTime, eventDate) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const eventDay = new Date(eventDate.getFullYear(), eventDate.getMonth(), eventDate.getDate());

    if (today < eventDay) return 'upcoming';
    if (today > eventDay) return 'past';

    const [startHour, startMin] = eventTime.start.split(':').map(Number);
    const [endHour, endMin] = eventTime.end.split(':').map(Number);

    const eventStart = new Date(now);
    eventStart.setHours(startHour, startMin, 0);

    const eventEnd = new Date(now);
    eventEnd.setHours(endHour, endMin, 0);

    if (now < eventStart) return 'upcoming';
    if (now > eventEnd) return 'past';
    return 'current';
}

function getProgressPercentage(start, end) {
    const now = new Date();
    const [startHour, startMin] = start.split(':').map(Number);
    const [endHour, endMin] = end.split(':').map(Number);

    const startTime = new Date(now);
    startTime.setHours(startHour, startMin, 0);

    const endTime = new Date(now);
    endTime.setHours(endHour, endMin, 0);

    if (endTime < startTime) endTime.setDate(endTime.getDate() + 1);

    const total = endTime - startTime;
    const elapsed = now - startTime;

    if (elapsed < 0) return 0;
    if (elapsed > total) return 100;
    return (elapsed / total) * 100;
}

// ========== SLIDER STATE ==========
let activeSlide = getCurrentDay();
if (activeSlide < 1 || activeSlide > 3) activeSlide = 1;

function updateSliderHeight(day) {
    const slide = document.getElementById(`day-${day}`);
    const wrapper = document.getElementById('sliderWrapper');
    if (slide && wrapper) {
        wrapper.style.height = slide.scrollHeight + 'px';
    }
}

function goToDay(day) {
    activeSlide = day;
    const track = document.getElementById('sliderTrack');
    if (track) {
        track.style.transform = `translateX(-${(day - 1) * 100}%)`;
    }
    updateSliderHeight(day);
    // Update nav buttons
    document.querySelectorAll('.day-btn').forEach((btn, i) => {
        btn.classList.toggle('active', i + 1 === day);
    });
}

function scrollToDay(day) {
    goToDay(day);
}

// ========== RENDER FUNCTIONS ==========
function renderDayNavigation() {
    document.querySelectorAll('.day-btn').forEach((btn, index) => {
        const day = index + 1;
        const status = getDayStatus(day);
        btn.classList.remove('active', 'past');
        if (day === activeSlide) btn.classList.add('active');
        if (status === 'completed') btn.classList.add('past');
    });
}

// Build slider HTML once on init
function buildTimeline() {
    const container = document.getElementById('timelineContainer');
    const currentDay = getCurrentDay();

    let html = '<div class="slider-wrapper" id="sliderWrapper"><div class="slider-track" id="sliderTrack">';

    for (let day = 1; day <= 3; day++) {
        const dayData = TIMELINE_DATA[`day${day}`];
        const dayStatus = getDayStatus(day);
        let dayClass = 'timeline-day slider-slide';
        if (day === currentDay) dayClass += ' active-day';

        html += `<div class="${dayClass}" id="day-${day}">`;
        html += `<div class="day-header">`;
        html += `<h2 class="day-title">${dayData.title}</h2>`;
        html += `<span class="day-status status-${dayStatus}" id="daystatus-${day}">${dayStatus.toUpperCase()}</span>`;
        html += `</div><div class="timeline-items" id="items-${day}">`;

        dayData.items.forEach((item, itemIndex) => {
            const eventStatus = getEventStatus(item, dayData.date);
            let itemClass = 'timeline-item';
            if (eventStatus === 'past') itemClass += ' past-event';
            if (eventStatus === 'current') itemClass += ' current-event';

            html += `<div class="${itemClass}" id="item-${day}-${itemIndex}">`;
            html += `<div class="timeline-time">${item.start} - ${item.end}</div>`;
            html += `<div class="timeline-content">`;
            html += `<div class="timeline-title">${item.title}</div>`;
            html += `<div class="timeline-location">📍 ${item.location}</div>`;
            if (eventStatus === 'current') {
                const progress = getProgressPercentage(item.start, item.end);
                html += `<div class="event-progress"><div class="progress-fill" id="progress-${day}-${itemIndex}" style="width:${progress}%"></div></div>`;
            }
            html += `</div></div>`;
        });

        html += `</div></div>`;
    }

    html += '</div></div>';
    container.innerHTML = html;

    // Set initial slider position without animation
    const track = document.getElementById('sliderTrack');
    track.style.transition = 'none';
    track.style.transform = `translateX(-${(activeSlide - 1) * 100}%)`;
    requestAnimationFrame(() => {
        track.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        updateSliderHeight(activeSlide);
    });

    setupSwipe();
}

// Update only event statuses every second 
function updateTimelineStatus() {
    for (let day = 1; day <= 3; day++) {
        const dayData = TIMELINE_DATA[`day${day}`];
        dayData.items.forEach((item, itemIndex) => {
            const el = document.getElementById(`item-${day}-${itemIndex}`);
            if (!el) return;
            const eventStatus = getEventStatus(item, dayData.date);

            // Update classes
            el.classList.remove('past-event', 'current-event');
            if (eventStatus === 'past') el.classList.add('past-event');
            if (eventStatus === 'current') el.classList.add('current-event');

            // Update progress bar if current
            if (eventStatus === 'current') {
                let bar = el.querySelector('.progress-fill');
                if (!bar) {
                    const content = el.querySelector('.timeline-content');
                    const div = document.createElement('div');
                    div.className = 'event-progress';
                    div.innerHTML = `<div class="progress-fill" id="progress-${day}-${itemIndex}"></div>`;
                    content.appendChild(div);
                    bar = div.querySelector('.progress-fill');
                }
                bar.style.width = getProgressPercentage(item.start, item.end) + '%';
            }
        });
    }
}

// Alias kept for setInterval compatibility
function renderTimeline() {
    updateTimelineStatus();
}

// ========== SWIPE / DRAG ==========
let swipeSetup = false;
function setupSwipe() {
    if (swipeSetup) return;
    swipeSetup = true;

    const wrapper = document.getElementById('sliderWrapper');
    if (!wrapper) return;

    let startX = 0;
    let startY = 0;
    let dragging = false;

    // Touch
    wrapper.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        dragging = true;
    }, { passive: true });

    wrapper.addEventListener('touchend', (e) => {
        if (!dragging) return;
        dragging = false;
        const dx = startX - e.changedTouches[0].clientX;
        const dy = Math.abs(startY - e.changedTouches[0].clientY);
        if (Math.abs(dx) > 40 && Math.abs(dx) > dy) {
            if (dx > 0 && activeSlide < 3) goToDay(activeSlide + 1);
            else if (dx < 0 && activeSlide > 1) goToDay(activeSlide - 1);
        }
    }, { passive: true });

    // Mouse drag
    wrapper.addEventListener('mousedown', (e) => {
        startX = e.clientX;
        dragging = true;
        e.preventDefault();
    });

    window.addEventListener('mouseup', (e) => {
        if (!dragging) return;
        dragging = false;
        const dx = startX - e.clientX;
        if (Math.abs(dx) > 40) {
            if (dx > 0 && activeSlide < 3) goToDay(activeSlide + 1);
            else if (dx < 0 && activeSlide > 1) goToDay(activeSlide - 1);
        }
    });

    wrapper.addEventListener('mousemove', (e) => {
        if (dragging) e.preventDefault();
    });
}

function updateCurrentTime() {
    const now = new Date();
    document.getElementById('currentTime').textContent =
        now.toLocaleTimeString('id-ID', { hour12: false });
    document.getElementById('currentDate').textContent =
        now.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' });
    const currentDay = getCurrentDay();
    let text = currentDay === 0 ? 'BELUM DIMULAI' :
        currentDay === 4 ? 'SELESAI' : `DAY ${currentDay}`;
    document.getElementById('eventIndicator').textContent = text;
}

// ========== SCOREBOARD ==========
function loadScoreboard() {
    const teamsRef = database.ref("teams");

    teamsRef.on('value', (snapshot) => {
        const data = snapshot.val();
        const container = document.getElementById('rankingContainer');
        const teams = [];

        if (data) {
            for (let key in data) {
                teams.push({ name: data[key].name, score: data[key].score });
            }
        } else {
            teams.push(
                { name: "TIM BIRU", score: 2450 },
                { name: "TIM MERAH", score: 2100 },
                { name: "TIM KUNING", score: 1890 },
                { name: "TIM HIJAU", score: 1670 },
                { name: "TIM UNGU", score: 1520 }
            );
        }

        teams.sort((a, b) => b.score - a.score);

        container.innerHTML = '';
        teams.forEach((team, index) => {
            container.innerHTML += `
                        <div class="ranking-card ${index === 0 ? 'first-place' : ''}">
                            <div class="rank-number">#${index + 1}</div>
                            <div class="team-name">${team.name}</div>
                            <div class="team-score">${team.score}</div>
                        </div>
                    `;
        });
    });
}

// ========== PARTICLE BACKGROUND ==========
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
for (let i = 0; i < 80; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3
    });
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(201,232,237,0.5)";

    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });

    requestAnimationFrame(animateParticles);
}
animateParticles();

// ========== 3D GLOBE BACKGROUND ==========
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.getElementById('globe-bg').appendChild(renderer.domElement);

// Buat partikel-partikel kecil membentuk bola
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 1500;
const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i += 3) {
    const radius = 3.5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    posArray[i] = radius * Math.sin(phi) * Math.cos(theta);
    posArray[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
    posArray[i + 2] = radius * Math.cos(phi);
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.03,
    color: 0x2E6391,
    transparent: true,
    opacity: 0.4,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Tambah partikel acak di sekitar
const extraGeometry = new THREE.BufferGeometry();
const extraCount = 500;
const extraPosArray = new Float32Array(extraCount * 3);

for (let i = 0; i < extraCount * 3; i += 3) {
    extraPosArray[i] = (Math.random() - 0.5) * 20;
    extraPosArray[i + 1] = (Math.random() - 0.5) * 20;
    extraPosArray[i + 2] = (Math.random() - 0.5) * 20;
}

extraGeometry.setAttribute('position', new THREE.BufferAttribute(extraPosArray, 3));
const extraMaterial = new THREE.PointsMaterial({
    size: 0.02,
    color: 0xE0AA4F,
    transparent: true,
    opacity: 0.2,
    blending: THREE.AdditiveBlending
});
const extraMesh = new THREE.Points(extraGeometry, extraMaterial);
scene.add(extraMesh);

camera.position.z = 8;

function animateGlobe() {
    requestAnimationFrame(animateGlobe);
    particlesMesh.rotation.y += 0.001;
    particlesMesh.rotation.x += 0.0005;
    extraMesh.rotation.y += 0.0005;
    extraMesh.rotation.x += 0.0003;
    renderer.render(scene, camera);
}
animateGlobe();

// ========== INIT ==========
window.onload = function () {
    buildTimeline();
    renderDayNavigation();
    loadScoreboard();

    updateCurrentTime();
    setInterval(updateCurrentTime, 1000);
    setInterval(updateTimelineStatus, 1000);

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
};