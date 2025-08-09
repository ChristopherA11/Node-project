const fs = require('node:fs');

if (!fs.existsSync('./new')){
fs.mkdir('./new', err => {
    if(err) throw err;
    console.log('Directory created successfully');
})
}
else {
    fs.rmdir('./new', err => {
    if(err) throw err;
    console.log('Directory removed successfully');
    })
}