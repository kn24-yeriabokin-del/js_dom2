const gallery = document.getElementById("gallery");
const loadMoreBtn = document.getElementById("loadMore");
const clearBtn = document.getElementById("clear");
const deleteLastBtn = document.getElementById("deleteLast");
const reverseBtn = document.getElementById("reverse");

let usedIds = new Set();

async function loadImages(count = 4) {
    const response = await fetch("https://picsum.photos/v2/list?limit=100");
    const data = await response.json();

    let added = 0;

    for (let img of data) {
        if (!usedIds.has(img.id)) {
            addImageToGallery(img.download_url);
            usedIds.add(img.id);
            added++;
        }
        if (added === count) break;
    }
}

function addImageToGallery(url) {
    const img = document.createElement("img");
    img.src = url;
    gallery.appendChild(img);
}

loadMoreBtn.onclick = () => loadImages();

clearBtn.onclick = () => {
    gallery.innerHTML = "";
    usedIds.clear();
};

deleteLastBtn.onclick = () => {
    const images = gallery.querySelectorAll("img");
    if (images.length > 0) {
        const last = images[images.length - 1];
        last.remove();
    }
};

reverseBtn.onclick = () => {
    let images = Array.from(gallery.children).reverse();
    gallery.innerHTML = "";
    images.forEach(img => gallery.appendChild(img));
};

loadImages();
