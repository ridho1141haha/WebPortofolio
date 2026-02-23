// Global Data Store
let portfolioData = {
    hero: {
        name: "Ridho Alhasan",
        taglines: [
            "Siswa PPLG di SMKN 2 Surakarta.",
            "Web Developer Enthusiast.",
            "Seseorang yang senang mempelajari hal baru.",
            "Berdomisili di Karanganyar."
        ]
    },
    about: {
        bio: "Halo, perkenalkan nama saya Ridho Alhasan. Lahir di Karanganyar pada 17 Juni 2008, saat ini saya adalah siswa kelas 11 di SMKN 2 Surakarta, mengambil peminatan Pengembangan Perangkat Lunak dan Gim (PPLG).",
        secondaryBio: "Saya memiliki ketertarikan yang besar dalam dunia pengembangan web dan selalu berusaha mengasah kemampuan saya untuk menciptakan solusi digital yang bermanfaat dan estetis.",
        eduSummary: "Kelas 11 PPLG A - SMKN 2 Surakarta",
        location: "Karanganyar, Jawa Tengah",
        contactEmail: "contact@ridhoalhasan.com"
    },
    education: [
        { id: 1, institution: "SMKN 2 Surakarta", major: "PPLG", description: "Kelas 11 PPLG A - Fokus pada Web & Mobile Dev." },
        { id: 2, institution: "SMP Negeri 1 Karanganyar", major: "General", description: "Lulus tahun 2023." }
    ],
    mainSkills: [
        { id: 1, name: "HTML5" },
        { id: 2, name: "CSS3" },
        { id: 3, name: "JavaScript" },
        { id: 4, name: "Tailwind" }
    ],
    hobbies: [
        { id: 1, name: "Coding" },
        { id: 2, name: "Gaming" },
        { id: 3, name: "Traveling" }
    ],
    projects: [
        { id: 1, title: "Proyek Portofolio", description: "Pengembangan website portofolio pribadi dengan konsep modern.", color: "#1e1b4b" },
        { id: 2, title: "Aplikasi Sekolah", description: "Rencana pengembangan sistem informasi internal sekolah.", color: "#2e1065" }
    ]
};

// --- CORE UTILITIES ---

function loadData() {
    const saved = localStorage.getItem('ridho_portfolio_full_data');
    if (saved) portfolioData = JSON.parse(saved);
}

function saveData() {
    localStorage.setItem('ridho_portfolio_full_data', JSON.stringify(portfolioData));
}

// --- RENDERERS ---

function renderHero() {
    document.getElementById('hero-name').innerText = portfolioData.hero.name;
    // Typing effect logic will use portfolioData.hero.taglines
}

function renderAbout() {
    const about = portfolioData.about;
    document.getElementById('about-content').innerHTML = `
        <p>${about.bio}</p>
        <p style="margin-top: 1rem; color: var(--text-muted);">${about.secondaryBio}</p>
    `;
    document.getElementById('about-edu-summary').innerText = about.eduSummary;
    document.getElementById('about-location').innerText = about.location;
    document.getElementById('contact-link').href = `mailto:${about.contactEmail}`;
    document.getElementById('footer-text').innerHTML = `&copy; ${new Date().getFullYear()} ${portfolioData.hero.name}. Dikembangkan dengan dedikasi.`;
}

function renderEducation() {
    const container = document.getElementById('education-container');
    container.innerHTML = portfolioData.education.map(item => `
        <div class="card glass">
            ${isAdmin() ? `
                <div class="item-actions">
                    <button class="btn-icon" onclick="editItem('education', ${item.id})">✏️</button>
                    <button class="btn-icon" onclick="deleteItem('education', ${item.id})">🗑️</button>
                </div>
            ` : ''}
            <h3>${item.institution}</h3>
            <p style="color: var(--accent-color)">${item.major}</p>
            <p style="font-size: 0.9rem; color: var(--text-muted);">${item.description}</p>
        </div>
    `).join('');
}

