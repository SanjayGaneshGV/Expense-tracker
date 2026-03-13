function val(id){

return Number(document.getElementById(id).value)||0;

}

function calculate(){

let income=val("income");

let expense=
val("rent")+
val("grocery")+
val("transport")+
val("bills")+
val("shopping")+
val("entertainment")+
val("education")+
val("others");

let saving=income-expense;

document.getElementById("expense").innerText=expense;

document.getElementById("saving").innerText=saving;

let percent=(saving/income)*100;

if(percent<0)percent=0;

document.getElementById("bar").style.width=percent+"%";

suggest(income,saving);

}

function suggest(income,saving){

let msg="";

if(saving<=0)

msg="You are overspending. Reduce optional expenses.";

else if(saving<income*0.2)

msg="Try saving at least 20% of your income.";

else if(saving<income*0.4)

msg="Good saving habit. Maintain it.";

else

msg="Excellent saving. Consider investing.";

document.getElementById("suggestion").innerText=msg;

}

function saveRecord(){

let income=document.getElementById("income").value;

let expense=document.getElementById("expense").innerText;

let saving=document.getElementById("saving").innerText;

let records=JSON.parse(localStorage.getItem("records"))||[];

records.push({income,expense,saving});

localStorage.setItem("records",JSON.stringify(records));

load();

}

function load(){

let records=JSON.parse(localStorage.getItem("records"))||[];

let table=document.getElementById("tableBody");

table.innerHTML="";

records.forEach((r,i)=>{

table.innerHTML+=`

<tr>

<td>${r.income}</td>

<td>${r.expense}</td>

<td>${r.saving}</td>

<td>

<button class="delete-btn" onclick="deleteRecord(${i})">

Delete

</button>

</td>

</tr>

`;

});

}

function deleteRecord(i){

let records=JSON.parse(localStorage.getItem("records"));

records.splice(i,1);

localStorage.setItem("records",JSON.stringify(records));

load();

}

function clearHistory(){

localStorage.removeItem("records");

load();

}

function toggleTheme(){

document.body.classList.toggle("dark");

}

load();