const fs = require('fs');
const path = require('path');

let lastSize = 0;

async function nmwf(msg) {
    const filePath = path.join(__dirname, '../files.txt');
    const dataEntry = `${JSON.stringify(msg)}`;
    fs.appendFile(filePath, dataEntry, (err) => {
        if (err) {
            console.error(err);
        } else {
           dataEntry.trim()
        }
    });
    // fs.watch(filePath, (event) => {
    //     console.log(`Event: ${event}`);
    //     if (event === 'change') {
    //         fs.stat(filePath, (err, stats) => {
    //             if (err) return console.error(err);

    //             if (stats.size > lastSize) {
    //                 const readStream = fs.createReadStream(filePath, {
    //                     start: lastSize,
    //                     end: stats.size - 1,
    //                     encoding: 'utf8'
    //                 });

    //                 readStream.on('data', (chunk) => {
    //                     console.log(`New data: ${chunk}`);
    //                 });

    //                 lastSize = stats.size; 
    //             }
    //         });
    //     }
    // });
    // fs.stat(filePath, (err, stats) => {
    //     if (!err) lastSize = stats.size;
    // });
}

module.exports = { nmwf };
    
