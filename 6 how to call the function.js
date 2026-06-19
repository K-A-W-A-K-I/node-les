//how we call a function from another file
const sayhi = require('./5 utils');
const names = require('./4 firstmodule');
//
sayhi('susan');
sayhi(names.jhon);
sayhi(names.peter);
