function loadNews() {
    let mood = document.getElementById("mood").value;
    let interest = document.getElementById("interest").value;

    let newsFeed = document.getElementById("newsFeed");
    newsFeed.innerHTML = "";

    let newsList = [
        { short: "AI changing world", full: "AI is transforming industries globally..." },
        { short: "Match thriller", full: "India wins with last over excitement..." },
        { short: "Market rise", full: "Stocks are growing steadily..." }
    ];

    newsList.forEach(news => {
        let div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `<h3>${news.short}</h3>`;
        
        div.onclick = () => {
            div.innerHTML = `<h3>${news.short}</h3><p>${news.full}</p>`;
        };

        newsFeed.appendChild(div);
    });
}