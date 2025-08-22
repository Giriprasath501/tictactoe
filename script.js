const player = function(name,marker){
    return {
        name,
        marker
    }

}

const gameboard = (() => {
    let board = Array.from(document.querySelectorAll(".tictac div"));

    function getboard(){
        return board;
    }
    function pushmarker(index,marker){
        let cell = board[index];
        if (cell.textContent === ""){
            cell.textContent = marker;
            return true;
        }
        else{
            return false;
        }
    }
    function reset(){
        board.forEach(cell =>{
            cell.textContent = "";
        })
    }
    return {getboard,pushmarker,reset}
})();
const gamdcontrol = (() => {
    let player1, player2;
    let currentplayer = player1;
    let gameover = false;
    let startgame = false;
    

    const winPatterns = [ 
        [0, 1, 2], [3, 4, 5], [6, 7, 8], 
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6] ];

    function checkwinner(board){
        return winPatterns.some(pattern => 
            pattern.every(i => board[i].textContent === currentplayer.marker)
        );
    }

    const playzone = (index) => {
        const disp = document.querySelector(".display");
        if (gameover) {
            disp.textContent = "Game already over, restart to play again.";
            disp.style.color = "red";
            return;
        }
        if (!startgame) {
            disp.textContent = "Click Start to begin!";
            disp.style.color = "red";
            return;
        }

        if (gameboard.pushmarker(index,currentplayer.marker) === false) {
            disp.textContent = "Already exist";
            disp.style.color = "red";
            return;
        }
        const board = gameboard.getboard();

        if (checkwinner(board)) {
            disp.textContent = `Winner is ${currentplayer.name}`;
            disp.style.color = "green";
            gameover = true;
            return;
        }

        if (board.every(cell => cell.textContent !== "")) {
            disp.textContent = "It's a draw";
            disp.style.color = "blue";
            gameover = true;
            return;
        }

        currentplayer = currentplayer === player1 ? player2 : player1;
        disp.textContent = `${currentplayer.name}'s turn`;
        disp.style.color = "black";
        
    };


    const restart = () => {
        const disp = document.querySelector(".display");
        gameboard.reset();
        gameover = false;
        startgame = false;
        currentplayer = player1;
        disp.textContent = "";
        
        
    };
    const start = () => {
        const player1Name = prompt("Enter name for Player 1 (X):") || "Player 1";
        const player2Name = prompt("Enter name for Player 2 (O):") || "Player 2";
        player1 = player(player1Name, "X");
        player2 = player(player2Name, "O");
        const disp = document.querySelector(".display");
        gameboard.reset();
        gameover = false;
        startgame = true;
        currentplayer = player1;
        disp.textContent = `${currentplayer.name}'s turn`;
        disp.style.color = "black";
        
    };

    return { restart, playzone, start };
})();
let board = Array.from(document.querySelectorAll(".tictac div"));
board.forEach((cell, index) => {
    cell.addEventListener("click", () => {
        gamdcontrol.playzone(index);
    });
});
document.querySelector(".restart").addEventListener('click', () =>{
    gamdcontrol.restart();
});
document.querySelector(".start").addEventListener('click', () =>{
    gamdcontrol.start();
});