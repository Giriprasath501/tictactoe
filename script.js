const player = function(name,marker){
    return {
        name,
        marker
    }

}

const gameboard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];

    function getboard(){
        return board;
    }
    function pushmarker(index,marker){
        if(board[index]===""){
            board[index] = marker;
            return true;
        }
        else{
            return false
        }
    }
    function reset(){
        board = ["", "", "", "", "", "", "", "", ""];
    }
    return {getboard,pushmarker,reset}
})();
const gamdcontrol = (() => {
    const player1 = player("player1","x");
    const player2 = player("player2","o");
    let currentplayer = player1;
    let gameover = false;

    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], 
        [0, 3, 6], [1, 4, 7], [2, 5, 8], 
        [0, 4, 8], [2, 4, 6]             
    ];

    function checkwinner(board){
        return winPatterns.some(pattern => 
            pattern.every(i => board[i] === currentplayer.marker)
        );
    }

    const playzone = (index) => {
        if (gameover) {
            console.log("Game already over, restart to play again.");
            return;
        }

        if (gameboard.pushmarker(index,currentplayer.marker) === false) {
            console.log("Already exist");
            return;
        }

        const board = gameboard.getboard();
        printboard(board);

        if (checkwinner(board)) {
            console.log(`Winner is ${currentplayer.name}`);
            gameover = true;
            return;
        }

        if (board.every(cell => cell !== "")) {
            console.log("It's a draw");
            gameover = true;
            return;
        }

        currentplayer = currentplayer === player1 ? player2 : player1;
        console.log(`${currentplayer.name}'s turn`);
    };

    function printboard(board){
        console.clear();
        console.log(`
 ${board[0] || " "} | ${board[1] || " "} | ${board[2] || " "}
---+---+---
 ${board[3] || " "} | ${board[4] || " "} | ${board[5] || " "}
---+---+---
 ${board[6] || " "} | ${board[7] || " "} | ${board[8] || " "}
        `);
    }

    const restart = () => {
        gameboard.reset();
        gameover = false;
        currentplayer = player1;
        const board = gameboard.getboard();
        printboard(board);
        console.log(`${currentplayer.name}'s turn`);
    };

    return { restart, playzone };
})();
