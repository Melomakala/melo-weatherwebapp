const axios = require("axios");
const { formattedDate, formattedTime } = require("../utils/formatedatetime");
const convertWind = require("../utils/convertwind");
const cache = {};

// เช็คว่ามี cache อยู่ไหม ถ้ามี ไช้อันเดิม ถ้ามี ส่งค่า null ออกไป
const getCachedData = (key) =>{
    const currentTime = Date.now();
    if(cache[key]&&cache[key].expiry>currentTime){
        return cache[key].data;
    }
    return null
}
// เซ็ตcache ถ้ายังไม่มี
const setCachedData = (key,data,ttl = 600000) => {
    cache[key] = {
        data,
        expiry:Date.now() + ttl
    }

}

// ส่งค่าออกมาจากapi ไป controller
getWeatherData = async (url, key) => {
  try {
    const response = await axios.get(url);
    const data = response.data;
    if (!data || !data.name) {
      throw new Error(`"${key}" not found.`);
    }

    const now = new Date();
    const weatherData = {
      weather: data.weather[0].description,
      weathericon: data.weather[0].icon,
      temp: Math.floor(data.main.temp),
      temp_min: Math.floor(data.main.temp_min),
      temp_max: Math.floor(data.main.temp_max),
      humidity: data.main.humidity,
      wind: Math.floor(convertWind(data.wind.speed, "kmh")),
      name_city: data.name,
      date: formattedDate(now),
      time: formattedTime(now),
    };

    setCachedData(key,weatherData);
    return weatherData;
  } catch (error) {
    if (error.response) {
      if (error.response.status === 404) {
        throw new Error(`"${key}" not found.`);
      }
      throw new Error(
        `API Error (${error.response.status}): ${error.response.data.message}`
      );
    } else {
      throw new Error(
        "Unable to fetch weather data. Please check your connection."
      );
    }
  }
};
//รับ input ด้วย ชื่อเมือง แล้วส่ง api ไปไห้ getWeatherData
exports.getWeatherByCity = async (city) =>{
    const key = `City:${city}`;
    const cacheData = getCachedData(key);
    if(cacheData){
        return cacheData;
    }
    const apiKey = process.env.API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    return getWeatherData(url, key);
}
// รับ input ด้วย location แล้วส่ง api ไปไห้ getWeatherData
exports.getWeatherByCoords = async (lat, lon) =>{
    const key = `Coords:${lat},${lon}`;
    const cacheData = getCachedData(key);
    if(cacheData){
        return cacheData;
    }
    const apiKey = process.env.API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
    
    return getWeatherData(url, key);
}

