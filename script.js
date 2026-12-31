// FIRST PAGE: SURPRISE BUTTON

let button = document.getElementById("surprise-btn");

if (button) {
    button.addEventListener("click", function() {
        window.location.href = "surprise.html";
    });
}


// SECOND PAGE: LETTER BUTTON

let letterButton = document.getElementById("letter-btn");
let letterContent = document.getElementById("letter-content");

if (letterButton && letterContent) {

    letterButton.addEventListener("click", function() {

        // Show the letter
        letterContent.style.display = "block";

        // Open the envelope
        let envelope = document.querySelector(".envelope");

        if (envelope) {
            envelope.classList.add("open");
        }

        // Typing effect
        let letterText = document.getElementById("letter-text");

        if (letterText) {

            let message = letterText.textContent.trim();

            letterText.textContent = "";

            let i = 0;

            let typing = setInterval(function() {

                letterText.textContent += message.charAt(i);
                i++;

                if (i >= message.length) {
                    clearInterval(typing);
                }

            }, 35);
        }

        // Prevent clicking again
        letterButton.disabled = true;

    });
}

// BACKGROUND MUSIC

let music = document.getElementById("bg-music");
let musicButton = document.getElementById("music-btn");

if (music && musicButton) {

    musicButton.addEventListener("click", function() {

        if (music.paused) {

            music.play();
            musicButton.textContent = "⏸ Pause Music";

        } else {

            music.pause();
            musicButton.textContent = "🎵 Play Music";

        }

    });

}

// NEW YEAR FIREWORKS 🎆

let canvas = document.getElementById("fireworks");

if (canvas) {

    let ctx = canvas.getContext("2d");

    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    function createFirework() {

        let x = Math.random() * canvas.width;
        let y = Math.random() * (canvas.height * 0.55);

        let colors = [
            "#ff69b4",
            "#ffd700",
            "#ffffff",
            "#ff1493",
            "#c084fc"
        ];

        let color = colors[
            Math.floor(Math.random() * colors.length)
        ];

        for (let i = 0; i < 60; i++) {

            let angle = Math.random() * Math.PI * 2;
            let speed = Math.random() * 4 + 1;

            particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                alpha: 1,
                color: color,
                size: Math.random() * 3 + 1
            });

        }
    }

    function animateFireworks() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(function(particle) {

            particle.x += particle.vx;
            particle.y += particle.vy;

            particle.vy += 0.04;
            particle.alpha -= 0.012;

            ctx.globalAlpha = Math.max(0, particle.alpha);

            ctx.fillStyle = particle.color;

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fill();

        });

        ctx.globalAlpha = 1;

        particles = particles.filter(function(particle) {
            return particle.alpha > 0;
        });

        requestAnimationFrame(animateFireworks);
    }

    setInterval(createFirework, 900);

    animateFireworks();

}

// WISH JAR 🫙

let wishJar = document.getElementById("wish-jar");
let wishMessage = document.getElementById("wish-message");

let wishes = [
    "May this year bring you endless happiness and countless reasons to smile! ❤️",

    "May all your dreams slowly turn into beautiful realities. ✨",

    "Never forget how special and loved you are. 💗",

    "May you always have the courage to chase your dreams. 🌸",

    "I hope you laugh a little louder and smile a little brighter this year. 🥰",

    "May success and happiness follow you wherever you go. 💫",

    "No matter what happens, remember that your brother is always cheering for you. ❤️",

    "May this year give you memories that you'll cherish forever. 🫂",

    "Keep shining, keep growing, and never stop being yourself. 🌟",

    "Wishing you a year filled with love, peace and beautiful surprises! 💕"
];

if (wishJar && wishMessage) {

    wishJar.addEventListener("click", function() {

        let randomIndex = Math.floor(Math.random() * wishes.length);

        wishMessage.textContent = wishes[randomIndex];

        wishMessage.style.display = "block";

    });

}

// FINAL SURPRISE GIFT 🎁

let giftBox = document.getElementById("gift-box");
let giftMessage = document.getElementById("gift-message");

if (giftBox && giftMessage) {

    giftBox.addEventListener("click", function() {

        giftMessage.style.display = "block";

        giftBox.querySelector("p").style.display = "none";

        giftBox.innerHTML = "💝";

        giftBox.style.transform = "scale(1.2)";

        giftBox.style.pointerEvents = "none";

        // FLOATING HEARTS 💗

        let heartBurst = document.getElementById("heart-burst");

        if (heartBurst) {

            let hearts = ["💗", "💖", "💕", "❤️", "💞"];

            for (let i = 0; i < 30; i++) {

            let heart = document.createElement("span");

            heart.classList.add("floating-heart");

        heart.textContent = hearts[
            Math.floor(Math.random() * hearts.length)
        ];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.animationDelay = Math.random() * 2 + "s";

        heartBurst.appendChild(heart);

        setTimeout(function() {
            heart.remove();
        }, 6000);

    }

}

    });

}

// NEW YEAR COUNTDOWN 🎆

let countdownScreen = document.getElementById("countdown-screen");
let countdownText = document.getElementById("countdown-text");

if (countdownScreen && countdownText) {

    let numbers = ["3", "2", "1", "HAPPY NEW YEAR! 🎉"];
    let index = 0;

    let countdown = setInterval(function() {

        index++;

        if (index < numbers.length) {

            countdownText.textContent = numbers[index];

            countdownText.style.animation = "none";
            void countdownText.offsetWidth;
            countdownText.style.animation = "countdownPop 1s ease";

        } else {

            clearInterval(countdown);
            countdownScreen.style.display = "none";

        }

    }, 1000);

}