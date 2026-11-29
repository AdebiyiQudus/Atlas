// useParams is a hooks that allows us to access or get a dynamic value from the URL
// .get() is a method that allows us to get the value of a specific query parameter from the URL

import styles from "./City.module.css";
import ReactCountryFlag from "react-country-flag";
import { useParams } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import { useCities } from "../contexts/CitiesContext";
import { useEffect } from "react";
import Spinner from "./Spinner";
import BackButton from "./BackButton";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  }).format(new Date(date));

function City() {
  const { id } = useParams();
  const {getCity, currentCity, isLoading} = useCities();

  useEffect (
    function() {
      getCity(id);
    }, [id]
  )

  // Destructuring the currentCity object to get the cityName, emoji, date, and notes properties
  const { cityName, emoji, date, notes } = currentCity;

  if (isLoading) return <Spinner />;
 
  return (
    <div className={styles.city}>
      <div className={styles.row}>
        <h6>City name</h6>
        <h3>
    <span className={styles.emoji}>
          <ReactCountryFlag
            countryCode={emoji}
            svg
            style={{
              fontSize: "1.6em",
              lineHeight: "1.6em",
            }}
            aria-label={cityName}
          />
        </span> {cityName}
        </h3>
      </div>

      <div className={styles.row}>
        <h6>You went to {cityName} on</h6>
        <p>{formatDate(date || null)}</p>
      </div>

      {notes && (
        <div className={styles.row}>
          <h6>Your notes</h6>
          <p>{notes}</p>
        </div>
      )}

      <div className={styles.row}>
        <h6>Learn more</h6>
        <a
          href={`https://en.wikipedia.org/wiki/${cityName}`}
          target="_blank"
          rel="noreferrer"
        >
          Check out {cityName} on Wikipedia &rarr;
        </a>
      </div>

      <div> 
        <BackButton />
      </div>
    </div>
  );
}

export default City;
