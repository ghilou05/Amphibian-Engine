document.addEventListener("DOMContentLoaded", () => {
  // Get the active tab's URL
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const currentTab = tabs[0];
    // const urlDisplay = document.getElementById("urlDisplay");

    if (currentTab && currentTab.url) {
      // urlDisplay.textContent = currentTab.url; // Display the URL
      console.log("Current U:", currentTab.url);

      scrapeSite(currentTab.url)
        .then((result) => {
          console.log("Title of the Page:", result.title);
          console.log("HTML:", result.html);
          getFromStorage("key")
            .then((result) => {
              console.log(result.key)
              if (result.key == undefined) {
                console.log("Result key is undefined");
                setStorage("key", 0)
              }
              else {
                console.log("adding 1 to key")
                setStorage("key", result.key + 1)
              }
              console.log("Value currently is " + result.key);
            })
            .catch((err) => {
              console.log("Error retrieving value", err);
            });
          storeData(result);
        })
        .catch((err) => {
          console.log("Error:", err);
        });
    } else {
      urlDisplay.textContent = "Unable to retrieve URL.";
    }
  });
});

async function storeData(params) {
  try {
    const response = await fetch("http://5.71.147.128:3000/", {
      method: "POST",
      headers: {
        "Content-Type" : "application/json",
        //mode: "no-cors",
      },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    try {
      data = await response.clone().json();
    }
    catch (jsonError) {
      data = await response.text();
    }
    console.log("Repsonse received: " + data);

  }
  catch (error) {
    console.log("Error: " + error);
  }
}

// Function to scrape the site using Axios
async function scrapeSite(url) {
  try {
    const response = await axios.get(url);
    const htmlData = response.data;

    // Parse HTML to get the title
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlData, "text/html");
    const title = doc.querySelector("title")?.innerText || "No title found";
    
    const paragraphs = doc.body.textContent || "";
    console.log(paragraphs);
    const linesArray = paragraphs.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    console.log(linesArray);
    const output = extractKeywords(linesArray);

    const internalLinks = [];
    const externalLinks = [];
    const baseUrl = new URL(url);
    doc.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href");
      const absoluteUrl = new URL(href, baseUrl.origin).href;

      if (absoluteUrl.startsWith(baseUrl.origin)) {
        internalLinks.push(absoluteUrl);
      }
      else {
        externalLinks.push(absoluteUrl);
      }
    });



    console.log("tim words? " + output)
    return {
      Url: url,
      Title: title,
      Keywords: output,
      InternalLinks: [...new Set(internalLinks)],
      ExternalLinks: [...new Set(externalLinks)],

    };
  } catch (err) {
    console.error("Error scraping the site:", err);
    throw err;
  }
}

function extractKeywords(paragraphs) {
  let wordlist = [];
  paragraphs.forEach(p => {
    //let text = p.textContent;
    text = p.replace(/[^a-zA-Z\s]/g, '').toLowerCase();
    let words = text.split(/\s+/);
    const stopwords = ['the', 'is', 'in', 'and', 'a', 'of', 'to', 'it', 'with', 'for', 'on', 'at', 'this', 'an', 'by', 'that', 'be', 'are', 'she', 'he', 'I', 'you', 'him', 'her', 'them', 'their', 'was', 'is', 'were', 'and', 'also', 'besides', 'further', 'furthermore', 'too', 'moreover', 'in addition', 'then', 'next', 'afterward', 'finally', 'later', 'last', 'lastly', 'at last', 'now', 'subsequently', 'then', 'when', 'soon'];
    let filteredWords = words.filter(word => !stopwords.includes(word) && word.length > 3);
    let wordFrequency = {};
    filteredWords.forEach(word => {
      wordFrequency[word] = (wordFrequency[word] || 0) + 1;
    });
    let sortedKeywords = Object.entries(wordFrequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(entry => entry[0]);
    wordlist = wordlist.concat(sortedKeywords);
    console.log(sortedKeywords);
  });
  wordlist = wordlist.slice(0, 10);
  console.log(wordlist);
  return wordlist;
  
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
