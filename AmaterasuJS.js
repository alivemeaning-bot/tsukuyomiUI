
function ShowAndHide(){
document.addEventListener('click',(e)=>{
    const btn=e.target.closest('[goal-card]');
    if(!btn)return;

    const target=document.getElementById(btn.getAttribute('goal-card'));
    if(target){
        target.classList.toggle('hide');
    }
})
}
ShowAndHide();