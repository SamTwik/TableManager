const createError = require("./errors");

function verificate(numbers, options) {

    //numeric verification (numbers array)
    if(numbers.length <= 1) return createError(10);

    if(!numbers.every(val => typeof val == "number")) return createError(20);

    //options verification (options object)
    if(options.classes && typeof options.classes != "number") return createError(30);
      
    if(options.classes && options.classes <= 1 && options.classes > numbers.length) return createError(40);

    return true;
}

module.exports = verificate;