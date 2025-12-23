// const brnGenerate=document.querySelector('.genrate-meme')


const btn = document.querySelector(".generate-meme");
const titleBox = document.querySelector(".title-box");
const imageBox = document.querySelector(".image-size");
const authorBox = document.querySelector(".author");
const bigContain = document.querySelector(".big-container");

// Meme API URL
const memeAPI = "https://meme-api.com/gimme";

function getmeme(){

    bigContain.style.opacity=1
    
   setTimeout(() => {

     fetch(memeAPI)
        .then(res => res.json())
        .then(data => {
            titleBox.textContent = data.title;       // Change title
            imageBox.src = data.url;                // Change image
            authorBox.textContent = data.author;    // Change author
        })
        .catch(err => console.log("Error:", err));
    
   }, 200);
}

 getmeme()


btn.addEventListener("click", () => {
    
    getmeme()
});


// ------------------------------------------------------------------------------------------------


// const btn = document.querySelector(".generate-meme");
// const titleBox = document.querySelector(".title-box");
// const img = document.querySelector(".image-size");
// const author = document.querySelector(".author");

// let memesList = [];

// // Load meme templates from Imgflip API
// async function loadMemes() {
//     const res = await fetch("https://api.imgflip.com/get_memes");
//     const data = await res.json();
//     memesList = data.data.memes;
//     console.log("Memes Loaded:", memesList);
// }

// // Generate random meme
// function generateMeme() {
//     if (memesList.length === 0) {
//         titleBox.innerText = "Loading memes...";
//         return;
//     }

//     const random = memesList[Math.floor(Math.random() * memesList.length)];

//     titleBox.innerText = random.name;
//     img.src = random.url;
//     author.innerText = random.id;
// }

// btn.addEventListener("click", generateMeme);

// // load API when page opens
// loadMemes();
