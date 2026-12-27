// useCities is a custom hook that allow access to citiesContext data
// Pass in all the state and the dispatch function inside the context provider value, and then we can use the dispatch function inside the component to update state
import { createContext, useState, useEffect,
  useReducer, useContext } from "react";

const BASE_URL = "http://localhost:9000";

const CitiesContext = createContext();

// Initial state for the context
const InitialState = {
  cities: [],
  isLoading: false,
  currentCity: {},
  error: "",
}   

// Reducer function to manage state updates
function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return { 
        ...state, isLoading: true };

      case "cities/loaded":
      return { 
        ...state, isLoading: false, 
        cities: action.payload };

    case "city/loaded":
      return { 
        ...state, isLoading: false, 
        currentCity: action.payload };

    case "city/created":
      return { 
        ...state, isLoading: false,
         cities: [...state.cities, action.payload], 
         currentCity: action.payload };

    case "city/deleted":
      return { 
        ...state, isLoading: false,
         cities: state.cities.filter((city) => city.id !== action.payload),
        currentCity: {} };

    case "rejected":
      return { 
        ...state, isLoading: false, error: action.payload };
  }
}

function CitiesProvider({ children }) {
  const[{ cities, isLoading, currentCity, error }, dispatch] =
   useReducer(reducer, InitialState);

  // Fetch cities from the API when the component mounts
  useEffect(function () {
    async function fetchCities() {
      dispatch({ type: "loading" });

      try {
        const res = await fetch(`${BASE_URL}/cities`);
        const data = await res.json();
        dispatch({ 
          type: "cities/loaded",
           payload: data });
      } catch {
        dispatch({
           type: "rejected", 
           payload: "There was an error loading data..." });
      }
    }
    fetchCities();
  }, []);

    async function getCity(id) {
  // If the current city is already exist in the city list (cities), don't fetch again
      if (currentCity.id === id) return; 
      dispatch({ type: "loading" });

     try {
      const res = await fetch(`${BASE_URL}/cities/${id}`);
      const data = await res.json();
      dispatch({ 
        type: "city/loaded", 
        payload: data });
    } catch {
      dispatch({ 
        type: "rejected", 
        payload: "There was an error fetching the city..." });
    } 
  }
// Function to create a new city entry in the API and update the state
    async function createCity(newCity) {
      dispatch({ type: "loading" });
     try {
      const res = await fetch(`${BASE_URL}/cities`, {
        method: "POST", // Update the server state
        headers: {
          "Content-Type": "application/json", // Tells the server the data format request
        },
        body: JSON.stringify(newCity),
      });
      const data = await res.json();

     // Fixed console.log so you can see the server response (including the ID)
     console.log(data);
      dispatch({ 
        type: "city/created", 
        payload: data });

    } catch {
      dispatch({ 
        type: "rejected", 
        payload: "There was an error creating the city..." });
    }
  }
   
  // Function to delete a city by ID
    async function deleteCity(id) {
      dispatch({ type: "loading" });

     try {
      await fetch(`${BASE_URL}/cities/${id}`, {
        method: "DELETE",
      });
// Loop through the cities and filter out the deleted city by the ID clicked, then update the state
      dispatch({ 
        type: "city/deleted", 
        payload: id });

    } catch {
      dispatch({ type: "rejected", 
        payload: "There was an error deleting the city..." });
    }
  }

  return (
    <CitiesContext.Provider
      value={{
        cities,
        isLoading,
        currentCity,
        error,
        getCity,
        createCity,
        deleteCity,
      }}
    >
      {children}
    </CitiesContext.Provider>
  );
}

// Custom hook to consume the context safely
function useCities() {
  const context = useContext(CitiesContext);
  if (context === undefined)
    throw new Error("CitiesContext was used outside the CitiesProvider");
  return context;
}

export { CitiesProvider, useCities };

// Update error message from the server (API fetch)
// catch (err) {
//   dispatch({
//     type: "rejected",
//     payload: err.message,
//   });
// }

// Cases (loading, city/loaded, cities/created, deleted, rejected) 