let time = document.querySelector("#time")
let yil = document.querySelector(".yil")
let oy = document.querySelector(".oy")
let kun = document.querySelector(".kun")
let day = document.querySelector(".day")
let button = document.querySelector("button")

let month = [
    "Yanvar",
    "Fevral",
    "Mart",
    "Aprel",
    "May",
    "Iyun",
    "Iyul",
    "Avgust",
    "Sentabr",
    "Oktabr",
    "Noyabr",
    "Dekabr"
];
let week = [
    "Yakshanba",
    "Dushanba",
    "Seshanba",
    "Chorshanba",
    "Payshanba",
    "Juma",
    "Shanba",
]

const interval = setInterval(() => {
    let date = new Date();
    time.textContent = date.toLocaleTimeString()
    yil.textContent = date.getFullYear()
    oy.textContent = month[date.getUTCMonth()]
    kun.textContent = week[date.getDay()]
    day.textContent = date.getDate()
}, 1000)


button.addEventListener("click", () => {
    clearInterval(interval)
})