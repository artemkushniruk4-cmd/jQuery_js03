document.addEventListener("DOMContentLoaded", function () {
    const output = document.getElementById('output');

    // Функція для красивого виведення результатів на сторінку
    function printResult(title, content) {
        output.innerHTML += '<h3>' + title + '</h3><p>' + content + '</p><hr>';
    }

    // Завдання 1: 
    function countSpaces(str) {
        return str.split(' ').length - 1;
    }
    const text1 = "Привіт світ! Це тестовий рядок для лабораторної.";
    printResult("Завдання 1: Кількість пробілів",
        "Рядок: '" + text1 + "'<br>Пробілів: <b>" + countSpaces(text1) + "</b>");

    // Завдання 2: 
    function capitalizeFirstLetter(str) {
        if (!str) return str;
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
    const text2 = "hello world знову";
    printResult("Завдання 2: Перший символ у верхній регістр",
        "Було: '" + text2 + "'<br>Стало: <b>" + capitalizeFirstLetter(text2) + "</b>");

    // Завдання 3: 
    function countWords(str) {
        const trimmed = str.trim();
        if (trimmed === "") return 0;
        return trimmed.split(/\s+/).length;
    }
    const text3 = " JavaScript   це дуже цікава мова  ";
    printResult("Завдання 3: Кількість слів у рядку",
        "Рядок: '" + text3 + "'<br>Слів: <b>" + countWords(text3) + "</b>");

    // Завдання 4: 
    function makeAbbreviation(phrase) {
        return phrase
            .split(/\s+/)
            .map(word => word.charAt(0).toUpperCase())
            .join('');
    }
    const phrase1 = "cascading style sheets";
    const phrase2 = "об'єктно орієнтоване програмування";
    printResult("Завдання 4: Аブレвіатура",
        "'" + phrase1 + "' -> <b>" + makeAbbreviation(phrase1) + "</b><br>" +
        "'" + phrase2 + "' -> <b>" + makeAbbreviation(phrase2) + "</b>");

    // Завдання 5: 
    function isPalindrome(str) {
        const cleanStr = str.toLowerCase().replace(/[^a-яієґуоаиеії]/g, ''); // прибираємо пробіли та апострофи
        const reversedStr = cleanStr.split('').reverse().join('');
        return cleanStr === reversedStr;
    }
    const word1 = "А роза упала на лапу Азора";
    const word2 = "Програмування";
    printResult("Завдання 5: Перевірка на паліндром",
        "'" + word1 + "': <b>" + (isPalindrome(word1) ? "Паліндром" : "Не паліндром") + "</b><br>" +
        "'" + word2 + "': <b>" + (isPalindrome(word2) ? "Паліндром" : "Не паліндром") + "</b>");

    // Завдання 6: 
    function parseUrl(urlStr) {
        try {
            const url = new URL(urlStr);
            const protocol = url.protocol.replace(':', '');
            const domain = url.hostname;
            const path = url.pathname;
            return "протокол: " + protocol + ", домен: " + domain + ", шлях: " + path;
        } catch (e) {
            return "Некоректний URL";
        }
    }
    const testUrl = "https://itstep.org";
    printResult("Завдання 6*: Інформація про URL",
        "URL: " + testUrl + "<br>Результат: <b>" + parseUrl(testUrl) + "</b>");
});
