let body=document.body;
let btn=document.getElementById("toggle")

function updateView(){
    if(body.classList.contains("night")){
        btn.textContent="🌕"
    } else{
        btn.textContent="☀️"
    }
}
btn.addEventListener("click", ()=>{
    body.classList.toggle("night");
    updateView();
})
updateView();

