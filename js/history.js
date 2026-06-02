const historyData=
JSON.parse(
localStorage.getItem("history")
)||[];

const body=
document.getElementById(
"historyBody"
);

historyData.forEach(item=>{

body.innerHTML+=`

<tr>

<td>${item.nama}</td>

<td>${item.tanggal}</td>

<td>${item.benar}</td>

<td>${item.salah}</td>

<td>${item.kosong}</td>

<td>${item.nilai}</td>

</tr>

`;

});