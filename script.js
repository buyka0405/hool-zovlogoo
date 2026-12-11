document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("recommendationForm");
    if (form) form.addEventListener("submit", recommend);

    bindRange("age", "ageValue", "", "ageBubble");
    bindRange("weight", "weightValue", " кг", "weightBubble");
    bindRange("height", "heightValue", " см", "heightBubble");
});

function bindRange(inputId, outputId, suffix = "", bubbleId = "") {
    const input = document.getElementById(inputId);
    const output = document.getElementById(outputId);
    const bubble = bubbleId ? document.getElementById(bubbleId) : null;
    if (!input || !output) return;

    const updateOutput = () => {
        const text = input.value + suffix;
        output.textContent = text;
        if (bubble) bubble.textContent = text;

        const progress = ((input.value - input.min) / (input.max - input.min)) * 100;
        input.style.background = `linear-gradient(to right, var(--green) 0%, var(--green) ${progress}%, #dce6de ${progress}%, #dce6de 100%)`;
        if (bubble) bubble.parentElement.style.setProperty("--range-progress", progress + "%");
    };

    input.addEventListener("input", updateOutput);
    updateOutput();
}

function recommend(event) {
    if (event) event.preventDefault();
    const age = Number(document.getElementById("age")?.value);
    const weight = Number(document.getElementById("weight")?.value);
    const height = Number(document.getElementById("height")?.value);
    const gender = document.querySelector('input[name="gender"]:checked')?.value || "female";
    const goal = document.getElementById("goal")?.value;
    const diet = document.getElementById("diet")?.value || "meat-grain";

    if (!age || !weight || !height) {
        alert("Нас, жин, өндрөө бүрэн оруулна уу.");
        return;
    }

    const heightMeters = height / 100;
    const bmi = weight / (heightMeters * heightMeters);
    const bmiStatus = bmi < 18.5
        ? "Жингийн дутагдал"
        : bmi < 25
            ? "Эрүүл жин"
            : bmi < 30
                ? "Илүүдэл жин"
                : "Таргалалт";

    sessionStorage.setItem("smartFoodProfile", JSON.stringify({
        age,
        weight,
        height,
        gender,
        bmi: bmi.toFixed(1),
        bmiStatus,
        goal,
        diet
    }));

    window.location.href = "result.html";
}
