function pattern_count(text, pattern) {
    if (pattern.length === 0) return 0;
    if (pattern.length > text.length) return 0;

    let count = 0;
    for (let i = 0; i <= text.length - pattern.length; i++) {
        let match = true;
        for (let j = 0; j < pattern.length; j++) {
            if (text[i + j] !== pattern[j]) {
                match = false;
                break;
            }
        }
        if (match) count++;
    }
    return count;
}

console.log("pattern_count('palindrom', 'ind') =>", pattern_count("palindrom", "ind"));
console.log("pattern_count('ababab', 'aba') =>", pattern_count("ababab", "aba"));
console.log("pattern_count('abakadabra', 'ab') =>", pattern_count("abakadabra", "ab"));
console.log("pattern_count('aaaaaa', 'aa') =>", pattern_count("aaaaaa", "aa"));
console.log("pattern_count('hello', '') =>", pattern_count("hello", ""));
console.log("pattern_count('hell', 'hello') =>", pattern_count("hell", "hello"));