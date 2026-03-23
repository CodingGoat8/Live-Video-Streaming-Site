

const itemsData = [

    {
        title: "Demo Video",
        thumbnail: "",
        src: "https://files.catbox.moe/hiqkrg.mp4",
        type: "video",
        category: "new"
    },
    

    {
        title: "Demo Photo",
        src: "https://files.catbox.moe/xk5ped.jpg",
        type: "image",
        category: "new"
    },

    {
        title: "Demo Video",
        src: "https://files.catbox.moe/qw9rma.mp4",
        type: "video",
        category: "popular"
    },

    {
        title: "Demo Video",
        src: "https://files.catbox.moe/hhh8hv.mp4",
        type: "video",
        category: "trending"
    },

    {
        title: "Demo Video",
        src: "https://files.catbox.moe/zkbpry.mp4",
        type: "video",
        category: "new"
    },

    {
        title: "The Handsome Hunk",
        src: "https://files.catbox.moe/zl1d7r.jpg",
        type: "image",
        category: "popular"
    },
];


const grid = document.getElementById("grid");

function loadItems(category = 'new') {

    grid.innerHTML = '';

    const filtered = itemsData.filter(item => item.category === category);

    filtered.forEach(item => {

        const div = document.createElement("div");
        div.className = 'item';

        div.setAttribute("data-title", item.title.toLowerCase());

        if (item.type === 'image') {
            div.innerHTML = `
            <img src="${item.src || item.thumbnail}" alt="${item.title}" class="thumbnail">
            <div class="title">${item.title}</div>
            
            `
        }
        else {
            div.innerHTML = `
            <video muted loop controls preload="metadata">
            <source src="${item.src}" type="video/mp4">
            </video>
            <div class="title">${item.title}</div>
            `
        }

        

        div.onclick = () => openModel(item.src, item.type);

        grid.append(div);

    });
};



document.querySelectorAll('.btn-tab').forEach(btn => {

    btn.addEventListener('click', () => {

        document.querySelectorAll('.btn-tab').forEach(b => b.classList.remove('active'));

        btn.classList.add('active');

        const category = btn.getAttribute('data-tab');

        loadItems(category);

        filterItems();

    });

});



function filterItems() {

    const input = document.getElementById('search').value.toLowerCase();

    document.querySelectorAll('.item').forEach(item => {

        const title = item.getAttribute('data-title');

        item.style.display = title.includes(input) ? 'block' : 'none';

    });

}


function openModel(src, type) {

    const model = document.getElementById('model');
    const img = document.getElementById('modelImg');
    const video = document.getElementById('modelVideo');

    if (type === 'video') {
        img.style.display = 'none';
        video.style.display = 'block';
        video.src = src;
        video.load();  // force reload
        video.play().catch(err => console.log("Play error:", err));  // error console mein dikhega

    }
 
    else {
        img.style.display = 'block';
        video.style.display = 'none';
        img.src = src;

    }

    model.style.display = 'flex';

}


function closeModel(e) {

    if (e.target.id == 'model' || e.target.className == 'close') {

        document.getElementById('model').style.display = 'none';

        document.getElementById('modelVideo').pause();

    }

}


loadItems('new');












