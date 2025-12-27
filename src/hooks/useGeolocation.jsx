import { useEffect, useState } from "react";

const useGeolocation = () => {
  const [location, setLocation] = useState({});

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(pos =>
      setLocation({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude
      })
    );
  }, []);

  return location;
};

export default useGeolocation;
