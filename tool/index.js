const tableManager = require("../TableManager/src/index.js")

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let numArr = [];
let classes = 0;

function callFunction() {
    console.log(tableManager.getTable(numArr, { classes: classes}));
}

function question(query) {

    switch(query) {
        case "numbers":
            rl.question(`Quais números você quer usar para criar a tabela? (Separe por vírgula e espaço) \n`, numbers => {

                let strNumberArr = numbers.split(", ")
                
                if(strNumberArr.length < 2) {
                    console.log("Você deve separar os números com vírgula e espaço (Ex: 1, 2, 3, 4, 5)")
                    return question("numbers");
                }

                let numberArr = strNumberArr.map(val => parseInt(val));

                console.log(numberArr);
                if(!numberArr.every(val => typeof val === "number")) {
                    console.log("Use apenas números separados por vírgula e espaço")
                    return question("numbers");
                }

                console.log(numberArr);
                numArr = numberArr;
               
                return question("classes");
            });

            break;
        case "classes":
            rl.question(`Quantas classes você quer? (Número maior que 1 e menor que a quantidade de números) \n`, classes => {

                let classesNum = parseInt(classes);

                if(typeof classesNum !== "number" || classesNum <= 1 || classesNum > numArr.length) {
                    console.log("Use apenas números maiores que 1 e menores que a quantidade de números expecificafdos");
                }

                classes = classesNum;
                console.log(classes)
                callFunction();
                rl.close();
            });

            break;
    }
}

function main() {

    question("numbers");
}

main();