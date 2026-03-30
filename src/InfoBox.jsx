import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
function InfoBox({ result }) {
  const HOT_URL = "/arty-n_GGaQHqT4Q-unsplash.jpg";
  const COLD_URL = "/aaron-burden-5AiWn2U10cw-unsplash.jpg";
  const RAIN_URL = "/marc-kleen-O8XvDYYlaVc-unsplash.jpg";
  const MIST_URL = "/patricija-norkute-QYjDhzIeMm4-unsplash.jpg";
  let weatherIcon;
  if (result.humidity > 80) {
    weatherIcon = <ThunderstormIcon />;
  } else if (result.temp > 15) {
    weatherIcon = <LocalFireDepartmentIcon />;
  } else {
    weatherIcon = <AcUnitIcon />;
  }
  return (
    <>
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia
          sx={{ height: 140 }}
          image={result.humidity>80 ? RAIN_URL:(result.temp>15 ? HOT_URL : COLD_URL)}
          title="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {weatherIcon} Weather - Information
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            <p>
              <b>Location</b> : <i>{result.location}</i>
            </p>
            <p>
              <b>Temparature</b> : <i>{result.temp}&deg;C</i>
            </p>
            <p>
              <b>Humidity</b> : <i>{result.humidity}</i>
            </p>
            <p>
              <b>Pressure</b> : <i>{result.pressure}</i>
            </p>
            <p>
              <b>Weather Condition</b> : <i>{result.condition}</i>
            </p>
            <p>
              <b>Heat Index</b> : <i>{result.heatindex}</i>
            </p>
            <p>
              <b>Dew Point</b> : <i>{result.dewpoint}</i>
            </p>
          </Typography>
        </CardContent>
      </Card>
      {/* <div className="container">
        <h2>Weather - Information</h2>
        
      </div> */}
    </>
  );
}
export default InfoBox;
