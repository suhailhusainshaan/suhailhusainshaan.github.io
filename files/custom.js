function createCarousel(data) {
    const carouselInner = document.getElementById('carousel-inner');
    const carouselIndicators = document.getElementById('carousel-indicators');
    carouselInner.innerHTML = '';
    carouselIndicators.innerHTML = '';

    data.forEach((image, index) => {
        const isActive = index === 0 ? 'active' : '';
        const carouselItem = `
        <div class="carousel-item ${isActive}">
            <!-- Video Background -->
            <video autoplay muted loop playsinline style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0;">
                <source src="${image.url}" type="video/mp4">
            </video>
            <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background-image: url('${image.url}'); background-size: cover; background-position: center; z-index: 0;"></div>
            <!-- Dark overlay -->
            <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0, 0, 0, 0.3); z-index: 1;"></div>
            
            <div class="carousel-caption d-block" style="z-index: 2; top: 0; left: 0; right: 0; bottom: 0;">
                <div class="glass-panel">
                    <h2 class="mb-3 font-weight-bold greeting-text">Welcome, Suhail Husain</h2>
                    <h1 id="timeDisplay${index}" class="display-4 time-text font-weight-bold mb-2"></h1>
                    <p class="lead mb-4 desc-text opacity-75">${image.description}</p>
                    
                    <div class="search-container mx-auto">
                        <i data-lucide="search" class="search-icon"></i>
                        <input type="text" id="searchInput${index}" class="search-bar" placeholder="Search Google..." aria-label="Search Google">
                    </div>
                    
                    <div id="team-container${index}" class="glass-grid mt-4"></div>
                </div>
            </div>
        </div>
        `;
        carouselInner.innerHTML += carouselItem;
        const indicator = `<li data-target="#carouselExampleIndicators" data-slide-to="${index}"  data-interval="60000" class="${isActive}"></li>`;
        carouselIndicators.innerHTML += indicator;
    });
}

function updateTime(data) {
    const now = new Date();
    const options = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
    let timeString = now.toLocaleTimeString([], options);
    timeString = timeString.replace(/pm/i, 'PM').replace(/am/i, 'AM');
    data.forEach((_, index) => {
        const el = document.getElementById('timeDisplay' + index);
        if(el) el.textContent = timeString;
    });
}

function getLinksDiv(container) {
    links.forEach((member, idx) => {
        const hasSubLinks = member.subLinks && member.subLinks.length > 0;
        const clickAction = hasSubLinks 
            ? `href="javascript:void(0);" onclick="openDrawer(${idx})"` 
            : `href="${member.link}" target="_blank"`;

        container.innerHTML += `
        <a ${clickAction} class="grid-item text-decoration-none text-white">
            <div class="image-container mb-2">
                <img src="${member.image}" alt="${member.name}" class="team-image">
            </div>
            <p class="mb-0 font-weight-bold">${member.name}</p>
        </a>
        `;
    });
}

function renderLinks(data) {
    data.forEach((_, index) => {
        let teamContainer = document.getElementById(`team-container${index}`);
        if(teamContainer) {
            teamContainer.innerHTML = '';
            getLinksDiv(teamContainer);
        }
    });
}

function searchGoogle(index) {
    const searchInput = document.getElementById(`searchInput${index}`);
    if(!searchInput) return;
    const query = searchInput.value.trim();
    if (query) {
        window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
        searchInput.value = ''; // clear after search
    }
}

// Drawer Logic
function openDrawer(linkIndex) {
    const linkData = links[linkIndex];
    const drawer = document.getElementById('glass-drawer');
    const drawerContent = document.getElementById('drawer-grid');
    const drawerTitle = document.getElementById('drawer-title');

    drawerTitle.innerText = linkData.name;
    drawerContent.innerHTML = '';

    linkData.subLinks.forEach(sub => {
        drawerContent.innerHTML += `
            <a href="${sub.link}" target="_blank" class="grid-item text-decoration-none text-white">
                <i data-lucide="${sub.icon}" style="width: 32px; height: 32px; margin-bottom: 10px;"></i>
                <p class="mt-2 mb-0">${sub.name}</p>
            </a>
        `;
    });

    drawer.classList.add('active');
    lucide.createIcons(); // Render the new icons inside the drawer
}

function closeDrawer() {
    document.getElementById('glass-drawer').classList.remove('active');
}

// Event Listeners
document.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        const focusedElement = document.activeElement;
        if (focusedElement && focusedElement.matches('input[type="text"]')) {
            const index = focusedElement.id.replace('searchInput', '');
            searchGoogle(index);
        }
    }
});

// Close drawer on escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeDrawer();
});
$('#carouselExampleIndicators').carousel('dispose');
// Initialization
createCarousel(images);
$('#carouselExampleIndicators').carousel({ interval: 60000, pause: "hover" });
updateTime(images);
setInterval(() => updateTime(images), 1000);
renderLinks(images);

// Initialize Lucide icons after DOM is built
setTimeout(() => { lucide.createIcons(); }, 100);