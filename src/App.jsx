import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import { Cloud, Search } from "lucide-react";
import mybg from "../src/assets/Herobg.png";

function App() {
  const [result, setResult] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [selectedDay, setSelectedDay] = useState("sunday");
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    if (weatherData && selectedDay) {
      hourlyWeather();
    }
  }, [selectedDay, weatherData]);
  const weatherIcons = {
    0: "☀️",
    1: "🌤️",
    2: "⛅",
    3: "☁️",
    45: "🌫️",
    48: "🌫️",
    51: "🌦️",
    61: "🌧️",
    80: "🌧️",
    95: "⛈️",
  };

  async function fetchingWeather() {
    if (!result) return;
    try {
      let firstData = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${result}`
      );
      let city = firstData.data.results[0];

      let weatherResponse = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&hourly=temperature_2m,relative_humidity_2m,windspeed_10m,winddirection_10m,apparent_temperature,precipitation&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum,windspeed_10m_max&forecast_days=7&timezone=auto`
      );

      let finale = await weatherResponse;
      let hourly = finale.data.hourly;
      let daily = finale.data.daily;
      console.log(
        finale.data.current_weather,
        finale.data.hourly,
        "hourly",
        daily,
        "daily"
      );

      setWeatherData({
        ...city,
        ...finale.data.current_weather,
        temperature: hourly.temperature_2m[0],
        humidity: hourly.relative_humidity_2m[0],
        feelsLike: hourly.apparent_temperature[0],
        precipitation: hourly.precipitation[0],
        windSpeed: hourly.windspeed_10m[0],
        windDirection: hourly.winddirection_10m[0],
        daily: daily,
        hourly: hourly,
      });
    } catch (err) {
      console.error(err);
    }
  }
  function hourlyWeather() {
    const hourlyTimes = weatherData.hourly.time;
    const hourlyTemps = weatherData.hourly.temperature_2m;

    const filtered = hourlyTimes
      .map((times, i) => {
        return { times, temp: hourlyTemps[i] };
      })
      .filter((item) => {
        let dayName = new Date(item.times)
          .toLocaleDateString("en-US", { weekday: "long" })
          .toLowerCase();
        return dayName === selectedDay;
      })
      .slice(0, 8);

    setFilteredData(filtered);
  }

  console.log(weatherData);

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      fetchingWeather();
    }
  }

  return (
    <>
      <nav className="text-white text-center font-semibold  w-[100%] flex py-5 items-center ps-30">
        <Cloud color="#FF820A" size="30px" />
        &nbsp;&nbsp; Weather Now
      </nav>
      <div className="container w-[80%] mx-auto pt-30">
        <h1 className="text-center text-white font-semibold text-3xl">
          How's Sky Looking Today ?
        </h1>

        <div className="flex items-center justify-center gap-4 w-full max-w-2xl my-10 mx-auto">
          <div className="flex items-center bg-[#262540] text-[#D4D3D9] rounded-md px-3 py-2 flex-1">
            <Search className="text-[#D4D3D9] mr-2" />
            <input
              className="bg-transparent flex-1 outline-none placeholder:text-[#D4D3D9]"
              placeholder="Search For a Place"
              type="search"
              value={result}
              onChange={(e) => setResult(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          <button
            onClick={fetchingWeather}
            className="bg-[#2B1B9C] text-white px-5 py-2 rounded-md hover:bg-[#4658D9] duration-500 cursor-pointer transition"
          >
            Search
          </button>
        </div>

        {/* Main Weather Card */}
        <div className="block md:flex sm:block  mx-auto ">
          <div
            className="block my-bf bg-red-500  h-[300px] mx-auto rounded-xl md:w-[60%] sm:-[80%]"
            style={{
              backgroundImage: `url(${mybg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {weatherData ? (
              <div className="text-white flex justify-around items-center h-[100%]">
                <span>
                  <p className="text-2xl font-semibold">
                    {weatherData.country}
                  </p>
                  <p className="text-center py-1">{weatherData.timezone}</p>
                </span>
                <p className="text-6xl font-bold">{weatherData.temperature}°</p>
              </div>
            ) : (
              <p className="text-white text-center  flex justify-around items-center h-[100%] capitalize font-semibold text-2xl">
                Search for a city 🌍
              </p>
            )}
            {/* Small Cards */}
            {weatherData ? (
              <div className="flex flex-wrap justify-center py-8 w-full gap-3">
                <div className="text-white bg-[#3C3B5E] w-[45%] sm:w-[30%] md:w-[22%] rounded-md h-[120px] text-center flex justify-center items-center">
                  <div>
                    <p className="mb-3">Feels Like</p>
                    <p className="py-3">{weatherData.feelsLike}</p>
                  </div>
                </div>
                <div className="text-white bg-[#3C3B5E] w-[45%] sm:w-[30%] md:w-[22%] rounded-md h-[120px] text-center flex justify-center items-center">
                  <div>
                    <p className="mb-3">Humidity</p>
                    <p className="py-3">{weatherData.humidity}</p>
                  </div>
                </div>
                <div className="text-white bg-[#3C3B5E] w-[45%] sm:w-[30%] md:w-[22%] rounded-md h-[120px] text-center flex justify-center items-center">
                  <div>
                    <p className="mb-3">Wind</p>
                    <p className="py-3">{weatherData.windSpeed}km/h</p>
                  </div>
                </div>
                <div className="text-white bg-[#3C3B5E] w-[45%] sm:w-[30%] md:w-[22%] rounded-md h-[120px] text-center flex justify-center items-center">
                  <div>
                    <p className="mb-3">Precipitation</p>
                    <p className="py-3">{weatherData.precipitation}</p>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Daily Forecast */}
            <p className="text-white font-semibold">Daily Forecast</p>
            <div>
              <div className="flex flex-wrap py-8  justify-center ">
                {weatherData?.daily?.time?.map((day, i) => {
                  const max = weatherData.daily.temperature_2m_max[i];
                  const min = weatherData.daily.temperature_2m_min[i];
                  const dayName = new Date(day).toLocaleDateString("en-US", {
                    weekday: "short",
                  });
                  const code = weatherData.daily.weathercode[i];
                  const icon = weatherIcons[code] || "❓";

                  return (
                    <div
                      key={i}
                      className="text-white bg-[#3C3B5E] w-[45%] sm:w-[30%] md:w-[18%] me-3 rounded-md h-[120px] text-center flex justify-center items-center my-3"
                    >
                      <div className="md:w-[45%] sm:w-[20%]">
                        <p className="pb-3">{dayName}</p>
                        <p className="mb-4 text-4xl">{icon}</p>
                        <div className="flex justify-around w-[100%] gap-5">
                          <p className=" ">{max}°</p>
                          <p>{min}°</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="hidden md:flex flex-col md:w-[25%] bg-[#262540] h-[100%] rounded-xl">
            <div className="flex justify-around items-center text-white py-3">
              <p className="font-medium">Hourly Forecast</p>
              <select
                onChange={(e) => setSelectedDay(e.target.value)}
                className="border border-[#3C3B5E] ps-3 py-1 rounded bg-[#3C3B5E]"
              >
                <option value="sunday">Sunday</option>
                <option value="monday">Monday</option>
                <option value="tuesday">Tuesday</option>
                <option value="wednesday">Wednesday</option>
                <option value="thursday">Thursday</option>
                <option value="friday">Friday</option>
                <option value="saturday">Saturday</option>
              </select>
            </div>
            <div className="text-center">
              {filteredData.map((item, i) => (
                <div
                  key={i}
                  className="text-[#FFFFFF] bg-[#302F4A] w-[80%] mx-auto rounded-md my-3 flex items-center justify-around py-3"
                >
                  <p>{new Date(item.times).getHours()}:00 PM</p>
                  <p>{item.temp}°</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
