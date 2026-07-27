// =============================
// Typing Animation
// =============================

const text =
    "Hi Mayur ❤️\nI made something really special just for you...";

let index = 0;
const typing = document.getElementById("typing");

function typeWriter() {

    if (index < text.length) {

        if (text.charAt(index) === "\n") {
            typing.innerHTML += "<br>";
        } else {
            typing.innerHTML += text.charAt(index);
        }

        index++;

        setTimeout(typeWriter, 70);
    }

}

typeWriter();


// =============================
// Floating Hearts
// =============================

const hearts = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = ["❤️", "💖", "💕", "💗", "💞"][
        Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (20 + Math.random() * 25) + "px";

    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);

}

setInterval(createHeart, 350);


// =============================
// Music
// =============================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

musicBtn.addEventListener("click", () => {

    if (playing) {

        music.pause();

        musicBtn.innerHTML = "🎵";

    } else {

        music.play();

        musicBtn.innerHTML = "🔊";

    }

    playing = !playing;

});


// =============================
// Landing -> Story
// =============================

function nextPage() {

    document.querySelector(".landing").classList.add("hidden");

    document.getElementById("story").classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =============================
// Story -> Birthday
// =============================

function birthdayPage() {

    document.getElementById("story").classList.add("hidden");

    document.getElementById("birthday").classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =============================
// Confetti
// =============================

function startConfetti() {

    const duration = 6000;

    const end = Date.now() + duration;

    (function frame() {

        confetti({

            particleCount: 6,

            angle: 60,

            spread: 80,

            origin: {
                x: 0
            }

        });

        confetti({

            particleCount: 6,

            angle: 120,

            spread: 80,

            origin: {
                x: 1
            }

        });

        if (Date.now() < end) {

            requestAnimationFrame(frame);

        }

    })();

}


// =============================
// Auto Scroll Animation
// =============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(".storyCard").forEach(card => {

    observer.observe(card);

});


// =============================
// Gift Pulse Sound (Optional)
// =============================

const gift = document.querySelector(".giftBox");

gift.addEventListener("mouseenter", () => {

    gift.style.transform = "scale(1.15) rotate(8deg)";

});

gift.addEventListener("mouseleave", () => {

    gift.style.transform = "scale(1)";

});


// =============================
// Birthday Button Animation
// =============================

const birthdayButton = document.querySelector(".birthday button");

birthdayButton.addEventListener("mouseover", () => {

    birthdayButton.style.transform = "scale(1.08)";

});

birthdayButton.addEventListener("mouseout", () => {

    birthdayButton.style.transform = "scale(1)";

});


// =============================
// Floating Sparkles
// =============================

function sparkle() {

    const star = document.createElement("div");

    star.innerHTML = "✨";

    star.style.position = "fixed";

    star.style.left = Math.random() * window.innerWidth + "px";

    star.style.top = window.innerHeight + "px";

    star.style.fontSize = (10 + Math.random() * 20) + "px";

    star.style.pointerEvents = "none";

    star.style.transition = "all 6s linear";

    document.body.appendChild(star);

    setTimeout(() => {

        star.style.top = "-50px";

        star.style.opacity = "0";

    }, 100);

    setTimeout(() => {

        star.remove();

    }, 6000);

}

setInterval(sparkle, 900);


// =============================
// Birthday Greeting
// =============================

window.onload = () => {

    console.log("Happy Birthday Mayur ❤️");

};