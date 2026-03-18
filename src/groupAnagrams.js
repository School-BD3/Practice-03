function groupAnagrams(strs) {
    if (!Array.isArray(strs)) throw new TypeError('Вхід має бути масивом рядків');
    
    const map = new Map();

    for (const str of strs) {
        const key = str.split('').sort().join('');
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(str);
    }

    return Array.from(map.values());
}

if (require.main === module) {
    const readline = require('readline');

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    console.log('Програма групує рядки за анаграмами.');
    rl.question('Введіть масив рядків через кому: ', (input) => {
      try {
        const arr = input.split(',').map(s => s.trim()).filter(s => s.length > 0);
        const result = groupAnagrams(arr);
        console.log('Групи анаграм:');
        console.log(result);
      } catch (err) {
        console.error('Помилка:', err.message);
      }
      rl.close();
    });
}

module.exports = groupAnagrams;