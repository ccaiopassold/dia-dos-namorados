/* ===================================
   TEXTO INICIAL
=================================== */

const introText =
"Para a pessoa que mudou a minha vida 💖";

let introIndex = 0;

function typeWriterIntro(){

    if(introIndex < introText.length){

        document
        .getElementById("typing")
        .innerHTML += introText.charAt(introIndex);

        introIndex++;

        setTimeout(
            typeWriterIntro,
            70
        );

    }

}

typeWriterIntro();

/* ===================================
   ABRIR SITE
=================================== */

const startBtn =
document.getElementById("startBtn");

startBtn.addEventListener("click",()=>{

    const fade =
    document.getElementById("fade");

    fade.classList.add("active");

    setTimeout(()=>{

        document
        .getElementById("intro")
        .style.display = "none";

        document
        .getElementById("content")
        .style.display = "block";

        fade.classList.remove("active");

    },1000);

});

/* ===================================
   CONTADOR
=================================== */

const startDate =
new Date("2025-11-07T22:17:00");

function updateCounter(){

    const now = new Date();

    const diff = now - startDate;

    const days =
    Math.floor(
        diff /
        (1000 * 60 * 60 * 24)
    );

    const hours =
    Math.floor(
        (diff / (1000 * 60 * 60))
        % 24
    );

    const minutes =
    Math.floor(
        (diff / (1000 * 60))
        % 60
    );

    const seconds =
    Math.floor(
        (diff / 1000)
        % 60
    );

    document
    .getElementById("days")
    .textContent =
    Math.max(0,days);

    document
    .getElementById("hours")
    .textContent =
    Math.max(0,hours);

    document
    .getElementById("minutes")
    .textContent =
    Math.max(0,minutes);

    document
    .getElementById("seconds")
    .textContent =
    Math.max(0,seconds);

}

updateCounter();

setInterval(
    updateCounter,
    1000
);

/* ===================================
   ANIMAÇÃO DOS NÚMEROS
=================================== */

setInterval(()=>{

    document
    .querySelectorAll(
        ".counter-box span"
    )
    .forEach(number=>{

        number.style.transform =
        "scale(1.08)";

        setTimeout(()=>{

            number.style.transform =
            "scale(1)";

        },250);

    });

},1000);

/* ===================================
   FADE NAS FOTOS
=================================== */

document
.querySelectorAll(".photo")
.forEach((photo,index)=>{

    photo.style.animationDelay =
    `${index * 0.08}s`;

});

/* ===================================
   LIGHTBOX
=================================== */

const photos =
document.querySelectorAll(
    ".photo img"
);

const lightbox =
document.getElementById(
    "lightbox"
);

const lightboxImg =
document.getElementById(
    "lightboxImg"
);

photos.forEach(photo=>{

    photo.addEventListener(
        "click",
        ()=>{

            lightbox.style.display =
            "flex";

            lightboxImg.src =
            photo.src;

        }
    );

});

lightbox.addEventListener(
    "click",
    ()=>{

        lightbox.style.display =
        "none";

    }
);

/* ===================================
   CORAÇÕES SUBINDO
=================================== */

function createHeart(){

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "💖";

    heart.style.left =
    Math.random() * 100 + "%";

    heart.style.animationDuration =
    (8 + Math.random() * 8)
    + "s";

    document
    .querySelector(".hearts")
    .appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },16000);

}

setInterval(
    createHeart,
    2500
);

/* ===================================
   ANIMAÇÃO AO ROLAR
=================================== */

const observer =
new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity =
            "1";

            entry.target.style.transform =
            "translateY(0)";

        }

    });

},

{
    threshold:0.15
}

);

document
.querySelectorAll(
".love-text, .letter"
)
.forEach(el=>{

    el.style.opacity = "0";

    el.style.transform =
    "translateY(30px)";

    el.style.transition =
    ".8s ease";

    observer.observe(el);

});

/* ===================================
   FADE ENTRE PÁGINAS
=================================== */

document
.querySelectorAll("a")
.forEach(link=>{

    link.addEventListener(
        "click",
        (e)=>{

            const href =
            link.getAttribute("href");

            if(
                href &&
                !href.startsWith("http")
            ){

                e.preventDefault();

                const fade =
                document
                .getElementById("fade");

                fade.classList.add(
                    "active"
                );

                setTimeout(()=>{

                    window.location.href =
                    href;

                },800);

            }

        }
    );

});