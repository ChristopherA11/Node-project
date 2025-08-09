console.log(__dirname);
const {readFile, writeFile, appendFile, unlink} = require('node:fs');
const path = require('path');

readFile(path.join(__dirname,'Text','word.txt'), (err, data) => {
    if (err) throw err;
    console.log(data.toString());
    
})

writeFile(path.join(__dirname,'Text','text.txt'), 'Hello text', (err) => {
    if (err) throw err;
    console.log('File written successfully');
});

appendFile(path.join(__dirname,'Text','text.txt'), '\nAppended text', (err) => {
    if (err) throw err;
    console.log('Text appended successfully');
});

// unlink(path.join(__dirname,'Text','text.txt'), (err) => {
//     if (err) throw err;
//     console.log('File deleted successfully');
// });

process.on('uncaughtException', (err) => {
    console.error('There was an uncaught error', err.message);
    // process.exit(1); // Uncomment to exit the process on error
});

const math = require('./math.js');
console.log(math.add(5, 3));
console.log(math.subtract(5, 3));