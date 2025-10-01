//IMPORTS

let baseClass = require("./handler/BaseClass.js");

let sanitizate = require("./utils/sanitizate.js");

//MAIN FUNCTION

let model = {

    getTable(numbers, options = {}) {

        //sanitize data
        sanitizate(numbers,options)

        //sort numbers
        let numberUse = numbers.sort((a,b) => a-b);

        //call base class
        let createData = new baseClass(numberUse, options);

        //get estatistics data, some data to create classes
        let estatistics = createData.getEstatisticsData();

        //get classes data (will return an empty table)
        let classesData = createData.getClasses(estatistics);

        //put the values in the classesData (empty table)
        let table = createData.getTable(classesData);

        return table;
    }
}

module.exports = model;