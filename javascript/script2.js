const events = [
    "Web Development Workshop",
    "Career Day",
    "Programming Club Meeting"
];

console.log("Events " + events);

console.log(events[0]);
console.log(events[1]);
console.log(events[2]);

console.log("Length:", events.length);

events[1] = "Tech Conference";
console.log(events)

events.push("Hackathon");
console.log("Push: ", events)

events.pop();
console.log("Pop: ", events)

const included = events.includes("Tech Conference");
console.log("Includes:", included)

const events2 = [
    "Workshop",
    "Career Day",
    "Hackathon",
    "Club Meeting"
]

const selected = events2.slice(1, 3);
console.log("Slice", selected, events2)

console.log("splice fshirja: ", events2.splice(1, 1), events2);

console.log("Splice Shtimi:", events2.splice(1, 0, "Tech Conference"), events2);

for (let i = 0; i < 5; i++) {
    console.log(i);
}

for (let i = 0; i < events2.length; i++) {
    console.log(events2[i]);
}

for (let event of events2) {
    console.log("Eventi:", event)
}

let j = 0;

while (j < 3) {
    console.log(j);
    j++;
}

const programmingEvent = {
    name: "Web Development Workshop",
    location: "Room 204",
    participants: 25,
    registrationOpen: true
}

console.log(programmingEvent.name); // Dot notation
console.log(programmingEvent["location"]); // Bracket Notation

programmingEvent.location = "Room 100";
console.log("Objekti:", programmingEvent);

programmingEvent.date = " 15 October";
console.log("Data:", programmingEvent);

const events3 = [
    {
        name: "Web Development Workshop",
        location: "Room 204",
        participants: 25,
        registrationOpen: true
    },
    {
        name: "Career Day",
        location: "Room 100",
        participants: 40,
        registrationOpen: true
    },
    {
        name: "Programming Club Meeting",
        location: "Room 500",
        participants: 50,
        registrationOpen: false
    }
]

console.log(events3[1].location)
console.log(events3[events3.length - 1]["registrationOpen"]);

for (let event of events3) {
    console.log("Eventi", event.name, event.location)
}

const eventNames = events3.map(function (event) {
    return event.name
})

// ose arrow function
const eNames = events3.map((event) => event.name)
console.log("Map: ", eventNames, eNames, events3)

const popularEvents = events3.filter(function (data) {
    return data.participants > 25
})

// ose arrow function
const pEvents = events3.filter((element) => element.participants > 25)

console.log("Filter", popularEvents, pEvents, events3)

const foundEvent = events3.find(function (event) {
    return event.name === "Career Day";
})

// ose arrow function
const found = events3.find((el) => el.name === "Career Day");
console.log("Find", foundEvent, found, events3);

// console.log(5 === "5")


const button = document.querySelector("#myButton");

console.log("Buttoni", button)

button.addEventListener("click", () => {
    alert("Welcome to CampusHub");
})

document.getElementById("myButton");

const texts = document.querySelectorAll(".text");
console.log("Selector All", texts);

const title = document.querySelector("#heading");
title.textContent = "Welcome to CampusHub";
title.innerHTML = "<span>this is a span</span>"

const container = document.querySelector("#events");

const newElement = document.createElement("p");

newElement.textContent = "This is a paragraph";
newElement.style.color = "red";
container.appendChild(newElement);


const addBtn = document.querySelector("#add-highlight");

addBtn.addEventListener("click", () => {
    const card = document.querySelector(".event-card");

    card.classList.add("highlight");
})

const removeBtn = document.querySelector("#remove-highlight");

removeBtn.addEventListener("click", () => {
    const card = document.querySelector(".event-card");

    card.classList.remove("highlight");
})

const toggleBtn = document.querySelector("#toggle-highlight");

toggleBtn.addEventListener("click", () => {
    const card = document.querySelector(".event-card");

    card.classList.toggle("highlight");
})

const form = document.querySelector("#contactForm");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const message = document.querySelector("#message-text").value;

    console.log("name:", name, email, message);

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields");
        return;
    } else {

        localStorage.setItem("username", "studenti");
        alert("Form submitted successfully");

        form.reset();
    }

})

const username = localStorage.getItem("username");
console.log("username", username);

localStorage.removeItem("username");

localStorage.clear();

const localEvents = [
    "Workshop",
    "Career Day",
    "Hackathon"
]

localStorage.setItem("events", JSON.stringify(localEvents));

const savedEvents = JSON.parse(localStorage.getItem("events"));
console.log("events", savedEvents);


// fetch("https://jsonplaceholder.typicode.com/posts")
// .then((response) =>response.json())
// .then((data) => console.log("Data", data))
// .catch((error) => console.log("error", error));

const postsContainer = document.querySelector("#posts");

fetch("https://jsonplaceholder.typicode.com/posts")
    .then((response) => response.json())
    .then((data) => {
        console.log("Data", data);
        data.slice(0, 5).forEach((post) => {
            const title = document.createElement("h3");
            title.textContent = post.title;

            postsContainer.appendChild(title);
        })
    })
    .catch((error) => console.log("error", error));