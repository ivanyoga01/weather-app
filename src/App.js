import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import translate from '@vitalets/google-translate-api';

function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [favoriteCities, setFavoriteCities] = useState([]);
  const [editCity, setEditCity] = useState(null);

  const kelvinToCelsius = (kelvin) => {
    return (kelvin - 273.15).toFixed(2); // Round to 2 decimal places
  };

  const weatherDescriptionToIndonesian = {
    'clear sky': 'Langit Cerah',
    'few clouds': 'Beberapa Awan',
    'scattered clouds': 'Awan Tersebar',
    'broken clouds': 'Awan Pecah',
    'overcast clouds': 'Awan Mendung', // Added this line for Overcast Clouds
    'shower rain': 'Hujan Rintik',
    rain: 'Hujan',
    thunderstorm: 'Badai Petir',
    snow: 'Salju',
    mist: 'Kabut',
    haze: 'Kabut',
    fog: 'Kabut',
    dust: 'Debu',
    sand: 'Pasir',
    tornado: 'Puting Beliung',
    clear: 'Cerah',
    clouds: 'Awan',
    'light rain': 'Hujan Ringan',
    'moderate rain': 'Hujan Sedang',
    'heavy rain': 'Hujan Lebat',
    'very heavy rain': 'Hujan Sangat Lebat',
    'light snow': 'Salju Ringan',
    'moderate snow': 'Salju Sedang',
    'heavy snow': 'Salju Lebat',
    'very heavy snow': 'Salju Sangat Lebat',
    drizzle: 'Gerimis',
    'light drizzle': 'Gerimis Ringan',
    'heavy drizzle': 'Gerimis Lebat',
  };

 const translateAndCapitalizeDescription = (description) => {
   // Translate description to Bahasa Indonesia
   const translatedDescription =
     weatherDescriptionToIndonesian[description.toLowerCase()] || description;

   // Capitalize each word
   return translatedDescription
     .split(' ')
     .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
     .join(' ');
 };

  const handleCityChange = (e) => setCity(e.target.value);

  // Fetch weather data for a specific city
  const fetchWeather = async () => {
    const url = `http://127.0.0.1:5545/weather/${city}`;

    try {
      const response = await axios.get(url);
      const data = response.data;
      console.log(data);

      if (response.status === 200) {
        setWeatherData({
          name: data.name,
          temperature: kelvinToCelsius(data.main.temp),
          description: translateAndCapitalizeDescription(
            data.weather[0].description
          ),
          humidity: data.main.humidity,
        });
      } else {
        setWeatherData(null);
        alert('City not found. Please check your input.');
      }
    } catch (error) {
      console.error('Error fetching weather data:', error);
      alert('Error fetching weather data');
    }
  };

  // Fetch favorite cities from the server
  const fetchFavorites = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:5545/locations');
      setFavoriteCities(response.data);
    } catch (error) {
      console.error('Error fetching favorite cities:', error);
    }
  };

  // Add a city to favorites
  const addFavoriteCity = async () => {
    if (!weatherData)
      return alert('Fetch weather data before adding to favorites.');

    try {
      const response = await axios.post('http://127.0.0.1:5545/locations', {
        city: weatherData.name,
        temperature: weatherData.temperature,
        description: weatherData.description,
      });
      alert(response.data.message);
      fetchFavorites();
    } catch (error) {
      console.error('Error adding favorite city:', error);
      alert('Error adding favorite city');
    }
  };

  // Edit a favorite city
  const editFavoriteCity = async (id) => {
    try {
      const response = await axios.put(
        `http://127.0.0.1:5545/locations/${id}`,
        {
          city: editCity.city,
          temperature: editCity.temperature,
          description: editCity.description,
        }
      );
      alert(response.data.message);
      fetchFavorites();
      setEditCity(null);
    } catch (error) {
      console.error('Error updating favorite city:', error);
      alert('Error updating favorite city');
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  return (
    <div className="App container mt-5">
      <h1 className="mb-4">Weather App</h1>

      {/* Search and Display Weather */}
      <div className="card p-4">
        <h4>Check Weather for a City</h4>
        <div className="form-group mb-3">
          <label>City Name</label>
          <input
            type="text"
            className="form-control"
            value={city}
            onChange={handleCityChange}
          />
        </div>
        <button className="btn btn-primary" onClick={fetchWeather}>
          Search Weather
        </button>
      </div>

      {/* Display Weather Data */}
      {weatherData && (
        <div className="card mt-4 p-4">
          <h4>Weather Information for {weatherData.name}</h4>
          <ul>
            <li>Temperature: {weatherData.temperature} °C</li>
            <li>Weather: {weatherData.description}</li>
            <li>Humidity: {weatherData.humidity} %</li>
          </ul>
          <button className="btn btn-success" onClick={addFavoriteCity}>
            Add to Favorites
          </button>
        </div>
      )}

      {/* Favorite Cities Table */}
      <div className="card mt-4 p-4">
        <h4>Favorite Cities</h4>
        <table className="table">
          <thead>
            <tr>
              <th>City</th>
              <th>Temperature (°C)</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {favoriteCities.map((favCity) => (
              <tr key={favCity.id}>
                <td>
                  {editCity?.id === favCity.id ? (
                    <input
                      type="text"
                      value={editCity.city}
                      onChange={(e) =>
                        setEditCity({ ...editCity, city: e.target.value })
                      }
                    />
                  ) : (
                    favCity.city
                  )}
                </td>
                <td>
                  {editCity?.id === favCity.id ? (
                    <input
                      type="number"
                      value={editCity.temperature}
                      onChange={(e) =>
                        setEditCity({
                          ...editCity,
                          temperature: e.target.value,
                        })
                      }
                    />
                  ) : (
                    favCity.temperature
                  )}
                </td>
                <td>
                  {editCity?.id === favCity.id ? (
                    <input
                      type="text"
                      value={editCity.description}
                      onChange={(e) =>
                        setEditCity({
                          ...editCity,
                          description: e.target.value,
                        })
                      }
                    />
                  ) : (
                    favCity.description
                  )}
                </td>
                <td>
                  {editCity?.id === favCity.id ? (
                    <>
                      <button
                        className="btn btn-primary btn-sm mr-2"
                        onClick={() => editFavoriteCity(favCity.id)}
                      >
                        Save
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setEditCity(null)}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => setEditCity(favCity)}
                    >
                      Edit
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
