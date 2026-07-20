var player1Dice = document.querySelector(".img1");
var player2Dice = document.querySelector(".img2");

var randomNumber1 = Math.random();
randomNumber1 = Math.floor(randomNumber1 * 6) + 1;

var randomNumber2 = Math.random();
randomNumber2 = Math.floor(randomNumber2 * 6) + 1;

var dice1Result = "./images/dice" + randomNumber1 + ".png";

var dice2Result = "./images/dice" + randomNumber2 + ".png";

player1Dice.setAttribute("src", dice1Result);
player2Dice.setAttribute("src", dice2Result);

var heading = document.querySelector("h1");

if (randomNumber1 > randomNumber2){
    heading.innerText = "Player1 Wins!";
}else if(randomNumber1 < randomNumber2){
    heading.innerText = "Player2 Wins!";

}else if(randomNumber1 === randomNumber2){
    heading.innerText = "It's a draw! Refresh again!";
};