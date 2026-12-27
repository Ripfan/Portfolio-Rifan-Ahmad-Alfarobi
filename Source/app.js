// ================= CONFIGURATION & CONSTANTS =================
const STORAGE_KEYS = {
    PORTFOLIO: 'rifan_portfolio_data_v1',
    SESSION: 'rifan_auth_session_v1',
    ACCOUNTS: 'rifan_accounts_v1'
};

const DEFAULT_AVATAR_URL = 'Source/poto/ripfan.webp';

const DEFAULT_PORTFOLIO_DATA = {
    experiences: [
        {
            id: 'exp-1',
            category: 'Education',
            year: '2022 - 2025',
            title: 'SMA IT Nuurusshidiiq',
            subtitle: 'Science Program'
        },
        {
            id: 'exp-2',
            category: 'Education',
            year: '2025 - Now',
            title: 'Universitas Negeri Semarang',
            subtitle: 'Physics Major'
        },
        {
            id: 'exp-3',
            category: 'Organization',
            year: '2026 - Now',
            title: 'Forum Mahasiswa Islam',
            subtitle: 'Staff HUJANMED'
        },
        {
            id: 'exp-4',
            category: 'Organization',
            year: '2026 - Now',
            title: 'IMM HOS Tjokroaminoto',
            subtitle: 'Staff RPK'
        },
        {
            id: 'exp-5',
            category: 'Organization',
            year: '2025 - 2026',
            title: 'Internship BEM FMIPA UNNES',
            subtitle: 'Internship Departemen Media dan Informasi'
        }
    ],
    skills: [
        {
            id: 'skill-1',
            name: 'Canva',
            icon: 'Source/poto/canvaaa.webp',
            desc: 'Used to create social media content, presentations, posters, and marketing materials. Capable of producing clean and engaging designs with an efficient workflow.'
        },
        {
            id: 'skill-2',
            name: 'Coreldraw',
            icon: 'Source/poto/coreellll-removebg-preview.webp',
            desc: 'Used as the primary software for print design. Experienced in creating production-ready designs for ID cards, lanyards, banners, T-shirts, certificates, and other printed materials.'
        },
        {
            id: 'skill-3',
            name: 'Photoshop',
            icon: 'Source/poto/ps-removebg-preview.webp',
            desc: 'Used for photo editing, image manipulation, and poster design. Capable of creating visually appealing promotional materials and enhancing images for digital and print media.'
        },
        {
            id: 'skill-4',
            name: 'Figma',
            icon: 'Source/poto/figmaaa-removebg-preview.webp',
            desc: 'Used for UI/UX design, web layouts, and poster creation. Experienced in designing responsive interfaces with a focus on usability and visual consistency.'
        }
    ],
    projects: [
        {
            id: 'proj-1',
            category: 'logo',
            title: 'Logo Angkatan',
            desc: 'Desain logo angkatan Pondok Pesantren.',
            role: 'Logo Designer',
            tools: 'Coreldraw',
            img: 'Source/poto/65c776c1-166b-401f-be01-d2d8b76c4100-1.webp'
        },
        {
            id: 'proj-2',
            category: 'socialMedia',
            title: 'Organigram Design',
            desc: 'Konten desain feeds Instagram untuk perkenalan guru SD IT Al-Furqan.',
            role: 'Design Graphic',
            tools: 'Canva',
            img: 'Source/poto/organigram sd (3).webp'
        },
        {
            id: 'proj-3',
            category: 'socialMedia',
            title: 'Instagram Post',
            desc: 'Konten feeds pada Instagram FMI UNNES.',
            role: 'Design Graphic',
            tools: 'Canva, Photoshop',
            img: 'Source/poto/FMI KONSEP(9).webp'
        },
        {
            id: 'proj-4',
            category: 'poster',
            title: 'Infografis Pendidikan',
            desc: 'Infografis pendidikan tentang bahaya merokok.',
            role: 'Graphic Designer',
            tools: 'Canva',
            img: 'Source/poto/Uji kadar CO, CO2 dan HC.webp'
        },
        {
            id: 'proj-5',
            category: 'poster',
            title: 'Infografis Lingkungan',
            desc: 'Infografis tentang konservasi.',
            role: 'Graphic Designer',
            tools: 'Canva',
            img: 'Source/poto/Add a heading(2).webp'
        },
        {
            id: 'proj-6',
            category: 'poster',
            title: 'Poster Kegiatan',
            desc: 'Poster kegiatan diskusi Ikatan Mahasiswa Muhammadiyah.',
            role: 'Graphic Designer',
            tools: 'Canva, Photoshop',
            img: 'Source/poto/Trilogi Trikoda IMM sebagai Fondasi Kader dalam Menjawab Tantangan Zaman(3).webp'
        },
        {
            id: 'proj-7',
            category: 'poster',
            title: 'Poster Lomba',
            desc: 'Poster tentang Doom Scrolling.',
            role: 'Graphic Designer',
            tools: 'Photoshop, Canva',
            img: 'Source/poto/doom scrl peenge jepege.webp'
        },
        {
            id: 'proj-8',
            category: 'poster',
            title: 'Poster Lomba',
            desc: 'Poster tentang Pentingnya Literasi.',
            role: 'Graphic Designer',
            tools: 'Photoshop, Figma',
            img: 'Source/poto/RIfan Ahmad Alfarobi_Book and Literacy.webp'
        },
        {
            id: 'proj-9',
            category: 'printDesign',
            title: 'ID Card & Lanyard',
            desc: 'Desain ID Card dan tali lanyard internship BEM FMIPA UNNES.',
            role: 'Design Graphic',
            tools: 'Coreldraw',
            img: 'Source/poto/Lanyard FP (1).webp'
        },
        {
            id: 'proj-10',
            category: 'printDesign',
            title: 'Desain Merchandise Kaos',
            desc: 'Desain Kaos bertema anime.',
            role: 'Design Graphic',
            tools: 'Photoshop, Coreldraw',
            img: 'Source/poto/kaos ado.webp'
        },
        {
            id: 'proj-11',
            category: 'webDesign',
            title: 'Landing Page Portfolio',
            desc: 'Desain landing page untuk portofolio pribadi.',
            role: 'UI/UX Designer',
            tools: 'Figma',
            img: 'Source/poto/homepage fix (2).webp'
        }
    ],
    achievements: [
        {
            id: 'ach-1',
            category: 'Certification',
            title: 'Nama Sertif',
            desc: 'Deskripsi',
            date: 'Tanggal diperoleh',
            img: ''
        }
    ]
};

const PROJECT_CATEGORY_META = {
    logo: { label: 'Logo', icon: 'fa-solid fa-pen-nib' },
    socialMedia: { label: 'Social Media', icon: 'fa-brands fa-instagram' },
    poster: { label: 'Poster', icon: 'fa-solid fa-file-image' },
    printDesign: { label: 'Print Design', icon: 'fa-solid fa-pen-ruler' },
    webDesign: { label: 'Web Design', icon: 'fa-solid fa-window-maximize' }
};

function getPortfolioConfig() {
    return window.PORTFOLIO_CONFIG || {
        SUPABASE_URL: '',
        SUPABASE_ANON_KEY: '',
        ADMIN_EMAIL: 'rifanahmad.a57@gmail.com',
        STORAGE_BUCKET: 'portfolio-images'
    };
}

function isSupabaseConfigured() {
    const cfg = getPortfolioConfig();
    return Boolean(
        window.supabase &&
        cfg.SUPABASE_URL &&
        cfg.SUPABASE_ANON_KEY &&
        !cfg.SUPABASE_URL.includes('YOUR_SUPABASE_URL') &&
        !cfg.SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY')
    );
}

function createSupabaseClientIfReady() {
    if (!isSupabaseConfigured()) return null;
    try {
        const cfg = getPortfolioConfig();
        const cleanUrl = cfg.SUPABASE_URL.replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
        return window.supabase.createClient(cleanUrl, cfg.SUPABASE_ANON_KEY);
    } catch (e) {
        console.warn('Supabase init failed, falling back to local mode:', e);
        return null;
    }
}

const supabaseClient = createSupabaseClientIfReady();
const isLiveSupabase = Boolean(supabaseClient);

function isEmailAdmin(email) {
    if (!email) return false;
    const adminEmail = (getPortfolioConfig().ADMIN_EMAIL || '').trim().toLowerCase();
    return email.trim().toLowerCase() === adminEmail;
}

function isAdminUser(user) {
    if (!user) return false;
    return isEmailAdmin(user.email) || user.role === 'Admin';
}

const DEFAULT_ACCOUNTS = [
    {
        name: 'Rifan',
        email: getPortfolioConfig().ADMIN_EMAIL || 'rifanahmad.a57@gmail.com',
        password: 'admin123',
        avatar: DEFAULT_AVATAR_URL,
        role: 'Admin'
    }
];

// ================= STATE =================
let portfolioData = loadLocalPortfolioData();
let accounts = loadAccounts();
let currentUser = isLiveSupabase ? null : loadLocalSession();
let adminSearchQuery = '';
let activeProjectFilter = 'logo';
let projectCategoryOffset = 0;
const VISIBLE_PROJECT_CATEGORIES = 4;
let isAddAccountMode = false;
let currentProjectCategory = 'logo';
let currentProjectIndex = 0;

