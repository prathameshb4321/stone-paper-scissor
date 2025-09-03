let userscore=0;
let compscore=0;
user = document.querySelector("#user-score");
comp = document.querySelector("#comp-score");

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const genCompChoice = () => {
         const options=["rock","paper","scissor"];
          // rock,paper,scissor
        const v=Math.floor(Math.random()*3);
        console.log("comp choice=",options[v]);
  return options[v];        
}

const drawGame= () => {
  console.log("Game was draw");
  msg.innerText="Game was draw wapas play";
  msg.style.backgroundColor="black";
}



const showWinner = (userwin,userchoice,compchoice) => {
  
  if(userwin){
        console.log("you win");
        msg.innerText = `You win   Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="red";
        userscore++;
        user.innerText=userscore;
  }
  else{
     console.log("you lose");
     msg.innerText = `You Lose  ${compchoice} beats Your ${userchoice}`;
      msg.style.backgroundColor="purple";
     compscore++;
     comp.innerText=compscore;
  }
  
}
const playGame = (userchoice) => {
            console.log("choice was clicked = ",userchoice);
            //Gernerate comp choice
          const compchoice=genCompChoice();
           let userwin = true;
          if(userchoice==compchoice){
            //drawgame    
            drawGame();
          }
          else{ 
            
            if(userchoice=='rock' ){
             //compchoice=paper,scissor
           userwin=compchoice==='paper'? false: true;
          }
          else if(userchoice=='paper'){
            //compchoice=rock,scissor
            userwin=compchoice==='rock'?true:false;
          }
          else{
            //compchoice=rock,paper
            userwin=compchoice==='rock'?false:true;
          }
            showWinner(userwin,userchoice,compchoice);
        }
      
         
}

choices.forEach((choice) => {
      
        choice.addEventListener("click",() => {
            const userchoice=choice.getAttribute("id"); 
           
            playGame(userchoice);
              

        });
});

