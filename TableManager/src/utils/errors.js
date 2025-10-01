function createError(code) {

    let errors = {
        10: "Insira uma array com o tamanho maior que 0",
        20: "Insira apenas números na array",
        30: "O número de classes deve ser um número",
        40: "O número de classes deve ser maior que 1 e menor que o maior número da array"
    }

    let err = {
        code,
        message: errors[code]
    }

    throw new Error(JSON.stringify(err, null, 2));
}

module.exports = createError;