// ===== CONFIGURATION =====
const LOVE_LETTER = `Je sais que j'ai pas toujours été le meilleur des copains que tu puisses avoir Johanne.Et c'est l'une des plus grandes regrets de ma vie de pas être aussi parfait que tu le mérites. Je suis ni le meilleur le plus beau ni le plus intelligent ou même ni le plus riche au contraire haha, mais avec toi Johanne j'ai envie de me dépasser d'être une meilleure personne pour mériter ton amour et te donner tout l'amour du monde que tu mérites. Tu es celle qui a changée ma vie à jamais. Tu es celle qui m'a fait croire encore que le véritable amour existe parce que je t'aime vraiment d'un amour sincère, inconditionnel, infini, et véritable de tout mon être . Oui Johanne Je t'aime ! Je t'écris cette lettre parce que je veux que tu saches à quel point tu es la plus merveilleuse personne qui puisse exister à mes yeux. Oui ça aurait été mieux je sais si ça aurait été écrite de ma propre écriture mais tu sais bien que ton copain est un chômeur et que ducoup même un stylo il en a pas kkkk. Mais pourtant je veux te faire une lettre d'amour alors ducoup je t'ai fait ça kkk. Tout ces moments passés avec toi que ça soit en vrai ou juste à travers les messages sont les meilleurs moments de toute ma vie sache le Jojo. Désolé aussi je suis pas trop doué pour faire des lettres d'amour mais je l'ai fais quand même.
À toi mon amour, ma chérie , mon bébé d'amour, à toi Johanne la personne que j'aime le plus au monde.
JE T'AIME.
De la part de ton chinois de behoririka.`;

const FINAL_MESSAGE = `Je t'aime Jojo.
De la part de ton fan numéro un`;

// ===== STATE MANAGEMENT =====
let currentSection = 'homepage';
let typewriterRunning = false;

// ===== DOM ELEMENTS =====
const sections = {
    homepage: document.getElementById('homepage'),
    letter: document.getElementById('letter-section'),
    surprise: document.getElementById('surprise-section')
};

const buttons = {
    start: document.getElementById('start-btn'),
    reveal: document.getElementById('reveal-btn'),
    back: document.getElementById('back-btn')
};

const elements = {
    typewriterText: document.getElementById('typewriter-text'),
    surpriseContent: document.querySelector('.surprise-content')
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    attachEventListeners();
});

// ===== EVENT LISTENERS =====
function attachEventListeners() {
    buttons.start.addEventListener('click', goToLetter);
    buttons.reveal.addEventListener('click', goToSurprise);
    buttons.back.addEventListener('click', goToHomepage);
}

// ===== NAVIGATION FUNCTIONS =====
function switchSection(fromSection, toSection) {
    const from = sections[fromSection];
    const to = sections[toSection];

    from.classList.add('exiting');
    setTimeout(() => {
        from.classList.remove('active', 'exiting');
        to.classList.add('active');
    }, 300);

    currentSection = toSection;
}

function goToLetter() {
    switchSection('homepage', 'letter');
    setTimeout(() => {
        startTypewriter();
    }, 600);
}

function goToSurprise() {
    switchSection('letter', 'surprise');
    setTimeout(() => {
        elements.surpriseContent.classList.add('visible');
        createSurpriseHearts();
    }, 600);
}

function goToHomepage() {
    switchSection('surprise', 'homepage');
    elements.surpriseContent.classList.remove('visible');
}

// ===== TYPEWRITER EFFECT =====
function startTypewriter() {
    if (typewriterRunning) return;
    typewriterRunning = true;

    let index = 0;
    const speed = 30; // Milliseconds per character
    const text = LOVE_LETTER;

    elements.typewriterText.textContent = '';

    function type() {
        if (index < text.length) {
            elements.typewriterText.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        } else {
            typewriterRunning = false;
            // Show reveal button after typewriter finishes
            buttons.reveal.classList.remove('hidden');
            buttons.reveal.style.animation = 'fadeInUp 0.6s ease-out';
        }
    }

    type();
}

// ===== FLOATING HEARTS =====
function createFloatingHearts() {
    const container = document.querySelector('.hearts-container');
    const heartCount = 15;

    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = '❤️';

            const randomLeft = Math.random() * 100;
            const randomDelay = Math.random() * 2;
            const randomDuration = 6 + Math.random() * 2;
            const randomTranslateX = (Math.random() - 0.5) * 200;

            heart.style.left = randomLeft + '%';
            heart.style.animationDuration = randomDuration + 's';
            heart.style.animationDelay = randomDelay + 's';
            heart.style.setProperty('--tx', randomTranslateX + 'px');

            container.appendChild(heart);

            // Remove heart after animation completes
            setTimeout(() => {
                heart.remove();
            }, (randomDuration + randomDelay) * 1000);
        }, i * 500);
    }

    // Continuously create new hearts
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '❤️';

        const randomLeft = Math.random() * 100;
        const randomDuration = 6 + Math.random() * 2;
        const randomTranslateX = (Math.random() - 0.5) * 200;

        heart.style.left = randomLeft + '%';
        heart.style.animationDuration = randomDuration + 's';
        heart.style.setProperty('--tx', randomTranslateX + 'px');

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, randomDuration * 1000);
    }, 1500);
}

function createSurpriseHearts() {
    const container = document.querySelector('.hearts-container');

    // Create extra burst of hearts for surprise effect
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '❤️';

        const randomLeft = 30 + Math.random() * 40; // Center area
        const randomDuration = 3 + Math.random() * 1;
        const randomTranslateX = (Math.random() - 0.5) * 150;

        heart.style.left = randomLeft + '%';
        heart.style.animationDuration = randomDuration + 's';
        heart.style.setProperty('--tx', randomTranslateX + 'px');
        heart.style.fontSize = (1.5 + Math.random() * 1.5) + 'rem';

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, randomDuration * 1000);
    }
}

// ===== UTILITY FUNCTIONS =====
function setActiveSection(sectionName) {
    Object.keys(sections).forEach(key => {
        sections[key].classList.remove('active');
    });
    sections[sectionName].classList.add('active');
}