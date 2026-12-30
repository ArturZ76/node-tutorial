// const add = require('./modules/add'); -- old version
import add from './modules/add.js';
console.log("Hello from Index.js");
const sum = add(4, 6);
const sum2 = add(22, 1);
console.log(sum);
console.log(sum2);

