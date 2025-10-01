const tableManager = require("../TableManager/src/index.js")

let numbers = [1,2,3,4,5,6,7,8,9,10]

console.log(tableManager.getTable(numbers, { classes: 6}));