// ================= LOCAL STORAGE HELPERS =================
function loadLocalPortfolioData() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.PORTFOLIO);
        if (!raw) {
            const clone = JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));
            localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(clone));
            return clone;
        }
        const parsed = JSON.parse(raw);
        if (!parsed.experiences || !parsed.skills || !parsed.projects) {
            throw new Error('Invalid portfolio structure');
        }
        if (!parsed.achievements) {
            parsed.achievements = JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA.achievements));
        }
        return parsed;
    } catch (e) {
        const clone = JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));
        localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(clone));
        return clone;
    }
}

function saveLocalPortfolioData() {
    try {
        localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(portfolioData));
    } catch (e) {
        showToast('Penyimpanan lokal penuh. Gunakan gambar lebih kecil atau aktifkan Supabase.');
        return;
    }
    renderPortfolioAll();
    renderAdminAll();
}

function loadAccounts() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.ACCOUNTS);
        if (!raw) {
            localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(DEFAULT_ACCOUNTS));
            return [...DEFAULT_ACCOUNTS];
        }
        return JSON.parse(raw);
    } catch (e) {
        return [...DEFAULT_ACCOUNTS];
    }
}

function saveAccounts() {
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
}

function loadLocalSession() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.SESSION) || sessionStorage.getItem(STORAGE_KEYS.SESSION);
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

function saveLocalSession(user, remember = true) {
    currentUser = user;
    if (user) {
        const serialized = JSON.stringify(user);
        if (remember) {
            localStorage.setItem(STORAGE_KEYS.SESSION, serialized);
            sessionStorage.removeItem(STORAGE_KEYS.SESSION);
        } else {
            sessionStorage.setItem(STORAGE_KEYS.SESSION, serialized);
            localStorage.removeItem(STORAGE_KEYS.SESSION);
        }
    } else {
        localStorage.removeItem(STORAGE_KEYS.SESSION);
        sessionStorage.removeItem(STORAGE_KEYS.SESSION);
    }
    updateAuthUI();
}

// ================= SUPABASE DATA & AUTH SYNC =================
function mapSupabaseUser(sbUser) {
    if (!sbUser) return null;
    const meta = sbUser.user_metadata || {};
    const email = sbUser.email || '';
    const admin = isEmailAdmin(email);
    return {
        id: sbUser.id,
        name: meta.full_name || meta.name || meta.username || (email ? email.split('@')[0] : 'User'),
        email,
        avatar: meta.avatar_url || meta.picture || DEFAULT_AVATAR_URL,
        role: admin ? 'Admin' : 'Visitor'
    };
}

async function initSupabaseIntegration() {
    if (!supabaseClient) return;

    // 1. Check initial session (handles OAuth redirect automatically)
    const { data: sessionData } = await supabaseClient.auth.getSession();
    currentUser = mapSupabaseUser(sessionData?.session?.user || null);
    updateAuthUI();

    // 2. Listen for auth state changes
    supabaseClient.auth.onAuthStateChange((_event, session) => {
        currentUser = mapSupabaseUser(session?.user || null);
        updateAuthUI();
        if (!isAdminUser(currentUser)) {
            closeAdminDashboard();
        }
    });

    // 3. Load portfolio content from Supabase
    await fetchPortfolioFromSupabase();
}

async function fetchPortfolioFromSupabase() {
    if (!supabaseClient) return;
    try {
        const [expRes, skillRes, projRes, achRes] = await Promise.all([
            supabaseClient.from('experiences').select('*').order('created_at', { ascending: true }),
            supabaseClient.from('skills').select('*').order('created_at', { ascending: true }),
            supabaseClient.from('projects').select('*').order('created_at', { ascending: true }),
            supabaseClient.from('achievements').select('*').order('created_at', { ascending: true })
        ]);

        const adminVisible = !document.getElementById('adminView')?.classList.contains('hidden');

        if (expRes.error || skillRes.error || projRes.error) {
            console.warn('Supabase fetch error:', expRes.error || skillRes.error || projRes.error);
            if (adminVisible) {
                showAdminError(expRes.error || skillRes.error || projRes.error, 'Gagal mengambil data dari Supabase');
            }
            return;
        }

        if (achRes.error) {
            console.warn('Achievements table not ready yet:', achRes.error.message);
        }

        const expRows = expRes.data || [];
        const skillRows = skillRes.data || [];
        const projRows = projRes.data || [];
        const achRows = achRes.error ? [] : (achRes.data || []);

        // If Supabase has not been seeded yet at all, keep DEFAULT_PORTFOLIO_DATA on public view
        const totalRows = expRows.length + skillRows.length + projRows.length + achRows.length;
        if (totalRows === 0) {
            if (adminVisible) {
                portfolioData = { experiences: [], skills: [], projects: [], achievements: [] };
                renderAdminAll();
            }
            return;
        }

        portfolioData = {
            experiences: expRows.map((row) => ({
                id: row.id,
                category: row.category,
                year: row.year,
                title: row.title,
                subtitle: row.subtitle
            })),
            skills: skillRows.map((row) => ({
                id: row.id,
                name: row.name,
                desc: row.description,
                icon: row.icon || ''
            })),
            projects: projRows.map((row) => ({
                id: row.id,
                category: row.category,
                title: row.title,
                role: row.role,
                tools: row.tools || '',
                desc: row.description,
                img: row.img || ''
            })),
            achievements: achRes.error
                ? (portfolioData.achievements || [])
                : achRows.map((row) => ({
                      id: row.id,
                      category: row.category,
                      title: row.title,
                      desc: row.description,
                      date: row.date_obtained || '',
                      img: row.img || ''
                  }))
        };

        renderPortfolioAll();
        renderAdminAll();
    } catch (err) {
        console.error('Supabase fetch exception:', err);
    }
}

