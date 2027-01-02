export const DEFAULT_AVATAR_URL = 'assets/images/ripfan.webp';

export const DEFAULT_PORTFOLIO_DATA = {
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
            icon: 'assets/images/canvaaa.webp',
            desc: 'Used to create social media content, presentations, posters, and marketing materials. Capable of producing clean and engaging designs with an efficient workflow.'
        },
        {
            id: 'skill-2',
            name: 'Coreldraw',
            icon: 'assets/images/coreellll-removebg-preview.webp',
            desc: 'Used as the primary software for print design. Experienced in creating production-ready designs for ID cards, lanyards, banners, T-shirts, certificates, and other printed materials.'
        },
        {
            id: 'skill-3',
            name: 'Photoshop',
            icon: 'assets/images/ps-removebg-preview.webp',
            desc: 'Used for photo editing, image manipulation, and poster design. Capable of creating visually appealing promotional materials and enhancing images for digital and print media.'
        },
        {
            id: 'skill-4',
            name: 'Figma',
            icon: 'assets/images/figmaaa-removebg-preview.webp',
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
            img: 'assets/images/65c776c1-166b-401f-be01-d2d8b76c4100-1.webp'
        },
        {
            id: 'proj-2',
            category: 'socialMedia',
            title: 'Organigram Design',
            desc: 'Konten desain feeds Instagram untuk perkenalan guru SD IT Al-Furqan.',
            role: 'Design Graphic',
            tools: 'Canva',
            img: 'assets/images/organigram sd (3).webp'
        },
        {
            id: 'proj-3',
            category: 'socialMedia',
            title: 'Instagram Post',
            desc: 'Konten feeds pada Instagram FMI UNNES.',
            role: 'Design Graphic',
            tools: 'Canva, Photoshop',
            img: 'assets/images/FMI KONSEP(9).webp'
        },
        {
            id: 'proj-4',
            category: 'poster',
            title: 'Infografis Pendidikan',
            desc: 'Infografis pendidikan tentang bahaya merokok.',
            role: 'Graphic Designer',
            tools: 'Canva',
            img: 'assets/images/Uji kadar CO, CO2 dan HC.webp'
        },
        {
            id: 'proj-5',
            category: 'poster',
            title: 'Infografis Lingkungan',
            desc: 'Infografis tentang konservasi.',
            role: 'Graphic Designer',
            tools: 'Canva',
            img: 'assets/images/Add a heading(2).webp'
        },
        {
            id: 'proj-6',
            category: 'poster',
            title: 'Poster Kegiatan',
            desc: 'Poster kegiatan diskusi Ikatan Mahasiswa Muhammadiyah.',
            role: 'Graphic Designer',
            tools: 'Canva, Photoshop',
            img: 'assets/images/Trilogi Trikoda IMM sebagai Fondasi Kader dalam Menjawab Tantangan Zaman(3).webp'
        },
        {
            id: 'proj-7',
            category: 'poster',
            title: 'Poster Lomba',
            desc: 'Poster tentang Doom Scrolling.',
            role: 'Graphic Designer',
            tools: 'Photoshop, Canva',
            img: 'assets/images/doom scrl peenge jepege.webp'
        },
        {
            id: 'proj-8',
            category: 'poster',
            title: 'Poster Lomba',
            desc: 'Poster tentang Pentingnya Literasi.',
            role: 'Graphic Designer',
            tools: 'Photoshop, Figma',
            img: 'assets/images/RIfan Ahmad Alfarobi_Book and Literacy.webp'
        },
        {
            id: 'proj-9',
            category: 'printDesign',
            title: 'ID Card & Lanyard',
            desc: 'Desain ID Card dan tali lanyard internship BEM FMIPA UNNES.',
            role: 'Design Graphic',
            tools: 'Coreldraw',
            img: 'assets/images/Lanyard FP (1).webp'
        },
        {
            id: 'proj-10',
            category: 'printDesign',
            title: 'Desain Merchandise Kaos',
            desc: 'Desain Kaos bertema anime.',
            role: 'Design Graphic',
            tools: 'Photoshop, Coreldraw',
            img: 'assets/images/kaos ado.webp'
        },
        {
            id: 'proj-11',
            category: 'webDesign',
            title: 'Landing Page Portfolio',
            desc: 'Desain landing page untuk portofolio pribadi.',
            role: 'UI/UX Designer',
            tools: 'Figma',
            img: 'assets/images/homepage fix (2).webp'
        }
    ],
    achievements: []
};

export const PROJECT_CATEGORY_META = {
    logo: { label: 'Logo', icon: 'fa-solid fa-pen-nib' },
    socialMedia: { label: 'Social Media', icon: 'fa-brands fa-instagram' },
    poster: { label: 'Poster', icon: 'fa-solid fa-file-image' },
    printDesign: { label: 'Print Design', icon: 'fa-solid fa-pen-ruler' },
    webDesign: { label: 'Web Design', icon: 'fa-solid fa-window-maximize' }
};

export async function fetchPortfolioDataFromSupabase(supabaseClient) {
    if (!supabaseClient) return { error: null, data: null, empty: true };
    const [expRes, skillRes, projRes, achRes] = await Promise.all([
        supabaseClient.from('experiences').select('id,category,year,title,subtitle').order('created_at', { ascending: true }),
        supabaseClient.from('skills').select('id,name,description,icon').order('created_at', { ascending: true }),
        supabaseClient.from('projects').select('id,category,title,role,tools,description,img').order('created_at', { ascending: true }),
        supabaseClient.from('achievements').select('id,category,title,description,date_obtained,img').order('created_at', { ascending: true })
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
                icon: resolveAssetUrl(row.icon)
            })),
            projects: projRows.map((row) => ({
                id: row.id,
                category: row.category,
                title: row.title,
                role: row.role,
                tools: row.tools || '',
                desc: row.description,
                img: resolveAssetUrl(row.img)
            })),
            achievements: achRes.error
                ? null
                : achRows.map((row) => ({
                      id: row.id,
                      category: row.category,
                      title: row.title,
                      desc: row.description,
                      date: row.date_obtained || '',
                      img: resolveAssetUrl(row.img)
                  }))
        }
    };
}


// Existing rows may still use the original repository-relative directory.
export function resolveAssetUrl(path) {
    if (!path) return '';
    const value = path.trim().replace(/^Source\/poto\//i, 'assets/images/');
    if (/^assets\/images\/[^/\\?#%]+\.(?:webp|png|jpe?g)$/i.test(value)) return value;
    try {
        const url = new URL(value);
        if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
    } catch { /* An invalid image must not become a relative page request. */ }
    return '';
}

// Resolve local images relative to the module, independent of the Pages source folder.
export function imageUrl(path) {
    const value = resolveAssetUrl(path);
    return value ? new URL(value, new URL('../../', import.meta.url)).href : '';
}
