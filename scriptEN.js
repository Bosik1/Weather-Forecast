import uk from 'https://esm.sh/dayjs/locale/uk';
import dayjs from 'https://esm.sh/dayjs';
import customParseFormat from "https://unpkg.com/dayjs@1.11.10/esm/plugin/customParseFormat/index.js";
import {englishCondition,ukrainianCondition } from './info.js';

dayjs.extend(customParseFormat);

const weatherBlock = document.getElementById('js-weather-block');
const searchButton = document.getElementById('js-search-btn');
const cityChange = document.querySelector('.js-city-name');
const weatherShow = document.querySelector('.weather_forecast_box');
const startDisplay = document.querySelector('.start_screen');
const weatherHour = document.getElementById('js-hour-creates');
const langEN = document.getElementById('eu-lang-butt');
const langUA = document.getElementById('ua-lang-butt');
const returnButton = document.getElementById('js-return-button');
const returnBlock = document.querySelector('.return-button')
const hourlyButton = document.getElementById('button_hourly_weather');
const hourBoxScroll = document.querySelector('.hour_weather_forecast');

searchButton.addEventListener('click',searchWeather)
  document.getElementById('js-input')
    .addEventListener('keydown', event => {
      if (event.key === 'Enter') searchWeather();
    });

let language = localStorage.getItem('lang') || 'Ukrainian';

let HTML = '';
let HTML_Hour = '';

 async function searchWeather () {
  try{
    weatherBlock.innerHTML = '';
    weatherHour.innerHTML = '';
    HTML = '';
    
    
    let inputCity = escapeHTML(document.getElementById('js-input').value);
    cityChange.textContent = inputCity;
    if(!inputCity) {
      alert('Enter the name of the city');
      return;
    }
   
    const API_KEY = atob('ZGZmZjI4ZjI4OTg2NGE1MzI0N2Y5NWFiNzM1YzNhNzY=')
    const API_KEY2 = atob('NjlmYmIxYWZkNTVjNGVjZGE0MjY1NzIzMjYxNTAz')
    const responseCity = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${inputCity},UA&limit=1&appid=${API_KEY}`);
    const dataCity = await responseCity.json();
    
    if(!dataCity.length){
      alert("Місто не знайдено");
      return
    };

    let latitude = dataCity[0].lat;
    let longitude = dataCity[0].lon;

    const responseWeather = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${API_KEY2}&q=${latitude},${longitude}&days=5&aqi=no&alerts=no`);
    const dataWeather = await responseWeather.json();


    dataWeather.forecast.forecastday.forEach(data => {
      let dateDay = dayDeterm(data.date);
      let dateNumber = dayjs(data.date).format('DD.MM');
      let imgDeterm = imgSort(data.day.condition.code);
      let maxTempDay =  Math.round(Number(data.day.maxtemp_c));
      let minTempDay =  Math.round(Number(data.day.mintemp_c));
      let rainfall = data.day.daily_chance_of_rain;
      let maxWindSpeed = Math.round(Number(data.day.maxwind_kph));
      let humidity = data.day.avghumidity;
      let sunrise = suncalc(data.astro.sunrise)
      let sunset = suncalc(data.astro.sunset) 
          HTML+= `
          <div class="weather_box">
            <div class="upper_info">
              <div class="for_adaptive">
                <div class="day">
                  <p>${dateDay}</p>
                </div>
                <div class="date"> 
                  <p>${dateNumber}</p>
                </div>
              </div>
              <div class="weather_img">
                <img src="${imgDeterm}" alt="">
              </div>
            </div>
            <div class="bottom_info">
              <div class="stats_box">
                <div class="for_adaptive_bottom">
                  <div class="temperature">
                    <p>${maxTempDay} / ${minTempDay} °C</p>
                  </div>
                  <div class="feel_like_humidity">
                  <div class="suns">
                    <p class="feels">Sunrise: ${sunrise}</p>
                    <p class="feels">Sunset: ${sunset}</p>  
                  </div>
                    <div class="humidity_box">
                      <img src="images/SVG/32/Humidity.svg" alt="" class="humidity_icon">
                      <p>${rainfall}%</p>
                    </div>
                  </div>
                </div>
                <div class="wet_wind">
                  <p>Humidity: ${humidity}</p>
                  <p>${maxWindSpeed} km/h</p>
                </div>
              </div>
            </div>
          </div>
    `;
    });

    weatherBlock.innerHTML += HTML;
    startDisplay.style.display = 'none';
    weatherShow.style.display = 'flex';
    returnBlock.style.display = 'flex';

    let now = Date.now();
    let today = dayjs().format('H')
    
    let allHours = dataWeather.forecast.forecastday
      .flatMap(day => day.hour);

  let allHoursSorted;

  if (today < 15 && today > 7) {
    allHoursSorted = allHours
      .filter(hour => hour.time_epoch * 1000 >= now)
      .slice(0, 9);
  } else {
    allHoursSorted = allHours
      .filter(hour => hour.time_epoch * 1000 >= now)
      .slice(0, 8);
  }
    console.log(allHoursSorted);

    allHoursSorted.forEach(data => {
      let dateDays = nextDay(data.time);
      let dates = nextDate(data.time)
      let time = dayjs(data.time).format('h A');
      let timeCheck = dayjs(data.time).format('H');
      let temp = Math.round(Number(data.temp_c));
      let wind = data.wind_kph;
      let imgDeterm = imgSort(data.condition.code);
      if (timeCheck == '23'){
        HTML_Hour +=
        `
        <div class="box_weather_hour">
          <div class="hour">
            <p class="time_hour" id="js-time-hour">${time}</p>
          </div>
          <div class="stat_img">
            <img src="${imgDeterm}" alt="" class="img_forecast">
            <p class="text_weather" id="js-weather-condition">${wind} km/h</p>
          </div>
          <div class="hour_temperature">
            <p class="temperature_hour" id="js-temperature_hour">${temp} °C</p>
          </div>
        </div>
        <div class="separate_line_box">
            <div class="line"></div>
            <div class="date_box">
              <span class="day_hour">${dateDays}</span>
              <span class="date_hour">${dates}</span>
            </div>
        </div>
        `
      }
      else{
        HTML_Hour +=
        `
        <div class="box_weather_hour">
          <div class="hour">
            <p class="time_hour" id="js-time-hour">${time}</p>
          </div>
          <div class="stat_img">
            <img src="${imgDeterm}" alt="" class="img_forecast">
            <p class="text_weather" id="js-weather-condition">${wind} km/h</p>
          </div>
          <div class="hour_temperature">
            <p class="temperature_hour" id="js-temperature_hour">${temp} °C</p>
          </div>
        </div>
        `
      }
    })

     weatherHour.innerHTML += HTML_Hour;
  }
  catch(error){
  console.error(error);
}
}

