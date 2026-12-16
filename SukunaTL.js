function getTime(){
var time=new Date();

var year=time.getFullYear();
var month=time.getMonth()+1;
var day=time.getDate();

var hour=time.getHours();
var minute=time.getMinutes();
var second=time.getSeconds();

var parts={
    year:year,
    month:month,
    day:day,
    hour:hour,
    minute:minute,
    second:second,}
for(var id in parts){
var el=document.getElementById(id);
if(el){
    el.textContent=parts[id];
}}

}
document.addEventListener("DOMContentLoaded", function () {
    getTime();
    setInterval(getTime, 1000);
});