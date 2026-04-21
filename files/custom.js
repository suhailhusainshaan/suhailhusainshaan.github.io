const weatherIcons = {
    Clear: {
        day: `<path d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0Z"/>`,
        night: `<path d="M21 12.79A9 9 0 0 1 11.21 3c0 5 4 9 9 9a9 9 0 0 1 .79-.21Z"/>`
    },

    Clouds: `<path d="M3 15a4 4 0 0 1 4-4 5 5 0 0 1 9.9 1.5A3.5 3.5 0 1 1 18 19H6Z"/>`,

    Rain: `<path d="M3 15a4 4 0 0 1 4-4 5 5 0 0 1 9.9 1.5A3.5 3.5 0 1 1 18 19H6Z"/>`,

    Mist: `<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>`
};

let userLinks = [];

function getFavicon(url) {
    if (!url || url.startsWith('chrome://')) return "files/img/icons/favicon.ico";
    try {
        const domain = new URL(url).hostname;
        return `https://www.google.com/s2/favicons?domain=${domain}&size=64`;
    } catch (e) {
        return "files/img/icons/favicon.ico";
    }
}

function fetchBookmarks() {
    if (typeof chrome !== "undefined" && chrome.bookmarks) {
        chrome.bookmarks.getTree((tree) => {
            // ─── RAW TREE DUMP ──────────────────────────────
            console.group("🌳 Raw Bookmark Tree");
            console.log("Full tree:", JSON.stringify(tree, null, 2));
            console.log("Root children:", tree[0]?.children?.map(c => ({ id: c.id, title: c.title })));
            console.groupEnd();
            // ────────────────────────────────────────────────

            const root = tree[0];
            const bookmarkBar = root.children.find(child => child.id === "1") || root.children[0];

            // ─── SELECTED NODE DUMP ─────────────────────────
            console.group("📂 Selected Bookmark Bar Node");
            console.log("bookmarkBar id:", bookmarkBar?.id);
            console.log("bookmarkBar title:", bookmarkBar?.title);
            console.log("bookmarkBar.children count:", bookmarkBar?.children?.length);
            console.log("bookmarkBar.children:", JSON.stringify(bookmarkBar?.children, null, 2));
            console.groupEnd();
            // ────────────────────────────────────────────────

            const nodes = bookmarkBar.children || [];

            userLinks = nodes.map(node => {
                const isFolder = !!node.children;
                return {
                    name: node.title || "Untitled",
                    image: isFolder
                        ? "/files/img/icons/folder.png"
                        : getFavicon(node.url),
                    link: node.url || "#",
                    subLinks: isFolder ? node.children.map(child => ({
                        name: child.title || "Untitled",
                        type: "image",
                        icon: child.children
                            ? "/files/img/icons/folder.png"
                            : getFavicon(child.url),
                        link: child.url || "#"
                    })) : []
                };
            });
            logBookmarksDebug();
            console.log("userLinks", userLinks); // ✅ correct variable
            renderLinks(images);                 // ✅ images array for slide count
        });
    } else {
        userLinks = typeof links !== "undefined" ? links : [];
        renderLinks(images);
    }
}

function logBookmarksDebug() {
    console.group("📚 Bookmarks Debug");

    console.log("✅ userLinks (mapped):", JSON.stringify(userLinks, null, 2));

    if (typeof links !== "undefined") {
        console.log("📌 Static links (old):", JSON.stringify(links, null, 2));
    }

    console.groupEnd();
}

function setWeatherTheme(condition, isNight) {
    const overlays = document.querySelectorAll(".weather-overlay");

    overlays.forEach(overlay => {

        if (condition === "Clear") {
            overlay.style.background = isNight
                ? "rgba(10, 20, 40, 0.6)"   // 🌙 night
                : "rgba(255, 200, 100, 0.2)"; // ☀️ day
        }

        else if (condition === "Clouds") {
            overlay.style.background = "rgba(120, 130, 150, 0.35)";
        }

        else if (condition === "Rain") {
            overlay.style.background = "rgba(40, 60, 90, 0.5)";
        }

        else {
            overlay.style.background = "rgba(30, 50, 80, 0.3)";
        }

    });
}

function startRain() {
    particles = [];
    for (let i = 0; i < 120; i++) {
        particles.push({
            x: Math.random() * W,
            y: Math.random() * H,
            r: 1.5,
            vx: 0,
            vy: Math.random() * 4 + 4,
            a: 0.6
        });
    }
}
// ─── CURSOR ────────────────────────────────────────────
const dot = document.getElementById('cursor-dot');
document.addEventListener('mousemove', e => {
    dot.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;
}, { passive: true });

