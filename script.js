function caesar(str, shift) {
    const alphabetEng = "abcdefghijklmnopqrstuvwxyz";
    const alphabetUkr = "абвгґдеєжзиіїйклмнопрстуфхцчшщьюя";
    const alphabetRu  = "абвгдеёжзийклмнопрстуфхцчшщъыьэюя";

    return str.split("").map(char => {
        const lower = char.toLowerCase();

        let alphabet =
            alphabetEng.includes(lower) ? alphabetEng :
            alphabetUkr.includes(lower) ? alphabetUkr :
            alphabetRu.includes(lower)  ? alphabetRu  : null;

        if (!alphabet) return char;

        const isUpper = char === char.toUpperCase();
        const index = alphabet.indexOf(lower);
        const newIndex = (index + shift + alphabet.length) % alphabet.length;

        const shifted = alphabet[newIndex];
        return isUpper ? shifted.toUpperCase() : shifted;
    }).join("");
}

function encode() {
    const text = document.getElementById("inputText").value;
    const shift = parseInt(document.getElementById("shift").value);
    document.getElementById("outputText").value = caesar(text, shift);
}

function decode() {
    const text = document.getElementById("inputText").value;
    const shift = -parseInt(document.getElementById("shift").value);
    document.getElementById("outputText").value = caesar(text, shift);
}