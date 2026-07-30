/* ===========================
   Happy Girlfriend Day
=========================== */

// Floating Hearts
const hearts = document.getElementById("hearts");

function createHeart() {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (4 + Math.random() * 5) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 300);

/* ===========================
   Relationship Timer
=========================== */

const startDate = new Date("2021-04-03T21:40:00");

function updateTimer(){

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff/(1000*60*60*24));

    const hours = Math.floor(
        (diff%(1000*60*60*24))/(1000*60*60)
    );

    const minutes = Math.floor(
        (diff%(1000*60*60))/(1000*60)
    );

    document.getElementById("timer").innerHTML =
        `${days} Days<br>${hours} Hours ${minutes} Minutes ❤️`;

}

updateTimer();

setInterval(updateTimer,60000);

/* ===========================
   Typewriter
=========================== */

const letter = `Dear Love ❤️

Happy Girlfriend Day!

Every day with you is my favorite day.

Thank you for always making me smile.

Every memory with you is precious.

No matter where life takes us,

I will always choose you.

I Love You Forever PITU ❤️`;

const loveText = document.getElementById("loveText");

let index = 0;

function typeWriter(){

    if(index < letter.length){

        loveText.innerHTML += letter.charAt(index);

        index++;

        setTimeout(typeWriter,40);

    }

}

/* ===========================
   Open Letter
=========================== */

document.getElementById("openLetter").addEventListener("click", function () {

    document.querySelector(".hero").style.display = "none";

    const letter = document.getElementById("letter");
    letter.classList.add("show");

    if(index === 0){
        typeWriter();
    }

});

/* ===========================
   Continue Button
=========================== */

document.querySelector(".nextBtn").addEventListener("click",function(){

document.querySelector(".gallery").style.display = "block";
document.querySelector(".slideshow").style.display = "block";
document.querySelector(".timeline").style.display = "block";
document.querySelector(".counter").style.display = "block";
document.querySelector(".surprise").style.display = "block";

    document.querySelector(".gallery").scrollIntoView({
        behavior:"smooth"
    });

});

/* ===========================
   Music
=========================== */

const music=document.getElementById("music");
const musicBtn=document.getElementById("musicBtn");

let playing=false;

musicBtn.onclick=function(){

    if(!playing){

        music.play();

        musicBtn.innerHTML="⏸";

        playing=true;

    }

    else{

        music.pause();

        musicBtn.innerHTML="🎵";

        playing=false;

    }

}

/* ===========================
   Surprise
=========================== */

document.getElementById("surpriseBtn").onclick=function(){

    document.getElementById("gift").classList.add("open");

    document.getElementById("hiddenMessage").style.display="block";

    fireworks();

}

/* ===========================
   Fireworks
=========================== */

function fireworks(){

    for(let i=0;i<120;i++){

        let p=document.createElement("div");

        p.style.position="fixed";
        p.style.left="50%";
        p.style.top="50%";
        p.style.width="8px";
        p.style.height="8px";
        p.style.borderRadius="50%";

        p.style.background=
        `hsl(${Math.random()*360},100%,60%)`;

        p.style.zIndex="9999";

        document.body.appendChild(p);

        const angle=Math.random()*Math.PI*2;

        const distance=150+Math.random()*200;

        p.animate([

            {
                transform:"translate(0,0)",
                opacity:1
            },

            {
                transform:
                `translate(${Math.cos(angle)*distance}px,
                ${Math.sin(angle)*distance}px)`,

                opacity:0
            }

        ],{

            duration:1500,
            easing:"ease-out"

        });

        setTimeout(()=>{
            p.remove();
        },1500);

    }

}
/* ===========================
   Falling Rose Petals
=========================== */

const petals = document.getElementById("petals");

function createPetal(){

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.innerHTML = "🌹";

    petal.style.left = Math.random()*100 + "vw";

    petal.style.fontSize =
        (18 + Math.random()*18) + "px";

    petal.style.animationDuration =
        (6 + Math.random()*6) + "s";

    petals.appendChild(petal);

    setTimeout(()=>{
        petal.remove();
    },12000);

}

setInterval(createPetal,700);
/* ===========================
   Slideshow
=========================== */

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide(index){

    slides.forEach(slide=>{
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");

}

setInterval(()=>{

    currentSlide++;

    if(currentSlide>=slides.length){
        currentSlide=0;
    }

    showSlide(currentSlide);

},3000);
document.getElementById("startJourney").onclick = function(){

    document.getElementById("welcome").style.display = "none";

}