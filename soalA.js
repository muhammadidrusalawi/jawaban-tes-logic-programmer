function sortMixedArray(arr) {
    const strings = arr.filter(item => typeof item === 'string').sort();
    const numbers = arr.filter(item => typeof item === 'number').sort((a, b) => a - b);
    return [...strings, ...numbers];
}

const input = [12, 9, 30, "A", "M", 99, 82, "J", "N", "B"];
const output = sortMixedArray(input);
console.log("Hasil Soal A:", output);