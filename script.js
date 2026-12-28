const x = document.getElementByID("create")
const y = document.getElementByID("hobbies")
const z = document.getElementByID("stack")

const create = [
    "Bot ",
    "Song ",
    "Game",
    "Drawing ",
    "Website "
]

const Hobbies = [
    "Playing Dress Up",
    "Fox",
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

function randomList(min, max){
    return Math.random() * (max - min) + min;
}

function pickNumFromList(){
    const pick = randomList(1, 5)
    x.textContent = create[pick];
    y.textContent = Hobbies[pick];
    z.textContent = Stack[pick]
}
