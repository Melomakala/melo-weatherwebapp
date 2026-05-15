require("dotenv").config();
const express = require('express');
const app = express();
const bodyParser = require("body-parser")
const path = require('path');

// import controller
const weatherController = require("./controllers/weatherController");


//view engine
app.set('view engine', 'ejs');
app.set("views", path.join(__dirname, "views"));

//middleware
app.use(express.static(path.join(__dirname,'public')));
app.use(bodyParser.urlencoded({ extended:true}));
app.use(bodyParser.json());

//route
app.get("/", weatherController.getWeather);
app.post("/weather/city", weatherController.postWeatherByCity);
app.post("/weather/coords", weatherController.postWeatherByCoords);

// start server
const PORT = 3000;
app.listen(PORT,() => {
   console.log(`Server is running on http://localhost:${PORT}`);
});