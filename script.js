let quiz=[
{
question:"Who fell first?",
answers:["Me","You","Both","Destiny 😌"],
correct:0
},
{
question:"Our favorite activity?",
answers:["Talking","Fighting","Dance","Sleep calls"],
correct:0
},
{
question:"Who loves more?",
answers:["Me","You","Equal"],
correct:2
}
];

let current=0;
let score=0;

function startQuiz(){
document.getElementById("startScreen")
.style.display="none";

document.getElementById("quizBox")
.style.display="block";

document.getElementById("bgMusic").play();

loadQuestion();
}

function loadQuestion(){

document.getElementById("result").innerText="";

let q=quiz[current];

document.getElementById("progress")
.innerText=
"Question "+(current+1)+"/"+quiz.length;

document.getElementById("question")
.innerText=q.question;

let ansDiv=document.getElementById("answers");
ansDiv.innerHTML="";

q.answers.forEach((ans,i)=>{
let btn=document.createElement("button");
btn.innerText=ans;

btn.onclick=()=>checkAnswer(i);

ansDiv.appendChild(btn);
});
}

function checkAnswer(i){

if(i===quiz[current].correct){
score++;
document.getElementById("result")
.innerText="Paiyan pudichutan ❤️";
}
else{
document.getElementById("result")
.innerText="Wrong 😏 Paathiya 🥺 Avlo thaan la?!";
}
}

function nextQuestion(){

current++;

if(current<quiz.length){
loadQuestion();
}
else{
showFinal();
}
}

function showFinal(){

document.body.innerHTML=

"<div class='container'>"+
"<h1>You scored "+score+
"/"+quiz.length+"</h1>"+
"<h2>You still win my heart ❤️</h2>"+
"<img src='final.jpg'>"+
"<p>I don't need perfect moments. I need you❤️ </p>"+
"</div>";

confetti();
}

function confetti(){

for(let i=0;i<100;i++){
let div=document.createElement("div");
div.innerHTML="❤️";
div.style.position="fixed";
div.style.left=Math.random()*100+"%";
div.style.top="-20px";
div.style.fontSize="20px";

document.body.appendChild(div);

let fall=setInterval(()=>{
div.style.top=
(div.offsetTop+5)+"px";
},20);

setTimeout(()=>{
clearInterval(fall);
div.remove();
},3000);
}
}