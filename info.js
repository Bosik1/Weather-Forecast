let englishCondition = [
  { code: 1000, day: "Sunny", night: "Clear", icon: "images/SVG/day_clear.svg" },
  { code: 1003, day: "Partly cloudy", night: "Partly cloudy", icon: "images/SVG/day_partial_cloud.svg" },
  { code: 1006, day: "Cloudy", night: "Cloudy", icon: "images/SVG/cloudy.svg" },
  { code: 1009, day: "Overcast", night: "Overcast", icon: "images/SVG/overcast.svg" },
  { code: 1030, day: "Mist", night: "Mist", icon: "images/SVG/mist.svg" },
  { code: 1063, day: "Patchy rain possible", night: "Patchy rain possible", icon: "images/SVG/day_rain.svg" },
  { code: 1066, day: "Patchy snow possible", night: "Patchy snow possible", icon: "images/SVG/day_snow.svg" },
  { code: 1069, day: "Patchy sleet possible", night: "Patchy sleet possible", icon: "images/SVG/sleet.svg" },
  { code: 1072, day: "Patchy freezing drizzle possible", night: "Patchy freezing drizzle possible", icon: "images/SVG/sleet.svg" },
  { code: 1087, day: "Thundery outbreaks possible", night: "Thundery outbreaks possible", icon: "images/SVG/thunder.svg" },
  { code: 1114, day: "Blowing snow", night: "Blowing snow", icon: "images/SVG/wind.svg" },
  { code: 1117, day: "Blizzard", night: "Blizzard", icon: "images/SVG/wind.svg" },
  { code: 1135, day: "Fog", night: "Fog", icon: "images/SVG/fog.svg" },
  { code: 1147, day: "Freezing fog", night: "Freezing fog", icon: "images/SVG/fog.svg" },
  { code: 1150, day: "Patchy light drizzle", night: "Patchy light drizzle", icon: "images/SVG/day_rain.svg" },
  { code: 1153, day: "Light drizzle", night: "Light drizzle", icon: "images/SVG/day_rain.svg" },
  { code: 1168, day: "Freezing drizzle", night: "Freezing drizzle", icon: "images/SVG/sleet.svg" },
  { code: 1171, day: "Heavy freezing drizzle", night: "Heavy freezing drizzle", icon: "images/SVG/sleet.svg" },
  { code: 1180, day: "Patchy light rain", night: "Patchy light rain", icon: "images/SVG/day_rain.svg" },
  { code: 1183, day: "Light rain", night: "Light rain", icon: "images/SVG/rain.svg" },
  { code: 1186, day: "Moderate rain at times", night: "Moderate rain at times", icon: "images/SVG/rain.svg" },
  { code: 1189, day: "Moderate rain", night: "Moderate rain", icon: "images/SVG/rain.svg" },
  { code: 1192, day: "Heavy rain at times", night: "Heavy rain at times", icon: "images/SVG/rain.svg" },
  { code: 1195, day: "Heavy rain", night: "Heavy rain", icon: "images/SVG/rain.svg" },
  { code: 1198, day: "Light freezing rain", night: "Light freezing rain", icon: "images/SVG/sleet.svg" },
  { code: 1201, day: "Moderate or heavy freezing rain", night: "Moderate or heavy freezing rain", icon: "images/SVG/sleet.svg" },
  { code: 1204, day: "Light sleet", night: "Light sleet", icon: "images/SVG/sleet.svg" },
  { code: 1207, day: "Moderate or heavy sleet", night: "Moderate or heavy sleet", icon: "images/SVG/sleet.svg" },
  { code: 1210, day: "Patchy light snow", night: "Patchy light snow", icon: "images/SVG/day_snow.svg" },
  { code: 1213, day: "Light snow", night: "Light snow", icon: "images/SVG/snow.svg" },
  { code: 1216, day: "Patchy moderate snow", night: "Patchy moderate snow", icon: "images/SVG/snow.svg" },
  { code: 1219, day: "Moderate snow", night: "Moderate snow", icon: "images/SVG/snow.svg" },
  { code: 1222, day: "Patchy heavy snow", night: "Patchy heavy snow", icon: "images/SVG/snow.svg" },
  { code: 1225, day: "Heavy snow", night: "Heavy snow", icon: "images/SVG/snow.svg" },
  { code: 1237, day: "Ice pellets", night: "Ice pellets", icon: "images/SVG/sleet.svg" },
  { code: 1240, day: "Light rain shower", night: "Light rain shower", icon: "images/SVG/rain.svg" },
  { code: 1243, day: "Moderate or heavy rain shower", night: "Moderate or heavy rain shower", icon: "images/SVG/rain.svg" },
  { code: 1246, day: "Torrential rain shower", night: "Torrential rain shower", icon: "images/SVG/rain.svg" },
  { code: 1249, day: "Light sleet showers", night: "Light sleet showers", icon: "images/SVG/sleet.svg" },
  { code: 1252, day: "Moderate or heavy sleet showers", night: "Moderate or heavy sleet showers", icon: "images/SVG/sleet.svg" },
  { code: 1255, day: "Light snow showers", night: "Light snow showers", icon: "images/SVG/snow.svg" },
  { code: 1258, day: "Moderate or heavy snow showers", night: "Moderate or heavy snow showers", icon: "images/SVG/snow.svg" },
  { code: 1261, day: "Light showers of ice pellets", night: "Light showers of ice pellets", icon: "images/SVG/sleet.svg" },
  { code: 1264, day: "Moderate or heavy showers of ice pellets", night: "Moderate or heavy showers of ice pellets", icon: "images/SVG/sleet.svg" },
  { code: 1273, day: "Patchy light rain with thunder", night: "Patchy light rain with thunder", icon: "images/SVG/rain_thunder.svg" },
  { code: 1276, day: "Moderate or heavy rain with thunder", night: "Moderate or heavy rain with thunder", icon: "images/SVG/rain_thunder.svg" },
  { code: 1279, day: "Patchy light snow with thunder", night: "Patchy light snow with thunder", icon: "images/SVG/snow_thunder.svg" },
  { code: 1282, day: "Moderate or heavy snow with thunder", night: "Moderate or heavy snow with thunder", icon: "images/SVG/snow_thunder.svg" }
];

