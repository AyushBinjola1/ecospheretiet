import { useState, useEffect } from 'react';

// Calculates AQI based on US EPA breakpoints for PM2.5
function calculateUS_AQI(pm25) {
  const breakpoints = [
    { cLow: 0.0, cHigh: 12.0, iLow: 0, iHigh: 50 },
    { cLow: 12.1, cHigh: 35.4, iLow: 51, iHigh: 100 },
    { cLow: 35.5, cHigh: 55.4, iLow: 101, iHigh: 150 },
    { cLow: 55.5, cHigh: 150.4, iLow: 151, iHigh: 200 },
    { cLow: 150.5, cHigh: 250.4, iLow: 201, iHigh: 300 },
    { cLow: 250.5, cHigh: 350.4, iLow: 301, iHigh: 400 },
    { cLow: 350.5, cHigh: 500.4, iLow: 401, iHigh: 500 },
  ];
  const bp = breakpoints.find(b => pm25 >= b.cLow && pm25 <= b.cHigh) || breakpoints[breakpoints.length - 1];
  const aqi = ((bp.iHigh - bp.iLow) / (bp.cHigh - bp.cLow)) * (pm25 - bp.cLow) + bp.iLow;
  return Math.round(aqi);
}

export function useAQI() {
  const [aqiData, setAqiData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAQI = async () => {
      setLoading(true);
      const locationMeta = { name: 'TIET Campus', lat: 30.3515, lon: 76.3605 };
      try {
        // REPLACE 'demo' WITH YOUR REAL OPENWEATHERMAP API KEY
        const API_KEY = 'demo';

        if (API_KEY === 'demo') {
          throw new Error('Using demo key, falling back to simulated data.');
        }

        const res = await fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${locationMeta.lat}&lon=${locationMeta.lon}&appid=${API_KEY}`);
        if (!res.ok) throw new Error('Failed to fetch from OpenWeatherMap API');

        const data = await res.json();
        const pm25 = data.list[0].components.pm2_5;

        setAqiData({
          location: locationMeta.name,
          aqi: calculateUS_AQI(pm25),
          pm25: parseFloat(pm25.toFixed(1)),
          pm10: parseFloat(data.list[0].components.pm10.toFixed(1)),
          no2: parseFloat(data.list[0].components.no2.toFixed(1)),
          so2: parseFloat(data.list[0].components.so2.toFixed(1)),
          co: parseFloat(data.list[0].components.co.toFixed(1)),
          o3: parseFloat(data.list[0].components.o3.toFixed(1)),
          timestamp: new Date().getTime(),
          isLive: true
        });
      } catch (err) {
        console.warn(err.message);
        // When API is unavailable, simulate TIET campus data (more realistic for campus than Patiala extremes)
        const simPM25 = 45 + Math.random() * 60; // 45-105
        setAqiData({
          location: 'TIET Campus',
          aqi: calculateUS_AQI(simPM25),
          pm25: parseFloat(simPM25.toFixed(1)),
          pm10: parseFloat((simPM25 * 1.45).toFixed(1)),
          no2: parseFloat((15 + Math.random() * 20).toFixed(1)),
          so2: parseFloat((7 + Math.random() * 8).toFixed(1)),
          co: parseFloat((200 + Math.random() * 150).toFixed(1)),
          o3: parseFloat((60 + Math.random() * 35).toFixed(1)),
          timestamp: new Date().getTime(),
          isLive: false
        });
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAQI();
    
    // Refresh every 5 minutes
    const interval = setInterval(fetchAQI, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return { aqiData, loading, error };
}
