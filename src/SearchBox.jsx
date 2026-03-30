
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";
import {useState} from 'react';
function SearchBox({setPlace}) {
  let [city,setCity] = useState("");
  let [error,setError] = useState(false);
  let API_KEY = import.meta.env.VITE_API_KEY;
  console.log(import.meta.env); 
  function changeCity(e){
    setCity(e.target.value);
  }
  async function getWeather() {
    try{
        let url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city},India`;
        let res = await fetch(url);
        let data = await res.json();
        let result = {
            location:data.location.name,
            condition:data.current.condition.text,
            temp : data.current.temp_c,
            dewpoint : data.current.dewpoint_c,
            heatindex: data.current.heatindex_c,
            pressure : data.current.pressure_in,
            humidity:data.current.humidity
        }
        setPlace(result);
    }
    catch(err){
      throw err;
    }
  }
  async function display(e){
    try{
        e.preventDefault();
        await getWeather();
        setCity("");
    }
    catch(err){
        setError(true);
    }
  }
  return (
    <div>
      <h4>Search For the Weather</h4>
      <form action="" onSubmit={display}>
        <TextField id="city" label="City Name" variant="outlined" required onChange={changeCity} value={city}/>
        <br />
        <br />
        <Button variant="contained" endIcon={<SendIcon />} color="success" type="submit" >
          Search
        </Button>
      </form>
      {
        error && <p style={{color:"red"}}>No Such Place Exists!</p>
      }
    </div>
    
  );
}
export default SearchBox;
