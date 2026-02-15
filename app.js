let turn = "X";
let btnArray = document.querySelectorAll(".gameBtn");
let result = document.getElementById("result") //result heading
let turnShow = document.getElementById("turn") //turn show heading
let restartBtn = document.getElementById("restart") //restart btn
let undoBtn = document.getElementById("undo") //undo btn
let modeBtnArr = document.querySelectorAll(".modeBtn")  //array of mode buttons
let lastUserSelectedBtn = ""  // to track what btn user clicked last 
let lastComptSelectedBtn = "" // to track what btn computer clicked last
let compPlay = true; // to track the playing mode (single/multi) , compPLay => singlePlay
let remainingBtns = []; // to track the remaining clickable btns
let winnerFound  = false; // to track the winner
let userShouldClick = true; // to track
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], 
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const handleRemainingBtns = () => {
   remainingBtns = []; //to fill the remaining clickable btns
  for (let btn of btnArray) {
    if (btn.disabled == false) {
      remainingBtns.push(btn);
    }
  }
}

btnArray.forEach((btn, idx) => {
  btn.id = idx; // assign ids to the btns
  btn.addEventListener("click", () => {
    if(userShouldClick){
    btn.disabled = true; //disable the clicked btn
    handleRemainingBtns()
    btn.innerText = turn;
    turn = turn == "X" ? "O" : "X";
    turnShow.innerText = `turn: ${turn}`
    lastUserSelectedBtn = btn;
    checkWinner();
    checkDraw(remainingBtns)
    if(compPlay && !winnerFound) {
         userShouldClick = false;
         setTimeout(computerTurn,1000)
    }
}
  });
});

const computerTurn = () => {
  handleRemainingBtns()
  let selectedBtn = remainingBtns[Math.floor(Math.random() * remainingBtns.length)];
  if (selectedBtn == undefined) return; // for last btn
  lastComptSelectedBtn = selectedBtn
  selectedBtn.disabled = true;
  selectedBtn.innerText = turn;
  turn = turn == "X" ? "O" : "X";
    turnShow.innerText = `turn: ${turn}`;
  checkWinner();
  checkDraw(remainingBtns);
  userShouldClick = true
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    if (
      btnArray[pattern[0]].innerText != "" &&
      btnArray[pattern[0]].innerText == btnArray[pattern[1]].innerText &&
      btnArray[pattern[1]].innerText == btnArray[pattern[2]].innerText
    ) {
      result.innerText = `winner is ${btnArray[pattern[0]].innerText}`
      winnerFound = true
      btnArray.forEach((btn)=>{
       btn.disabled = true
      })
      break;
    }
  }
};
// checkWinner();

const restart = () => {
btnArray.forEach((btn, idx) => {
 btn.innerText = "";
 btn.disabled = false;
 winnerFound = false;
 userShouldClick = true
 result.innerText = "";
 turn = "X"
 turnShow.innerText = `turn: ${turn}`;
});
}
restartBtn.addEventListener("click",restart)

const playerToPlayerFunc = (btn) => {
addActiveToModeBtns(btn);
restart();
compPlay = false;
}

const playerToCompFunc = (btn) => {
addActiveToModeBtns(btn);
restart();
compPlay = true;
}

const addActiveToModeBtns = (btn) => {
    modeBtnArr.forEach((modeBtn)=>{
    modeBtn.style.boxShadow = ""
    })
    btn.style.boxShadow = "0px 0px 10px red"
}

const undoFunc = () => {
    if(winnerFound) return
if(lastUserSelectedBtn != ""){
    lastUserSelectedBtn.disabled = false;
    lastUserSelectedBtn.innerText = "";
    remainingBtns.push(lastUserSelectedBtn)
}
if(lastComptSelectedBtn != "" && compPlay){
    lastComptSelectedBtn.disabled = false;
    lastComptSelectedBtn.innerText = "";
    remainingBtns.push(lastComptSelectedBtn)
    }
  turn = turn == "X" ? "O" : "X";
 turnShow.innerText = `turn: ${turn}`;
 result.innerText = "";
 winnerFound = false;
 lastComptSelectedBtn = null;
 lastComptSelectedBtn = null
 userShouldClick = true;
}
undoBtn.addEventListener("click",undoFunc)


const checkDraw = (returnedRemainingBtns) => {
if(returnedRemainingBtns.length==0 && !winnerFound){
    result.innerText = "Match Draw!";
    turnShow.innerText = ""
}
}


// abhi undo bug handle karna hai chatgpt for more detail 