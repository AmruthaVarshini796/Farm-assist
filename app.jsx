import React from "react";
import WeatherForecast from "./WeatherForecast";
import MarketPrices from "./MarketPrices";

export default function App() {
  const [page, setPage] = React.useState("weather");

  return (
    <div className="p-4 font-sans">
      <div className="flex gap-4 mb-4">
        <button onClick={() => setPage("weather")} className="bg-blue-500 text-white px-4 py-2 rounded">
          Weather Forecast
        </button>
        <button onClick={() => setPage("market")} className="bg-green-500 text-white px-4 py-2 rounded">
          Market Prices
        </button>
      </div>
      {page === "weather" ? <WeatherForecast /> : <MarketPrices />}
    </div>
  );
}