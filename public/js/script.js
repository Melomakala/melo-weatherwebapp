const weatherContianer = document.getElementById("weatherContainer");
let historySearch = [];
let timeOutError;

displayWeatherHome()

function displayError(newError){
    const errorContainer = document.getElementById("errorContainer");
    if(newError){
        clearTimeout(timeOutError);
        errorContainer.innerHTML =
        `
        <span id="errorMessage" class="text-red-600"><i class="fa-solid fa-circle-exclamation"></i>${newError}</span>
        `
        timeOutError = setTimeout(() => {
            const errorMessage = document.getElementById("errorMessage");
            errorContainer.removeChild(errorMessage);
        }, 3000);
    }
}

function displayWeatherHome(){
    weatherContianer.innerHTML = 
`
    <div class="flex flex-col justify-center items-center my-auto">
        <h1 class="font-bold text-4xl text-gray-500"><i class="fa-solid fa-location-dot"></i></h1>
        <h1 class="font-bold text-4xl text-gray-500">Grant Location Access</h1>
        <p class="text-gray-400 mb-5">Allow Location Access to get weather Information</p>
        <button onclick="getLocation()" id="getweatherLocation" class="bg-gray-400 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded cursor-pointer"><i class="fa-solid fa-location-dot"></i> Grant Access</button>
    </div>
`;
}

function displayWeatherHistory(){
    weatherContianer.innerHTML = 
    `
    <div class="flex flex-col w-full">
    <h1 class="text-2xl text-cyan-800 font-bold mb-2">Search History</h1>
        <div id="historyContainer" class="overflow-y-auto h-[240px] flex flex-col
                                    [&::-webkit-scrollbar]:w-2
                                    [&::-webkit-scrollbar-track]:bg-gray-200
                                    [&::-webkit-scrollbar-thumb]:bg-gray-500">

        </div>
    </div>

    `;

    let getHistoryData = getHistory();
    const historyContainer = document.getElementById("historyContainer");
    if(!getHistoryData.length){
        historyContainer.innerHTML =
        `
        <span class="text-[15px] text-cyan-800">No Search History Bro. Find a city of your choice.</span>
        `;
    }else{
        let sortHistoryData = getHistoryData.sort((a,b) => new Date(`${b.weather_date} ${b.weather_time}`) - new Date(`${a.weather_date} ${a.weather_time}`) ); /* เรียงลำดับ จากวันที่และเวลา ก่อน */
        const historycontent = sortHistoryData.map(data => {
            return`
                <div class="shadow-sm hover:shadow-lg border-l-5 bg-gray-200 border-gray-400 hover:border-cyan-800 h-10 mb-2">
                <ul class="flex flex-row justify-between items-center text-start">
                    <li class="">                
                        <div class="">
                            <span class="h-[30px] w-[30px]"><img class="h-[30px] w-[30px]" src="https://openweathermap.org/img/wn/${data.weather_icon}@2x.png" alt=""></span>
                        </div>
                    </li>
                    <li class="w-[150px]">                
                        <div>
                            <span><p>${data.name_city}</p></span>
                        </div>
                    </li>
                    <li class="">                
                        <div class="flex flex-col">
                            <span><p>${data.weather_date}</p></span>
                            <span><p class="text-[10px] text-gray-400">${data.weather_time}</p></span>
                        </div>
                    </li>
                    <li class="">
                        <div>
                            <button onclick="historyBtn('${data.name_city}')" class="bg-gray-400 cursor-pointer px-2 py-2 text-white hover:bg-gray-700"><i class="fa-solid fa-magnifying-glass"></i></button> 
                        </div>
                    </li>
                </ul>
            </div>
            `;
        }).join("");
        historyContainer.innerHTML = historycontent;
    }

}

async function fetchWeatherBycity(city) {
    const response = await fetch("/weather/city",{
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body:JSON.stringify({city})
    });
    const data = await response.json();
    return data
}

async function fetchWeatherByCoords(lat, lon) {
    const response = await fetch("/weather/coords",{
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body:JSON.stringify({lat, lon})
    });
    const data = await response.json();
    return data
}