hourlyButton.addEventListener('click',() => {
  if(HTML_Hour !== ''){
    hourBoxScroll.scrollIntoView({ behavior: "smooth" });
  }
  else {
    alert('Enter the city for the weather forecast')
  }
})

langEN.addEventListener('click',() => {
  localStorage.setItem('lang', 'English');
  window.location.href = 'indexE.html';
  console.log(1)
})
langUA.addEventListener('click',() => {
  localStorage.setItem('lang', 'Ukrainian');
  window.location.href = 'index.html';
})

returnButton.addEventListener('click',() => {
  returnBlock.style.display = 'none';
  weatherBlock.innerHTML = '';
  startDisplay.style.display = 'flex';
  weatherShow.style.display = 'none';
  let inputCity = document.getElementById('js-input');
  inputCity.value = '';
  weatherHour.innerHTML = '';
  HTML_Hour = ''
  HTML = '';
})

function imgSort(codes) {
  for (let element of englishCondition) {
    if (element.code == codes) {
      return element.icon; // тепер це повертає з imgSort
    }
 }
}
function dayDeterm(date) {
  dayjs.locale('en');

  if (date === dayjs().format('YYYY-MM-DD')) {
    return 'Today';
  }

  return dayjs(date).format('dddd');
}

function suncalc(data) {
  dayjs.extend(customParseFormat);
  const result = dayjs(data, "h:mm A").format("h:mm A");
  return result;
}
function nextDay(time){
  dayjs.locale('en');
  let nextDay = dayjs(time).add(1, 'day');
  let correctTime = nextDay.format("dddd");
  return correctTime;
}
function nextDate (time){
  let nextDate = dayjs(time).add(1, 'day');
  let correctDate = dayjs(nextDate).format("DD.MM");
  return correctDate;
}
function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