let ukrainianCondition = [
  { code: 1000, day: "Сонячно", night: "Ясно", icon: "images/SVG/day_clear.svg" },
  { code: 1003, day: "Мінлива хмарність", night: "Мінлива хмарність", icon: "images/SVG/day_partial_cloud.svg" },
  { code: 1006, day: "Хмарно", night: "Хмарно", icon: "images/SVG/cloudy.svg" },
  { code: 1009, day: "Похмуро", night: "Похмуро", icon: "images/SVG/overcast.svg" },
  { code: 1030, day: "Туман", night: "Туман", icon: "images/SVG/mist.svg" },

  { code: 1063, day: "Місцями дощ", night: "Місцями дощ", icon: "images/SVG/patchy_rain.svg" },
  { code: 1066, day: "Місцями сніг", night: "Місцями сніг", icon: "images/SVG/patchy_snow.svg" },
  { code: 1069, day: "Місцями мокрий сніг", night: "Місцями мокрий сніг", icon: "images/SVG/patchy_sleet.svg" },
  { code: 1072, day: "Місцями крижаний дощ", night: "Місцями крижаний дощ", icon: "images/SVG/patchy_freezing_drizzle.svg" },

  { code: 1087, day: "Грози", night: "Грози", icon: "images/SVG/thunder.svg" },

  { code: 1114, day: "Сніг із вітром", night: "Сніг із вітром", icon: "images/SVG/blowing_snow.svg" },
  { code: 1117, day: "Завірюха", night: "Завірюха", icon: "images/SVG/blizzard.svg" },

  { code: 1135, day: "Туманно", night: "Туманно", icon: "images/SVG/fog.svg" },
  { code: 1147, day: "Паморозь", night: "Паморозь", icon: "images/SVG/freezing_fog.svg" },

  { code: 1150, day: "Легкий мряковий дощ", night: "Легкий мряковий дощ", icon: "images/SVG/light_drizzle.svg" },
  { code: 1153, day: "Мряка", night: "Мряка", icon: "images/SVG/drizzle.svg" },
  { code: 1168, day: "Крижана мряка", night: "Крижана мряка", icon: "images/SVG/freezing_drizzle.svg" },
  { code: 1171, day: "Сильна крижана мряка", night: "Сильна крижана мряка", icon: "images/SVG/heavy_freezing_drizzle.svg" },

  { code: 1180, day: "Легкий дощ", night: "Легкий дощ", icon: "images/SVG/light_rain.svg" },
  { code: 1183, day: "Дощ", night: "Дощ", icon: "images/SVG/rain.svg" },
  { code: 1186, day: "Помірний дощ", night: "Помірний дощ", icon: "images/SVG/moderate_rain.svg" },
  { code: 1189, day: "Сильний дощ", night: "Сильний дощ", icon: "images/SVG/heavy_rain.svg" },
  { code: 1192, day: "Дуже сильний дощ", night: "Дуже сильний дощ", icon: "images/SVG/heavy_rain.svg" },
  { code: 1195, day: "Злива", night: "Злива", icon: "images/SVG/heavy_rain.svg" },

  { code: 1198, day: "Легкий крижаний дощ", night: "Легкий крижаний дощ", icon: "images/SVG/light_freezing_rain.svg" },
  { code: 1201, day: "Сильний крижаний дощ", night: "Сильний крижаний дощ", icon: "images/SVG/heavy_freezing_rain.svg" },

  { code: 1204, day: "Мокрий сніг", night: "Мокрий сніг", icon: "images/SVG/sleet.svg" },
  { code: 1207, day: "Сильний мокрий сніг", night: "Сильний мокрий сніг", icon: "images/SVG/heavy_sleet.svg" },

  { code: 1210, day: "Легкий сніг", night: "Легкий сніг", icon: "images/SVG/light_snow.svg" },
  { code: 1213, day: "Сніг", night: "Сніг", icon: "images/SVG/snow.svg" },
  { code: 1216, day: "Помірний сніг", night: "Помірний сніг", icon: "images/SVG/moderate_snow.svg" },
  { code: 1219, day: "Сильний сніг", night: "Сильний сніг", icon: "images/SVG/heavy_snow.svg" },
  { code: 1222, day: "Дуже сильний сніг", night: "Дуже сильний сніг", icon: "images/SVG/heavy_snow.svg" },
  { code: 1225, day: "Снігопад", night: "Снігопад", icon: "images/SVG/heavy_snow.svg" },

  { code: 1237, day: "Град", night: "Град", icon: "images/SVG/hail.svg" },

  { code: 1240, day: "Короткочасний дощ", night: "Короткочасний дощ", icon: "images/SVG/rain_shower.svg" },
  { code: 1243, day: "Сильний короткочасний дощ", night: "Сильний короткочасний дощ", icon: "images/SVG/heavy_rain_shower.svg" },
  { code: 1246, day: "Злива", night: "Злива", icon: "images/SVG/heavy_rain.svg" },

  { code: 1249, day: "Короткочасний мокрий сніг", night: "Короткочасний мокрий сніг", icon: "images/SVG/sleet_shower.svg" },
  { code: 1252, day: "Сильний мокрий сніг", night: "Сильний мокрий сніг", icon: "images/SVG/heavy_sleet.svg" },

  { code: 1255, day: "Короткочасний сніг", night: "Короткочасний сніг", icon: "images/SVG/snow_shower.svg" },
  { code: 1258, day: "Сильний короткочасний сніг", night: "Сильний короткочасний сніг", icon: "images/SVG/heavy_snow.svg" },

  { code: 1261, day: "Легкий град", night: "Легкий град", icon: "images/SVG/light_hail.svg" },
  { code: 1264, day: "Сильний град", night: "Сильний град", icon: "images/SVG/heavy_hail.svg" },

  { code: 1273, day: "Місцями гроза з дощем", night: "Місцями гроза з дощем", icon: "images/SVG/thunder_rain.svg" },
  { code: 1276, day: "Сильна гроза з дощем", night: "Сильна гроза з дощем", icon: "images/SVG/thunder_heavy_rain.svg" },
  { code: 1279, day: "Місцями гроза зі снігом", night: "Місцями гроза зі снігом", icon: "images/SVG/thunder_snow.svg" },
  { code: 1282, day: "Сильна гроза зі снігом", night: "Сильна гроза зі снігом", icon: "images/SVG/thunder_heavy_snow.svg" }
];

export {englishCondition, ukrainianCondition}