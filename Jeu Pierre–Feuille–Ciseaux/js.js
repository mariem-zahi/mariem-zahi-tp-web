let playerScore = 0;
        let computerScore = 0;

        let round = 0;
        const choices = ["rock", "paper", "scissors"];
        const emojis = {
            rock: "✊",
            paper: "✋",
            scissors: "✌️"
        };
        function playGame(playerChoice) {
            if (playerScore >= 5 || computerScore >= 5) {
                return;
            }
            const randomIndex = Math.floor(
                Math.random() * choices.length
            );
            const computerChoice = choices[randomIndex];
            document.getElementById("playerChoice").textContent = emojis[playerChoice];
            document.getElementById("computerChoice").textContent =  emojis[computerChoice];
            let result = "";
            if (playerChoice === computerChoice) {
                result = "Draw! 🤝";
            }
            else if (
                (playerChoice === "rock" && computerChoice === "scissors") || (playerChoice === "paper" &&  computerChoice === "rock") || (playerChoice === "scissors" && computerChoice === "paper") ) {
                playerScore++;
                result = "You Win! 🎉";
            }
            else {
                computerScore++;
                result = "Computer Wins! 🤖";
            }
            document.getElementById("playerScore").textContent =
                playerScore;
            document.getElementById("computerScore").textContent =
                computerScore;
            document.getElementById("message").textContent = result;
            const resultBox = document.getElementById("resultBox");
            resultBox.classList.remove("animate");
            void resultBox.offsetWidth;
            resultBox.classList.add("animate");
            round++;
            addHistory(  round,  playerChoice, computerChoice,result );
            if (playerScore === 5) {
                document.getElementById("message").textContent =
                    "🏆 Congratulations! You won the game!";
                disableButtons();
            }
            else if (computerScore === 5) {
                document.getElementById("message").textContent =  "🤖 Computer won the game! Try again!";
                disableButtons();
            }
        }
        function disableButtons() {
            const buttons = document.querySelectorAll(".choice");
            buttons.forEach(button => {
                button.disabled = true;
            });
        }
        function addHistory( roundNumber, player, computer,result ) {
            const historyList =document.getElementById("historyList");
            if (roundNumber === 1) {
                historyList.innerHTML = "";
            }
            const li = document.createElement("li");
            li.textContent = "Round " + roundNumber + " : You " + emojis[player] + " | Computer " + emojis[computer] +" — " + result;
            historyList.prepend(li);
        }
        function resetGame() {
            playerScore = 0;
            computerScore = 0;
            round = 0;
            document.getElementById("playerScore").textContent = 0;
            document.getElementById("computerScore").textContent = 0;
            document.getElementById("playerChoice").textContent = "❔";
            document.getElementById("computerChoice").textContent = "❔";
            document.getElementById("message").textContent = "Let's start playing!";
            document.getElementById("historyList").innerHTML = '<li class="empty">No rounds played yet.</li>';
            const buttons = document.querySelectorAll(".choice");
            buttons.forEach(button => {
                button.disabled = false;
            });
        }
