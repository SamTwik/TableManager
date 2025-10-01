function createTable(data, classesData) {

    Object.keys(classesData).forEach((classe, classNumber) => {
        
        let splitNumbers = classe.split('-');
        let firstNumber = parseInt(splitNumbers[0])
        let secondNumber = parseInt(splitNumbers[1]);

        data.forEach(num => {

            let checkSize = num >= firstNumber && num < secondNumber

            if(classNumber == Object.keys(classesData).length-1) {
                checkSize = num >= firstNumber && num <= secondNumber;
            }

            if(checkSize) {
                classesData[classe] += 1;
            }
        })
        
    })

    return classesData;
    //console.log(pointedData);
}

module.exports = createTable;