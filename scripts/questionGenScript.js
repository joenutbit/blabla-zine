/* Used tutorial to help generate this from website and modified it a bit to make the random number definitely change every time:
//https://www.freecodecamp.org/news/creating-a-bare-bones-quote-generator-with-javascript-and-html-for-absolute-beginners-5264e1725f08/ accessed on 5/9/23 */

var questions = [
    'Which is more important, the conversation you were just having? Or your phone ringing?',
    'Could you switch your phone off for a whole day?',
    'Can you express your real emotions in a text message?',
    'Do dreams mean anything?',
    'Can dreams show you the future?',
    'Do dreams explain you?',
    'Would you dare to share your dreams publicly?',
    'Are nightmares scary because you are scared of yourself?',
    'Have phones damaged our ability to connect on deeper emotional levels?',
    'Do emojis express your real emotions?',
    'Are babies bad for the environment?',
    'Will stopping eating meat save the world?',
    'Is it too late to save our planet?',
    'Do your parents deserve your respect?',
    'Must parents love their children?'
]

var previousRandomNumber = -1;

function newQuestion(){
    var randomNumber;

    do {
        randomNumber = Math.floor(Math.random() * questions.length);
    } while (randomNumber === previousRandomNumber);
    
    previousRandomNumber = randomNumber;

    document.getElementById('questionDisplay').innerHTML = questions[randomNumber];
}

function newQnBtnSound(){
    var questionSound;
    questionSound = document.getElementById("sound-question");
    questionSound.volume = 0.2;
    questionSound.play();
}