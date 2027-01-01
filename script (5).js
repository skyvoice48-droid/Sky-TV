const mediaData = [
    {
        id: 1,
        type: "drama",
        typeName: "دراما",
        title: "هاوسەرگیریی دووەمی شاژن",
        cover: "https://i.ibb.co/mCwNyJtP/IMG-20270101-120447-218.jpg",
        description: "لە جیهانێکی پڕ لە دەسەڵات و پیلانگێڕانی کۆشک، (ناڤیەر) شاژنی ئیمپڕاتۆریەتی ڕۆژهەڵات، لە دوای خیانەتی هاوسەرەکەیەوە ڕووبەڕووی جیابوونەوە دەبێتەوە، بەڵام لە بری لەناوچوون و لەدەستدانی پلە و پایەی، هەڵوێستێکی بوێرانە دەنوێنێت و بڕیاری هاوسەرگیری دەدات لەگەڵ شازادەی شانشینی ڕۆژئاوا.",
        episodes: [
            {
                epNumber: "ئەڵقەی ١",
                servers: {
                    "OK.ru": "https://ok.ru/videoembed/17208423680621",
                    "Vidmoly": "https://vidmoly.org/embed-cc8m283ni4gp.html"
                }
            }
        ]
    }
];

/*
=====================================================================
قاڵبی ئامادەکراو بۆ زیادکردنی فیلم، دراما، و ئەنیمی بە هەموو سێرڤەرەکانەوە
(OK.ru, Vidmoly, Sendvid, StreamSB, Ronemo)
هەر کاتێک ویستت بەرهەمێکی نوێ زیاد بکەیت، قاڵبەکەی خوارەوە کۆپی بکە
و لە ناو mediaData = [ ... ] دایبنێ:

1. قاڵبی فیلم (Movie):
    {
        id: 2,
        type: "movie",
        typeName: "فیلم",
        title: "ناوی فیلمەکە لێرە بنووسە",
        cover: "لینکی_وێنەی_کەڤەر",
        description: "چیرۆکی فیلمەکە لێرە بنووسە...",
        servers: {
            "OK.ru": "لینکی_ئۆکەی",
            "Vidmoly": "لینکی_ڤیدمۆلی",
            "Sendvid": "لینکی_سێندڤید",
            "StreamSB": "لینکی_ستریم_ئێس_بی",
            "Ronemo": "لینکی_ڕۆنیمۆ"
        }
    },

2. قاڵبی دراما یان ئەنیمی (Drama / Anime):
    {
        id: 3,
        type: "anime",
        typeName: "ئەنیمی",
        title: "ناوی دراما یان ئەنیمییەکە",
        cover: "لینکی_وێنەی_کەڤەر",
        description: "چیرۆکی زنجیرەکە لێرە بنووسە...",
        episodes: [
            {
                epNumber: "ئەڵقەی ١",
                servers: {
                    "OK.ru": "لینکی_ئۆکەی",
                    "Vidmoly": "لینکی_ڤیدمۆلی",
                    "Sendvid": "لینکی_سێندڤید",
                    "StreamSB": "لینکی_ستریم_ئێس_بی",
                    "Ronemo": "لینکی_ڕۆنیمۆ"
                }
            }
        ]
    },
=====================================================================
*/

const contentGrid = document.getElementById('contentGrid');
const homeView = document.getElementById('homeView');
const detailView = document.getElementById('detailView');

function renderCards(data) {
    contentGrid.innerHTML = '';
    data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.onclick = () => openDetails(item);
        card.innerHTML = `
            <span class="badge">${item.typeName}</span>
            <img src="${item.cover}" alt="${item.title}">
            <div class="card-title">${item.title}</div>
        `;
        contentGrid.appendChild(card);
    });
}

function openDetails(item) {
    homeView.classList.add('hidden');
    detailView.classList.remove('hidden');
    window.scrollTo(0, 0);

    document.getElementById('detailCover').src = item.cover;
    document.getElementById('detailBadge').innerText = item.typeName;
    document.getElementById('detailTitle').innerText = item.title;
    document.getElementById('detailDescription').innerText = item.description;

    const episodesSection = document.getElementById('episodesSection');
    const episodesList = document.getElementById('episodesList');
    episodesList.innerHTML = '';

    if (item.type === 'movie') {
        episodesSection.classList.add('hidden');
        renderServers(item.servers);
    } else {
        episodesSection.classList.remove('hidden');
        item.episodes.forEach((ep, index) => {
            const btn = document.createElement('button');
            btn.className = 'ep-btn' + (index === 0 ? ' active' : '');
            btn.innerText = ep.epNumber;
            btn.onclick = () => {
                document.querySelectorAll('.ep-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderServers(ep.servers);
            };
            episodesList.appendChild(btn);
        });
        if (item.episodes.length > 0) {
            renderServers(item.episodes[0].servers);
        }
    }
}

function renderServers(serversObj) {
    const serversList = document.getElementById('serversList');
    const videoPlayer = document.getElementById('videoPlayer');
    serversList.innerHTML = '';

    const serverNames = Object.keys(serversObj);
    serverNames.forEach((name, index) => {
        const btn = document.createElement('button');
        btn.className = 'srv-btn' + (index === 0 ? ' active' : '');
        btn.innerText = name;
        btn.onclick = () => {
            document.querySelectorAll('.srv-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            videoPlayer.src = serversObj[name];
        };
        serversList.appendChild(btn);
    });

    if (serverNames.length > 0) {
        videoPlayer.src = serversObj[serverNames[0]];
    }
}

function goHome() {
    detailView.classList.add('hidden');
    homeView.classList.remove('hidden');
    document.getElementById('videoPlayer').src = '';
}

function filterContent(type, btn) {
    goHome();
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    if (type === 'all') {
        renderCards(mediaData);
    } else {
        const filtered = mediaData.filter(item => item.type === type);
        renderCards(filtered);
    }
}

function searchContent() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = mediaData.filter(item => item.title.toLowerCase().includes(query));
    renderCards(filtered);
}

renderCards(mediaData);
