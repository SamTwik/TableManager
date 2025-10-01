let createEstatisticsData = require("./actions/createTable/createEstatisticsData.js");
let createClasses = require("./actions/createTable/createClasses.js");
let createTable = require("./actions/createTable/createTable.js");

class CreateData {

    constructor(numbers, options) {
        this.numbers = numbers;
        this.options = options;
    }

    getEstatisticsData() {
        
        return createEstatisticsData(this.numbers, this.options);
    }

    getClasses(estatisticsData) {
        
        return createClasses(this.numbers, estatisticsData);
    }

    getTable(classesData) {

        return createTable(this.numbers, classesData);
    }
}

module.exports = CreateData;