const fsPromise = require ('node:fs/promises');
const path = require('path');

const readFileAsync =  async() => {
    try {
         const data = await fsPromise.readFile(path.join(__dirname, "Text", "word.txt"))
        console.log(data.toString());
        await fsPromise.writeFile(path.join(__dirname, "Text", "text.txt"), "Hello Chris")
        console.log('File written successfully');
        
        await fsPromise.appendFile(path.join(__dirname, "Text", "text.txt"), "\nAppended text");
        console.log('Text appended successfully');
        await fsPromise.unlink(path.join(__dirname, "Text", "text.txt"));
        console.log('File deleted successfully');
    } catch (err) {
        console.error('Error reading file:', err);
    }
}
readFileAsync();
console.log("hello promise");


