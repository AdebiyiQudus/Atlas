// useSearchParams () - It is used to read and change query parameters in the URL.
// searchParams.get() - It is used to get the value of a specific query parameter from the URL.
// useNavigate() hook allows you to navigate from one page/route to another using JavaScript, instead of clicking a <Link>.(Ability to navigate)
// useMap() hook allows React components to gain direct access to the Leaflet map instance and handle things like zooming, panning, and markers.
// useMapEvents() hook allows React components to listen for and respond to events on the Leaflet map instance, such as clicks, drags, and zooms
// useUrlPosition() hook allows React components to read the latitude and longitude from the URL.
// navigate() function allows you to navigate to a different route or URL within your application
// useEffect() is simply a synchronization mechanism

import { useNavigate, useSearchParams } from "react-router-dom";
import {
  MapContainer, TileLayer, Marker, 
  Popup, useMap, useMapEvent,
} from "react-leaflet";

import styles from "./Map.module.css";
import ReactCountryFlag from "react-country-flag";
import { useEffect, useState } from "react";
import { useCities } from "../contexts/CitiesContext";

import { useGeolocation } from "../hooks/useGeoLocation";
import { useUrlPosition } from "../hooks/useUrlPosition";
import Button from "./Button";

// Map component
function Map() {
  const { cities } = useCities();
  const [mapPosition, setMapPosition] = useState([40, 0]); // Default position (latitude, longitude)

  const {
    isLoading: isLoadingPosition, 
    position: geolocationPosition,
    getPosition} = useGeolocation();
  
  const [mapLat, mapLng] = useUrlPosition();

  useEffect(
    function () {
      if (mapLat && mapLng) setMapPosition([mapLat, mapLng]);
    },
    [mapLat, mapLng],
  );

  useEffect(
    function () {
      if (geolocationPosition) {
        setMapPosition([geolocationPosition.lat, 
        geolocationPosition.lng]);
      }
    },
    [geolocationPosition],
  );

  return (
    <div className={styles.mapContainer}>
      {!geolocationPosition && (
      <Button type="position" onClick={getPosition}>
        {isLoadingPosition ? "Loading..." : "Use your position"}
      </Button>
    )}

    <MapContainer
        center={mapPosition}
        zoom={6}
        scrollWheelZoom={true}
        className={styles.map}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
        />
        {cities.map((city) => (
          <Marker
            position={[city.position.lat, city.position.lng]}
            key={city.id}
          >
    <Popup>
      <span>
        <ReactCountryFlag
          countryCode={city.emoji}
          svg
          style={{
            fontSize: "1.6em",
            lineHeight: "1.6em",
            marginRight: "8px",
          }}
          aria-label={city.cityName}
        />{" "}
        {city.cityName}
      </span>
    </Popup>
  </Marker>
))}

  <ChangePosition position={mapPosition} />
  <DetectClick />
</MapContainer>
</div>
);
}

// Change Position component
function  ChangePosition({ position }) {
  const map = useMap();
  map.setView(position);
  return null; // return no visible UI  in this component only controls the map
}

function DetectClick() {
  const navigate = useNavigate();

  useMapEvent({
    click:(e) => navigate(`form?lat=${e.latlng.lat}&lng=${e.latlng.lng}`),
  });
}

export default Map;