function showAdminError(err, prefix = 'Gagal menyimpan') {
    const rawMsg = typeof err === 'string' ? err : (err?.message || 'Terjadi kesalahan.');
    let hint = '';
    if (/permission denied for table/i.test(rawMsg)) {
        hint = ' — Jalankan ulang supabase-setup.sql terbaru di SQL Editor Supabase.';
    } else if (/row-level security/i.test(rawMsg)) {
        hint = ' — Pastikan sudah login dengan email admin (rifanahmad1457@gmail.com) dan cek RLS Policy di Table / Storage -> portfolio-images.';
    } else if (/bucket/i.test(rawMsg)) {
        hint = ' — Bucket Storage "portfolio-images" belum ada. Jalankan supabase-setup.sql atau buat bucket Public bernama "portfolio-images" di menu Storage Supabase.';
    } else if (/column .* does not exist|does not exist|schema cache/i.test(rawMsg)) {
        hint = ' — Struktur tabel Supabase belum update (kolom tools / tabel achievements). Copy & Run ulang supabase-setup.sql di SQL Editor Supabase.';
    } else if (/payload too large|maximum allowed size/i.test(rawMsg)) {
        hint = ' — Ukuran gambar terlalu besar. Kompres/perkecil ukuran file terlebih dahulu.';
    }
    const fullText = `${prefix}: ${rawMsg}${hint}`;
    console.error('[Admin Error]', err);
    const box = document.getElementById('adminErrorAlert');
    const textEl = document.getElementById('adminErrorAlertText');
    if (box && textEl) {
        textEl.textContent = fullText;
        box.classList.remove('hidden');
        box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    showToast(fullText);
}

function clearAdminError() {
    const box = document.getElementById('adminErrorAlert');
    if (box) box.classList.add('hidden');
}

async function uploadImageToSupabase(file, folder) {
    if (!supabaseClient || !file) return null;

    if (file.size > 10 * 1024 * 1024) {
        throw new Error('Ukuran file maksimal 10 MB.');
    }

    const { data: sessionData } = await supabaseClient.auth.getSession();
    if (!sessionData?.session) {
        throw new Error('Sesi login habis. Silakan Sign Out lalu Login ulang.');
    }

    const bucket = getPortfolioConfig().STORAGE_BUCKET || 'portfolio-images';
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const filePath = `${folder}/${Date.now()}-${safeName}`;

    const { error: uploadError } = await supabaseClient.storage
        .from(bucket)
        .upload(filePath, file, {
            cacheControl: '3600',
            upsert: false,
            contentType: file.type || undefined
        });

    if (uploadError) {
        throw uploadError;
    }

    const { data } = supabaseClient.storage.from(bucket).getPublicUrl(filePath);
    return data?.publicUrl || null;
}

async function seedDefaultDataToSupabase() {
    if (!supabaseClient) return;
    if (!isAdminUser(currentUser)) {
        showToast('Hanya akun Admin yang dapat mengimport data ke Supabase.');
        return;
    }
    if (!confirm('Import data awal ke tabel Supabase yang masih kosong?')) return;

    try {
        showToast('Mengecek & mengimport data ke Supabase...');
        const [expCheck, skillCheck, projCheck, achCheck] = await Promise.all([
            supabaseClient.from('experiences').select('id', { count: 'exact', head: true }),
            supabaseClient.from('skills').select('id', { count: 'exact', head: true }),
            supabaseClient.from('projects').select('id', { count: 'exact', head: true }),
            supabaseClient.from('achievements').select('id', { count: 'exact', head: true })
        ]);

        const ops = [];
        if ((expCheck.count || 0) === 0) {
            ops.push(
                supabaseClient.from('experiences').insert(
                    DEFAULT_PORTFOLIO_DATA.experiences.map(({ category, year, title, subtitle }) => ({
                        category,
                        year,
                        title,
                        subtitle
                    }))
                )
            );
        }
        if ((skillCheck.count || 0) === 0) {
            ops.push(
                supabaseClient.from('skills').insert(
                    DEFAULT_PORTFOLIO_DATA.skills.map(({ name, desc, icon }) => ({
                        name,
                        description: desc,
                        icon
                    }))
                )
            );
        }
        if ((projCheck.count || 0) === 0) {
            ops.push(
                supabaseClient.from('projects').insert(
                    DEFAULT_PORTFOLIO_DATA.projects.map(({ category, title, role, tools, desc, img }) => ({
                        category,
                        title,
                        role,
                        tools: tools || '',
                        description: desc,
                        img
                    }))
                )
            );
        }
        if (!achCheck.error && (achCheck.count || 0) === 0) {
            ops.push(
                supabaseClient.from('achievements').insert(
                    DEFAULT_PORTFOLIO_DATA.achievements.map(({ category, title, desc, date, img }) => ({
                        category,
                        title,
                        description: desc,
                        date_obtained: date,
                        img
                    }))
                )
            );
        }

        if (ops.length === 0) {
            showToast('Semua tabel Supabase sudah berisi data.');
            return;
        }

        const results = await Promise.all(ops);
        const firstErr = results.find((r) => r.error)?.error;
        if (firstErr) throw firstErr;

        await fetchPortfolioFromSupabase();
        clearAdminError();
        showToast('Data awal berhasil diimport ke Supabase!');
    } catch (err) {
        showAdminError(err, 'Gagal import ke Supabase');
    }
}

// ================= INITIALIZATION =================
const SECTION_HASHES = new Set(['#home', '#profil', '#experiences', '#achievements', '#project']);

if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

function resetScrollToHomeIfAppropriate() {
    const hash = (window.location.hash || '').toLowerCase();
    // Never touch Supabase OAuth callback hashes (#access_token=..., etc.)
    if (hash && !SECTION_HASHES.has(hash)) return;

    const navEntry = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    const isReload = navEntry ? navEntry.type === 'reload' : false;

    if (!hash || isReload) {
        if (hash && isReload) {
            history.replaceState(null, '', window.location.pathname + window.location.search);
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    resetScrollToHomeIfAppropriate();

    // Smooth-scroll section links without polluting URL hash (so refresh always returns to Home)
    document.querySelectorAll('.nav-link, .footer-links a, .btn-more').forEach((link) => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href') || '';
            if (!href.startsWith('#')) return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            closeMobileMenu();
            if (href === '#home') {
                window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
            } else {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    renderPortfolioAll();
    updateAuthUI();
    updateModeIndicators();
    setAdminCurrentDate();

    if (isLiveSupabase) {
        await initSupabaseIntegration();
        resetScrollToHomeIfAppropriate();
    }

    let scrollTicking = false;
    window.addEventListener(
        'scroll',
        () => {
            if (scrollTicking) return;
            scrollTicking = true;
            requestAnimationFrame(() => {
                const navbar = document.getElementById('mainNavbar');
                if (navbar) {
                    navbar.classList.toggle('scrolled', window.scrollY > 60);
                }
                scrollTicking = false;
            });
        },
        { passive: true }
    );

    // Close profile dropdown and mobile nav menu when clicking outside
    document.addEventListener('click', (event) => {
        const anchor = document.querySelector('.profile-menu-anchor');
        const dropdown = document.getElementById('profileDropdown');
        if (anchor && dropdown && !anchor.contains(event.target)) {
            dropdown.classList.remove('open');
        }

        const navMenu = document.getElementById('navMenu');
        const hamburger = document.getElementById('hamburgerBtn');
        if (
            navMenu &&
            navMenu.classList.contains('active') &&
            !navMenu.contains(event.target) &&
            (!hamburger || !hamburger.contains(event.target))
        ) {
            navMenu.classList.remove('active');
        }
    });

    // Keyboard shortcuts for project modal
    document.addEventListener('keydown', (event) => {
        const modal = document.getElementById('projectModal');
        if (modal && modal.style.display === 'flex') {
            if (event.key === 'Escape') closeModal();
            if (event.key === 'ArrowRight') nextProject();
            if (event.key === 'ArrowLeft') prevProject();
        }
    });

    window.addEventListener('resize', () => {
        initProjectFilterBar(false);
    });
});

function updateModeIndicators() {
    const modeBadge = document.getElementById('adminModeBadge');
    const seedBtn = document.getElementById('btnSeedSupabase');
    const resetLocalBtn = document.getElementById('btnResetLocal');

    if (isLiveSupabase) {
        if (modeBadge) {
            modeBadge.textContent = 'Live Supabase';
            modeBadge.classList.remove('local');
            modeBadge.classList.add('live');
        }
        if (seedBtn) seedBtn.classList.remove('hidden');
        if (resetLocalBtn) resetLocalBtn.classList.add('hidden');
    } else {
        if (modeBadge) {
            modeBadge.textContent = 'Mode Lokal';
            modeBadge.classList.remove('live');
            modeBadge.classList.add('local');
        }
        if (seedBtn) seedBtn.classList.add('hidden');
        if (resetLocalBtn) resetLocalBtn.classList.remove('hidden');
    }
}

// ================= AUTH & PROFILE UI =================
function getEmptyAvatarMarkup() {
    return `
        <svg class="empty-avatar-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v3h20v-3c0-3.33-6.67-5-10-5z"/>
        </svg>
    `;
}

function updateAuthUI() {
    const navAvatar = document.getElementById('navAvatar');
    const navUsername = document.getElementById('navUsername');
    const dropdownAvatar = document.getElementById('dropdownAvatar');
    const dropdownName = document.getElementById('dropdownName');
    const dropdownEmail = document.getElementById('dropdownEmail');
    const dropdownRoleBadge = document.getElementById('dropdownRoleBadge');
    const dropdownAdminBtn = document.getElementById('dropdownAdminBtn');
    const dropdownQuickSwitch = document.getElementById('dropdownQuickSwitch');
    const profileTrigger = document.getElementById('profileTrigger');

    if (!currentUser) {
        navAvatar.innerHTML = getEmptyAvatarMarkup();
        navUsername.textContent = 'Rifan';
        profileTrigger.title = 'Klik untuk Login';
        if (dropdownAdminBtn) dropdownAdminBtn.classList.add('hidden');
        if (dropdownRoleBadge) dropdownRoleBadge.classList.add('hidden');
        if (dropdownQuickSwitch) dropdownQuickSwitch.classList.add('hidden');
    } else {
        const avatarSrc = currentUser.avatar || DEFAULT_AVATAR_URL;
        const admin = isAdminUser(currentUser);

        navAvatar.innerHTML = `<img src="${escapeAttr(avatarSrc)}" alt="${escapeAttr(currentUser.name)}" referrerpolicy="no-referrer">`;
        navUsername.textContent = currentUser.name || 'Rifan';
        profileTrigger.title = 'Menu Akun';

        dropdownAvatar.innerHTML = `<img src="${escapeAttr(avatarSrc)}" alt="${escapeAttr(currentUser.name)}" referrerpolicy="no-referrer">`;
        dropdownName.textContent = currentUser.name || 'Rifan';
        dropdownEmail.textContent = currentUser.email || '';

        if (dropdownAdminBtn) {
            dropdownAdminBtn.classList.toggle('hidden', !admin);
        }
        if (dropdownRoleBadge) {
            dropdownRoleBadge.textContent = admin ? 'Admin' : 'User';
            dropdownRoleBadge.classList.remove('hidden');
        }

        renderDropdownQuickSwitch();

        // Update Admin Topbar & Banner
        const adminTopAvatar = document.getElementById('adminTopAvatar');
        const adminTopName = document.getElementById('adminTopName');
        const adminTopRole = document.getElementById('adminTopRole');
        const adminBannerName = document.getElementById('adminBannerName');

        if (adminTopAvatar) adminTopAvatar.src = avatarSrc;
        if (adminTopName) adminTopName.textContent = currentUser.name || 'Rifan';
        if (adminTopRole) adminTopRole.textContent = admin ? 'Admin' : 'Visitor';
        if (adminBannerName) adminBannerName.textContent = currentUser.name || 'Rifan';
    }
}

function renderDropdownQuickSwitch() {
    const container = document.getElementById('dropdownQuickSwitch');
    if (!container || !currentUser || isLiveSupabase) {
        if (container) container.classList.add('hidden');
        return;
    }

    const otherAccounts = accounts.filter(
        (acc) => acc.email.toLowerCase() !== (currentUser.email || '').toLowerCase()
    );

    if (otherAccounts.length === 0) {
        container.classList.add('hidden');
        return;
    }

    container.classList.remove('hidden');
    container.innerHTML =
        '<span class="dropdown-section-label">Ganti Akun</span>' +
        otherAccounts
            .map(
                (acc) => `
            <button type="button" class="dropdown-switch-btn" onclick="switchToAccount('${escapeAttr(acc.email)}')">
                <img src="${escapeAttr(acc.avatar || DEFAULT_AVATAR_URL)}" alt="${escapeAttr(acc.name)}">
                <div class="dropdown-switch-meta">
                    <strong>${escapeHtml(acc.name)}</strong>
                    <span>${escapeHtml(acc.email)}</span>
                </div>
            </button>
        `
            )
            .join('');
}

function switchToAccount(email) {
    const target = accounts.find((acc) => acc.email.toLowerCase() === email.toLowerCase());
    if (!target) return;
    document.getElementById('profileDropdown').classList.remove('open');
    saveLocalSession(
        {
            name: target.name,
            email: target.email,
            avatar: target.avatar || DEFAULT_AVATAR_URL,
            role: isEmailAdmin(target.email) ? 'Admin' : target.role || 'Visitor'
        },
        true
    );
    if (!isAdminUser(currentUser)) {
        closeAdminDashboard();
    }
    showToast(`Beralih ke akun ${target.name}`);
}

function handleProfileClick() {
    if (!currentUser) {
        openLoginView();
        return;
    }
    const dropdown = document.getElementById('profileDropdown');
    dropdown.classList.toggle('open');
}

function openLoginView(addAccount = false) {
    isAddAccountMode = Boolean(addAccount);
    document.getElementById('profileDropdown').classList.remove('open');
    document.getElementById('loginForm').reset();
    document.getElementById('loginView').classList.remove('hidden');
    clearAuthErrors();

    const heading = document.getElementById('authHeading');
    const subheading = document.getElementById('authSubheading');
    const loginBtn = document.getElementById('loginSubmitBtn');

    if (heading) {
        heading.textContent = isAddAccountMode ? 'Tambahkan Akun' : 'Masuk ke Akun';
    }
    if (subheading) {
        subheading.textContent = isAddAccountMode
            ? 'Masuk dengan akun lain yang sudah terdaftar'
            : 'Gunakan email atau akun Google yang terdaftar';
    }
    if (loginBtn) {
        loginBtn.textContent = isAddAccountMode ? 'Masuk & Ganti Akun' : 'Masuk';
    }
}

function closeLoginView() {
    document.getElementById('loginView').classList.add('hidden');
    isAddAccountMode = false;
    clearAuthErrors();
}

function handleAuthBackdropClick(event) {
    if (event.target.id === 'loginView') {
        closeLoginView();
    }
}

function openAddAccount() {
    document.getElementById('profileDropdown').classList.remove('open');
    openLoginView(true);
}

function clearAuthErrors() {
    const errEl = document.getElementById('authErrorMsg');
    if (errEl) errEl.classList.add('hidden');
}

function togglePasswordVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    const icon = btn.querySelector('i');
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fa-regular fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fa-regular fa-eye';
    }
}

async function showLoginHint(event) {
    event.preventDefault();
    const emailInput = document.getElementById('loginEmail')?.value.trim();
    if (isLiveSupabase) {
        if (!emailInput) {
            showToast('Masukkan email Anda terlebih dahulu, lalu klik Lupa password.');
            return;
        }
        const { error } = await supabaseClient.auth.resetPasswordForEmail(emailInput);
        if (error) {
            showToast(`Gagal mengirim email reset: ${error.message}`);
        } else {
            showToast(`Link reset password telah dikirim ke ${emailInput}.`);
        }
    } else {
        showToast('Hubungi admin atau cek email yang terdaftar untuk mengatur ulang password.');
    }
}

async function handleLoginSubmit(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const remember = document.getElementById('rememberMe').checked;
    const errEl = document.getElementById('authErrorMsg');

    errEl.classList.add('hidden');

    if (isLiveSupabase) {
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) {
            errEl.textContent = error.message || 'Login gagal. Periksa email dan password.';
            errEl.classList.remove('hidden');
            return;
        }
        currentUser = mapSupabaseUser(data.user);
        updateAuthUI();
        closeLoginView();
        showToast(`Selamat datang, ${currentUser.name}!`);
        return;
    }

    // Local mode fallback
    const matched = accounts.find(
        (acc) => acc.email.toLowerCase() === email && acc.password === password
    );

    if (!matched) {
        errEl.textContent = 'Email atau password tidak sesuai. Silakan periksa kembali.';
        errEl.classList.remove('hidden');
        return;
    }

    saveLocalSession(
        {
            name: matched.name,
            email: matched.email,
            avatar: matched.avatar || DEFAULT_AVATAR_URL,
            role: isEmailAdmin(matched.email) ? 'Admin' : matched.role || 'Visitor'
        },
        remember
    );
    closeLoginView();
    showToast(`Selamat datang, ${matched.name}!`);
}

async function handleGoogleLogin() {
    if (isLiveSupabase) {
        const redirectUrl = window.location.origin !== 'null'
            ? window.location.origin + window.location.pathname
            : window.location.href.split('#')[0];

        const { error } = await supabaseClient.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: redirectUrl
            }
        });
        if (error) {
            showToast(`Google Login error: ${error.message}`);
        }
        return;
    }

    // Local mode demo Google login
    const adminEmail = getPortfolioConfig().ADMIN_EMAIL;
    const googleUser = {
        name: 'Rifan',
        email: adminEmail,
        avatar: DEFAULT_AVATAR_URL,
        role: 'Admin'
    };
    saveLocalSession(googleUser, true);
    closeLoginView();
    showToast('Login dengan Google (Mode Lokal) berhasil!');
}

