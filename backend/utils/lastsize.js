// const fs = require("fs");

// function readLastAppendedLine(filePath, callback) {
//     fs.readFile(filePath, "utf8", (err, data) => {
//         if (err) return callback(err);

//         const lines = data.trim().split("\n");
//         const lastLine = lines[lines.length - 1] || null;
//         callback(null, lastLine);
//     });
// }

// module.exports = { readLastAppendedLine };
