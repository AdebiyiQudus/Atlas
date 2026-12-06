// The useGeolocation custom hook provides a way to access the user's current geographical location using the browser's Geolocation API.
import { useState, useEffect } from "react";

// If there's no default position specified, it will be null.
export function useGeolocation(defaultPosition = null) {
  const [isLoading, setIsLoading] = useState(false);
  
  const [position, setPosition] = useState(defaultPosition);
  const [error, setError] = useState(null);

  // The getPosition function is responsible for requesting the user's current geographical position.
  function getPosition() {
    if (!navigator.geolocation)
      return setError("Your browser does not support geolocation");

    setIsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        });
        setIsLoading(false);
      },
      (error) => {
        setError(error.message);
        setIsLoading(false);
      }
    );
  }

  return { isLoading, position, error, getPosition };
}