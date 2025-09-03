import Sun from "./icons/Sun";
import Cloud from "./icons/Cloud";
import Umbrella from "./icons/Umbrella";

const WeatherIcon = ({ iconCode }) => {
  const getIcon = (code) => {
    switch (code) {
      case "01d":
      case "01n":
        return <Sun size={64} />;
      case "02d":
      case "02n":
      case "03d":
      case "03n":
      case "04d":
      case "04n":
        return <Cloud size={64} />;
      case "09d":
      case "09n":
      case "10d":
      case "10n":
      case "11d":
      case "11n":
        return <Umbrella size={64} />;
      default:
        return <Sun size={64} />;
    }
  };

  return <div className="text-white drop-shadow-lg">{getIcon(iconCode)}</div>;
};

export default WeatherIcon;