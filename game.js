var gamePattern = [];
var userClickedPattern=[];
var buttonColors = ["red", "blue", "green", "yellow"];

//Start of the game
var started=false;
var level=0;
$("body").keydown(function(){
  if(!started){
     nextSequence();
     started=true;
  } 
});

//This will choose the next button randomly - so new level pattern
function nextSequence() {
  userClickedPattern=[];
  level++;
  $("h1").text("Level "+level);
  var randomNumber = Math.floor(Math.random() * 4);
  var randomChosenColour = buttonColors[randomNumber];
  gamePattern.push(randomChosenColour);
  $("#" + randomChosenColour).fadeOut(100).fadeIn(100);
  playSound(randomChosenColour);
}

//This is the pattern entered by the player
$(".btn").click(function(){
    var userChosenColour=this.id;
    userClickedPattern.push(userChosenColour);
    playSound(userChosenColour);
    animatePress(userChosenColour);
    checkAnswer(userClickedPattern.length-1);
});

//for playing the sound in both the player and the game
function playSound(name){
    var myaudio=new Audio("./sounds/"+name+".mp3");
    myaudio.play();
}

//Animation for the pressed key
function animatePress(currentColour){
   $("#"+currentColour).addClass("pressed");
   setTimeout(function(){
       $("#"+currentColour).removeClass("pressed");
   },100);
}


//gamePattern
//userClickedPattern

function checkAnswer(currentLevel){
  if(gamePattern[currentLevel]===userClickedPattern[currentLevel]){
     console.log("Success! ✅");
     if(gamePattern.length===userClickedPattern.length){
        setTimeout(function(){
          nextSequence();
        },1000);
     }
  }
  else{
      console.log("Wrong ❌");
      var wrongAudio= new Audio("./sounds/wrong.mp3");
      wrongAudio.play();
      $("body").addClass("game-over");
      setTimeout(function(){
        $("body").removeClass("game-over");
      },200);
      $("h1").text("Game Over, Press Any Key to Restart");
      startOver();
  }

}

//When ever a wrong pattern is pressed
function startOver(){
    started=false;
    level=0;
    gamePattern=[];
}


