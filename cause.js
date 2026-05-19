// Reasons database
const reasons = [
   { 
       text: "You make me so happy with each day we spend being together 💗", 
       emoji: "🌟",
       gif: "gif1.gif"
   },
   { 
       text: "May your day be filled with love, laughter, and endless joy. 😉 ", 
       emoji: "💗",
       gif: "gif2.gif"
   },
   { 
       text: "I'll always pray for your happiness, success, and everything you want in your life. ✨ ", 
       emoji: "💕",
       gif: "gif3.gif"
   },
   { 
       text: "I'll always love you for being you. Even in the lowest of lows, I'll always be there! 😁 ", 
       emoji: "🌟",
       gif: "gif4.gif"
   }
];

// State management
let currentReasonIndex = 0;
const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');
let isTransitioning = false;

// Create reason card with gif on alternating sides
function createReasonCard(reason, index) {
    const card = document.createElement('div');
    const isEven = index % 2 === 0; // even = gif left, odd = gif right
    card.className = `reason-card ${isEven ? 'gif-left' : 'gif-right'}`;

    const gifEl = document.createElement('div');
    gifEl.className = 'card-gif';
    gifEl.innerHTML = `<img src="${reason.gif}" alt="Memory">`;

    const textEl = document.createElement('div');
    textEl.className = 'reason-text';
    textEl.innerHTML = `${reason.emoji} ${reason.text}`;

    if (isEven) {
        card.appendChild(gifEl);
        card.appendChild(textEl);
    } else {
        card.appendChild(textEl);
        card.appendChild(gifEl);
    }

    gsap.from(card, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.out"
    });

    return card;
}

// Display new reason
function displayNewReason() {
    if (isTransitioning) return;
    isTransitioning = true;

    if (currentReasonIndex < reasons.length) {
        const card = createReasonCard(reasons[currentReasonIndex], currentReasonIndex);
        reasonsContainer.appendChild(card);
        
        reasonCounter.textContent = `Reason ${currentReasonIndex + 1} of ${reasons.length}`;
        currentReasonIndex++;

        if (currentReasonIndex === reasons.length) {
            gsap.to(shuffleButton, {
                scale: 1.1,
                duration: 0.5,
                ease: "elastic.out",
                onComplete: () => {
                    shuffleButton.textContent = "Enter Our Storylane 💫";
                    shuffleButton.classList.add('story-mode');
                    shuffleButton.addEventListener('click', () => {
                        gsap.to('body', {
                            opacity: 0,
                            duration: 1,
                            onComplete: () => {
                                window.location.href = 'last.html';
                            }
                        });
                    });
                }
            });
        }

        createFloatingElement();
        
        setTimeout(() => {
            isTransitioning = false;
        }, 500);
    } else {
        window.location.href = "#storylane";
    }
}

// Initialize button click
shuffleButton.addEventListener('click', () => {
    gsap.to(shuffleButton, {
        scale: 0.9,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });
    displayNewReason();
});

// Floating elements
function createFloatingElement() {
    const elements = ['🦖', '✨', '💖', '🩵', '⭐'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = Math.random() * window.innerWidth + 'px';
    element.style.top = Math.random() * window.innerHeight + 'px';
    element.style.fontSize = (Math.random() * 20 + 10) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        duration: Math.random() * 10 + 10,
        opacity: 0,
        onComplete: () => element.remove()
    });
}

// Floating elements interval
setInterval(createFloatingElement, 2000);
