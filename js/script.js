const stars=document.getElementById("stars");

for(let i=0;i<250;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"%";

star.style.top=Math.random()*100+"%";

star.style.animationDelay=Math.random()*3+"s";

star.style.opacity=Math.random();

stars.appendChild(star);

}
const shooting=document.getElementById("shooting-stars");

function createMeteor(){

const meteor=document.createElement("div");

meteor.className="meteor";

meteor.style.left=Math.random()*100+"vw";

meteor.style.top=Math.random()*40+"vh";

meteor.style.animationDuration=(Math.random()*2+2)+"s";

shooting.appendChild(meteor);

setTimeout(()=>{

meteor.remove();

},4000);

}

setInterval(createMeteor,2500);
const particles=document.getElementById("particles");

for(let i=0;i<60;i++){

const p=document.createElement("div");

p.className="particle";

p.style.left=Math.random()*100+"vw";

p.style.top=Math.random()*100+"vh";

p.style.animationDuration=(Math.random()*15+12)+"s";

p.style.animationDelay=Math.random()*12+"s";

particles.appendChild(p);

}
const button=document.getElementById("openLetter");

const overlay=document.querySelector(".overlay");

const envelope=document.getElementById("envelopeScene");

button.onclick = () => {

    overlay.style.opacity = "0";
    overlay.style.pointerEvents = "none";

    setTimeout(() => {
        envelope.classList.add("active");
    }, 1000);

    setTimeout(() => {
        envelope.classList.add("expand");
    }, 1800);
    setTimeout(()=>{

    typeText(title,titleText,150,()=>{

        typeText(letter,message,100,()=>{

            finishBtn.style.display="block";

            setTimeout(()=>{

                finishBtn.classList.add("show");

            },100);

        });

    });

},4200);
};


const title = document.getElementById("title");
const letter = document.getElementById("letterText");
const finishBtn = document.getElementById("finishBtn");

const titleText = "Дорогая Умидочка,";

const message = `После твоего сообщения о том, что пишу ли я тебе записку, я начал думать, что бы мне написать, но всё равно не смог ничего придумать. Я подумал, что мы не так уж близки, чтобы я смог написать про какие-то воспоминания и т. д. В конце концов решил просто подарить сникерс, но, к сожалению, не успел его дать (он растаял), и мы с Абдулазизхоном его съели 😁.

Но после того, как я прочитал твою записку, я так сожалел о том, что не написал свою, и понял, что есть много о чём я мог бы тебе написать. Оказывается, проблема была в том, что я не умею писать записки. И поверь, это моё первое письмо, которое я кому либо писал.

Я хочу начать с того, что ты единственная по настоящему весёлая и очень позитивная девушка, но одновременно ещё и очень воспитанная, которую я встречал. Потому что иногда люди бывают позитивными, но невоспитанными, или наоборот. И да, ты была права жаль, что мы начали общаться так поздно только со второго курса. Но я очень рад, что встретил такую весёлую девушку, при виде которой у меня поднимается настроение.

Я никогда не забуду наши поездки, беседы, как мы все вместе ели мороженое, ну и, конечно, никогда не забуду, как меня избили две девочки в купе подушками 😁. Думаю, что эти два года были самыми приятными и незабываемыми годами. Я всегда буду вспоминать их с теплом. Я очень рад, что ты часть этих воспоминаний.

Я желаю тебе всего самого лучшего, чтобы ты добилась своих целей, была счастлива и здорова. Я знаю, что ты собираешься поступить на дипломатию, и уверен, что у тебя всё получится. Желаю тебе получить отличное образование и построить такую карьеру, о которой ты даже не мечтала. Но самое главное я желаю тебе оставаться такой же позитивной, как и сейчас.

Я всегда говорил, что не буду скучать и что удалю все видео. Но говорил я так потому, что не хотел признаваться самому себе, что буду скучать. И теперь уверен, что буду скучать и по тебе, и по лицею. А видео и фотографии я не удалил, потому что ты дала мне понять, что они помогают вспоминать тёплые моменты жизни. Я сохранил их в отдельной папке.

И знай, что ты можешь писать или звонить мне в любое время, если нужна поддержка, совет или просто захочется пообщаться, по любой причине. Я буду только рад видеть сообщения от тебя и не хотел бы, чтобы наше общение закончилось здесь. И надеюсь, ты тоже не будешь против, если я иногда буду писать.

Спасибо тебе за эти два года. Я буду скучать по тому, как играл на твоих нервах 😊.

Абдулазиз
`;

function typeText(element, text, speed, callback) {

    let i = 0;

    function typing() {

        if (i >= text.length) {

            if (callback) callback();
            return;

        }

        const char = text.charAt(i);
        element.innerHTML += char;

        i++;

        let delay = speed + Math.random() * 25;

        switch (char) {

            case ".":
                delay += 650;
                break;

            case ",":
                delay += 250;
                break;

            case "!":
            case "?":
                delay += 800;
                break;

            case ":":
                delay += 450;
                break;

            case ";":
                delay += 400;
                break;

            case "\n":
                delay += 1000;
                break;
        }

        setTimeout(typing, delay);

    }

    typing();

}
const finalScreen=document.getElementById("finalScreen");
const finalText=document.getElementById("finalText");

const ending=`И можешь быть уверена, что эта записка написана без помощи ИИ. После твоей записки у меня появилось много слов, которые я должен был написать ещё тогда.
`;

finishBtn.onclick=()=>{

    finalScreen.classList.add("show");

    finalText.innerHTML="";

    typeText(finalText,ending,100);

};
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

button.addEventListener("click", () => {

    music.play();

    playing = true;

    musicBtn.innerHTML = "🎵";

});

musicBtn.onclick = () => {

    if (playing) {

        music.pause();

        playing = false;

        musicBtn.innerHTML = "🔇";

    } else {

        music.play();

        playing = true;

        musicBtn.innerHTML = "🎵";

    }

};
window.onload = () => {
    music.play();
};