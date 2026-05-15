const weatherModel = require("../models/Weathermodel");

exports.getWeather = (req,res) => {
    res.render("index",{
        weather:null,
        error:null
    });
}
exports.postWeatherByCity = async (req,res) => {
    const city = req.body.city;
    if(!city){
        return res.status(400).json({error:"Please enter a city name"});
    }
    try {
        const weatherData = await weatherModel.getWeatherByCity(city); 
        res.json({weather:weatherData});
    }catch (err){
        res.json({
            error: err.message
        });
    }
}
exports.postWeatherByCoords = async (req,res) => {
    const {lat,lon} = req.body;
    if(!lat || !lon){
        return res.status(400).json({error:"Please enter a city name"});
    }
    try {
        const weatherData = await weatherModel.getWeatherByCoords(lat,lon); 
        res.json({weather:weatherData});
    }catch (err){
        res.json({
            error: err.message
        });
    }
}