function lengthOfLongestSubstring(s) {
    if (typeof s !== 'string') throw new TypeError('Input must be a string');
    const set = new Set();
    let left = 0, maxLen = 0;

    for (let right = 0; right < s.length; right++) {
        while (set.has(s[right])) {
            set.delete(s[left]);
            left++;
        }
        set.add(s[right]);
        maxLen = Math.max(maxLen, right - left + 1);
    }

    return maxLen;
}

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Введіть рядок: ', (input) => {
  try {
    const result = lengthOfLongestSubstring(input);
    console.log(`Довжина найдовшого підрядка без повторів: ${result}`);
  } catch (err) {
    console.error('Помилка:', err.message);
  }
  rl.close();
});

module.exports = lengthOfLongestSubstring;