function createClasses(data, estatisticsData) {

    let content = {}

    let atrrDat;

    for(var i = 0; i < estatisticsData.classes; i++) {

        if(!atrrDat) atrrDat = data[0];

        let mainPg = atrrDat+estatisticsData.distnce;

        content[`${atrrDat}-${mainPg}`] = 0;

        atrrDat = mainPg;
        //2+13+13
    }

    return content;
}

module.exports = createClasses;