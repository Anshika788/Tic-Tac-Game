let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newGamebtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; // playerX , playerO

const winPtterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

// unified reset logic is handled by `resetgame` below

boxes.forEach((box) => {
    box.addEventListener("click", () =>{
        console.log("box was clicked");
        if(turnO){
            box.innerText = "O";
            turnO = false;
        }
        else{
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
    });
});

const disableboxes = () => {
    for ( let box of boxes){
        box.disabled = true;
    }       
};
const enableboxes = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
    });
};


const showWinner = (winner) => {
    if (msg) msg.innerText = `Player ${winner} has won the game!`;
    if (msgContainer) msgContainer.classList.remove("hide");
    disableboxes();
};


const checkWinner = () => {
    let winnerFound = false;
    for ( let pattern of winPtterns){
        // console.log(boxes[pattern[0]].innerText
        //     ,boxes[ pattern[1]].innerText,
        //     boxes[ pattern[2]].innerText);

     let pos1val = boxes[pattern[0]].innerText;
     let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;

    if(pos1val != "" && pos2val != "" && pos3val != ""){
        if(pos1val === pos2val && pos2val === pos3val){
            console.log("winner", pos1val);
            showWinner(pos1val);
            winnerFound = true;
            break;
        }
    }

    }

    if (!winnerFound) {
        const allFilled = Array.from(boxes).every(b => b.innerText !== "");
        if (allFilled) {
            if (msg) msg.innerText = `It's a draw!`;
            if (msgContainer) msgContainer.classList.remove("hide");
            disableboxes();
        }
    }
};
const resetgame = () => {
    turnO = true;
    enableboxes();
    if (msgContainer) msgContainer.classList.add("hide");
};

if (newGamebtn) newGamebtn.addEventListener("click", resetgame);
if (resetbtn) resetbtn.addEventListener("click", resetgame);

