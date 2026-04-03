function countAndSortChars(str) {
    const freq = {};
    for (let char of str) {
        if (char === ' ') continue;
        freq[char] = (freq[char] || 0) + 1;
    }

    const sortedKeys = Object.keys(freq).sort();
    const result = {};
    for (let key of sortedKeys) {
        result[key] = freq[key];
    }
    return result;
}

console.log("Input: 'Hello World'");
console.log("Output:", countAndSortChars("Hello World"));

console.log("\nInput: 'Bismillah'");
console.log("Output:", countAndSortChars("Bismillah"));

console.log("\nInput: 'MasyaIllah'");
console.log("Output:", countAndSortChars("MasyaIllah"));