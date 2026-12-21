// MXriseLS - Main JavaScript

document.addEventListener("DOMContentLoaded", () => {
    console.log("MXriseLS successfully loaded!");

    const menuItems = document.querySelectorAll("nav a");

    menuItems.forEach(item => {
        item.addEventListener("click", () => {
            menuItems.forEach(link => link.classList.remove("active"));
            item.classList.add("active");
        });
    });
});

function startLearning() {
    openModule("Listening");
}

function openModule(moduleName) {
    const modules = {
        Listening: {
            title: "Train Your Ears",
            description: "Improve your English listening skills.",
            lessons: [
                "A Day in London",
                "Daily Conversations",
                "Understanding Fast Speech",
                "British English",
                "American English"
            ]
        },
        Reading: {
            title: "Improve Your Reading",
            description: "Develop reading comprehension.",
            lessons: ["Daily Life", "Science", "Technology", "Education"]
        },
        Writing: {
            title: "Master Your Writing",
            description: "Practice English writing.",
            lessons: ["Informal Letters", "Formal Letters", "Essays"]
        },
        Speaking: {
            title: "Speak with Confidence",
            description: "Improve your speaking skills.",
            lessons: ["Daily Speaking", "Describe a Picture", "Discussion"]
        },
        Shadowing: {
            title: "Shadowing Practice",
            description: "Practice pronunciation and fluency.",
            lessons: ["Daily Conversations", "Natural English"]
        },
        Practice: {
            title: "Mock Practice",
            description: "Test your English skills.",
            lessons: ["Listening Test", "Reading Test", "Mixed Test"]
        }
    };

    const module = modules[moduleName];

    if (!module) return;

    let container = document.getElementById("learning-module");

    if (!container) {
        container = document.createElement("div");
        container.id = "learning-module";
        document.body.appendChild(container);
    }

    container.innerHTML = `
        <div class="learning-content">
            <button onclick="closeModule()">← Dashboard</button>

            <h2>${moduleName.toUpperCase()} PRACTICE</h2>
            <h1>${module.title}</h1>
            <p>${module.description}</p>

            <div class="lesson-list">
                ${module.lessons.map((lesson, index) => `
                    <div class="lesson-card">
                        <span>Lesson ${index + 1}</span>
                        <h3>${lesson}</h3>
                        <button onclick="startLesson('${moduleName}', ${index})">
                            Start Lesson →
                        </button>
                    </div>
                `).join("")}
            </div>
        </div>
    `;

    container.style.display = "block";
    container.scrollIntoView({ behavior: "smooth" });
}

function closeModule() {
    const container = document.getElementById("learning-module");

    if (container) {
        container.remove();
    }
}

function startLesson(module, index) {
    alert(
        module + " - Lesson " + (index + 1) +
        "\nYour lesson is ready!"
    );
}
