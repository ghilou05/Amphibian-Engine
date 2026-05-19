function displaySearch(resObj) {
    let htmlOut = "";
    resObj.forEach((entry) => {
      const links = entry.InternalLinks.split(",");
      links.forEach((link) => {
        htmlOut += '<li><a href="' + link + '">' + link + "</a></li>";
      });
    });
    document.getElementById("response").innerHTML = htmlOut;
}

function startSearch() {
    document.getElementById("content").classList.add("search-active");

    const sendArray = [document.getElementById("query").value];
    const url = "http://5.71.147.128:3000/search";

    fetch(url, {
    method: "POST",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(sendArray),
    })
    .then((response) => response.text())
    .then((html) => displaySearch(JSON.parse(html)));
}