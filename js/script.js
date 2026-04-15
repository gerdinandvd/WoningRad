const moves = [
    { id: 'hokje-draai', name: 'Hokje Draai', category: 'hokje', image: 'Assets/Moves/HokjeDraai.png', 
      desc: 'Te klein, te duur, te weinig. Je ontkent de situatie door de andere kant op te kijken.',
      prompt: 'Eis: Houd beide voeten binnen de 4 middelste vakken en draai 180° om je eigen as met je rug naar het rad.' },
    { id: 'hokje-krimp', name: 'Hokje Krimp', category: 'hokje', image: 'Assets/Moves/HokjeKrimp.png', 
      desc: 'Te klein, te duur, te weinig. Ruimtegebrek dwingt je tot het uiterste.',
      prompt: 'Eis: Houd beide voeten binnen de 4 middelste vakken en zak door je knieën om lager te worden.' },
    { id: 'hokje-pauzeer', name: 'Hokje Pauzeer', category: 'hokje', image: 'Assets/Moves/HokjePauzeer.png', 
      desc: 'Te klein, te duur, te weinig. Een bureaucratische pauze op een krappe plek.',
      prompt: 'Eis: Houd beide voeten binnen de 4 middelste vakken en wees volledig bewegingloos (freeze).' },
    { id: 'hokje-reik', name: 'Hokje Reik', category: 'hokje', image: 'Assets/Moves/HokjeReik.png', 
      desc: 'Te klein, te duur, te weinig. Reiken naar wat onbereikbaar is vanuit je hokje.',
      prompt: 'Eis: Houd beide voeten binnen de 4 middelste vakken en verleng een arm of been naar een niet-bezet vak.' },
    { id: 'lijn-draai', name: 'Lijn Draai', category: 'lijn', image: 'Assets/Moves/LijnDraai.png', 
      desc: 'Je wordt gedwongen één kant op te kijken. Je ontkent de situatie door de andere kant op te kijken.',
      prompt: 'Eis: Sta volledig in de strook en draai 180° om je eigen as met je rug naar het rad.' },
    { id: 'lijn-krimp', name: 'Lijn Krimp', category: 'lijn', image: 'Assets/Moves/LijnKrimp.png', 
      desc: 'Je wordt gedwongen één kant op te kijken. Ruimtegebrek beperkt je beweging.',
      prompt: 'Eis: Sta volledig in de strook en zak door je knieën om lager te worden.' },
    { id: 'lijn-pauzeer', name: 'Lijn Pauzeer', category: 'lijn', image: 'Assets/Moves/LijnPauzeer.png', 
      desc: 'Je wordt gedwongen één kant op te kijken. Een bureaucratische pauze in de wachtrij.',
      prompt: 'Eis: Sta volledig in de strook en wees volledig bewegingloos (freeze).' },
    { id: 'lijn-reik', name: 'Lijn Reik', category: 'lijn', image: 'Assets/Moves/LijnReik.png', 
      desc: 'Je wordt gedwongen één kant op te kijken. Reiken naar wat onbereikbaar is vanuit de strook.',
      prompt: 'Eis: Sta volledig in de strook en verleng een arm of been naar een niet-bezet vak.' },
    { id: 'schuin-draai', name: 'Schuin Draai', category: 'schuin', image: 'Assets/Moves/SchuinDraai.png', 
      desc: 'Verhuizen naar een onmogelijke locatie. Je ontkent de situatie door de andere kant op te kijken.',
      prompt: 'Eis: Volg de diagonaal met je voeten en draai 180° om je eigen as met je rug naar het rad.' },
    { id: 'schuin-krimp', name: 'Schuin Krimp', category: 'schuin', image: 'Assets/Moves/SchuinKrimp.png', 
      desc: 'Verhuizen naar een onmogelijke locatie. Ruimtegebrek op een vreemde plek.',
      prompt: 'Eis: Volg de diagonaal met je voeten en zak door je knieën om lager te worden.' },
    { id: 'schuin-pauzeer', name: 'Schuin Pauzeer', category: 'schuin', image: 'Assets/Moves/SchuinPauzeer.png', 
      desc: 'Verhuizen naar een onmogelijke locatie. De bureaucratische pauze stopt alles.',
      prompt: 'Eis: Volg de diagonaal met je voeten en wees volledig bewegingloos (freeze).' },
    { id: 'schuin-reik', name: 'Schuin Reik', category: 'schuin', image: 'Assets/Moves/SchuinReik.png', 
      desc: 'Verhuizen naar een onmogelijke locatie. Reiken naar een plek waar je niet kunt zijn.',
      prompt: 'Eis: Volg de diagonaal met je voeten en verleng een arm of been naar een niet-bezet vak.' },
    { id: 'split-draai', name: 'Split Draai', category: 'split', image: 'Assets/Moves/SplitDraai.png', 
      desc: 'De markt trekt je uit elkaar. Je ontkent de situatie door de andere kant op te kijken.',
      prompt: 'Eis: Plaats minstens één voet in elk uiterste van het veld en draai 180° om je eigen as.' },
    { id: 'split-krimp', name: 'Split Krimp', category: 'split', image: 'Assets/Moves/SplitKrimp.png', 
      desc: 'De markt trekt je uit elkaar. Ruimtegebrek ondanks de grote afstand.',
      prompt: 'Eis: Plaats minstens één voet in elk uiterste van het veld en zak door je knieën.' },
    { id: 'split-pauzeer', name: 'Split Pauzeer', category: 'split', image: 'Assets/Moves/SplitPauzeer.png', 
      desc: 'De markt trekt je uit elkaar. Een bureaucratische pauze in een spagaat.',
      prompt: 'Eis: Plaats minstens één voet in elk uiterste van het veld en wees bewegingloos (freeze).' },
    { id: 'split-reik', name: 'Split Reik', category: 'split', image: 'Assets/Moves/SplitReik.png', 
      desc: 'De markt trekt je uit elkaar. Reiken naar wat onbereikbaar is tussen de extremen.',
      prompt: 'Eis: Plaats minstens één voet in elk uiterste van het veld en verleng een arm/been naar een open vak.' }
];