function saveHistory(data){
    let historyData =  getHistory();
    let now = new Date();
    const formattedDate = (date) => {
        const today = new Date(date);
        const day = String(today.getDate()).padStart(2, '0');
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const year = today.getFullYear();
        return `${day}/${month}/${year}`;
    }
    const formattedTime = (date) => {
        const today = new Date(date);
        const hours = String(today.getHours()).padStart(2, '0');
        const minutes = String(today.getMinutes()).padStart(2, '0');
        const seconds = String(today.getSeconds()).padStart(2, '0');
        return `${hours}:${minutes}:${seconds}`;
    }
    historySearch.push({
        name_city:data.weather.name_city,
        weather_icon:data.weather.weathericon,
        weather_date:formattedDate(now),
        weather_time:formattedTime(now)
    });
    historySearch.forEach(item => {
        const index = historyData.findIndex(h => h.name_city === item.name_city);
        if (index !== -1) {
            historyData[index] = item;
        } else {
            historyData.push(item);
        }
    });
    localStorage.setItem("historyData", JSON.stringify(historyData));
}
function getHistory(){
    return JSON.parse(localStorage.getItem("historyData")) || [];
}

function displayWeatherData(data){
    weatherContianer.innerHTML = 
        ` 
    <div class="flex flex-row justify-between items-center py-2 w-full">
        <ul>
            <li>
                <h1 id="weatherCity" class="font-bold text-4xl">
                    ${data.weather.name_city}
                </h1>
            </li>
            <li>
                <p id="weatherDate" class="text-gray-400" id="date">
                    ${data.weather.date}
                </p>
            </li>
            <li class="mt-10">
                <span id="weatherTemp" class="text-6xl">
                    ${data.weather.temp}°C
                </span>
            </li>
            <li><span class="text-gray-400 flex"><i class="fa-solid fa-temperature-quarter"></i>Min/Max:<p id="weatherTempmin">${data.weather.temp_min}</p>°C/<p id="weatherTempmax">${data.weather.temp_max}</p>°C</span></li>
            <li><span class="text-gray-400 flex"><i class="fa-solid fa-wind"></i>Wind:<p id="weatherWind">${data.weather.wind}</p>km/h</span></li>
            <li><span class="text-gray-400 flex"><i class="fa-solid fa-droplet"></i>Humidity:<p id="weatherHumidity">${data.weather.humidity}</p>%</span></li>
        </ul>
        <div class="">
            <ul class="flex flex-col justify-center items-center">
                <li>
                    <span id="weatherIcon">
                        <img src="https://openweathermap.org/img/wn/${data.weather.weathericon}@2x.png "alt="">
                    </span>
                </li>
                <li><span class="capitalize flex">
                        <p id="weatherDescription" class="font-bold">${data.weather.weather}</p>
                    </span>
                </li>
            </ul>
        </div>
    </div>
        `
}
async function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async function (position) {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            try{
                const data = await fetchWeatherByCoords(lat,lon);
                if(data.error){
                    displayError(data.error);
                }else{
                    saveHistory(data)
                    displayWeatherData(data);
                }
            }catch(error){
                console.log("An error occurred: " + error);
            }
        })
    } else {
        displayError('Browser not support GPS Bro');
    }
}

const WeatherForm = document.getElementById("weatherForm");

WeatherForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const city = document.getElementById("cityInput").value;
    const isValidString = /^[a-zA-Z\s]+$/.test(city);
    if(!isValidString){
        displayError('Invalid input. English Bro.');
    }else{
        try{
            const data = await fetchWeatherBycity(city);
            if(data.error){
                displayError(data.error);
            }else{
                saveHistory(data);
                displayWeatherData(data);
            }
        } 
        catch(error){
            console.log("An error occurred: " + error);
        }
    }
})

async function historyBtn(city){
    try{
        const data = await fetchWeatherBycity(city);
        if(data.error){
            alert(data.error);
        }else{
            saveHistory(data);
            displayWeatherData(data);
        }
    }catch(error){
        console.log("An error occurred:" + error);
    }
}

const cityInput = document.getElementById("cityInput");
cityInput.addEventListener("input",(e) =>{
    const clearSearch = document.getElementById('clearSearch');
    if(e.target.value.length > 0 ){
        clearSearch.classList.remove('hidden');
    }else{
        clearSearch.classList.add('hidden');
    }
    clearSearch.addEventListener("click",()=>{
        cityInput.value='';
        clearSearch.classList.add('hidden');
    })
})