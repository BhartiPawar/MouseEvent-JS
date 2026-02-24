let box = document.getElementById("box");
let btn = document.getElementById("btn");

const clickEvents = () => {
    console.log("click");
    box.style.backgroundColor = "#5d550c";
};

const dblEvents = () => {
    console.log("dblclick");
    box.classList.add("addTransition");
};

const handleMouseEvents1 = () => {
    box.classList.add("addTransition1");
};

const handleMouseEvents2 = () => {
    box.classList.add("addTransition2");
};

const handleMouseEvents3 = () => {
    box.classList.add("addTransition3");
};


const handleMouseEvents4 = () => {
    box.classList.add("addTransition4");
};

btn.addEventListener("click", clickEvents);

btn.addEventListener("dblclick", dblEvents);

box.addEventListener("mouseover", handleMouseEvents1);

box.addEventListener("mouseout", handleMouseEvents2);

box.addEventListener("mousedown", handleMouseEvents3);

box.addEventListener("mouseup", handleMouseEvents4);
