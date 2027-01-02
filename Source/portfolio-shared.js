// ================= SHARED PORTFOLIO CONFIG, DATA & SUPABASE READER =================
(function (global) {
    const STORAGE_KEYS = {
        PORTFOLIO: 'rifan_portfolio_data_v1',
        SESSION: 'rifan_auth_session_v1'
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
        return global.PORTFOLIO_CONFIG || {
            SUPABASE_URL: '',
            SUPABASE_ANON_KEY: '',
            ADMIN_EMAIL: 'rifanahmad1457@gmail.com',
            STORAGE_BUCKET: 'portfolio-images',
            ADMIN_PORTAL_SHA256: 'e132a8906195ba9bd7c4ba93bdfb84c21a750ee01177fc90a29670f4e34b6823'
        };
    }

    function isSupabaseConfigured() {
        const cfg = getPortfolioConfig();
        return Boolean(
            global.supabase &&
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
            return global.supabase.createClient(cleanUrl, cfg.SUPABASE_ANON_KEY);
        } catch (e) {
            console.warn('Supabase init failed:', e);
            return null;
        }
    }

    function isEmailAdmin(email) {
        if (!email) return false;
        const adminEmail = (getPortfolioConfig().ADMIN_EMAIL || '').trim().toLowerCase();
        return email.trim().toLowerCase() === adminEmail;
    }

    function isAdminUser(user) {
        if (!user) return false;
        return isEmailAdmin(user.email) || user.role === 'Admin';
    }

    function cloneDefaultData() {
        return JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));
    }

    function loadLocalPortfolioData() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.PORTFOLIO);
            if (!raw) {
                const clone = cloneDefaultData();
                localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(clone));
                return clone;
            }
            const parsed = JSON.parse(raw);
            if (!parsed || !Array.isArray(parsed.experiences) || !Array.isArray(parsed.skills) || !Array.isArray(parsed.projects)) {
                throw new Error('Invalid portfolio structure');
            }
            if (!Array.isArray(parsed.achievements)) {
                parsed.achievements = cloneDefaultData().achievements;
                localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(parsed));
            }
            return parsed;
        } catch (e) {
            const clone = cloneDefaultData();
            localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(clone));
            return clone;
        }
    }

    async function fetchPortfolioDataFromSupabase(supabaseClient) {
        if (!supabaseClient) return { error: null, data: null, empty: true };
        const [expRes, skillRes, projRes, achRes] = await Promise.all([
            supabaseClient.from('experiences').select('*').order('created_at', { ascending: true }),
            supabaseClient.from('skills').select('*').order('created_at', { ascending: true }),
            supabaseClient.from('projects').select('*').order('created_at', { ascending: true }),
            supabaseClient.from('achievements').select('*').order('created_at', { ascending: true })
        ]);

        const firstErr = expRes.error || skillRes.error || projRes.error;
        if (firstErr) {
            return { error: firstErr, data: null, empty: false };
        }

        if (achRes.error) {
            console.warn('Achievements table not ready yet:', achRes.error.message);
        }

        const expRows = expRes.data || [];
        const skillRows = skillRes.data || [];
        const projRows = projRes.data || [];
        const achRows = achRes.error ? [] : (achRes.data || []);

        const totalRows = expRows.length + skillRows.length + projRows.length + achRows.length;
        if (totalRows === 0) {
            return { error: null, data: { experiences: [], skills: [], projects: [], achievements: [] }, empty: true };
        }

        return {
            error: null,
            empty: false,
            data: {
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
                    ? null
                    : achRows.map((row) => ({
                          id: row.id,
                          category: row.category,
                          title: row.title,
                          desc: row.description,
                          date: row.date_obtained || '',
                          img: row.img || ''
                      }))
            }
        };
    }

    function resolveAssetUrl(path, prefix = '') {
        if (!path) return '';
        if (/^(?:https?:|data:|blob:|\/|\.\.\/)/i.test(path)) return path;
        return prefix + path;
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

    global.RifanShared = {
        STORAGE_KEYS,
        DEFAULT_AVATAR_URL,
        DEFAULT_PORTFOLIO_DATA,
        PROJECT_CATEGORY_META,
        getPortfolioConfig,
        isSupabaseConfigured,
        createSupabaseClientIfReady,
        isEmailAdmin,
        isAdminUser,
        cloneDefaultData,
        loadLocalPortfolioData,
        fetchPortfolioDataFromSupabase,
        resolveAssetUrl,
        escapeHtml,
        escapeAttr
    };
})(window);
