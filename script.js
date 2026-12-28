const x = documentGetElementByID("create")
const y = documentGetElementByID("hobbies")
const z = documentGetElementByID("stack")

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

func randomList(min, max){
    return Math.random() * (max - min) + min;
}

func pickNumFromList(){
    created = randomList(1, 5)
    Hobby = randomList(1, 5)
    Stacked = randomList(1, 5)
    x.textContent = x[created];
    y.textContent = y[Hobby];
    z.textContent = z[Stacked]
}
