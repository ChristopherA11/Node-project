const fs = require('node:fs');
const path = require('path');


const rs = fs.createReadStream(path.join(__dirname, "Text", "word.txt"), {encoding:'utf8'}) // big file read stream is created
const ws = fs.createWriteStream(path.join(__dirname, "Text", "write.txt"));

rs.on("data",(datachunk) => {
    console.log("Data chunk received:", datachunk); // This will log each chunk of data received
    ws.write(datachunk);
});

// rs.pipe(ws);