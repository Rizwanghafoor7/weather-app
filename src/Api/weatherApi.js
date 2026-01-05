const BASE_URL = 'http://www.7timer.info/bin/api.pl';

export const fetchWeatherByCity = async (lat, lon) => {
  try {
    const response = await fetch(
      `${BASE_URL}?lon=${lon}&lat=${lat}&product=civil&output=json`
    );
    if (!response.ok) throw new Error('API Error');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

// Optional: function to get lat/lon from city using free geocoding API
export const getLatLon = async (city) => {
  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
    );
    if (!response.ok) throw new Error('Geocoding Error');
    const data = await response.json();
    if (data.results && data.results.length > 0) {
      return {
        lat: data.results[0].latitude,
        lon: data.results[0].longitude,
      };
    } else {
      throw new Error('City not found');
    }
  } catch (error) {
    console.error(error);
    return null;
  }
};
