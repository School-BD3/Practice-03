const assert = require('assert');
const lengthOfLongestSubstring = require('../src/longestSubstring.js');
const groupAnagrams = require('../src/groupAnagrams.js');
const longestPalindrome = require('../src/longestPalindrome.js');
const compress = require('../src/stringCompression.js');
const zigzagConversion = require('../src/zigzagConversion.js');

// Тести для lengthOfLongestSubstring
try {
    // Базові тести
    assert.strictEqual(lengthOfLongestSubstring("abcabcbb"), 3, 'Тест 1 не пройдено'); // "abc"
    assert.strictEqual(lengthOfLongestSubstring("bbbbb"), 1, 'Тест 2 не пройдено'); // "b"
    assert.strictEqual(lengthOfLongestSubstring("pwwkew"), 3, 'Тест 3 не пройдено'); // "wke"
    
    // Порожній рядок
    assert.strictEqual(lengthOfLongestSubstring(""), 0, 'Тест 4 не пройдено');
    
    // Рядок без повторень
    assert.strictEqual(lengthOfLongestSubstring("abcdef"), 6, 'Тест 5 не пройдено');
    
    // Рядок з унікальними символами в кінці
    assert.strictEqual(lengthOfLongestSubstring("aab"), 2, 'Тест 6 не пройдено'); // "ab"
    
    // Edge case: усі різні символи
    assert.strictEqual(lengthOfLongestSubstring(" "), 1, 'Тест 7 не пройдено');
    
    console.log('Тести groupAnagrams пройдені!');
} catch (err) {
    console.error('Тести groupAnagrams не пройдено:', err.message);
}





try {
    // Тест 1: приклад із завдання
    assert.deepStrictEqual(
        groupAnagrams(["eat","tea","tan","ate","nat","bat"]).map(arr => arr.sort()),
        [["eat","tea","ate"].sort(), ["tan","nat"].sort(), ["bat"].sort()],
        'Тест 1 не пройдено'
    );

    // Тест 2: порожній масив
    assert.deepStrictEqual(groupAnagrams([]), [], 'Тест 2 не пройдено');

    // Тест 3: масив без анаграм
    assert.deepStrictEqual(
        groupAnagrams(["abc","def","ghi"]).map(arr => arr.sort()),
        [["abc"],["def"],["ghi"]],
        'Тест 3 не пройдено'
    );

    // Тест 4: всі слова однакові
    assert.deepStrictEqual(
        groupAnagrams(["a","a","a"]),
        [["a","a","a"]],
        'Тест 4 не пройдено'
    );

    // Тест 5: різні довгі анаграми
    assert.deepStrictEqual(
        groupAnagrams(["listen","silent","enlist","google","gogole"]).map(arr => arr.sort()),
        [["listen","silent","enlist"].sort(), ["google","gogole"].sort()],
        'Тест 5 не пройдено'
    );

    console.log('Тести lengthOfLongestSubstring пройдені!');
} catch (err) {
    console.error('Помилка тесту:', err.message);
}






function isPalindrome(s) {
    return s === s.split('').reverse().join('');
}

try {
    const testCases = [
        {input: "babad", length: 3}, // "bab" или "aba"
        {input: "cbbd", length: 2},  // "bb"
        {input: "a", length: 1},
        {input: "ac", length: 1},    // "a" или "c"
        {input: "racecar", length: 7},
        {input: "", length: 0},
    ];

    for (const {input, length} of testCases) {
        const result = longestPalindrome(input);
        assert.strictEqual(result.length, length, `Невірна довжина для "${input}"`);
        assert.ok(isPalindrome(result), `"${result}" не є паліндромом`);
    }

    console.log('Тести longestPalindrome пройдені!');
} catch (err) {
    console.error('Тест longestPalindrome не пройдено:', err.message);
}





try {
    let arr = ["a","a","b","b","c","c","c"];
    let len = compress(arr);
    assert.strictEqual(len, 6);
    assert.deepStrictEqual(arr.slice(0, len), ['a','2','b','2','c','3']);

    arr = ["a"];
    len = compress(arr);
    assert.strictEqual(len, 1);
    assert.deepStrictEqual(arr.slice(0, len), ['a']);

    arr = ["a","b","b","b","b","b","b","b","b","b","b","b","b"];
    len = compress(arr);
    assert.strictEqual(len, 4); // a b12
    assert.deepStrictEqual(arr.slice(0, len), ['a','b','1','2']);

    arr = ["a","a","a","b","b","a","a"];
    len = compress(arr);
    assert.strictEqual(len, 6); // a3b2a2
    assert.deepStrictEqual(arr.slice(0, len), ['a','3','b','2','a','2']);

    console.log('Тести stringCompression пройдені!');
} catch (err) {
    console.error('Тест stringCompression не пройдено:', err.message);
}






try {
    assert.strictEqual(zigzagConversion("PAYPALISHIRING", 3), "PAHNAPLSIIGYIR");
    assert.strictEqual(zigzagConversion("PAYPALISHIRING", 4), "PINALSIGYAHRPI");
    assert.strictEqual(zigzagConversion("A", 1), "A");
    assert.strictEqual(zigzagConversion("AB", 1), "AB");
    assert.strictEqual(zigzagConversion("AB", 2), "AB");

    console.log('Тести zigzagConversion пройдені!');
} catch (err) {
    console.error('Тест zigzagConversion не пройдено:', err.message);
}