const {readFile, writeFile} = require('fs');
readFile('./content/first.txt', 'utf-8', (err, result) => {    // this is the callback function we have to add utf-8 to read the file as a string instead of buffer
    if (err) {
        console.log(err);
        return;
    }
    const First = result;
    readFile('./content/second.txt', 'utf-8', (err, result) => {
        if (err) {
            console.log(err);
            return;
        }
        const Second = result;
        
        writeFile('./content/result-async.txt', 'Here is the result: ' + First + Second, (err, result) => {
            if (err) {
                console.log(err);
                return;
            }
    
        });
        
    });
    readFile('./content/result-async.txt', 'utf-8', (err, result) => {
        if (err) {
            console.log(err);
            return;
        }
        console.log(result);
    });
});
