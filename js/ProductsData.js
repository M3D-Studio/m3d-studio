// ---------- 1.(Language) ----------
const LANG = ['ar', 'fr', 'en'].includes(document.documentElement.lang) ? document.documentElement.lang : 'ar';
const tx = (obj) => (obj[LANG] || obj.ar);

// ---------- 2.(Products) ----------
const PRODUCTS = [
    {
        id: 'stresskeychain',
        img: '5-main/2-New/stresskeychain.JPG',
        match: ['علّاقة مفاتيح', 'Keychain', 'Porte-clés'],
        category: { ar: 'علّاقات المفاتيح', en: 'Keychains', fr: 'Porte-clés' },
        name:  { ar: 'علّاقة مفاتيح', en: 'Keychain', fr: 'Porte-clés' },
        long:  {
            ar: 'علّاقة مفاتيح مطبوعة ثلاثيًا تساعد على تخفيف التوتر، وتناسب مفاتيحك أو حقيبتك.',
            en: '3D-printed keychain that helps relieve stress, suitable for your keys or your bag.',
            fr: 'Porte-clés imprimé en 3D qui aide à relâcher le stress, idéal pour vos clés ou votre sac.'
        },
        design:{
            ar: 'مأخوذ من [Jangles1981 on Thingiverse]',
            en: 'Taken from [Jangles1981 on Thingiverse]',
            fr: 'Tiré de [Jangles1981 on Thingiverse]'
        }
    },
    {
        id: 'vase',
        img: '5-main/2-New/vase.png',
        match: ['مزهرية', 'مجموعة المزهريات', 'Vase', 'Vase collection', 'Collection de vases'],
        category: { ar: 'ديكور المنزل', en: 'Home decor', fr: 'Décoration d’intérieur' },
        name:  { ar: 'مزهرية', en: 'Vase', fr: 'Vase' },
        long:  {
            ar: 'مزهرية ديكور مطبوعة ثلاثيًا بتصميم أنيق وخطوط هندسية. تحوّل أي ركن في منزلك إلى معرض فني، وتصلح لوضع الزهور المجففة أو لتقف وحدها كقطعة فنية عصرية.',
            en: 'A decorative vase 3D-printed with an elegant design and geometric lines. It turns any corner of your home into an art gallery, perfect for dried flowers or as a modern piece of art on its own.',
            fr: 'Un vase décoratif imprimé en 3D au design élégant et aux lignes géométriques. Il transforme n’importe quel coin de votre maison en galerie d’art, idéal pour des fleurs séchées ou comme œuvre d’art moderne à lui seul.'
        }
    },
    {
        id: 'desk',
        img: '5-main/2-New/Desk.png',
        match: ['منظم مكتب', 'منظم مكتب عصري', 'Desk organizer', 'Modern desk organizer', 'Organiseur de bureau', 'Organiseur de bureau moderne'],
        category: { ar: 'ديكور المكتب', en: 'Desk decor', fr: 'Décoration de bureau' },
        name:  { ar: 'منظم مكتب', en: 'Desk organizer', fr: 'Organiseur de bureau' },
        long:  {
            ar: 'منظم أدوات مكتبية بتصميم عصري فريد مطبوع ثلاثيًا، يساعد على ترتيب الأقلام والأدوات الصغيرة بأناقة، ويعطي مظهرًا عصريًا ومرتبًا على طاولة عملك أو دراستك.',
            en: 'A unique, modern, 3D-printed office organizer that neatly keeps pens and small tools in order and gives your work or study desk a modern, tidy look.',
            fr: 'Un organiseur de bureau moderne et unique, imprimé en 3D, qui range élégamment stylos et petits outils et donne un aspect moderne et ordonné à votre bureau de travail ou d’étude.'
        }
    },
    {
        id: 'headphone',
        img: '5-main/2-New/hps.jpg',
        match: ['حامل سماعات', 'Headphone stand', 'Support de casque'],
        category: { ar: 'ديكور المكتب', en: 'Desk decor', fr: 'Décoration de bureau' },
        name:  { ar: 'حامل سماعات', en: 'Headphone stand', fr: 'Support de casque' },
        long:  {
            ar: 'حامل سماعات أنيق ومتين يحافظ على ترتيب مكتبك وحماية سماعتك.',
            en: 'A sleek, sturdy headphone stand that keeps your desk tidy and your headphones protected.',
            fr: 'Un support de casque élégant et solide qui garde votre bureau rangé et protège votre casque.'
        }
    },
    {
        id: 'gearcube',
        img: '5-main/2-New/streesbox.jpg',
        match: ['مكعب تروس', 'Gear cube', 'Cube à engrenages'],
        category: { ar: 'ألعاب', en: 'Games', fr: 'Jeux' },
        name:  { ar: 'مكعب تروس', en: 'Gear cube', fr: 'Cube à engrenages' },
        long:  {
            ar: 'مكعب تروس ميكانيكي ممتع لتخفيف التوتر وإضافة لمسة تقنية لمكتبك.',
            en: 'A fun mechanical gear cube to relieve stress and add a technical touch to your desk.',
            fr: 'Un cube mécanique à engrenages, amusant pour relâcher le stress et ajouter une touche technique à votre bureau.'
        },
        design:{
            ar: 'مأخوذ من [emmett on Thingiverse]',
            en: 'Taken from [emmett on Thingiverse]',
            fr: 'Tiré de [emmett on Thingiverse]'
        }
    }
];

// ---------- 3.(Helpers) ----------
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const clean = (text) => text.replace(/\s+/g, ' ').trim();
const findByText = (text) => PRODUCTS.find((p) => p.match.includes(clean(text)));
const imgSrc = (p) => encodeURI(p.img);
const hash = (text) => {
    let h = 0;
    for (let i = 0; i < text.length; i++) {
        h = (h * 31 + text.charCodeAt(i)) | 0;
    }
    return Math.abs(h).toString(36);
};
