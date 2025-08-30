const form = document.querySelector("#searchForm");
const h2 = document.querySelector("#searchText");
const container = document.querySelector("#searchResults");

form.addEventListener("submit", async function (e) {
    e.preventDefault();
    const userInput = form.elements.query.value;
    form.elements.query.value = "";
    try {
        const res = await axios.get(`https://api.tvmaze.com/search/shows?q=${userInput}`)
        h2.innerHTML = `Here are your search results for: ${userInput}`;
        container.innerHTML = "";
        makeImages(res.data);
    } catch (e) {
        console.log("ERROR! ", e);
    }
});

const makeImages = (shows) => {
    for (let result of shows) {
        if (result.show.image) {
            const img = document.createElement("img");
            const div = document.createElement("div");
            const text = document.createElement("p");
            text.innerText = result.show.name;
            img.setAttribute("src", result.show.image.medium); // img.src = show.image.medium
            div.append(img);
            div.append(text);
            div.style.display = "inline-block";
            img.style.display = "block";
            div.style.textAlign = "center";
            div.style.margin = "24px 12px 0 12px";
            div.style.width = "200px";
            div.style.verticalAlign = "top";
            text.style.overflowWrap = "break-word";
            container.append(div);
        }
    }
};