const categoryColors = {
    'hokje': '#3EB34C',
    'lijn': '#0088CC',
    'schuin': '#E41D2C',
    'split': '#FFD211'
};

const wheelSvg = document.getElementById('wheel-svg');
const wheelContainer = document.getElementById('wheel-container');
const spinBtn = document.getElementById('spin-btn');
const overlay = document.getElementById('result-overlay');
const resultImg = document.getElementById('result-img');
const resultName = document.getElementById('result-name');
const resultDesc = document.getElementById('result-description');
const resultPrompt = document.getElementById('result-prompt'); // New element
const closeBtn = document.getElementById('close-modal');

// Views and Navigation
const wheelView = document.getElementById('wheel-view');
const uitlegView = document.getElementById('uitleg-view');
const moveGrid = document.getElementById('move-grid');
const uitlegBtn = document.getElementById('uitleg-btn');
const backBtn = document.getElementById('back-btn');

let currentRotation = 0;
let isSpinning = false;

// Create SVG Segments
function createWheel() {
    const totalSegments = moves.length;
    const degreesPerSegment = 360 / totalSegments;

    moves.forEach((move, index) => {
        const startAngle = index * degreesPerSegment;
        const endAngle = (index + 1) * degreesPerSegment;
        
        // SVG Path for segment
        const d = describeArc(50, 50, 50, startAngle, endAngle);
        
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", d);
        path.setAttribute("fill", categoryColors[move.category]);
        path.setAttribute("stroke", "white");
        path.setAttribute("stroke-width", "0.5");
        
        // Add tiny move name or icon if needed
        // For now, let's keep it simple with colors
        
        wheelSvg.appendChild(path);
        
        // Add text along path or centered in segment
        const midAngle = startAngle + (degreesPerSegment / 2);
        const textPos = polarToCartesian(50, 50, 35, midAngle);
        
        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", textPos.x);
        text.setAttribute("y", textPos.y);
        text.setAttribute("fill", "white");
        text.setAttribute("font-size", "2.5");
        text.setAttribute("font-weight", "bold");
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("transform", `rotate(${midAngle + 90}, ${textPos.x}, ${textPos.y})`);
        text.textContent = move.name.split(' ')[1]; // Just 'Draai', 'Krimp' etc.
        
        wheelSvg.appendChild(text);
    });
}

