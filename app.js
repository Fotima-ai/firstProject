// HTML elementlarini tanlab olamiz
const carImage = document.getElementById('car');
const title = document.getElementById('title');
const numberText = document.getElementById('number');
const colorButtons = document.querySelectorAll('.color');

const carKey = document.getElementById('carKey');
const sound = document.getElementById('sound');

// 1. Ranglarni o'zgartirish mantiqi
colorButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Bosilgan tugmaning 'data-color' qiymatini olamiz (white, black yoki blue)
        const selectedColor = this.getAttribute('white');

        // Mashina rasmini mos ravishda o'zgartiramiz
        // Masalan: ./white.jpg, ./black.jpg, ./blue.jpg
        carImage.src = `./`;

        // Matnlar rangini o'zgartiramiz
        if (selectedColor === 'gray') {
            title.style.color = '#656363';
            numberText.style.color = '#656363';
        } else if (selectedColor === 'red') {
            title.style.color = '#941e1e';
            numberText.style.color = '#941e1e';
        } else if (selectedColor === 'blue') {
            title.style.color = '#1e90ff'; // Och ko'k rang
            numberText.style.color = '#1e90ff';
        }
    });
});

// 2. Start (Kalit) tugmasi bosilganda M5 ovozini chiqarish
carKey.addEventListener('click', function() {
    sound.currentTime = 0; // Ovozni boshidan boshlash uchun
    sound.play();          // Ovozni chalish
});