let current=0;
let answers=new Array(questions.length).fill(null);

const quiz=document.getElementById("quiz");

function loadQuestion(){

let q=questions[current];

let html=`
<div class="question">
${current+1}. ${q.question}
</div>
`;

q.options.forEach((opt,index)=>{

html += `
<label class="option">
<input
type="radio"
name="answer"
value="${index}"
${answers[current]==index?'checked':''}
>

<span class="option-letter">
${String.fromCharCode(65+index)}.
</span>

<span class="option-text">
${opt}
</span>

</label>
`;
});

quiz.innerHTML=html;

document.querySelectorAll(
'input[name="answer"]'
).forEach(radio=>{

radio.addEventListener("change",e=>{
answers[current]=parseInt(e.target.value);
});

});

}

function nextQuestion(){

if(current<questions.length-1){
current++;
loadQuestion();
}

}

function prevQuestion(){

if(current>0){
current--;
loadQuestion();
}

}

function finishQuiz(){

localStorage.setItem(
"userAnswers",
JSON.stringify(answers)
);

window.location="result.html";
}

loadQuestion();

let time=1800;

let timer=setInterval(()=>{

let m=Math.floor(time/60);
let s=time%60;

document.getElementById(
'timer'
).innerText=
`${m}:${s<10?'0':''}${s}`;

time--;

if(time<0){

clearInterval(timer);

finishQuiz();

}

},1000);