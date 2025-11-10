show = document.getElementById("show")
async function story() {
    let fet = await fetch("https://dummyjson.com/c/0584-1ad8-42eb-9a47")
let data = await fet.json()
let random = Math.floor(Math.random()*data.stories.length)
let real = data.stories[random]
show.innerHTML=`
 <h1>${real.title}</h1>
        <img src="${real.image}" alt="">
<p>${real.story}</p>
`
}