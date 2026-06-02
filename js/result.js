const answers=
JSON.parse(
localStorage.getItem("userAnswers")
);

let benar=0;
let salah=0;
let kosong=0;

questions.forEach((q,i)=>{

if(answers[i]===null){

kosong++;

}else if(
answers[i]===q.answer
){

benar++;

}else{

salah++;

}

});

let nilai=
Math.round(
(benar/questions.length)*100
);

document.getElementById(
"hasil"
).innerHTML=`

<p class="result">
Nama :
${localStorage.getItem("peserta")}
</p>

<p class="result">
Benar : ${benar}
</p>

<p class="result">
Salah : ${salah}
</p>

<p class="result">
Tidak Dijawab : ${kosong}
</p>

<p class="result">
Nilai : ${nilai}
</p>

`;

let history=
JSON.parse(
localStorage.getItem("history")
)||[];

history.push({

nama:
localStorage.getItem("peserta"),

tanggal:
new Date().toLocaleString(),

benar,
salah,
kosong,
nilai

});

localStorage.setItem(
"history",
JSON.stringify(history)
);