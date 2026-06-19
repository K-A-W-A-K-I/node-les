const {readFileSync, writeFileSync} = require('fs');
const First = readFileSync('./content/first.txt', 'utf-8');
const Second = readFileSync('./content/second.txt', 'utf-8');

console.log(First, Second);

writeFileSync('./content/result-sync.txt', 'Here is the result: ' +First + Second );// add , {flag: 'a'} so it wont remove the previous content and add to it instead