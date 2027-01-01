const x = document.getElementById("create")
const y = document.getElementById("hobbies")
const z = document.getElementById("stack")
var xyz = "nothing to copy yet"

const create = [
    "Bot ",
    "Song ",
    "Game",
    "Drawing ",
    "Website "
]

const Hobbies = [
    "Dressing Up",
    "A Fox",
    "Yourself",
    "Heartbreak",
    "The Best Day Of Your Life "
]

const Stack = [
    "HTML, CSS, Javascript",
    "Ruby",
    "Python",
    "Node.js",
    "Dart"
]

function randomList(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pickNumFromList(){
    const pickx = randomList(0, 4)
    const picky = randomList(0, 4)
    const pickz = randomList(0, 4)
    x.textContent = create[pickx];
    y.textContent = Hobbies[picky];
    z.textContent = Stack[pickz];
    xyz = "Make a " + create[pickx] + " About " + Hobbies[picky] + " In " + Stack[pickz]
}

function copyToClipboard(){
    let copyGfGText = document.getElementById("IdOfTextToCopy");
    copyGfGText.select();
    document.execCommand("copy");
    console.log(copyGfGText.value);
}
}