function bindCursorHover() {
    document.querySelectorAll('a, button, .dock-item, .sheet-link, .sheet-close, input').forEach(el => {
        el.addEventListener('mouseenter', () => dot.classList.add('hovering'));
        el.addEventListener('mouseleave', () => dot.classList.remove('hovering'));
    });
}
bindCursorHover();

// ─── PARTICLES ─────────────────────────────────────────
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let W, H, particles = [];
function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);
for (let i = 0; i < 60; i++) {
    particles.push({
        x: Math.random() * 1920, y: Math.random() * 1080,
        r: Math.random() * 1.2 + 0.3,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -Math.random() * 0.3 - 0.05,
        a: Math.random() * 0.5 + 0.15
    });
}
function drawParticles() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(79,140,255,${p.a})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        p.x += p.vx;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
    });
    requestAnimationFrame(drawParticles);
}
drawParticles();

// ─── DAY CHIP ──────────────────────────────────────────
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function updateDayChip() {
    const d = new Date();
    document.getElementById('day-chip').textContent =
        DAYS[d.getDay()] + ' · ' + d.getDate() + ' ' + MONTHS[d.getMonth()];
}
updateDayChip();
// ─── GREETINGS AREA ──────────────────────────────────────────
function getGreeting() {
    const hour = new Date().getHours();

    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    if (hour < 21) return "Good evening";
    return "Good night";
}
// ─── WEATHER ──────────────────────────────────────────
async function setWeather() {
    const weatherText = document.getElementById("weather-text");

    try {
        const lat = 28.364;
        const lon = 79.415;

        const res = await fetch(`https://wttr.in/${lat},${lon}?format=j1`);
        const data = await res.json();

        const current = data.current_condition[0];
        const temp = Math.round(current.temp_C);
        const condition = current.weatherDesc[0].value;
        const city = data.nearest_area[0].areaName[0].value;

        const hour = new Date().getHours();
        const isNight = hour < 6 || hour > 18;

        // Normalize condition
        let normalizedCondition = "Clouds";
        if (condition.includes("Clear")) normalizedCondition = "Clear";
        else if (condition.includes("Rain")) normalizedCondition = "Rain";
        else if (condition.includes("Cloud")) normalizedCondition = "Clouds";
        else if (condition.includes("Snow")) normalizedCondition = "Snow";
        else if (condition.includes("Thunder")) normalizedCondition = "Thunderstorm";

        setWeatherTheme(normalizedCondition, isNight);

        const iconEl = document.getElementById("weather-icon");

        if (normalizedCondition === "Clear") {
            iconEl.innerHTML = isNight
                ? weatherIcons.Clear.night
                : weatherIcons.Clear.day;
        } else {
            iconEl.innerHTML =
                weatherIcons[normalizedCondition] || weatherIcons["Clouds"];
        }

        if (normalizedCondition === "Rain") {
            startRain();
        }

        weatherText.textContent = `${city}, ${temp}°C • ${condition}`;
    } catch (err) {
        weatherText.textContent = "Weather unavailable";
    }
}

// ─── CAROUSEL BUILDER ──────────────────────────────────
function createCarousel(data) {
    const inner = document.getElementById('carousel-inner');
    const indicators = document.getElementById('carousel-indicators');
    inner.innerHTML = ''; indicators.innerHTML = '';

    data.forEach((image, index) => {
        const isActive = index === 0 ? 'active' : '';
        const isVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(image.url);
        const bgMedia = isVideo
            ? `<video autoplay muted loop playsinline class="bg-img bg-video">
       <source src="${image.url}" type="video/mp4">
     </video>`
            : `<div class="bg-img" style="background-image:url('${image.url}')"></div>`;
        inner.innerHTML += `
      <div class="carousel-item ${isActive}">
        <div class="bg-layer">
          ${bgMedia}
        </div>
        <div class="weather-overlay"></div>
        <div style="position:absolute;inset:0;z-index:2;">
          <div class="main-panel" id="panel-${index}">
            <p class="greeting" id="greeting-${index}"></p>
            <div class="time-display" id="timeDisplay${index}"></div>
            <div class="date-display" id="dateDisplay${index}"></div>
            <p class="quote-text">${image.description}</p>
            <div class="search-wrap">
              <svg class="search-ic" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>
              <input type="text" id="searchInput${index}" class="search-bar" placeholder="Search anything..." autocomplete="off">
            </div>
            <div class="link-dock" id="team-container${index}"></div>
          </div>
        </div>
      </div>`;
        indicators.innerHTML += `<li data-target="#carouselExampleIndicators" data-slide-to="${index}" class="${isActive}"></li>`;
        const greetingEl = document.getElementById(`greeting-${index}`);
        if (greetingEl) {
            greetingEl.innerHTML = `${getGreeting()}, <span>Suhail Husain</span>`;
        }
    });

    // re-bind cursor hover for new elements
    setTimeout(bindCursorHover, 200);
}

