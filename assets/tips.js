document.addEventListener("DOMContentLoaded", () => {
    const tipsContainer = document.getElementById("tipsContainer");
    const addTipForm = document.getElementById("addTipForm");
    const addNewTipBtn = document.getElementById("addNewTip");
    const saveTipBtn = document.getElementById("saveTip");
    const tipText = document.getElementById("tipText");

    // Загружаем сохранённые советы из LocalStorage
    let savedTips = JSON.parse(localStorage.getItem("tips")) || [];
    savedTips.forEach(text => createTip(text));

    // Функция создания блока-совета
    function createTip(text) {
        const tip = document.createElement("div");
        tip.classList.add("tip");
        tip.innerHTML = `
            <h3>Совет</h3>
            <p>${text}</p>
        `;
        tipsContainer.appendChild(tip);
    }

    // Сохранение совета
    saveTipBtn.addEventListener("click", () => {
        const text = tipText.value.trim();

        // Создаём блок даже если пусто (по условию)
        createTip(text || "");

        // Сохраняем в localStorage
        savedTips.push(text);
        localStorage.setItem("tips", JSON.stringify(savedTips));

        // Очищаем поле
        tipText.value = "";
    });

    // Добавляем новую форму
    addNewTipBtn.addEventListener("click", () => {
        const newForm = addTipForm.cloneNode(true);
        const textarea = newForm.querySelector("textarea");
        const saveBtn = newForm.querySelector("button");

        textarea.value = "";

        saveBtn.addEventListener("click", () => {
            const text = textarea.value.trim();
            createTip(text || "");
            savedTips.push(text);
            localStorage.setItem("tips", JSON.stringify(savedTips));
            textarea.value = "";
        });

        tipsContainer.after(newForm);
    });
});