async function handleLogout() {
    document.getElementById('profileDropdown').classList.remove('open');
    if (isLiveSupabase) {
        await supabaseClient.auth.signOut();
        currentUser = null;
        updateAuthUI();
    } else {
        saveLocalSession(null);
    }
    closeAdminDashboard();
    showToast('Anda telah keluar (Sign Out).');
}

// ================= ADMIN NAVIGATION =================
function openAdminDashboard() {
    if (!currentUser) {
        openLoginView();
        return;
    }
    if (!isAdminUser(currentUser)) {
        document.getElementById('profileDropdown').classList.remove('open');
        showToast('Akses ditolak: hanya akun Admin yang dapat membuka Dashboard Admin.');
        return;
    }
    document.getElementById('profileDropdown').classList.remove('open');
    document.getElementById('portfolioView').classList.add('hidden');
    document.getElementById('adminView').classList.remove('hidden');
    updateModeIndicators();
    renderAdminAll();
    window.scrollTo({ top: 0, behavior: 'instant' });
}

function closeAdminDashboard() {
    document.getElementById('adminView').classList.add('hidden');
    document.getElementById('portfolioView').classList.remove('hidden');
    closeAdminSidebar();
}

function switchAdminTab(tabName) {
    document.querySelectorAll('.admin-nav-item[data-tab]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.admin-tab-panel').forEach((panel) => {
        panel.classList.toggle('active', panel.id === `tab-${tabName}`);
    });
    closeAdminSidebar();
}

function toggleAdminSidebar() {
    const sidebar = document.getElementById('adminSidebar');
    const backdrop = document.getElementById('adminSidebarBackdrop');
    if (!sidebar) return;
    const isOpen = sidebar.classList.toggle('open');
    if (backdrop) backdrop.classList.toggle('open', isOpen);
}

function closeAdminSidebar() {
    const sidebar = document.getElementById('adminSidebar');
    const backdrop = document.getElementById('adminSidebarBackdrop');
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
}

