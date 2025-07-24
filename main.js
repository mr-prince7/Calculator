const dispaly = document.querySelector(".display");

function appendToDisplay(input){
    dispaly.value += input;
}
function clearDisplay(){
    dispaly.value = "";
}
function calculate(){
    dispaly.value = eval(dispaly.value);
}
function clearLast() {
    dispaly.value = dispaly.value.toString().slice(0, -1);
}
function enableDark(){
    if(!document.body.classList.contains("light")){
        document.body.classList.add("light");
    }
    else{
        document.body.classList.remove("light");
    }
}
