const homeworkList = [
    { title: "Math", content: "Do homework on notebook" },
    { title: "PC", content: "Revise lesson for exam next week" }
];

const feed = document.getElementById("feed");
const delegate = document.getElementById("card-template");

homeworkList.forEach(item => {
    const clone = delegate.content.cloneNode(true);

    clone.querySelector(".hw-title").textContent = item.title;
    clone.querySelector(".hw-content").textContent = item.content;

    feed.appendChild(clone);
});
