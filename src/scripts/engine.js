const state = {
    score: {
        playerScore: 0,
        computerScore: 0,
        scoreBox: document.getElementById('score_points')
    },
    cardSprites: {
        avatar: document.getElementById('card-img'),
        name: document.getElementById('card-name'),
        type: document.getElementById('card-type')
    },
    fieldCards: {
        player: document.getElementById('player-infield-card'),
        computer: document.getElementById('computer-infield-card')
    },
    button: document.getElementById('next-duel')
}

const playerSides = { 
    player1: "player-cards",
    computer: "computer-cards"
};

const cardData = [
    {
        id: 0, 
        name: "Blue Eyes White Dragon", 
        type: "Paper", 
        img: "./src/assets/icons/dragon.png",
        winOf: [1],
        loseOf: [2],
    },
    {
        id: 1, 
        name: "Dark Magician", 
        type: "Rock", 
        img: "./src/assets/icons/magician.png",
        winOf: [2],
        loseOf: [0],
    },
    {
        id: 2, 
        name: "Exodia", 
        type: "Scissors", 
        img: "./src/assets/icons/exodia.png",
        winOf: [0],
        loseOf: [1],
    },

];

async function drawButton(text) {
    state.button.style.display = "block";
    state.button.innerText = text;
}

async function updateScore() {
    state.score.scoreBox.innerText = `Win ${state.score.playerScore} | Lose ${state.score.computerScore}`;
}

async function checkDuelResults(playerCardId, computerCardId) {
    let duelResults = "Empate";
    let playerCard = cardData[playerCardId];

    if(playerCard.winOf.includes(computerCardId)){
        duelResults = "Ganhou";
        state.score.playerScore++;
        await playAudio("win");
    }

    if(playerCard.loseOf.includes(computerCardId)){
        duelResults = "Perdeu";
        state.score.computerScore++;
        await playAudio("lose");
    }

    console.log("Computer Score -> " + state.score.computerScore); 
    console.log("Player Score -> " + state.score.playerScore); 
    return duelResults;
}

async function setCardField(cardId) {
    await removeAllCardImages();

    let computerCardId = await getRandomCardId();

    state.fieldCards.player.style.display = "block";
    state.fieldCards.computer.style.display = "block";

    state.fieldCards.player.src = cardData[cardId].img;
    state.fieldCards.computer.src = cardData[computerCardId].img;

    let duelResults = await checkDuelResults(cardId, computerCardId);

    console.log("Button -> " + state.button)
    await updateScore();
    await drawButton(duelResults);
}

async function getRandomCardId() {
    const randomIndex = Math.floor(Math.random() * cardData.length);
    return cardData[randomIndex].id;
}

async function removeAllCardImages() {
    let cards = document.querySelector('#computer-cards');
    let imgElements = cards.querySelectorAll("img");
    imgElements.forEach((el) => el.remove());

    cards = document.querySelector('#player-cards');
    imgElements = cards.querySelectorAll("img");
    imgElements.forEach((el) => el.remove());
}

async function createCardImage(cardId, fieldSide) {

    const cardImage = document.createElement("img");
    cardImage.setAttribute("height", "100px");
    cardImage.setAttribute("src", "./src/assets/icons/card-back.png");
    cardImage.setAttribute("data-id", cardId);
    cardImage.classList.add("card");

    if (fieldSide === playerSides.player1) {
        cardImage.addEventListener('click', () => {
            setCardField(cardImage.getAttribute("data-id"));
        });
        cardImage.addEventListener('mouseover', () => {
            drawSelectCard(cardId);
        });
    }

    return cardImage;
}

async function drawSelectCard(index) {

    state.cardSprites.avatar.src = cardData[index].img;
    state.cardSprites.name.innerText = cardData[index].name;
    state.cardSprites.type.innerText = cardData[index].type;
}

async function drawCards(cardNumbers, fieldSide) {
    for (let i = 0; i < cardNumbers; i++) {
        const randomCardId = await getRandomCardId();
        const cardImage = await createCardImage(randomCardId, fieldSide); 
        document.getElementById(fieldSide).appendChild(cardImage);
    }
}

async function playAudio(status) {
    const audio = new Audio(`./src/assets/audios/${status}.wav`);
    audio.play();
}

async function resetDuel() {
    state.cardSprites.avatar.src = "";
    state.button.style.display = "none";
    state.fieldCards.player.style.display = "none";
    state.fieldCards.computer.style.display = "none";
    state.cardSprites.name.innerText = "Selecione";
    state.cardSprites.type.innerText = "Uma carta";
    init();
}

function init(){
    drawCards(5, playerSides.player1);
    drawCards(5, playerSides.computer);

    const bgm = document.getElementById('bgm');
    bgm.play();
}

init();