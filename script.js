var newbtn = document.querySelector("#newbtn")
var box = document.querySelector(".box")
let count = 1
newbtn.addEventListener('click',()=>{
    var btn = document.createElement("button")
    btn.innerHTML = `submit-${count}`
    count +=1
    btn.addEventListener('click',()=>{
    btn.remove()
})
    box.appendChild(btn)
})
