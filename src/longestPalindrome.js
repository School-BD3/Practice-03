function longestPalindrome(s) {
    if (typeof s !== 'string') throw new TypeError('Вхід має бути рядком');
    if (s.length <= 1) return s;

    let start = 0, end = 0;

    function expandAroundCenter(left, right) {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            left--;
            right++;
        }
        return right - left - 1;
    }

    for (let i = 0; i < s.length; i++) {
        const len1 = expandAroundCenter(i, i);
        const len2 = expandAroundCenter(i, i + 1);
        const len = Math.max(len1, len2);
        if (len > end - start) {
            start = i - Math.floor((len - 1) / 2);
            end = i + Math.floor(len / 2);
        }
    }

    return s.slice(start, end + 1);
}

if (require.main === module) {
    const readline = require('readline');

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    console.log('Програма знаходить найдовший паліндромний підрядок у рядку.');
    rl.question('Введіть рядок: ', (input) => {
        try {
            const result = longestPalindrome(input);
            console.log('Найдовший паліндромний підрядок:');
            console.log(result);
        } catch (err) {
            console.error('Помилка:', err.message);
        }
        rl.close();
    });
}

module.exports = longestPalindrome;