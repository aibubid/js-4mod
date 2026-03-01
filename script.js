/* Функция для обновления главного блока */
function upDate(previewPic) {
    console.log("Event triggered: upDate");
    console.log("Alt text: " + previewPic.alt);
    console.log("Source: " + previewPic.src);

    const imageDiv = document.getElementById('image');
    
    // Меняем текст и фон
    imageDiv.innerHTML = previewPic.alt;
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

/* Функция для сброса состояния */
function undo() {
    console.log("Event triggered: undo");
    
    const imageDiv = document.getElementById('image');
    
    // Возвращаем исходные значения
    imageDiv.style.backgroundImage = "url('')";
    imageDiv.innerHTML = "Hover over an image below to display here.";
}

/* Функция, запускаемая при onload */
function addTabFocus() {
    console.log("Page loaded. Adding tabfocus attributes...");
    
    // 1. Получаем все изображения с классом preview
    const images = document.querySelectorAll('.preview');
    
    // 2. Цикл for для добавления tabindex каждому изображению
    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute('tabindex', '0');
        console.log("Tabindex added to image " + (i + 1));
    }
}
