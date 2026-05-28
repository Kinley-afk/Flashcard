var cards = [];
var editingId = null;

var API = 'http://localhost:3000/api';
var DECK_ID = 1;

var viewHome       = document.getElementById("viewHome");
var cardForm       = document.getElementById("cardForm");
var inputQ         = document.getElementById("inputQuestion");
var inputA         = document.getElementById("inputAnswer");
var errorQ         = document.getElementById("errorQuestion");
var errorA         = document.getElementById("errorAnswer");
var btnSubmit      = document.getElementById("btnSubmit");
var btnCancel      = document.getElementById("btnCancel");
var formTitle      = document.getElementById("formTitle");
var cardList       = document.getElementById("cardList");
var emptyMsg       = document.getElementById("emptyMsg");
var cardCount      = document.getElementById("cardCount");
var btnShuffle     = document.getElementById("btnShuffle");
var btnStudy       = document.getElementById("btnStudy");
var headerInfo     = document.getElementById("headerInfo");

var viewStudy      = document.getElementById("viewStudy");
var progressLabel  = document.getElementById("progressLabel");
var progressFill   = document.getElementById("progressFill");
var scoreCorrect   = document.getElementById("scoreCorrect");
var scoreIncorrect = document.getElementById("scoreIncorrect");
var flashcard      = document.getElementById("flashcard");
var cardFront      = document.getElementById("cardFront");
var cardBack       = document.getElementById("cardBack");
var btnFlip        = document.getElementById("btnFlip");
var btnCorrect     = document.getElementById("btnCorrect");
var btnIncorrect   = document.getElementById("btnIncorrect");
var btnExitStudy   = document.getElementById("btnExitStudy");

var viewSummary      = document.getElementById("viewSummary");
var summaryTitle     = document.getElementById("summaryTitle");
var summaryMessage   = document.getElementById("summaryMessage");
var summaryCorrect   = document.getElementById("summaryCorrect");
var summaryIncorrect = document.getElementById("summaryIncorrect");
var btnRestart       = document.getElementById("btnRestart");
var btnBackToDeck    = document.getElementById("btnBackToDeck");

var studyDeck = [];
var currentIndex = 0;
var correctCount = 0;
var incorrectCount = 0;
var isFlipped = false;


function showView(viewName) {
  viewHome.classList.add("hidden");
  viewStudy.classList.add("hidden");
  viewSummary.classList.add("hidden");

  if (viewName === "home") {
    viewHome.classList.remove("hidden");
  } else if (viewName === "study") {
    viewStudy.classList.remove("hidden");
  } else if (viewName === "summary") {
    viewSummary.classList.remove("hidden");
  }
}


function renderDeck() {
  cardList.innerHTML = "";
  cardCount.textContent = "(" + cards.length + " cards)";
  headerInfo.textContent = cards.length + " cards in deck";

  if (cards.length === 0) {
    emptyMsg.style.display = "block";
    btnStudy.disabled = true;
    btnShuffle.disabled = true;
  } else {
    emptyMsg.style.display = "none";
    btnStudy.disabled = false;
    btnShuffle.disabled = false;
  }

  for (var i = 0; i < cards.length; i++) {
    var card = cards[i];

    var li = document.createElement("li");
    li.className = "card-item";

    var numDiv = document.createElement("div");
    numDiv.className = "card-num";
    numDiv.textContent = i + 1;

    var textDiv = document.createElement("div");
    textDiv.className = "card-text-area";

    var qPara = document.createElement("p");
    qPara.className = "card-item-q";
    qPara.textContent = card.question;

    var aPara = document.createElement("p");
    aPara.className = "card-item-a";
    aPara.textContent = "Answer: " + card.answer;

    textDiv.appendChild(qPara);
    textDiv.appendChild(aPara);

    var btnsDiv = document.createElement("div");
    btnsDiv.className = "card-item-btns";

    var editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "btn-sm btn-edit";
    editBtn.onclick = function(id) {
      return function() { editCard(id); };
    }(card.id);

    var deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "btn-sm btn-delete";
    deleteBtn.onclick = function(id) {
      return function() { deleteCard(id); };
    }(card.id);

    btnsDiv.appendChild(editBtn);
    btnsDiv.appendChild(deleteBtn);

    li.appendChild(numDiv);
    li.appendChild(textDiv);
    li.appendChild(btnsDiv);
    cardList.appendChild(li);
  }
}


async function loadCards() {
  var res = await fetch(API + '/decks/' + DECK_ID + '/cards');
  cards = await res.json();
  renderDeck();
}


async function addCard(question, answer) {
  var res = await fetch(API + '/decks/' + DECK_ID + '/cards', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question: question, answer: answer })
  });
  var newCard = await res.json();
  cards.push(newCard);
  renderDeck();
}


async function deleteCard(id) {
  await fetch(API + '/decks/' + DECK_ID + '/cards/' + id, { method: 'DELETE' });
  cards = cards.filter(function(card) { return card.id !== id; });
  if (editingId === id) resetForm();
  renderDeck();
}


