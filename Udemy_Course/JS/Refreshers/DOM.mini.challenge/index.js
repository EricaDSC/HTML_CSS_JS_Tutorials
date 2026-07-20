var player1Dice = document.querySelector(".img1");
var player2Dice = document.querySelector(".img2");
var heading = document.querySelector("h1");

function randomNumber(){
    var randomNumber = Math.random();
    randomNumber = Math.floor(randomNumber * 6) + 1;

    return randomNumber;
};

function newDice(diceValue){
    var diceImage = "./images/dice" + diceValue + ".png";
    return diceImage;
};

player1 = randomNumber();
player2 = randomNumber();

player1Dice.setAttribute("src", newDice(player1));
player2Dice.setAttribute("src", newDice(player2));

if (player1 > player2){
    heading.innerText = "Player1 Wins!";
}else if(player1 < player2){
    heading.innerText = "Player2 Wins!";

}else if(player1 === player2){
    heading.innerText = "It's a draw! Refresh again!";
};