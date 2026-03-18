function zigzagConversion(s, numRows) {
    if (typeof s !== 'string') throw new TypeError('Вхід має бути рядком');
    if (typeof numRows !== 'number' || numRows <= 0) throw new TypeError('numRows має бути додатнім числом');

    if (numRows === 1 || s.length <= numRows) return s;

    const rows = Array.from({length: numRows}, () => []);
    let currentRow = 0;
    let goingDown = false;

    for (const char of s) {
        rows[currentRow].push(char);
        if (currentRow === 0 || currentRow === numRows - 1) goingDown = !goingDown;
        currentRow += goingDown ? 1 : -1;
    }

    return rows.map(r => r.join('')).join('');
}

if (require.main === module) {
    const readline = require('readline');

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    console.log('Програма перетворює рядок у зигзагоподібне розташування.');
    rl.question('Введіть рядок: ', (input) => {
        rl.question('Введіть кількість рядків (numRows): ', (numRowsStr) => {
            try {
                const numRows = parseInt(numRowsStr.trim());
                const result = zigzagConversion(input, numRows);
                console.log('Зигзагоподібне перетворення:');
                console.log(result);
            } catch (err) {
                console.error('Помилка:', err.message);
            }
            rl.close();
        });
    });
}

module.exports = zigzagConversion;