function compress(chars) {
    if (!Array.isArray(chars)) throw new TypeError('Вхід має бути масивом символів');
    if (chars.length === 0) return 0;

    let write = 0;
    let i = 0;

    while (i < chars.length) {
        const currentChar = chars[i];
        let count = 0;

        while (i < chars.length && chars[i] === currentChar) {
            i++;
            count++;
        }

        chars[write] = currentChar;
        write++;

        if (count > 1) {
            const countStr = String(count);
            for (const c of countStr) {
                chars[write] = c;
                write++;
            }
        }
    }

    return write;
}

if (require.main === module) {
    const readline = require('readline');

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    console.log('Програма стискає масив символів in-place.');
    rl.question('Введіть масив символів через кому: ', (input) => {
        try {
            const chars = input.split(',').map(s => s.trim()).filter(s => s.length > 0);
            const length = compress(chars);
            console.log('Стиснутий масив символів:');
            console.log(chars.slice(0, length));
            console.log(`Довжина стисненого рядка: ${length}`);
        } catch (err) {
            console.error('Помилка:', err.message);
        }
        rl.close();
    });
}

module.exports = compress;