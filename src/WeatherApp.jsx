import SearchBox from "./SearchBox";
import { useState } from "react";
import InfoBox from "./InfoBox";
function WeatherApp() {
let [place, setPlace] = useState({});
  return (
    <div>
      <h2>Weather App By Manas</h2>
      <SearchBox setPlace={setPlace} />
      <br />
      <InfoBox result={place} />
    </div>
  );
}
export default WeatherApp;
