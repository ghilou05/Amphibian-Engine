let spriteArray = ["egg.png", "tadpole.png", "froggo2.gif"];
let tadpoleEnlarged = false;
let webPagesSearched = 0;

// In your 'extension' JavaScript file
document.getElementById("openSearchEngine").addEventListener("click", function() {
    window.open("http://5.71.147.128");
});
document.addEventListener("DOMContentLoaded", () => {
    const frogImage = document.getElementById("sprite");
    let currentWidth = 50;
    let currentHeight = 50;
    async function grow() {
        const result = await getFromStorage("key");
        let webPagesSearched = result.key || 0;
        console.log("webPagesSearched: " + webPagesSearched);
        if (webPagesSearched < 10) {
            currentHeight += (1.3 * webPagesSearched);
            currentWidth += (1.3 * webPagesSearched);
            frogImage.style.width = currentWidth + "px";
            frogImage.style.height = currentHeight + "px";
            frogImage.style.left = "52vw";
            frogImage.style.top = "45vh";
        }
        if (webPagesSearched == 10 || (webPagesSearched > 10 && webPagesSearched < 20)) {
            frogImage.src = "tadpole.png";
        }
        if (webPagesSearched < 20) {
            currentHeight += (1.3 * webPagesSearched);
            currentWidth += (1.3 * webPagesSearched);
            frogImage.style.width = currentWidth + "px";
            frogImage.style.height = currentHeight + "px";
            frogImage.style.left = "52vw";
            frogImage.style.top = "45vh";
        }
        if (webPagesSearched >= 20) {
            frogImage.src = "froggo2.gif";
        }
        if (webPagesSearched > 20) {
            currentHeight += (1.2 * webPagesSearched);
            currentWidth += (1.2 * webPagesSearched);
            frogImage.style.width = currentWidth + "px";
            frogImage.style.height = currentHeight + "px";
            frogImage.style.left = "52vw";
            frogImage.style.top = "45vh";
        }
        if (webPagesSearched > 30) {
            document.getElementsByTagName("body")[0].style.backgroundImage = "url(backgorund3.png)";
        } else if (webPagesSearched > 15) {
            document.getElementsByTagName("body")[0].style.backgroundImage = "url(backgorund2.png)";
        } else {
            document.getElementsByTagName("body")[0].style.backgroundImage = "url(backgorund1.png)";
        }
        
    }
    grow()
 })










let pageCount = 0;
let yearCount = 0;
let ageCount = 0;
let pageDisplay = "Web pages visited: " + pageCount;
let yearDisplay = "Current year: " + yearCount;
let ageDisplay = "Frog's age: " + ageCount;

async function updatePageCount() {
    const result = await getFromStorage("key");
    let webPagesSearched = result.key || 0;
    
    document.getElementById("pageCounter").textContent = "Web pages visited: " + webPagesSearched;
}

async function updateYearCount() {
    const result = await getFromStorage("key");
    let webPagesSearched = result.key || 0;
    let num = 2024 + webPagesSearched
    document.getElementById("yearCounter").textContent = "Current year: " + num;
}

async function updateAgeCount() {
    const result = await getFromStorage("key");
    let webPagesSearched = result.key || 0;
    let num = 2 + webPagesSearched
    document.getElementById("ageCounter").textContent = "Frog's age: " + num;
}

function getFromStorage(key) {
    return new Promise((resolve, reject) => {
      console.log(window.chrome);
      chrome.storage.local.get([key], function(result) {
        if (chrome.runtime.lastError) {
          reject (chrome.runtime.lastError);
        }
        else {
          resolve(result);
        }
      });
    });
}
  
function setStorage(key, value) {
    return new Promise((resolve, reject) => {
    console.log("Attepting to store key: ${key}, value: ${value}")
    chrome.storage.local.set({ [key]: value}, () => {
        if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError));

        }
        else {
        resolve();
        }
        });
    });
}
  

updatePageCount()
updateYearCount()
updateAgeCount()
