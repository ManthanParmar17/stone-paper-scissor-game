let userScore = 0;
let compScore = 0;

function play(userChoice){

    const choices = ["stone","paper","scissor"];
    const computerChoice = choices[Math.floor(Math.random()*3)];

    let result = "";

    if(userChoice === computerChoice){
        result = "Draw!";
    }

    else if(
        (userChoice === "stone" && computerChoice === "scissor") ||
        (userChoice === "paper" && computerChoice === "stone") ||
        (userChoice === "scissor" && computerChoice === "paper")
    ){
        result = "You Win!";
        userScore++;
    }

    else{
        result = "Computer Wins!";
        compScore++;
    }

    document.getElementById("result").innerText =
        `You chose ${userChoice}, Computer chose ${computerChoice} → ${result}`;

    document.getElementById("userScore").innerText = userScore;
    document.getElementById("compScore").innerText = compScore;
}