function renderSkillsSection() {
    // Main Skills
    document.getElementById('main-skills-container').innerHTML = portfolioData.mainSkills.map(s => `
        <div class="skill-tag" style="position:relative">
            ${s.name}
            ${isAdmin() ? `<span onclick="deleteItem('mainSkills', ${s.id})" style="cursor:pointer; margin-left:8px; opacity:0.5">×</span>` : ''}
        </div>
    `).join('');

    // Hobbies
    document.getElementById('hobbies-container').innerHTML = portfolioData.hobbies.map(h => `
        <div class="skill-tag" style="position:relative">
            ${h.name}
            ${isAdmin() ? `<span onclick="deleteItem('hobbies', ${h.id})" style="cursor:pointer; margin-left:8px; opacity:0.5">×</span>` : ''}
        </div>
    `).join('');
}

function renderProjects() {
    const container = document.getElementById('projects-container');
    container.innerHTML = portfolioData.projects.map(p => `
        <div class="card glass" style="padding: 0; overflow: hidden;">
            ${isAdmin() ? `
                <div class="item-actions">
                    <button class="btn-icon" onclick="editItem('projects', ${p.id})">✏️</button>
                    <button class="btn-icon" onclick="deleteItem('projects', ${p.id})">🗑️</button>
                </div>
            ` : ''}
            <div style="height: 200px; background: linear-gradient(135deg, ${p.color || '#1e1b4b'}, #000); display: flex; align-items: center; justify-content: center; color: rgba(255,255,255,0.2); font-size: 2rem; font-weight: 700; text-align:center; padding: 1rem;">
                ${p.title.toUpperCase()}
            </div>
            <div style="padding: 1.5rem;">
                <h3>${p.title}</h3>
                <p style="font-size: 0.9rem; color: var(--text-muted); margin: 0.5rem 0 1.5rem;">${p.description}</p>
                <a href="#" style="color: var(--accent-color); text-decoration: none; font-size: 0.9rem; font-weight: 500;">Detail Selengkapnya &rarr;</a>
            </div>
        </div>
    `).join('');
}

function renderAll() {
    renderHero();
    renderAbout();
    renderEducation();
    renderSkillsSection();
    renderProjects();
}

function isAdmin() {
    return document.body.classList.contains('admin-mode');
}

// --- MODAL & FORMS ---

function openModal(type, id = null) {
    const fields = document.getElementById('form-fields');
    const title = document.getElementById('modal-title');
    document.getElementById('form-type').value = type;
    document.getElementById('edit-id').value = id || '';

    let html = '';
    const item = id ? portfolioData[type].find(i => i.id === id) : null;

    if (type === 'hero') {
        title.innerText = 'Edit Hero Section';
        html = `
            <label>Nama Lengkap</label>
            <input type="text" id="h-name" value="${portfolioData.hero.name}">
            <label>Taglines (Pisahkan dengan koma)</label>
            <textarea id="h-tags" rows="4">${portfolioData.hero.taglines.join(', ')}</textarea>
        `;
    } else if (type === 'about') {
        title.innerText = 'Edit Profile/Tentang Saya';
        const a = portfolioData.about;
        html = `
            <label>Bio Utama</label>
            <textarea id="a-bio" rows="4">${a.bio}</textarea>
            <label>Bio Sekunder</label>
            <textarea id="a-sbio" rows="3">${a.secondaryBio}</textarea>
            <label>Ringkasan Pendidikan</label>
            <input type="text" id="a-edu" value="${a.eduSummary}">
            <label>Lokasi</label>
            <input type="text" id="a-loc" value="${a.location}">
            <label>Email Kontak</label>
            <input type="email" id="a-email" value="${a.contactEmail}">
        `;
    } else if (type === 'education') {
        title.innerText = id ? 'Edit Pendidikan' : 'Tambah Pendidikan';
        html = `
            <label>Institusi</label>
            <input type="text" id="e-inst" value="${item ? item.institution : ''}">
            <label>Jurusan</label>
            <input type="text" id="e-maj" value="${item ? item.major : ''}">
            <label>Deskripsi</label>
            <textarea id="e-desc">${item ? item.description : ''}</textarea>
        `;
    } else if (type === 'mainSkills' || type === 'hobbies') {
        title.innerText = 'Tambah Item';
        html = `<label>Nama</label><input type="text" id="skill-name">`;
    } else if (type === 'projects') {
        title.innerText = id ? 'Edit Proyek' : 'Tambah Proyek';
        html = `
            <label>Judul Proyek</label>
            <input type="text" id="p-title" value="${item ? item.title : ''}">
            <label>Deskripsi</label>
            <textarea id="p-desc">${item ? item.description : ''}</textarea>
            <label>Warna Background (Hex)</label>
            <input type="text" id="p-color" value="${item ? item.color : '#1e1b4b'}">
        `;
    }

    fields.innerHTML = html;
    document.getElementById('modal').classList.add('active');
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
}

