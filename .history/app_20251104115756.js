let userScore =0;
let compScore =0;
const choices=document.querySelectorAll(".choice");

const getCompChoice =()=>{
    const options =["rock", "paper", "scissors"];
    const randIdx =Math.floor(Math.random()*3);
    return options[randIdx];
};

const drawGame=()=>{
    console.log("Game is draw");
}

const showWinner =(userWin)=>{
    if(userWin){
        console.log("you win");
    }else{
        console.log("you lose");
    }
}

const playGame=(userChoice)=>{
    console.log("user choice", userChoice);
    const compChoice = genCompchoice();
    console.log("comp choice =", compChoice);
    
    if(userChoice===compChoice){
        drawGame();
    }
    else{
        let userWin =true;
        if(userChoice === "rock"){
            userWin=compChoice==="paper"? false:true;
        } else if (userChoice ==="paper"){
            userWin=compChoice==="scissors"? false:true;
        }else{
            userWin = compChoice==="rock"? false:true;
        }
        showWinner(userWin);
    }
};

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        console.log("choice was clicked",userChoice);
        playGame(userChoice);
    });
}); 