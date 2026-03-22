let userScore =0;
let compScore =0;
const choices=document.querySelectorAll(".choice");

const playGame=(userChoice)=>{
    console.log("user choice", us)
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        console.log("choice was clicked",userChoice);
    });
});