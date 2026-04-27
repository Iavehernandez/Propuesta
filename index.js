const botonNo = document.querySelector( ".no");
const gif = document.getElementById("gif");

let clickCount = 0;

botonNo.addEventListener ("click", () => {

    clickCount ++;

    const botonSi = document.querySelector(".si");

    botonSi.style.transform = `scale(${1 + clickCount * 0.2})`;

    botonNo.style.transform = `scale(${1 - clickCount * 0.1})`;

    if (clickCount === 1){
        botonNo.textContent = "¿Estas segura? 😳";
        gif.src= "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExcWl0a2EycnR3eGFlMndzOWZmY216MGtzamRwaHBzem5wZTl0bGl2eiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/wr7oA0rSjnWuiLJOY5/giphy.gif";
       
    }
    else if (clickCount === 2){
        botonNo.textContent = "Me vas a romper el corazon 😔"
        gif.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYjh1dDFvYm56aDhlcGh2bm5sdzQ0cGR2ajZ0aXg1aG9ucHRvNzV0biZlcD12MV9naWZzX3NlYXJjaCZjdD1n/b7hGTsG9or8uCP838h/giphy.gif"
   
    }

    else if (clickCount === 3){
        botonNo.textContent = "Por que no ? 😭";
        gif.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdmxsczg0b2d1cnp0NmJkdWM1M245c256N2FqNDFkazliM2lncTNqaSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/4V3RuU0zSq1SC8Hh4x/giphy.gif";
        
    }

    else if (clickCount === 4){
         botonNo.textContent = "Última oportunidad"
         gif.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdmxsczg0b2d1cnp0NmJkdWM1M245c256N2FqNDFkazliM2lncTNqaSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/jFgZGu2ShCwhkmeoY8/giphy.gif";
    }

    

    if (clickCount >= 4){
        botonNo.addEventListener("mouseover", moverBoton);
    }
});

const moverBoton  = () => {
    const maxX = window.innerWidth - botonNo.offsetWidth;
    const maxY = window.innerHeight - botonNo.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    botonNo.style.position = "absolute";
    botonNo.style.left = randomX + "px";
    botonNo.style.top = randomY + "px";
}

const botonSi = document.querySelector(".si");
const titulo = document.getElementById("titulo");

botonSi.addEventListener ("click", () => {

    titulo.style.opacity = "0";
    setTimeout(() => {
        titulo.textContent =   "Sabia que dirías que si 😍 ";
        const texto =  document.createElement("p");
        texto.innerHTML = "Te amo "
     
        titulo.style.opacity = "1";
    }, 500)
 
    lanzarCorazones ();
})

const lanzarCorazones = () =>{
    setInterval(() => {
        const corazon = document.createElement("div");
        corazon.innerHTML ="❤️";

        corazon.style.position = "fixed";
        corazon.style.left = Math.random() * window.innerWidth + "px";
        corazon.style.top = "-20px";
        corazon.style.fontSize = (Math.random() * 20 + 20 ) + "px";
        corazon.style.animation = "caer 3s linear";

        document.body.appendChild(corazon);

        setTimeout(() => {
            corazon.remove();
        }, 3000);
    }, 200)
}




const player = document.getElementById("playerContainer");

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const progress = document.getElementById("progress");
const current = document.getElementById("current");
const duration = document.getElementById("duration");

botonSi.addEventListener("click", () => {
    gif.style.display = "none"; // ❌ quita gif
    player.classList.remove("hidden"); // ✅ muestra player

    audio.currentTime = 46; // 🔥 empieza en segundo 47
    audio.play();
});

const iconPlay = document.getElementById("iconPlay");

playBtn.addEventListener("click", () => {
    if(audio.paused){
        audio.play();
        playBtn.innerHTML = '<ion-icon name="pause"></ion-icon>';
    } else {
        audio.pause();
        playBtn.innerHTML = '<ion-icon name="play"></ion-icon>';
    }
});

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
    progress.value = (audio.currentTime / audio.duration) * 100;
    current.textContent = formatTime(audio.currentTime);
});

progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

function formatTime(time){
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60).toString().padStart(2,"0");
    return `${min}:${sec}`;
}
const OFFSET = 47;
const letraData = [

    { tiempo: 0, texto: "Where are you?" },
    { tiempo: 4, texto: "Love, love, love..." },

    { tiempo: 47, texto: "This sun don't shine when I'm alone" },
    { tiempo: 52, texto: "I lose my mind and I lose control" },
    { tiempo: 57, texto: "I see your eyes look through my soul" },
    { tiempo: 62, texto: "Don't be surprised, this all I know" },

    { tiempo: 67, texto: "I felt the highs and they feel like you" },
    { tiempo: 72, texto: "A love like mine is too good to be true" },
    { tiempo: 77, texto: "You too divine to just be mine" },
    { tiempo: 82, texto: "You remind me of the color blue " },

    { tiempo: 87, texto: "Girl, I'm so in love with you" },

    // 🔥 SEGUNDA PARTE (SIN SALTOS)
    { tiempo: 92, texto: "Baby, you were everything I ever wanted" },
    { tiempo: 97, texto: "Bought a wedding ring, it's in my pocket" },
    { tiempo: 102, texto: "Planned to ask the other day..." },

    { tiempo: 107, texto: "Remember when you went away to college?" },
    { tiempo: 112, texto: "Hours on the phone, we ended up talking" },

    { tiempo: 117, texto: "You was there before the fancy cars" },
    { tiempo: 122, texto: "When I was just a starving artist" },

    { tiempo: 127, texto: "Take your time, my baby " },

    { tiempo: 132, texto: "You bring me sunshine " },
    { tiempo: 137, texto: "I found an angel so divine " }
];
const contenedorLetra = document.getElementById("letra");

// render inicial
contenedorLetra.innerHTML = letraData.map((l, i) =>
    `<p id="linea-${i}">${l.texto}</p>`
).join("");

let lineaActiva = -1;

audio.addEventListener("timeupdate", () => {
   
    const t = Math.max(0, audio.currentTime - OFFSET);

    letraData.forEach((l, i) => {
        const el = document.getElementById(`linea-${i}`);

        if(
            t >= l.tiempo &&
            (i === letraData.length - 1 || t < letraData[i+1].tiempo)
        ){
            el.classList.add("activa");

            // 🔥 SOLO SCROLL CUANDO CAMBIA
            if(lineaActiva !== i){
                lineaActiva = i;

                el.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

        } else {
            el.classList.remove("activa");
        }
    });
}); 