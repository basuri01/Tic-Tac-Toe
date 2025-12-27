;let boxes= document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn0= true; 
let count=0;
const winningPatterns= [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
 
const resetGame=()=>{
    turn0= true;
    count=0;
    enableboxes();
    msgContainer.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turn0){
            //player0
            box.innerText="0";
            box.classList.add("O");
            turn0= false;   
        }
        else{
            //playerX
            box.innerText="X";
            box.classList.add("X");
            turn0= true;
        }
        box.disabled=true;
        count++;
        checkWinner();
        checkDraw();
    });
});

const disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

const enableboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

const showWinner= (winner)=>{
    msg.innerText=`Congratulations, the winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableboxes();
}


const showDraw= ()=>{
     msg.innerText=`This is a draw`;
    msgContainer.classList.remove("hide");
    disableboxes();
}

const checkWinner= () =>{
    for(let patterns of winningPatterns){
        let pos1= boxes[patterns[0]].innerText;
        let pos2= boxes[patterns[1]].innerText;
        let pos3= boxes[patterns[2]].innerText;
    
        if(pos1!=""&& pos2!="" && pos3!=""){
            if(pos1===pos2 &&  pos2===pos3){
                showWinner(pos1);
                return true; //there is a winner
            };
        };
    };
    return false; //no winner

};

const isWinner= checkWinner();

const checkDraw= ()=>{
    if( isWinner===false && count===9){
        showDraw();
    }
}

newBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);