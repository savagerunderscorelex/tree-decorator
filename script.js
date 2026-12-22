// Database Configuration & Importing
const firebaseConfig = {

  apiKey: "AIzaSyBRb8EA52n3x7gcKcu5CjIe_cTk9-Kn9Q0",

  authDomain: "tree-message-board.firebaseapp.com",

  databaseURL: "https://tree-message-board-default-rtdb.firebaseio.com",

  projectId: "tree-message-board",

  storageBucket: "tree-message-board.firebasestorage.app",

  messagingSenderId: "571605704032",

  appId: "1:571605704032:web:190a58dcd690306d225205"

}; 

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

// Tree Variables
const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");
 
// Form Variables
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");

// Reading an Ornament Variables
const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

// Client position & gift count
let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;

// Updating the site with a new ornament
notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});

// Adding an ornament
hangButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});
 
function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}
 
cancelButton.addEventListener("click", stopPlacing);

// Placing an ornament on the tree
tree.addEventListener("click", function (event) {
    if (!placing) return;
 
    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);
 
    stopPlacing();
    writeBox.showModal();
});

// Sending the information within the form to database
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='gift']:checked").value;
 
    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });
 
    messageInput.value = "";
    writeBox.close();
});

// Closing the forms
formCancel.addEventListener("click", function () {
    writeBox.close();
});
 
closeButton.addEventListener("click", function () {
    readBox.close();
});
// function to show an ornament's content/info
function showGift(gift) {
    const image = document.createElement("img");
    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";
 
    image.addEventListener("click", function () {
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readBox.showModal();
    });
 
    tree.appendChild(image);
 
    giftCount = giftCount + 1;
    count.textContent = "Ornaments: " + giftCount;
}

