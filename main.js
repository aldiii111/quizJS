let i = "i"
const jawaban = []

let quiz1;
let quiz2;
let quiz3;

while(i !== "q") {
    i = prompt(`ketik "start" untuk memulai quiz dan ketik "q" untuk keluar dari quiz`)
    if(i === "start") {
        quiz1 = prompt(`apa warna dari langit ?`)
        if(quiz1 === "biru") {
            alert("benar")
            jawaban.push("benar")
        }else {
            alert("salah")
        }
        quiz2 = prompt(`apa nama benda yang di pakai di kepala ?`)
        if(quiz2 === "topi") {
            alert("benar")
            jawaban.push("benar")
        }else {
            alert("salah")
        }
        quiz3 = prompt(`apa nama hewan pemakan tumbuhan ?`)
        if(quiz3 === "herbivora") {
            alert("benar")
            jawaban.push("benar")
        }else {
            alert("salah")
        }
    }
    alert(`total jawaban anda adalah ${jawaban.length} poin`)
}

const body = document.body

const newText = document.createElement('h1')
newText.innerHTML = "<marquee>testtttttt</marquee>"

body.append(newText)