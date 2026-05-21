window.alert("Dans ce jeu empreint de tendresse et de mystère, deux prénoms se rencontrent, portés par la curiosité du cœur. Il suffit d’inscrire les noms de deux âmes, puis de laisser la magie opérer en cliquant sur le bouton du destin. En un instant, le Love Tester révèle un pourcentage d’amour, symbole ludique de l’alchimie possible entre ces deux prénoms. Le résultat, dessiné avec douceur sur l’écran, n’est ni une vérité absolue ni une promesse éternelle, mais un jeu innocent, fait pour sourire, rêver et s’amuser. Car après tout, l’amour ne se calcule pas… mais il est parfois joli de l’imaginer");

const canvas = document.getElementById("loveCanvas");
const ctx = canvas.getContext("2d");

// ---------------- VARIABLES ----------------
let currentLove = null;

// Cœurs
const hearts = [];
const heartCount = 20;

// Paillettes
const sparkles = [];

// Animation de la barre 
let displayedLove = 0; 

// ---------------- INIT COEURS ----------------
for (let i = 0; i < heartCount; i++) {
    hearts.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: 8 + Math.random() * 8,
        speed: 0.3 + Math.random()
    });
}

// ---------------- LOVE TESTER ----------------
function testLove() {
    const name1 = document.getElementById("name1").value.toLowerCase();
    const name2 = document.getElementById("name2").value.toLowerCase();

    if (name1 === "" || name2 === "") {
        alert("Entre deux prénoms !");
        return;
    }

    if (
        (name1.includes("clarisse") && name2.includes("brice")) ||
        (name1.includes("brice") && name2.includes("clarisse"))
    ) {
        currentLove = 100;
    } else {
        currentLove = Math.floor(Math.random() * 101);
    }

    createSparkles(currentLove);

    // Phrase
    const phrases = [
        "Oh non… ça sent le désastre 💔", "Pas très prometteur 😕",
        "Hmm… ça reste compliqué 😬", "Il y a un petit espoir 🌱",
        "Ça commence à chauffer 🔥", "C’est pas mal… 💌",
        "Ça sent l’amour 💕", "Coup de foudre possible ⚡",
        "Wow ! Ça va être intense 😍", "Amour parfait ! 💖",
        "C’est le destin ! 💘"
    ];

    const index = Math.round(currentLove / 10);
    document.getElementById("result").textContent =
        name1.charAt(0).toUpperCase() + name1.slice(1) +
        " ❤️ " +
        name2.charAt(0).toUpperCase() + name2.slice(1) +
        " = " + currentLove + "%\n" + phrases[index];

    // Lancer l'animation de remplissage
    displayedLove = 0; // reset
}

// ---------------- BARRE D'AMOUR ----------------
function drawBar(percent) {
    const barWidth = 500; // largeur totale
    const barHeight = 40;
    const barX = 50;
    const barY = 120;

    // Fond
    ctx.fillStyle = "#ddd";
    ctx.fillRect(barX, barY, barWidth, barHeight);

    // Partie remplie (animation)
    ctx.fillStyle = "hotpink";
    ctx.fillRect(barX, barY, (displayedLove / 100) * barWidth, barHeight);

    // Texte
    ctx.fillStyle = "black";
    ctx.font = "25px Arial";
    ctx.fillText(Math.round(displayedLove) + "%", barX + barWidth / 2 - 25, barY - 10);
}

// ---------------- COEUR ----------------
function drawHeart(x, y, size) {
    ctx.fillStyle = "hotpink";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(
        x - size, y - size,
        x - size * 2, y + size / 2,
        x, y + size * 2
    );
    ctx.bezierCurveTo(
        x + size * 2, y + size / 2,
        x + size, y - size,
        x, y
    );
    ctx.fill();
}

// ---------------- PAILLETTES ----------------
function createSparkles(percent) {
    sparkles.length = 0;
    const count = Math.floor(percent / 2);

    for (let i = 0; i < count; i++) {
        sparkles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: 2 + Math.random() * 3,
            alpha: 1,
            speed: 0.5 + Math.random(),
            blink: Math.random() * 0.05
        });
    }
}

function drawSparkle(s) {
    ctx.save();
    ctx.globalAlpha = s.alpha;
    ctx.fillStyle = "gold";
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

// ---------------- ANIMATION ----------------
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Cœurs
    hearts.forEach(heart => {
        drawHeart(heart.x, heart.y, heart.size);
        heart.y -= heart.speed;

        if (heart.y < -20) {
            heart.y = canvas.height + 20;
            heart.x = Math.random() * canvas.width;
        }
    });

    // Paillettes
    sparkles.forEach((s, i) => {
        drawSparkle(s);
        s.y -= s.speed;
        s.alpha -= 0.005;
        s.size += s.blink;

        if (s.alpha <= 0) {
            sparkles.splice(i, 1);
        }
    });
    
	// Animation du remplissage
	if (displayedLove < currentLove) {
    displayedLove += 1; // vitesse de remplissage (1% par frame)
    if (displayedLove > currentLove) displayedLove = currentLove;
		}

	// Barre
	if (currentLove !== null) {
    drawBar(displayedLove);
		}

    requestAnimationFrame(animate);
}

animate();