// ─── TIME UPDATE ───────────────────────────────────────
function updateTime(data) {
    const now = new Date();
    const h = now.getHours(), m = now.getMinutes(), s = now.getSeconds();
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    const pad = n => String(n).padStart(2, '0');
    const timeStr = `${pad(h12)}:${pad(m)}:${pad(s)} ${ampm}`;
    const dateStr = `${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
    data.forEach((_, i) => {
        const t = document.getElementById('timeDisplay' + i);
        const d = document.getElementById('dateDisplay' + i);
        if (t) t.textContent = timeStr;
        if (d) d.textContent = dateStr;
    });
}

// ─── LINK COLORS ───────────────────────────────────────
const iconColors = ['blue', 'purple', 'green', 'orange', 'blue', 'purple'];

// ─── RENDER LINKS ──────────────────────────────────────
function renderLinks(data) {
    data.forEach((_, index) => {
        const container = document.getElementById(`team-container${index}`);
        if (!container) return;
        container.innerHTML = '';

        userLinks.forEach((item, idx) => {
            const hasSubLinks = item.subLinks && item.subLinks.length > 0;
            if (hasSubLinks) {
                container.innerHTML += `
                <div class="dock-item has-sub" data-link-index="${idx}" title="${item.name}">
                    <div class="dock-badge"></div>
                    <div class="icon-wrap"><img src="${item.image}" alt="${item.name}"></div>
                    <span class="dock-label">${item.name}</span>
                </div>`;
            } else {
                container.innerHTML += `
                <a href="${item.link}" target="_blank" class="dock-item" title="${item.name}">
                    <div class="icon-wrap"><img src="${item.image}" alt="${item.name}"></div>
                    <span class="dock-label">${item.name}</span>
                </a>`;
            }
        });

        // ✅ Attach events after innerHTML is set
        container.querySelectorAll('.dock-item.has-sub').forEach(el => {
            el.addEventListener('click', () => {
                const idx = parseInt(el.getAttribute('data-link-index'));
                openModal(idx);
            });
        });
    });
}
document.getElementById('sheet-close-btn').addEventListener('click', closeModal);
// ─── MODAL ─────────────────────────────────────────────
const overlay = document.getElementById('modal-overlay');
const sheet = document.getElementById('modal-sheet');

function openModal(linkIndex) {
    const item = userLinks[linkIndex];
    document.getElementById('sheet-title').textContent = item.name;
    document.getElementById('sheet-subtitle').textContent = `${item.subLinks.length} tools available`;
    document.getElementById('sheet-icon-bg').innerHTML = `<img src="${item.image}" alt="${item.name}">`;

    const grid = document.getElementById('sheet-grid');
    grid.innerHTML = '';
    const colorMap = { mail: 'blue', 'git-pull-request': 'purple', 'git-commit': 'orange', 'git-merge': 'green', archive: 'green', database: 'green', link: 'blue', globe: 'green', tool: 'orange', code: 'purple', layers: 'blue', zap: 'orange', terminal: 'green', globe: 'orange' };
    item.subLinks.forEach(sub => {
        const c = colorMap[sub.icon] || 'blue';
        const iconContent = sub.type === 'image'
            ? `<img src="${sub.icon}" alt="${sub.name}" width="24" height="24" class="sheet-img-icon" />`
            : `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-lucide="${sub.icon}"></svg>`;
        grid.innerHTML += `
      <a href="${sub.link}" target="_blank" class="sheet-link" data-color="${c}">
        <div class="sheet-link-icon">
          ${iconContent}
        </div>
        <span class="sheet-link-name">${sub.name}</span>
      </a>`;
    });
    overlay.classList.add('open');
    lucide.createIcons();
    setTimeout(bindCursorHover, 50);
}

function closeModal() {
    overlay.classList.remove('open');
}

overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });


// ─── SEARCH ────────────────────────────────────────────
document.addEventListener('keypress', e => {
    if (e.key === 'Enter') {
        const el = document.activeElement;
        if (el && el.matches('.search-bar')) {
            const q = el.value.trim();
            if (q) { window.open(`https://www.google.com/search?q=${encodeURIComponent(q)}`, '_blank'); el.value = ''; }
        }
    }
});

// ─── INIT ──────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
    createCarousel(images);
    setWeather();
    fetchBookmarks();
});
$('#carouselExampleIndicators').carousel({ interval: 60000, pause: 'hover' });
updateTime(images);
setInterval(() => updateTime(images), 1000);
setTimeout(() => { lucide.createIcons(); }, 150);