document.getElementById('crud-form').onsubmit = (e) => {
    e.preventDefault();
    const type = document.getElementById('form-type').value;
    const id = document.getElementById('edit-id').value;

    if (type === 'hero') {
        portfolioData.hero.name = document.getElementById('h-name').value;
        portfolioData.hero.taglines = document.getElementById('h-tags').value.split(',').map(s => s.trim());
    } else if (type === 'about') {
        portfolioData.about = {
            bio: document.getElementById('a-bio').value,
            secondaryBio: document.getElementById('a-sbio').value,
            eduSummary: document.getElementById('a-edu').value,
            location: document.getElementById('a-loc').value,
            contactEmail: document.getElementById('a-email').value
        };
    } else {
        // Individual item CRUD
        let newItem = { id: id ? parseInt(id) : Date.now() };
        if (type === 'education') {
            newItem.institution = document.getElementById('e-inst').value;
            newItem.major = document.getElementById('e-maj').value;
            newItem.description = document.getElementById('e-desc').value;
        } else if (type === 'projects') {
            newItem.title = document.getElementById('p-title').value;
            newItem.description = document.getElementById('p-desc').value;
            newItem.color = document.getElementById('p-color').value;
        } else if (type === 'mainSkills' || type === 'hobbies') {
            newItem.name = document.getElementById('skill-name').value;
        }

        if (id) {
            const idx = portfolioData[type].findIndex(i => i.id === parseInt(id));
            portfolioData[type][idx] = newItem;
        } else {
            portfolioData[type].push(newItem);
        }
    }

    saveData();
    closeModal();
    renderAll();
};

function deleteItem(type, id) {
    if (confirm('Hapus item ini?')) {
        portfolioData[type] = portfolioData[type].filter(i => i.id !== id);
        saveData();
        renderAll();
    }
}

function editItem(type, id) {
    openModal(type, id);
}

// --- TYPING EFFECT (RE-INIT ON CHANGE) ---
let typingInterval;
function startTyping() {
    if (typingInterval) clearInterval(typingInterval);
    const el = document.getElementById('typing');
    const texts = portfolioData.hero.taglines;
    let tIdx = 0, cIdx = 0, isDel = false;

    function tick() {
        const full = texts[tIdx];
        el.textContent = isDel ? full.substring(0, cIdx--) : full.substring(0, cIdx++);

        let speed = isDel ? 50 : 100;
        if (!isDel && cIdx === full.length + 1) {
            isDel = true;
            speed = 2000;
        } else if (isDel && cIdx === -1) {
            isDel = false;
            tIdx = (tIdx + 1) % texts.length;
            cIdx = 0;
            speed = 500;
        }
        typingInterval = setTimeout(tick, speed);
    }
    tick();
}

// --- INITIALIZATION ---

document.addEventListener('DOMContentLoaded', () => {
    loadData();
    renderAll();
    startTyping();

    // Floating bubbles
    const bg = document.querySelector('.bg-gradient');
    for (let i = 0; i < 6; i++) {
        const b = document.createElement('div');
        b.className = 'bubble';
        const s = Math.random() * 150 + 50 + 'px';
        b.style.width = s; b.style.height = s;
        b.style.left = Math.random() * 100 + 'vw';
        b.style.top = Math.random() * 100 + 'vh';
        b.style.animationDuration = Math.random() * 20 + 20 + 's';
        bg.appendChild(b);
    }

    document.getElementById('admin-toggle').onclick = () => {
        document.body.classList.toggle('admin-mode');
        renderAll();
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('section, .card').forEach(el => observer.observe(el));
});
