/* ============================================
   GOLDEN VISTA — script.js
   ============================================ */

/* ---- NAV: scroll effect + hamburger ---- */
const nav = document.getElementById('mainNav');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    stickyCta.classList.toggle('show', window.scrollY > 500);
});

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
});

// Close nav on link click (mobile)
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
    });
});


/* ---- STICKY CTA ---- */
const stickyCta = document.getElementById('stickyCta');


/* ---- AI MATCHER ---- */
function generatePlan() {
    const loading = document.getElementById('outputLoading');
    const result = document.getElementById('outputResult');
    loading.style.display = 'flex';
    result.style.display = 'none';
    setTimeout(() => {
        loading.style.display = 'none';
        result.style.display = 'flex';
        result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 2200);
}


/* ---- SNAPSHOT TABS ---- */
const snapTabs = document.querySelectorAll('.snap-tab');
const snapPanels = document.querySelectorAll('.snap-panel');

snapTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        snapTabs.forEach(t => t.classList.remove('active'));
        snapPanels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        const target = document.getElementById('tab-' + tab.dataset.tab);
        if (target) target.classList.add('active');
    });
});


/* ---- INSTITUTIONS ---- */
const institutions = {
    uni: [
        { name: 'University of Auckland', city: 'Auckland', emoji: '🎓', tag: 'QS Top 100' },
        { name: 'Victoria Univ. of Wellington', city: 'Wellington', emoji: '🏛️', tag: 'Research' },
        { name: 'University of Otago', city: 'Dunedin', emoji: '📚', tag: 'Oldest NZ' },
        { name: 'Massey University', city: 'Palmerston North', emoji: '🌿', tag: 'Multi-campus' },
        { name: 'AUT University', city: 'Auckland', emoji: '💡', tag: 'Applied' },
        { name: 'Waikato University', city: 'Hamilton', emoji: '🔬', tag: 'Research' },
        { name: 'Lincoln University', city: 'Christchurch', emoji: '🌾', tag: 'Agriculture' },
        { name: 'Canterbury University', city: 'Christchurch', emoji: '🏔️', tag: 'Engineering' },
    ],
    poly: [
        { name: 'UNITEC Institute of Technology', city: 'Auckland', emoji: '🔧', tag: 'Te Pūkenga' },
        { name: 'Otago Polytechnic', city: 'Dunedin', emoji: '🎨', tag: 'Te Pūkenga' },
        { name: 'Wellington Institute (WelTec)', city: 'Wellington', emoji: '⚙️', tag: 'Te Pūkenga' },
        { name: 'Ara Institute of Canterbury', city: 'Christchurch', emoji: '🏗️', tag: 'Te Pūkenga' },
        { name: 'WITT Taranaki', city: 'New Plymouth', emoji: '🌋', tag: 'Te Pūkenga' },
        { name: 'Toi Ohomai (Bay of Plenty)', city: 'Rotorua', emoji: '♨️', tag: 'Te Pūkenga' },
    ],
    pte: [
        { name: 'NZ Management Academies (NZMA)', city: 'Auckland', emoji: '💼', tag: 'Business' },
        { name: 'YooBee Colleges', city: 'Auckland', emoji: '🎮', tag: 'Creative Tech' },
        { name: 'NZ School of Education', city: 'Auckland', emoji: '📖', tag: 'Education' },
        { name: 'Auckland Institute of Studies', city: 'Auckland', emoji: '📊', tag: 'Business' },
        { name: 'Whitecliffe College', city: 'Auckland', emoji: '🎭', tag: 'Arts & Design' },
        { name: 'Elite International College', city: 'Christchurch', emoji: '🏥', tag: 'Healthcare' },
    ],
};

const instTabs = document.querySelectorAll('.inst-tab');
const instGrid = document.getElementById('instGrid');

function renderInstitutions(type) {
    instGrid.innerHTML = '';
    institutions[type].forEach(inst => {
        const card = document.createElement('div');
        card.className = 'inst-card';
        card.innerHTML = `
      <div class="inst-card__logo">${inst.emoji}</div>
      <div class="inst-card__name">${inst.name}</div>
      <div class="inst-card__city"><i class="fa-solid fa-location-dot" style="color:var(--gold);margin-right:4px;font-size:0.75rem"></i>${inst.city}</div>
      <div class="inst-card__tag">${inst.tag}</div>
    `;
        instGrid.appendChild(card);
    });
}

instTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        instTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderInstitutions(tab.dataset.inst);
    });
});

// Init
renderInstitutions('uni');


/* ---- CHAT WIDGET ---- */
const chatWindow = document.getElementById('chatWindow');
const chatBody = document.getElementById('chatBody');
const chatInput = document.getElementById('chatInput');

function toggleChat() {
    chatWindow.classList.toggle('open');
    if (chatWindow.classList.contains('open')) chatInput.focus();
}

function quickChat(message) {
    addUserMsg(message);
    // Remove quick buttons
    const quickEl = chatBody.querySelector('.chat-quick');
    if (quickEl) quickEl.remove();
    simulateBotReply(message);
}

function sendChat() {
    const msg = chatInput.value.trim();
    if (!msg) return;
    addUserMsg(msg);
    chatInput.value = '';
    simulateBotReply(msg);
}

function addUserMsg(text) {
    const div = document.createElement('div');
    div.className = 'chat-msg user';
    div.textContent = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function simulateBotReply(userMsg) {
    const typing = document.createElement('div');
    typing.className = 'chat-msg bot';
    typing.innerHTML = '<i class="fa-solid fa-ellipsis" style="color:var(--gold)"></i>';
    chatBody.appendChild(typing);
    chatBody.scrollTop = chatBody.scrollHeight;

    const replies = {
        'student visa': "For a student visa you'll need an offer from an approved NZ institution, proof of funds, and health insurance. Our adviser can handle the full application — want to book a call?",
        'it': "Great choice! IT is one of NZ's top skill-shortage areas, making it ideal for PR pathways. Try our AI matcher to find the best IT programme for your background.",
        'pr': "NZ has great PR pathways — especially the Green List for IT, healthcare, and engineering roles. Our AI matcher can calculate your PR probability. Want to try it?",
    };

    setTimeout(() => {
        typing.remove();
        const lower = userMsg.toLowerCase();
        let reply = "Thanks for your question! One of our team will follow up shortly. Or try our AI Career Matcher for instant course recommendations.";
        for (const [key, val] of Object.entries(replies)) {
            if (lower.includes(key)) { reply = val; break; }
        }
        const botDiv = document.createElement('div');
        botDiv.className = 'chat-msg bot';
        botDiv.textContent = reply;
        chatBody.appendChild(botDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 1400);
}


/* ---- CONTACT FORM ---- */
function submitContact() {
    const btn = document.querySelector('#contactForm .btn');
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Message sent! We\'ll be in touch.';
    btn.style.background = '#1a7a4a';
    btn.style.borderColor = '#1a7a4a';
    setTimeout(() => {
        btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
        btn.style.background = '';
        btn.style.borderColor = '';
    }, 4000);
}


/* ---- SMOOTH SCROLL for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});


/* ---- INTERSECTION OBSERVER: fade-in sections ---- */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.why-card, .visa-card, .service-card, .testi-card, .resource-card, .inst-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    observer.observe(el);
});