async function saveCard(id, question, answer) {
  var res = await fetch(API + '/decks/' + DECK_ID + '/cards/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question: question, answer: answer })
  });
  var updated = await res.json();
  cards = cards.map(function(c) { return c.id === id ? updated : c; });
  renderDeck();
}


function editCard(id) {
  var card = null;
  for (var i = 0; i < cards.length; i++) {
    if (cards[i].id === id) {
      card = cards[i];
      break;
    }
  }

  if (card === null) return;

  inputQ.value = card.question;
  inputA.value = card.answer;
  editingId = id;
  formTitle.textContent = "Edit Card";
  btnSubmit.textContent = "Save Changes";
  btnCancel.classList.remove("hidden");
}


function resetForm() {
  cardForm.reset();
  errorQ.textContent = "";
  errorA.textContent = "";
  inputQ.style.borderColor = "";
  inputA.style.borderColor = "";
  editingId = null;
  formTitle.textContent = "Add a Card";
  btnSubmit.textContent = "Add Card";
  btnCancel.classList.add("hidden");
}


function shuffleDeck() {
  var arr = cards.slice();
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
  cards = arr;
  renderDeck();
}


function startStudy() {
  studyDeck = cards.slice();
  currentIndex = 0;
  correctCount = 0;
  incorrectCount = 0;

  showView("study");
  showCard(currentIndex);
  updateScore();
}


function showCard(index) {
  var card = studyDeck[index];

  cardFront.textContent = card.question;
  cardBack.textContent = card.answer;

  isFlipped = false;
  flashcard.classList.remove("flipped");
  btnCorrect.disabled = true;
  btnIncorrect.disabled = true;

  var total = studyDeck.length;
  var current = index + 1;
  progressLabel.textContent = "Card " + current + " of " + total;
  progressFill.style.width = ((current / total) * 100) + "%";
}


function flipCard() {
  if (isFlipped) {
    flashcard.classList.remove("flipped");
    isFlipped = false;
    btnCorrect.disabled = true;
    btnIncorrect.disabled = true;
  } else {
    flashcard.classList.add("flipped");
    isFlipped = true;
    btnCorrect.disabled = false;
    btnIncorrect.disabled = false;
  }
}


function markCard(isCorrect) {
  if (isCorrect) {
    correctCount++;
  } else {
    incorrectCount++;
  }

  updateScore();

  var nextIndex = currentIndex + 1;
  if (nextIndex < studyDeck.length) {
    currentIndex = nextIndex;
    showCard(currentIndex);
  } else {
    showSummary();
  }
}


function updateScore() {
  scoreCorrect.textContent = correctCount;
  scoreIncorrect.textContent = incorrectCount;
}


function showSummary() {
  var total = studyDeck.length;
  var percentage = Math.round((correctCount / total) * 100);
  var message = "";

  if (percentage === 100) {
    message = "Perfect score! Amazing work!";
  } else if (percentage >= 70) {
    message = "Great job! You scored " + percentage + "%.";
  } else if (percentage >= 40) {
    message = "Good effort! You scored " + percentage + "%. Keep practising!";
  } else {
    message = "You scored " + percentage + "%. Don't give up, try again!";
  }

  summaryTitle.textContent = "Session Complete!";
  summaryMessage.textContent = message;
  summaryCorrect.textContent = correctCount;
  summaryIncorrect.textContent = incorrectCount;

  showView("summary");
}


cardForm.addEventListener("submit", async function(e) {
  e.preventDefault();

  var question = inputQ.value.trim();
  var answer = inputA.value.trim();
  var valid = true;

  if (question === "") {
    errorQ.textContent = "Please enter a question.";
    inputQ.style.borderColor = "#dc2626";
    valid = false;
  } else {
    errorQ.textContent = "";
    inputQ.style.borderColor = "";
  }

  if (answer === "") {
    errorA.textContent = "Please enter an answer.";
    inputA.style.borderColor = "#dc2626";
    valid = false;
  } else {
    errorA.textContent = "";
    inputA.style.borderColor = "";
  }

  if (!valid) return;

  if (editingId !== null) {
    await saveCard(editingId, question, answer);
  } else {
    await addCard(question, answer);
  }

  resetForm();
});

btnCancel.addEventListener("click", function() {
  resetForm();
});

btnShuffle.addEventListener("click", function() {
  shuffleDeck();
});

btnStudy.addEventListener("click", function() {
  startStudy();
});

flashcard.addEventListener("click", function() {
  flipCard();
});

btnFlip.addEventListener("click", function() {
  flipCard();
});

btnCorrect.addEventListener("click", function() {
  markCard(true);
});

btnIncorrect.addEventListener("click", function() {
  markCard(false);
});

btnExitStudy.addEventListener("click", function() {
  showView("home");
});

btnRestart.addEventListener("click", function() {
  startStudy();
});

btnBackToDeck.addEventListener("click", function() {
  showView("home");
});

loadCards();
