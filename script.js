let currentPlayer = "X";
let board = ["","","","","","","","",""];
let gameOver = false;

const statusText = document.getElementById("status");

function makeMove(cell,index){

    if(board[index] !== "" || gameOver){
        return;
    }

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    const winningPattern = checkWinner();

    if(winningPattern){

        statusText.textContent = `Player ${currentPlayer} Wins!`;

        const cells = document.querySelectorAll(".cell");

        winningPattern.forEach(index=>{
            cells[index].classList.add("winner");
        });

        gameOver = true;
        return;
    }

    if(!board.includes("")){
        statusText.textContent = "It's a Draw!";
        gameOver = true;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner(){

    const patterns = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];

    for(let pattern of patterns){

        const [a,b,c] = pattern;

        if(
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ){
            return pattern;
        }
    }

    return null;
}

function resetGame(){

    board = ["","","","","","","","",""];
    currentPlayer = "X";
    gameOver = false;

    document.querySelectorAll(".cell").forEach(cell=>{
        cell.textContent = "";
        cell.classList.remove("winner");
    });

    statusText.textContent = "Player X's Turn";
}