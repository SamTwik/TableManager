function createEstatisticsData(data, options) {

   // if(!data || data.length == 0) return console.log("A");

    let trsp = {}

    trsp.classes = options.classes || 6
    trsp.distnce = Math.ceil((data.at(-1)-data[0])/trsp.classes)

    return trsp;
}

module.exports = createEstatisticsData;