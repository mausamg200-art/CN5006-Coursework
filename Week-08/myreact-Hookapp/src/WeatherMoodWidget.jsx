
import { useState, useEffect } from "react";

import Sunny from "./Sunny.png";
import Rainy from "./Rainy.png";
import Cloudy from "./Cloudy.png";

function WeatherMoodWidget({ weather }) {

  const [image, setImage] = useState(Sunny);
  const [count, setCount] = useState(0);

  useEffect(() => {

    const weatherImages = {
      Sunny,
      Rainy,
      Cloudy
    };

    setImage(weatherImages[weather] || Sunny);

  }, [weather]);

  const handleClick = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div className="weather-widget">

      <h2>{weather} Weather</h2>

      <button type="button" onClick={handleClick}>
        I love this weather! ({count})
        <br />
        <img
          src={image}
          alt={weather}
          width="120"
        />
      </button>

    </div>
  );
}

export default WeatherMoodWidget;
