const convertWind = (wind,unit = "kmh") =>{
    switch (unit){
        case "kmh":
            return wind*3.6;
        case "mph":
            return wind*2.23694;
        case "knots":
            return wind*1.94384;
        default:
            return wind;
               
    }
}

module.exports = convertWind;