// Math Helpers for SVG Arcs
function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
        x: centerX + (radius * Math.cos(angleInRadians)),
        y: centerY + (radius * Math.sin(angleInRadians))
    };
}

function describeArc(x, y, radius, startAngle, endAngle) {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    const d = [
        "M", x, y,
        "L", start.x, start.y,
        "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y,
        "Z"
    ].join(" ");
    return d;
}

// Spin Logic
function spin() {
    if (isSpinning) return;
    
    isSpinning = true;
    spinBtn.disabled = true;
    
    // Calculate a random target move
    const randomIndex = Math.floor(Math.random() * moves.length);
    const segmentDegrees = 360 / moves.length;
    
    // We want the center of the segment to land at the pointer (top, 0 degrees)
    // The segments are drawn starting from 0 (top-ish)
    // The wheel rotates clockwise.
    // If target segment is index 'i', it spans [i*360/16, (i+1)*360/16]
    // To land index 'i' at the top, we need to rotate by: -(i + 0.5) * segmentDegrees
    
    const extraRotations = 5 + Math.floor(Math.random() * 5); // 5 to 10 full spins
    const targetMoveRotation = -(randomIndex * segmentDegrees + (segmentDegrees / 2));
    
    currentRotation += (extraRotations * 360) + (targetMoveRotation - (currentRotation % 360));
    
    wheelContainer.style.transform = `rotate(${currentRotation}deg)`;
    
    setTimeout(() => {
        showResult(moves[randomIndex]);
    }, 4000); // Wait for transition
}

function showResult(move) {
    resultImg.src = move.image;
    resultName.textContent = move.name;
    resultDesc.textContent = move.desc;
    resultPrompt.textContent = move.prompt; // Set the prompt text
    overlay.classList.add('active');
    isSpinning = false;
    spinBtn.disabled = false;
}

// Init Uitleg Grid
function renderUitleg() {
    moveGrid.innerHTML = '';
    moves.forEach(move => {
        const card = document.createElement('div');
        card.className = 'move-card';
        card.innerHTML = `
            <div class="card-image-container">
                <img src="${move.image}" alt="${move.name}">
            </div>
            <h3 class="card-name">${move.name}</h3>
            <p class="card-prompt">${move.prompt}</p>
        `;
        moveGrid.appendChild(card);
    });
}

function switchView(target) {
    if (target === 'uitleg') {
        wheelView.classList.add('hidden');
        wheelView.classList.remove('active-view');
        uitlegView.classList.remove('hidden');
        uitlegView.classList.add('active-view');
        uitlegBtn.classList.add('hidden');
        renderUitleg();
    } else {
        uitlegView.classList.add('hidden');
        uitlegView.classList.remove('active-view');
        wheelView.classList.remove('hidden');
        wheelView.classList.add('active-view');
        uitlegBtn.classList.remove('hidden');
    }
}

// Event Listeners
spinBtn.addEventListener('click', spin);
closeBtn.addEventListener('click', () => {
    overlay.classList.remove('active');
});

uitlegBtn.addEventListener('click', () => switchView('uitleg'));
backBtn.addEventListener('click', () => switchView('wheel'));

// Init
createWheel();
