const startDate = new Date(2024,4,7)

function atualizarContador(){

const now = new Date()

let years = now.getFullYear() - startDate.getFullYear()
let months = now.getMonth() - startDate.getMonth()
let days = now.getDate() - startDate.getDate()

let hours = now.getHours()
let minutes = now.getMinutes()

if(days < 0){

months--
const lastMonth = new Date(now.getFullYear(),now.getMonth(),0)
days += lastMonth.getDate()

}

if(months < 0){

years--
months += 12

}

document.getElementById("contador").innerHTML = `

<div class="timeBox">
<span>${years}</span>
<p>Anos</p>
</div>

<div class="timeBox">
<span>${months}</span>
<p>Meses</p>
</div>

<div class="timeBox">
<span>${days}</span>
<p>Dias</p>
</div>

<div class="timeBox">
<span>${hours}</span>
<p>Horas</p>
</div>

<div class="timeBox">
<span>${minutes}</span>
<p>Min</p>
</div>

`

}

atualizarContador()

setInterval(atualizarContador,60000)