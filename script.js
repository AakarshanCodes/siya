/* =========================================================
   FOR SIYA ❤️ — FULL UPDATED SCRIPT.JS
========================================================= */

/* =========================================================
   ELEMENTS
========================================================= */

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");

const journal = document.querySelector(".journal");

const journalPage = document.getElementById("journalPage");
const backBtn = document.getElementById("backBtn");

const nextPageBtn = document.getElementById("nextPageBtn");

const videoPage = document.getElementById("videoPage");
const memoryVideo = document.getElementById("memoryVideo");
const videoBackBtn = document.getElementById("videoBackBtn");

const music = document.getElementById("bgMusic");

/* =========================================================
   MUSIC
========================================================= */

function startMusic() {

    music.volume = 0.5;

    music.play()
    .then(() => {

        console.log("Music started");

    })
    .catch((err) => {

        console.log("Playback failed:", err);

    });

}

/* START MUSIC ON FIRST CLICK */

document.addEventListener("click", startMusic, { once:true });

/* =========================================================
   MOVING NO BUTTON
========================================================= */

const texts = [

    "Are you sure? 🥺",
    "Think again 💭",
    "Don’t do this 😭",
    "You’re literally my favorite person 💕",
    "Last chance princess 🌷"

];

let i = 0;

noBtn.addEventListener("mouseover", () => {

    const x = Math.random() * 250 - 125;
    const y = Math.random() * 250 - 125;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;

    message.innerText = texts[i];

    i = (i + 1) % texts.length;

});

/* =========================================================
   YES BUTTON → OPEN JOURNAL PAGE
========================================================= */

yesBtn.addEventListener("click", () => {

    /* HIDE MAIN PAGE */

    journal.style.display = "none";

    /* SHOW JOURNAL PAGE */

    journalPage.style.display = "block";

    /* HIDE VIDEO PAGE */

    videoPage.style.display = "none";

    /* RESET VIDEO */

    memoryVideo.pause();
    memoryVideo.currentTime = 0;

    /* SCROLL TOP */

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});

/* =========================================================
   BACK BUTTON → RETURN TO MAIN PAGE
========================================================= */

backBtn.addEventListener("click", () => {

    /* HIDE JOURNAL PAGE */

    journalPage.style.display = "none";

    /* SHOW MAIN PAGE */

    journal.style.display = "block";

    /* HIDE VIDEO PAGE */

    videoPage.style.display = "none";

    /* RESET VIDEO */

    memoryVideo.pause();
    memoryVideo.currentTime = 0;

    /* PLAY MUSIC AGAIN */

    music.play();

    /* SCROLL TOP */

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});

/* =========================================================
   NEXT PAGE BUTTON → OPEN VIDEO PAGE
========================================================= */

nextPageBtn.addEventListener("click", () => {

    /* HIDE JOURNAL PAGE */

    journalPage.style.display = "none";

    /* SHOW VIDEO PAGE */

    videoPage.style.display = "flex";

    /* SCROLL TOP */

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

    /* STOP MUSIC */

    music.pause();

    /* PLAY VIDEO */

    memoryVideo.play()
    .then(() => {

        console.log("Video started");

    })
    .catch((err) => {

        console.log("Video playback failed:", err);

    });

});

/* =========================================================
   VIDEO BACK BUTTON → RETURN TO JOURNAL
========================================================= */

videoBackBtn.addEventListener("click", () => {

    /* HIDE VIDEO PAGE */

    videoPage.style.display = "none";

    /* SHOW JOURNAL PAGE */

    journalPage.style.display = "block";

    /* STOP VIDEO */

    memoryVideo.pause();

    memoryVideo.currentTime = 0;

    /* RESUME MUSIC */

    music.play();

    /* SCROLL TOP */

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});

/* =========================================================
   VIDEO ENDED
========================================================= */

memoryVideo.addEventListener("ended", () => {

    /* STOP VIDEO */

    memoryVideo.pause();

    /* RESUME MUSIC */

    music.play();

});

/* =========================================================
   ESC KEY SUPPORT
========================================================= */

document.addEventListener("keydown", (e) => {

    if(e.key === "Escape"){

        /* IF VIDEO PAGE OPEN */

        if(videoPage.style.display === "flex"){

            videoPage.style.display = "none";

            journalPage.style.display = "block";

            memoryVideo.pause();

            memoryVideo.currentTime = 0;

            music.play();

        }

        /* IF JOURNAL PAGE OPEN */

        else if(journalPage.style.display === "block"){

            journalPage.style.display = "none";

            journal.style.display = "block";

        }

    }

});

/* =========================================================
   OPTIONAL CINEMATIC FADE EFFECTS
========================================================= */

function fadeIn(element){

    element.style.opacity = 0;

    let opacity = 0;

    const fade = setInterval(() => {

        opacity += 0.05;

        element.style.opacity = opacity;

        if(opacity >= 1){

            clearInterval(fade);

        }

    }, 30);

}

/* APPLY FADE */

yesBtn.addEventListener("click", () => {

    fadeIn(journalPage);

});

nextPageBtn.addEventListener("click", () => {

    fadeIn(videoPage);

});

/* =========================================================
   CONSOLE MESSAGE ❤️
========================================================= */

console.log("For Siya ❤️ — Website Loaded Successfully");