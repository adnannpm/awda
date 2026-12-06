const canvas = document.getElementById('canvas');
const ctx = canvas.getContext("2d")
const create_node = document.getElementById('create_node');
const submit_circle = document.getElementById('submit_circle')
const input_circle_name = document.getElementById('input_circle_name')
const clear = document.getElementById('clear');

const window_width = window.innerWidth
const window_height = window.innerHeight


let posX = 0
let posY = 0
let circleSaved = JSON.parse(localStorage.getItem('circles')) ?? []
let selectedCircle = null;

canvas.width = window_width
canvas.height = window_height

class Circle {
    constructor(x, y, radius, text = "") {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.text = text;
        this.selected = false
    }

    draw(ctx) {
        ctx.strokeStyle = this.selected ? '#1e06fe' : '#000'
        ctx.fillStyle = 1
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.stroke()
        ctx.fontStyle = 'bold 15px arial'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = '#000'
        ctx.fillText(this.text, this.x, this.y)
        ctx.closePath()
    }
}

function grid(grid){
    ctx.strokeStyle = "#cccccc"
    ctx.fillStyle = 1
    ctx.beginPath()
    for(let i = 0; i < window_width; i += grid){
        ctx.moveTo(i, 0)
        ctx.lineTo(i, window_height)
    }

    for(let i = 0; i < window_height; i += grid){
        ctx.moveTo(0, i)
        ctx.lineTo(window_width, i)
    }

    ctx.stroke()
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.save()
    grid(32)

    for(const circle of circles) {
        circle.draw(ctx)
    }

    ctx.restore()
}

clear.addEventListener('click', (e) => {
    circleSaved = [];
    circles = [];
    localStorage.clear();
    render();
})

canvas.addEventListener('click', (e) => {
    const react = canvas.getBoundingClientRect();
    const x = (e.clientX - react.left) * (canvas.width / react.width)
    const y = (e.clientY - react.top) * (canvas.height / react.height)

    const findCircle = circles.find((c) => {
        range = Math.hypot(x - c.x, y - c.y)
        return range <= c.radius
    })

    for(const circle of circles) {
        circle.selected = circle === findCircle
    }
    selectedCircle = findCircle || null
    render()
})

document.addEventListener('dblclick', (e) => {
    create_node.style.display = 'block'
    create_node.style.left = `${e.clientX}px`
    create_node.style.top = `${e.clientY}px`
    posX = e.clientX
    posY = e.clientY
})

document.addEventListener('click', (e) => {
    if(!create_node.contains(e.target)){
        create_node.style.display = 'none'
    }
})

submit_circle.addEventListener('click', (e) => {
    const cirle = new Circle(posX, posY, 50, input_circle_name.value)
    circles.push(cirle)
    localStorage.setItem('circles', JSON.stringify(circles))
    render();

    create_node.style.display = 'none'
})

let circles = circleSaved.map(({x, y, radius, text}) => new Circle(x, y, radius, text)) 
render()