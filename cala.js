let screen = document.querySelector(".screen");

function display(num) {
    screen.value += num;
};

function getroot(){ 
   document.querySelector(".screen").value +="√";

};

function equal() {
    
    if(screen.value.includes("√")) {
        let num =screen.value.replace("√","");
        screen.value = Math.sqrt(Number(num));
    }
    else{
        screen.value = eval(screen.value);
    }
};



function delet(){
    screen.value = screen.value.slice(0,-1);
};

