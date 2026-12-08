// ---------- 1.(Settings) ----------
const FB = {
    projectId: 'm3d-studio-dz',
    apiKey: 'AIzaSyCkGv1Lwpp2CACGTwnnwjVl1YuikiuZcO8'
};
const SHARED = !!(FB.projectId && FB.apiKey);
const DOC = 'projects/' + FB.projectId + '/databases/(default)/documents';
const API = 'https://firestore.googleapis.com/v1/';

// ---------- 2.(Memory) ----------
const mine = (id) => {
    try {
        return localStorage.getItem('wish_' + id) === '1';
    } catch (e) {
        return false;
    }
};
const setMine = (id, value) => {
    try {
        value ? localStorage.setItem('wish_' + id, '1') : localStorage.removeItem('wish_' + id);
    } catch (e) {}
};

// ---------- 3.(Shared) ----------
const getCount = async (id) => {
    try {
        const r = await fetch(API + DOC + '/wishes/' + id + '?key=' + FB.apiKey);
        if (!r.ok) return 0;
        const j = await r.json();
        return Number(j.fields.count.integerValue) || 0;
    } catch (e) {
        return 0;
    }
};
const bump = (id, d) => fetch(API + DOC + ':commit?key=' + FB.apiKey, {
    method: 'POST',
    body: JSON.stringify({
        writes: [{
            transform: {
                document: DOC + '/wishes/' + id,
                fieldTransforms: [{ fieldPath: 'count', increment: { integerValue: String(d) } }]
            }
        }]
    })
}).catch(() => {});

// ---------- 4.(button ) ----------
const wishId = (btn) => {
    if (btn.dataset.id) return btn.dataset.id;
    const holder = btn.closest('.card, .slider-text, .page-card');
    const heading = holder && holder.querySelector('.card-title, .page-card-title, h2');
    if (heading) {
        const p = findByText(heading.textContent);
        return p ? p.id : 'x_' + hash(clean(heading.textContent));
    }
    return location.pathname.toLowerCase().includes('custom3d') ? 'custom3d' : 'page';
};

// ---------- 5.(Buttons) ----------
const redrawers = {};
const counts = {};
const loaded = {};

const loadCount = (id) => {
    if (!loaded[id]) {
        loaded[id] = (SHARED ? getCount(id) : Promise.resolve(0)).then((n) => {
            counts[id] = n;
        });
    }
    return loaded[id];
};

const initWish = (root) => {
    root.querySelectorAll('.wish:not([data-ready]), .page-wish:not([data-ready])').forEach(async (btn) => {
        btn.dataset.ready = '1';
        const id = wishId(btn);
        const isPage = btn.classList.contains('page-wish');

        // the button and its counter live in one group, so the card layout does not change
        const group = document.createElement('span');
        group.className = isPage ? 'page-wish-group' : 'wish-group';
        const badge = document.createElement('span');
        badge.className = isPage ? 'page-wish-count' : 'wish-count';
        btn.before(group);
        group.append(btn, badge);

        const draw = () => {
            btn.classList.toggle('on', mine(id));
            // shared number (Firebase) when it is set, otherwise only this browser: 0 or 1
            badge.textContent = SHARED ? (counts[id] || 0) : (mine(id) ? 1 : 0);
        };
        (redrawers[id] = redrawers[id] || []).push(draw);
        draw();
        await loadCount(id);
        draw();

        btn.addEventListener('click', () => {
            const was = mine(id);
            setMine(id, !was);
            if (SHARED) {
                counts[id] = Math.max(0, (counts[id] || 0) + (was ? -1 : 1));
                bump(id, was ? -1 : 1);
            }
            redrawers[id].forEach((fn) => fn());
        });
    });
};

// ---------- 6.(Start) ----------
initWish(document);
