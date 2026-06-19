//how we call a function from another file
const sayhi = require('./5 utils');
const names = require('./4 firstmodule');
//
sayhi('susan');
sayhi(names.jhon);
sayhi(names.peter);
console.log(names.item[0]);

require('./7 mind granade');//if we have functions in the file in require we can call them without assigning them to a variable, but if we want to use the functions in the file we need to assign them to a variable and then call them