function setAdminCurrentDate() {
    const el = document.getElementById('adminCurrentDate');
    if (!el) return;
    const now = new Date();
    el.textContent = now.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

// ================= PORTFOLIO RENDERING =================
function renderPortfolioAll() {
    renderExperiences();
    renderSkills();
    renderAchievements();
    renderProjects();
}

function renderExperiences() {
    const container = document.getElementById('experiencesContainer');
    if (!container) return;

    if (portfolioData.experiences.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#64748b;">Belum ada data experience.</p>';
        return;
    }

    const grouped = {};
    portfolioData.experiences.forEach((item) => {
        const cat = item.category || 'Other';
        if (!grouped[cat]) grouped[cat] = [];
        grouped[cat].push(item);
    });

    container.innerHTML = Object.entries(grouped)
        .map(
            ([category, items]) => `
            <div class="exp-group">
                <div class="exp-category-pill">${escapeHtml(category)}</div>
                <div class="exp-grid">
                    ${items
                        .map(
                            (exp) => `
                        <div class="exp-item">
                            <span class="exp-year-badge">${escapeHtml(exp.year)}</span>
                            <h3 class="exp-title">${escapeHtml(exp.title)}</h3>
                            <p class="exp-subtitle">${escapeHtml(exp.subtitle)}</p>
                        </div>
                    `
                        )
                        .join('')}
                </div>
            </div>
        `
        )
        .join('');
}

function renderSkills() {
    const container = document.getElementById('skillsContainer');
    if (!container) return;

    if (portfolioData.skills.length === 0) {
        container.innerHTML = '<p style="color:#64748b;font-size:0.9rem;">Belum ada data skill.</p>';
        return;
    }

    container.innerHTML = portfolioData.skills
        .map((skill) => {
            const iconHtml = skill.icon
                ? `<img src="${escapeAttr(skill.icon)}" alt="${escapeAttr(skill.name)}" class="skill-pill-icon" loading="lazy" decoding="async" onerror="this.style.display='none'">`
                : `<span class="skill-pill-fallback"><i class="fa-solid fa-star"></i></span>`;

            return `
                <div class="skill-pill" title="${escapeAttr(skill.desc || skill.name)}">
                    ${iconHtml}
                    <span>${escapeHtml(skill.name)}</span>
                </div>
            `;
        })
        .join('');
}

function renderAchievements() {
    const container = document.getElementById('achievementsContainer');
    if (!container) return;

    const list = portfolioData.achievements || [];
    if (list.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#64748b;">Belum ada data achievement.</p>';
        return;
    }

    const grouped = {};
    list.forEach((item) => {
        const cat = item.category || 'Certification';
        if (!grouped[cat]) grouped[cat] = [];
        grouped[cat].push(item);
    });

    container.innerHTML = Object.entries(grouped)
        .map(
            ([category, items]) => `
            <div class="ach-group">
                <h3 class="ach-category-title">${escapeHtml(category)}</h3>
                <div class="ach-grid">
                    ${items
                        .map(
                            (ach) => `
                        <article class="ach-card">
                            <div class="ach-img-box">
                                ${
                                    ach.img
                                        ? `<img src="${escapeAttr(ach.img)}" alt="${escapeAttr(ach.title)}" loading="lazy" decoding="async">`
                                        : `<div class="ach-img-placeholder"><i class="fa-solid fa-award"></i></div>`
                                }
                            </div>
                            <div class="ach-body">
                                <h4 class="ach-title">${escapeHtml(ach.title)}</h4>
                                <p class="ach-desc">${escapeHtml(ach.desc)}</p>
                                <span class="ach-date">${escapeHtml(ach.date)}</span>
                            </div>
                        </article>
                    `
                        )
                        .join('')}
                </div>
            </div>
        `
        )
        .join('');
}

function getVisibleProjectCategoryCount() {
    if (window.innerWidth <= 560) return 2;
    if (window.innerWidth <= 768) return 3;
    return VISIBLE_PROJECT_CATEGORIES;
}

function initProjectFilterBar(scrollBarIntoCenter = false) {
    const filterBar = document.getElementById('projectFilterBar');
    if (!filterBar) return;

    const categoryKeys = Object.keys(PROJECT_CATEGORY_META);
    if (!categoryKeys.includes(activeProjectFilter)) {
        activeProjectFilter = categoryKeys[0];
    }

    const visibleCount = getVisibleProjectCategoryCount();
    const maxOffset = Math.max(0, categoryKeys.length - visibleCount);
    projectCategoryOffset = Math.max(0, Math.min(projectCategoryOffset, maxOffset));

    // Keep active category inside the visible window
    const activeIdx = categoryKeys.indexOf(activeProjectFilter);
    if (activeIdx < projectCategoryOffset) {
        projectCategoryOffset = activeIdx;
    } else if (activeIdx >= projectCategoryOffset + visibleCount) {
        projectCategoryOffset = activeIdx - visibleCount + 1;
    }

    const visibleKeys = categoryKeys.slice(
        projectCategoryOffset,
        projectCategoryOffset + visibleCount
    );

    const renderedKeys = Array.from(filterBar.querySelectorAll('.project-filter-btn')).map(
        (btn) => btn.dataset.category
    );
    const needsRebuild =
        renderedKeys.length !== visibleKeys.length ||
        visibleKeys.some((k, idx) => renderedKeys[idx] !== k);

    if (needsRebuild || !filterBar.querySelector('.project-filter-indicator')) {
        filterBar.innerHTML =
            '<span class="project-filter-indicator" aria-hidden="true"></span>' +
            visibleKeys
                .map((key) => {
                    const meta = PROJECT_CATEGORY_META[key];
                    return `
                        <button type="button" class="project-filter-btn" data-category="${key}" onclick="setProjectFilter('${key}')">
                            ${escapeHtml(meta.label)}
                        </button>
                    `;
                })
                .join('');
    }

    filterBar.querySelectorAll('.project-filter-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.category === activeProjectFilter);
    });

    const prevBtn = document.getElementById('projectCatPrev');
    const nextBtn = document.getElementById('projectCatNext');
    if (prevBtn) prevBtn.disabled = projectCategoryOffset <= 0;
    if (nextBtn) nextBtn.disabled = projectCategoryOffset >= maxOffset;

    requestAnimationFrame(() => updateProjectFilterIndicator(scrollBarIntoCenter));
}

function updateProjectFilterIndicator(scrollBarIntoCenter = false) {
    const filterBar = document.getElementById('projectFilterBar');
    if (!filterBar) return;
    const indicator = filterBar.querySelector('.project-filter-indicator');
    const activeBtn = filterBar.querySelector('.project-filter-btn.active');
    const buttons = Array.from(filterBar.querySelectorAll('.project-filter-btn'));
    if (!indicator || !activeBtn || buttons.length === 0) return;

    const firstTop = buttons[0].offsetTop;
    const isWrapped = buttons.some((b) => Math.abs(b.offsetTop - firstTop) > 4);
    filterBar.classList.toggle('wrapped', isWrapped);

    if (isWrapped) {
        indicator.style.opacity = '0';
        return;
    }

    indicator.style.width = `${activeBtn.offsetWidth}px`;
    indicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    indicator.style.opacity = '1';

    // Scroll ONLY horizontally inside #projectFilterBar (never use scrollIntoView which jumps the mobile page)
    if (scrollBarIntoCenter && filterBar.scrollWidth > filterBar.clientWidth) {
        const targetLeft = activeBtn.offsetLeft - (filterBar.clientWidth - activeBtn.offsetWidth) / 2;
        filterBar.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
}

function shiftProjectCategories(delta) {
    const categoryKeys = Object.keys(PROJECT_CATEGORY_META);
    const visibleCount = getVisibleProjectCategoryCount();
    const maxOffset = Math.max(0, categoryKeys.length - visibleCount);
    const nextOffset = Math.max(0, Math.min(maxOffset, projectCategoryOffset + delta));
    if (nextOffset === projectCategoryOffset) return;

    const oldActiveIdx = categoryKeys.indexOf(activeProjectFilter);
    projectCategoryOffset = nextOffset;

    const visibleKeys = categoryKeys.slice(
        projectCategoryOffset,
        projectCategoryOffset + visibleCount
    );

    let animateDir = 0;
    if (!visibleKeys.includes(activeProjectFilter)) {
        activeProjectFilter = delta > 0 ? visibleKeys[visibleKeys.length - 1] : visibleKeys[0];
        const newActiveIdx = categoryKeys.indexOf(activeProjectFilter);
        animateDir = newActiveIdx >= oldActiveIdx ? 1 : -1;
    }

    renderProjects(animateDir, true);
}

function renderProjects(animateDirection = 0, scrollBarIntoCenter = false) {
    const container = document.getElementById('projectsContainer');
    if (!container) return;

    initProjectFilterBar(scrollBarIntoCenter);

    const items = portfolioData.projects.filter((p) => p.category === activeProjectFilter);
    if (items.length === 0) {
        container.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#5d658a;padding:30px 0;">Belum ada karya di kategori ini.</p>';
        return;
    }

    const enterX = animateDirection > 0 ? '26px' : animateDirection < 0 ? '-26px' : '0px';
    container.style.setProperty('--enter-x', enterX);

    const animClass = animateDirection !== 0 ? 'animating' : '';
    container.innerHTML = items
        .map(
            (item, idx) => `
            <button type="button" class="project-item-card ${animClass}" style="--card-delay:${Math.min(idx, 8) * 55}ms" onclick="openProjectDetail('${escapeAttr(item.id)}')">
                <div class="project-thumb-box">
                    <img src="${escapeAttr(item.img || DEFAULT_AVATAR_URL)}" alt="${escapeAttr(item.title)}" loading="lazy" decoding="async">
                </div>
                <h3 class="project-item-title">${escapeHtml(item.title)}</h3>
                <p class="project-item-desc">${escapeHtml(item.desc)}</p>
            </button>
        `
        )
        .join('');
}

function setProjectFilter(categoryKey) {
    if (categoryKey === activeProjectFilter) return;
    const categoryKeys = Object.keys(PROJECT_CATEGORY_META);
    const oldIdx = categoryKeys.indexOf(activeProjectFilter);
    const newIdx = categoryKeys.indexOf(categoryKey);
    const direction = newIdx >= oldIdx ? 1 : -1;

    activeProjectFilter = categoryKey;
    renderProjects(direction, true);
}

// ================= PROJECT MODAL =================
function openProjectDetail(projectId) {
    const items = portfolioData.projects.filter((p) => p.category === activeProjectFilter);
    const idx = items.findIndex((p) => String(p.id) === String(projectId));
    if (idx === -1) return;
    currentProjectCategory = activeProjectFilter;
    currentProjectIndex = idx;
    updateModalContent('next');
    document.getElementById('projectModal').style.display = 'flex';
}

function openCategory(categoryKey) {
    activeProjectFilter = categoryKey;
    renderProjects();
    const items = portfolioData.projects.filter((p) => p.category === categoryKey);
    if (items.length === 0) {
        showToast('Belum ada karya di kategori ini.');
        return;
    }
    currentProjectCategory = categoryKey;
    currentProjectIndex = 0;
    updateModalContent('next');
    document.getElementById('projectModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('projectModal').style.display = 'none';
}

function handleModalBackdropClick(event) {
    if (event.target.id === 'projectModal') {
        closeModal();
    }
}

function nextProject() {
    const items = portfolioData.projects.filter((p) => p.category === currentProjectCategory);
    if (items.length === 0) return;
    currentProjectIndex = (currentProjectIndex + 1) % items.length;
    updateModalContent('next');
}

function prevProject() {
    const items = portfolioData.projects.filter((p) => p.category === currentProjectCategory);
    if (items.length === 0) return;
    currentProjectIndex = (currentProjectIndex - 1 + items.length) % items.length;
    updateModalContent('prev');
}

function updateModalContent(direction = 'next') {
    const items = portfolioData.projects.filter((p) => p.category === currentProjectCategory);
    const data = items[currentProjectIndex];
    if (!data) return;

    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalDesc').textContent = data.desc;
    document.getElementById('modalTools').textContent = data.tools || '-';
    document.getElementById('modalRole').textContent = data.role || 'Graphic Designer';
    document.getElementById('modalCounter').textContent = `${currentProjectIndex + 1} / ${items.length}`;

    const imgEl = document.getElementById('modalImg');
    const imgBox = imgEl.parentElement;
    if (imgBox) imgBox.classList.add('is-loading');
    imgEl.classList.remove('slide-next-anim', 'slide-prev-anim');
    imgEl.style.opacity = '0';
    imgEl.onload = function () {
        if (imgBox) imgBox.classList.remove('is-loading');
        void imgEl.offsetWidth;
        imgEl.style.opacity = '1';
        imgEl.classList.add(direction === 'next' ? 'slide-next-anim' : 'slide-prev-anim');
    };
    imgEl.onerror = function () {
        if (imgBox) imgBox.classList.remove('is-loading');
        imgEl.style.opacity = '1';
    };
    imgEl.decoding = 'async';
    imgEl.src = data.img || DEFAULT_AVATAR_URL;
}

// ================= ADMIN DASHBOARD RENDER & CRUD =================
function renderAdminAll() {
    if (document.getElementById('adminView').classList.contains('hidden')) return;
    renderAdminOverview();
    renderAdminExperiences();
    renderAdminSkills();
    renderAdminAchievements();
    renderAdminProjects();
}

function handleAdminSearch(query) {
    adminSearchQuery = query.trim().toLowerCase();
    renderAdminExperiences();
    renderAdminSkills();
    renderAdminAchievements();
    renderAdminProjects();
}

function renderAdminOverview() {
    document.getElementById('statExpCount').textContent = portfolioData.experiences.length;
    document.getElementById('statSkillCount').textContent = portfolioData.skills.length;
    const statAch = document.getElementById('statAchCount');
    if (statAch) statAch.textContent = (portfolioData.achievements || []).length;
    document.getElementById('statProjectCount').textContent = portfolioData.projects.length;

    const feed = document.getElementById('adminRecentFeed');
    const recentItems = [
        ...(portfolioData.achievements || []).slice(-2).reverse().map((a) => ({
            title: a.title,
            meta: `Achievement • ${a.category} (${a.date})`
        })),
        ...portfolioData.projects.slice(-2).reverse().map((p) => ({
            title: p.title,
            meta: `Project • ${PROJECT_CATEGORY_META[p.category]?.label || p.category}`
        })),
        ...portfolioData.experiences.slice(-1).map((e) => ({
            title: e.title,
            meta: `Experience • ${e.category} (${e.year})`
        }))
    ];

    if (recentItems.length === 0) {
        feed.innerHTML = '<p style="font-size:0.85rem;color:#64748b;">Belum ada data. Tambahkan atau klik Import Data Awal ke Supabase.</p>';
        return;
    }

    feed.innerHTML = recentItems
        .map(
            (item) => `
            <div class="recent-feed-item">
                <strong>${escapeHtml(item.title)}</strong>
                <span>${escapeHtml(item.meta)}</span>
            </div>
        `
        )
        .join('');
}

// --- Experiences CRUD ---
function toggleCustomExpCategory() {}

function renderAdminExperiences() {
    const list = document.getElementById('adminExpList');
    const badge = document.getElementById('expListBadge');
    const filtered = portfolioData.experiences.filter((item) => {
        if (!adminSearchQuery) return true;
        return `${item.category} ${item.year} ${item.title} ${item.subtitle}`
            .toLowerCase()
            .includes(adminSearchQuery);
    });

    badge.textContent = `${filtered.length} items`;

    if (filtered.length === 0) {
        list.innerHTML = '<p style="color:#64748b;font-size:0.9rem;">Tidak ada data experience.</p>';
        return;
    }

    list.innerHTML = filtered
        .map(
            (item) => `
            <div class="admin-item-row">
                <div class="admin-item-main">
                    <div class="admin-item-text">
                        <span class="admin-item-badge">${escapeHtml(item.category)} • ${escapeHtml(item.year)}</span>
                        <h4>${escapeHtml(item.title)}</h4>
                        <p>${escapeHtml(item.subtitle)}</p>
                    </div>
                </div>
                <div class="admin-item-actions">
                    <button type="button" class="btn-icon-edit" onclick="editExperience('${escapeAttr(item.id)}')" title="Edit">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    <button type="button" class="btn-icon-delete" onclick="deleteExperience('${escapeAttr(item.id)}')" title="Hapus">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `
        )
        .join('');
}

async function saveExperience(event) {
    event.preventDefault();
    const editId = document.getElementById('expEditId').value;
    const category = document.getElementById('expCategory').value;
    const year = document.getElementById('expYear').value.trim();
    const title = document.getElementById('expTitle').value.trim();
    const subtitle = document.getElementById('expSubtitle').value.trim();

    if (isLiveSupabase) {
        try {
            if (editId) {
                const { error } = await supabaseClient
                    .from('experiences')
                    .update({ category, year, title, subtitle })
                    .eq('id', editId);
                if (error) throw error;
                showToast('Experience diperbarui di Supabase!');
            } else {
                const { error } = await supabaseClient
                    .from('experiences')
                    .insert([{ category, year, title, subtitle }]);
                if (error) throw error;
                showToast('Experience baru disimpan ke Supabase!');
            }
            cancelExpEdit();
            clearAdminError();
            await fetchPortfolioFromSupabase();
        } catch (err) {
            showAdminError(err, 'Gagal menyimpan experience');
        }
        return;
    }

    if (editId) {
        const idx = portfolioData.experiences.findIndex((e) => e.id === editId);
        if (idx !== -1) {
            portfolioData.experiences[idx] = { id: editId, category, year, title, subtitle };
        }
        showToast('Experience berhasil diperbarui!');
    } else {
        portfolioData.experiences.push({
            id: 'exp-' + Date.now(),
            category,
            year,
            title,
            subtitle
        });
        showToast('Experience baru ditambahkan!');
    }

    cancelExpEdit();
    saveLocalPortfolioData();
}

function editExperience(id) {
    const item = portfolioData.experiences.find((e) => String(e.id) === String(id));
    if (!item) return;

    document.getElementById('expEditId').value = item.id;
    document.getElementById('expCategory').value = item.category;
    document.getElementById('expYear').value = item.year;
    document.getElementById('expTitle').value = item.title;
    document.getElementById('expSubtitle').value = item.subtitle;

    document.getElementById('expFormTitle').textContent = 'Edit Experience';
    document.getElementById('expSubmitBtn').textContent = 'Update Experience';
    document.getElementById('expCancelEditBtn').classList.remove('hidden');
}

function cancelExpEdit() {
    document.getElementById('expForm').reset();
    document.getElementById('expEditId').value = '';
    document.getElementById('expFormTitle').textContent = 'Tambah Experience';
    document.getElementById('expSubmitBtn').textContent = 'Simpan Experience';
    document.getElementById('expCancelEditBtn').classList.add('hidden');
}

async function deleteExperience(id) {
    if (isLiveSupabase) {
        const { error } = await supabaseClient.from('experiences').delete().eq('id', id);
        if (error) {
            showToast(`Gagal menghapus: ${error.message}`);
            return;
        }
        await fetchPortfolioFromSupabase();
        showToast('Experience dihapus dari Supabase.');
        return;
    }

    portfolioData.experiences = portfolioData.experiences.filter((e) => e.id !== id);
    saveLocalPortfolioData();
    showToast('Experience dihapus.');
}

// --- Skills CRUD ---
function renderAdminSkills() {
    const list = document.getElementById('adminSkillList');
    const badge = document.getElementById('skillListBadge');
    const filtered = portfolioData.skills.filter((item) => {
        if (!adminSearchQuery) return true;
        return `${item.name} ${item.desc}`.toLowerCase().includes(adminSearchQuery);
    });

    badge.textContent = `${filtered.length} items`;

    if (filtered.length === 0) {
        list.innerHTML = '<p style="color:#64748b;font-size:0.9rem;">Tidak ada data skill.</p>';
        return;
    }

    list.innerHTML = filtered
        .map(
            (item) => `
            <div class="admin-item-row">
                <div class="admin-item-main">
                    ${
                        item.icon
                            ? `<img class="admin-item-thumb" src="${escapeAttr(item.icon)}" alt="${escapeAttr(item.name)}" loading="lazy" decoding="async">`
                            : `<div class="admin-item-thumb" style="display:flex;align-items:center;justify-content:center;color:#070342;"><i class="fa-solid fa-star"></i></div>`
                    }
                    <div class="admin-item-text">
                        <h4>${escapeHtml(item.name)}</h4>
                        <p>${escapeHtml(item.desc)}</p>
                    </div>
                </div>
                <div class="admin-item-actions">
                    <button type="button" class="btn-icon-edit" onclick="editSkill('${escapeAttr(item.id)}')" title="Edit">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    <button type="button" class="btn-icon-delete" onclick="deleteSkill('${escapeAttr(item.id)}')" title="Hapus">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `
        )
        .join('');
}

async function saveSkill(event) {
    event.preventDefault();
    const editId = document.getElementById('skillEditId').value;
    const name = document.getElementById('skillName').value.trim();
    const desc = document.getElementById('skillDesc').value.trim();
    const iconUrl = document.getElementById('skillIconUrl').value.trim();
    const iconData = document.getElementById('skillIconData').value;
    const fileInput = document.getElementById('skillIconFile');
    const selectedFile = fileInput.files && fileInput.files[0];

    if (isLiveSupabase) {
        try {
            let finalIcon = iconUrl || (iconData && !iconData.startsWith('data:') ? iconData : '');
            if (selectedFile) {
                showToast('Mengupload ikon ke Supabase Storage...');
                finalIcon = await uploadImageToSupabase(selectedFile, 'skills');
            }

            if (editId) {
                const payload = { name, description: desc };
                if (finalIcon || iconUrl === '') payload.icon = finalIcon;
                const { error } = await supabaseClient.from('skills').update(payload).eq('id', editId);
                if (error) throw error;
                showToast('Skill diperbarui di Supabase!');
            } else {
                const { error } = await supabaseClient
                    .from('skills')
                    .insert([{ name, description: desc, icon: finalIcon }]);
                if (error) throw error;
                showToast('Skill baru disimpan ke Supabase!');
            }
            cancelSkillEdit();
            clearAdminError();
            await fetchPortfolioFromSupabase();
        } catch (err) {
            showAdminError(err, 'Gagal menyimpan skill');
        }
        return;
    }

    const icon = iconData || iconUrl;
    if (editId) {
        const idx = portfolioData.skills.findIndex((s) => s.id === editId);
        if (idx !== -1) {
            portfolioData.skills[idx] = { id: editId, name, desc, icon };
        }
        showToast('Skill berhasil diperbarui!');
    } else {
        portfolioData.skills.push({
            id: 'skill-' + Date.now(),
            name,
            desc,
            icon
        });
        showToast('Skill baru ditambahkan!');
    }

    cancelSkillEdit();
    saveLocalPortfolioData();
}

function editSkill(id) {
    const item = portfolioData.skills.find((s) => String(s.id) === String(id));
    if (!item) return;

    document.getElementById('skillEditId').value = item.id;
    document.getElementById('skillName').value = item.name;
    document.getElementById('skillDesc').value = item.desc;
    document.getElementById('skillIconUrl').value = item.icon && !item.icon.startsWith('data:') ? item.icon : '';
    document.getElementById('skillIconData').value = item.icon && item.icon.startsWith('data:') ? item.icon : '';

    const previewBox = document.getElementById('skillIconPreviewBox');
    const previewImg = document.getElementById('skillIconPreview');
    if (item.icon) {
        previewImg.src = item.icon;
        previewBox.classList.remove('hidden');
    } else {
        previewBox.classList.add('hidden');
    }

    document.getElementById('skillFormTitle').textContent = 'Edit Skill';
    document.getElementById('skillSubmitBtn').textContent = 'Update Skill';
    document.getElementById('skillCancelEditBtn').classList.remove('hidden');
}

function cancelSkillEdit() {
    document.getElementById('skillForm').reset();
    document.getElementById('skillEditId').value = '';
    document.getElementById('skillIconData').value = '';
    document.getElementById('skillIconPreviewBox').classList.add('hidden');
    document.getElementById('skillFormTitle').textContent = 'Tambah Skill';
    document.getElementById('skillSubmitBtn').textContent = 'Simpan Skill';
    document.getElementById('skillCancelEditBtn').classList.add('hidden');
}

async function deleteSkill(id) {
    if (isLiveSupabase) {
        const { error } = await supabaseClient.from('skills').delete().eq('id', id);
        if (error) {
            showToast(`Gagal menghapus skill: ${error.message}`);
            return;
        }
        await fetchPortfolioFromSupabase();
        showToast('Skill dihapus dari Supabase.');
        return;
    }

    portfolioData.skills = portfolioData.skills.filter((s) => s.id !== id);
    saveLocalPortfolioData();
    showToast('Skill dihapus.');
}

// --- Achievements CRUD ---
function renderAdminAchievements() {
    const list = document.getElementById('adminAchList');
    const badge = document.getElementById('achListBadge');
    if (!list || !badge) return;

    const items = portfolioData.achievements || [];
    const filtered = items.filter((item) => {
        if (!adminSearchQuery) return true;
        return `${item.category} ${item.title} ${item.desc} ${item.date}`
            .toLowerCase()
            .includes(adminSearchQuery);
    });

    badge.textContent = `${filtered.length} items`;

    if (filtered.length === 0) {
        list.innerHTML = '<p style="color:#64748b;font-size:0.9rem;">Tidak ada data achievement.</p>';
        return;
    }

    list.innerHTML = filtered
        .map(
            (item) => `
            <div class="admin-item-row">
                <div class="admin-item-main">
                    ${
                        item.img
                            ? `<img class="admin-item-thumb" src="${escapeAttr(item.img)}" alt="${escapeAttr(item.title)}" loading="lazy" decoding="async">`
                            : `<div class="admin-item-thumb" style="display:flex;align-items:center;justify-content:center;color:#070342;"><i class="fa-solid fa-award"></i></div>`
                    }
                    <div class="admin-item-text">
                        <span class="admin-item-badge">${escapeHtml(item.category)} • ${escapeHtml(item.date)}</span>
                        <h4>${escapeHtml(item.title)}</h4>
                        <p>${escapeHtml(item.desc)}</p>
                    </div>
                </div>
                <div class="admin-item-actions">
                    <button type="button" class="btn-icon-edit" onclick="editAchievement('${escapeAttr(item.id)}')" title="Edit">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    <button type="button" class="btn-icon-delete" onclick="deleteAchievement('${escapeAttr(item.id)}')" title="Hapus">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `
        )
        .join('');
}

async function saveAchievement(event) {
    event.preventDefault();
    const editId = document.getElementById('achEditId').value;
    const category = document.getElementById('achCategory').value;
    const title = document.getElementById('achTitle').value.trim();
    const desc = document.getElementById('achDesc').value.trim();
    const date = document.getElementById('achDate').value.trim();
    const imgUrl = document.getElementById('achImgUrl').value.trim();
    const imgData = document.getElementById('achImgData').value;
    const fileInput = document.getElementById('achImgFile');
    const selectedFile = fileInput.files && fileInput.files[0];

    if (isLiveSupabase) {
        try {
            let finalImg = imgUrl || (imgData && !imgData.startsWith('data:') ? imgData : '');
            if (selectedFile) {
                showToast('Mengupload gambar sertifikat ke Supabase Storage...');
                finalImg = await uploadImageToSupabase(selectedFile, 'achievements');
            }

            if (editId) {
                const payload = { category, title, description: desc, date_obtained: date };
                if (finalImg || imgUrl === '') payload.img = finalImg;
                const { error } = await supabaseClient.from('achievements').update(payload).eq('id', editId);
                if (error) throw error;
                showToast('Achievement diperbarui di Supabase!');
            } else {
                const { error } = await supabaseClient
                    .from('achievements')
                    .insert([{ category, title, description: desc, date_obtained: date, img: finalImg }]);
                if (error) throw error;
                showToast('Achievement baru disimpan ke Supabase!');
            }
            cancelAchEdit();
            clearAdminError();
            await fetchPortfolioFromSupabase();
        } catch (err) {
            showAdminError(err, 'Gagal menyimpan achievement');
        }
        return;
    }

    if (!portfolioData.achievements) portfolioData.achievements = [];
    const img = imgData || imgUrl;
    if (editId) {
        const idx = portfolioData.achievements.findIndex((a) => a.id === editId);
        if (idx !== -1) {
            portfolioData.achievements[idx] = { id: editId, category, title, desc, date, img };
        }
        showToast('Achievement berhasil diperbarui!');
    } else {
        portfolioData.achievements.push({
            id: 'ach-' + Date.now(),
            category,
            title,
            desc,
            date,
            img
        });
        showToast('Achievement baru ditambahkan!');
    }

    cancelAchEdit();
    saveLocalPortfolioData();
}

function editAchievement(id) {
    const item = (portfolioData.achievements || []).find((a) => String(a.id) === String(id));
    if (!item) return;

    document.getElementById('achEditId').value = item.id;
    document.getElementById('achCategory').value = item.category;
    document.getElementById('achTitle').value = item.title;
    document.getElementById('achDesc').value = item.desc;
    document.getElementById('achDate').value = item.date;
    document.getElementById('achImgUrl').value = item.img && !item.img.startsWith('data:') ? item.img : '';
    document.getElementById('achImgData').value = item.img && item.img.startsWith('data:') ? item.img : '';

    const previewBox = document.getElementById('achImgPreviewBox');
    const previewImg = document.getElementById('achImgPreview');
    if (item.img) {
        previewImg.src = item.img;
        previewBox.classList.remove('hidden');
    } else {
        previewBox.classList.add('hidden');
    }

    document.getElementById('achFormTitle').textContent = 'Edit Achievement';
    document.getElementById('achSubmitBtn').textContent = 'Update Achievement';
    document.getElementById('achCancelEditBtn').classList.remove('hidden');
}

function cancelAchEdit() {
    document.getElementById('achForm').reset();
    document.getElementById('achEditId').value = '';
    document.getElementById('achImgData').value = '';
    document.getElementById('achImgPreviewBox').classList.add('hidden');
    document.getElementById('achFormTitle').textContent = 'Tambah Achievement';
    document.getElementById('achSubmitBtn').textContent = 'Simpan Achievement';
    document.getElementById('achCancelEditBtn').classList.add('hidden');
}

async function deleteAchievement(id) {
    if (isLiveSupabase) {
        const { error } = await supabaseClient.from('achievements').delete().eq('id', id);
        if (error) {
            showAdminError(error, 'Gagal menghapus achievement');
            return;
        }
        await fetchPortfolioFromSupabase();
        showToast('Achievement dihapus dari Supabase.');
        return;
    }

    portfolioData.achievements = (portfolioData.achievements || []).filter((a) => a.id !== id);
    saveLocalPortfolioData();
    showToast('Achievement dihapus.');
}

// --- Projects CRUD ---
function renderAdminProjects() {
    const list = document.getElementById('adminProjectList');
    const badge = document.getElementById('projectListBadge');
    const filtered = portfolioData.projects.filter((item) => {
        if (!adminSearchQuery) return true;
        const catLabel = PROJECT_CATEGORY_META[item.category]?.label || item.category;
        return `${catLabel} ${item.title} ${item.role} ${item.desc}`
            .toLowerCase()
            .includes(adminSearchQuery);
    });

    badge.textContent = `${filtered.length} items`;

    if (filtered.length === 0) {
        list.innerHTML = '<p style="color:#64748b;font-size:0.9rem;">Tidak ada data project.</p>';
        return;
    }

    list.innerHTML = filtered
        .map(
            (item) => `
            <div class="admin-item-row">
                <div class="admin-item-main">
                    <img class="admin-item-thumb" src="${escapeAttr(item.img || DEFAULT_AVATAR_URL)}" alt="${escapeAttr(item.title)}" loading="lazy" decoding="async">
                    <div class="admin-item-text">
                        <span class="admin-item-badge">${escapeHtml(PROJECT_CATEGORY_META[item.category]?.label || item.category)} • ${escapeHtml(item.role)}</span>
                        <h4>${escapeHtml(item.title)}</h4>
                        <p>${escapeHtml(item.desc)}</p>
                    </div>
                </div>
                <div class="admin-item-actions">
                    <button type="button" class="btn-icon-edit" onclick="editProject('${escapeAttr(item.id)}')" title="Edit">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    <button type="button" class="btn-icon-delete" onclick="deleteProject('${escapeAttr(item.id)}')" title="Hapus">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `
        )
        .join('');
}

async function saveProject(event) {
    event.preventDefault();
    const editId = document.getElementById('projectEditId').value;
    const category = document.getElementById('projectCategory').value;
    const title = document.getElementById('projectTitle').value.trim();
    const role = document.getElementById('projectRole').value.trim();
    const tools = document.getElementById('projectTools').value.trim();
    const desc = document.getElementById('projectDesc').value.trim();
    const imgUrl = document.getElementById('projectImgUrl').value.trim();
    const imgData = document.getElementById('projectImgData').value;
    const fileInput = document.getElementById('projectImgFile');
    const selectedFile = fileInput.files && fileInput.files[0];

    if (isLiveSupabase) {
        try {
            let finalImg = imgUrl || (imgData && !imgData.startsWith('data:') ? imgData : 'Source/poto/homepage fix (2).webp');
            if (selectedFile) {
                showToast('Mengupload gambar project ke Supabase Storage...');
                finalImg = await uploadImageToSupabase(selectedFile, 'projects');
            }

            if (editId) {
                const { error } = await supabaseClient
                    .from('projects')
                    .update({ category, title, role, tools, description: desc, img: finalImg })
                    .eq('id', editId);
                if (error) throw error;
                showToast('Project diperbarui di Supabase!');
            } else {
                const { error } = await supabaseClient
                    .from('projects')
                    .insert([{ category, title, role, tools, description: desc, img: finalImg }]);
                if (error) throw error;
                showToast('Project baru disimpan ke Supabase!');
            }
            cancelProjectEdit();
            clearAdminError();
            await fetchPortfolioFromSupabase();
        } catch (err) {
            showAdminError(err, 'Gagal menyimpan project');
        }
        return;
    }

    const img = imgData || imgUrl || 'Source/poto/homepage fix (2).webp';
    if (editId) {
        const idx = portfolioData.projects.findIndex((p) => p.id === editId);
        if (idx !== -1) {
            portfolioData.projects[idx] = { id: editId, category, title, role, tools, desc, img };
        }
        showToast('Project berhasil diperbarui!');
    } else {
        portfolioData.projects.push({
            id: 'proj-' + Date.now(),
            category,
            title,
            role,
            tools,
            desc,
            img
        });
        showToast('Project baru ditambahkan!');
    }

    cancelProjectEdit();
    saveLocalPortfolioData();
}

function editProject(id) {
    const item = portfolioData.projects.find((p) => String(p.id) === String(id));
    if (!item) return;

    document.getElementById('projectEditId').value = item.id;
    document.getElementById('projectCategory').value = item.category;
    document.getElementById('projectTitle').value = item.title;
    document.getElementById('projectRole').value = item.role;
    document.getElementById('projectTools').value = item.tools || '';
    document.getElementById('projectDesc').value = item.desc;
    document.getElementById('projectImgUrl').value = item.img && !item.img.startsWith('data:') ? item.img : '';
    document.getElementById('projectImgData').value = item.img && item.img.startsWith('data:') ? item.img : '';

    const previewBox = document.getElementById('projectImgPreviewBox');
    const previewImg = document.getElementById('projectImgPreview');
    if (item.img) {
        previewImg.src = item.img;
        previewBox.classList.remove('hidden');
    } else {
        previewBox.classList.add('hidden');
    }

    document.getElementById('projectFormTitle').textContent = 'Edit Project';
    document.getElementById('projectSubmitBtn').textContent = 'Update Project';
    document.getElementById('projectCancelEditBtn').classList.remove('hidden');
}

function cancelProjectEdit() {
    document.getElementById('projectForm').reset();
    document.getElementById('projectEditId').value = '';
    document.getElementById('projectImgData').value = '';
    document.getElementById('projectImgPreviewBox').classList.add('hidden');
    document.getElementById('projectFormTitle').textContent = 'Tambah Project';
    document.getElementById('projectSubmitBtn').textContent = 'Simpan Project';
    document.getElementById('projectCancelEditBtn').classList.add('hidden');
}

async function deleteProject(id) {
    if (isLiveSupabase) {
        const { error } = await supabaseClient.from('projects').delete().eq('id', id);
        if (error) {
            showToast(`Gagal menghapus project: ${error.message}`);
            return;
        }
        await fetchPortfolioFromSupabase();
        showToast('Project dihapus dari Supabase.');
        return;
    }

    portfolioData.projects = portfolioData.projects.filter((p) => p.id !== id);
    saveLocalPortfolioData();
    showToast('Project dihapus.');
}

function resetDefaultPortfolioData() {
    if (!confirm('Reset semua data Experience, Skill, dan Project ke default awal?')) return;
    portfolioData = JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));
    saveLocalPortfolioData();
    showToast('Data portfolio dikembalikan ke default.');
}

// ================= FILE UPLOAD & UTILITIES =================
function handleFileUploadPreview(input, previewImgId, hiddenInputId) {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
        const dataUrl = e.target.result;
        document.getElementById(hiddenInputId).value = dataUrl;
        const imgEl = document.getElementById(previewImgId);
        imgEl.src = dataUrl;
        imgEl.parentElement.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
}

function toggleMenu() {
    document.getElementById('navMenu').classList.toggle('active');
}

function closeMobileMenu() {
    document.getElementById('navMenu').classList.remove('active');
}

let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById('toastNotification');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.add('hidden');
    }, 3600);
}

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function escapeAttr(str) {
    return escapeHtml(str);
}
