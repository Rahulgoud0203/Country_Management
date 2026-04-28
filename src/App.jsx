import { useState } from "react";
import "./App.css";
import CountryList from "./components/CountryList/country";

function App() {
  const [countries, setCountries] = useState([]);
  function addCountry() {
    const countryName = prompt("Enter country name");

    if (!countryName) {
      return;
    }

    const newCountry = {
      id: Date.now(),
      name: countryName,
      states: [],
    };

    const updatedCountries = [...countries, newCountry];

    setCountries(updatedCountries);
  }

  function editCountry(countryId) {
    const newCountryName = prompt("Enter new country name");

    if (!newCountryName) {
      return;
    }

    const userConfirm = confirm("Are you sure you want to update country?");

    if (!userConfirm) {
      return;
    }

    const updatedCountries = countries.map((country) => {
      if (country.id === countryId) {
        return {
          ...country,
          name: newCountryName,
        };
      }

      return country;
    });

    setCountries(updatedCountries);
  }

  function deleteCountry(countryId) {
    const userConfirm = confirm(
      "Deleting country will remove all states and cities. Continue?",
    );

    if (!userConfirm) {
      return;
    }

    const updatedCountries = countries.filter((country) => {
      return country.id !== countryId;
    });

    setCountries(updatedCountries);
  }

  function addState(countryId) {
    const stateName = prompt("Enter state name");

    if (!stateName) {
      return;
    }

    const updatedCountries = countries.map((country) => {
      if (country.id === countryId) {
        const newState = {
          id: Date.now(),
          name: stateName,
          cities: [],
        };

        return {
          ...country,
          states: [...country.states, newState],
        };
      }

      return country;
    });

    setCountries(updatedCountries);
  }

  function editState(countryId, stateId) {
    const newStateName = prompt("Enter new state name");

    if (!newStateName) {
      return;
    }

    const userConfirm = confirm("Are you sure you want to update state?");

    if (!userConfirm) {
      return;
    }

    const updatedCountries = countries.map((country) => {
      if (country.id === countryId) {
        const updatedStates = country.states.map((state) => {
          if (state.id === stateId) {
            return {
              ...state,
              name: newStateName,
            };
          }

          return state;
        });

        return {
          ...country,
          states: updatedStates,
        };
      }

      return country;
    });

    setCountries(updatedCountries);
  }

  function deleteState(countryId, stateId) {
    const userConfirm = confirm(
      "Deleting state will remove all cities. Continue?",
    );

    if (!userConfirm) {
      return;
    }

    const updatedCountries = countries.map((country) => {
      if (country.id === countryId) {
        const updatedStates = country.states.filter((state) => {
          return state.id !== stateId;
        });

        return {
          ...country,
          states: updatedStates,
        };
      }

      return country;
    });

    setCountries(updatedCountries);
  }

  function addCity(countryId, stateId) {
    const cityName = prompt("Enter city name");

    if (!cityName) {
      return;
    }

    const updatedCountries = countries.map((country) => {
      if (country.id === countryId) {
        const updatedStates = country.states.map((state) => {
          if (state.id === stateId) {
            return {
              ...state,
              cities: [...state.cities, cityName],
            };
          }

          return state;
        });

        return {
          ...country,
          states: updatedStates,
        };
      }

      return country;
    });

    setCountries(updatedCountries);
  }

  function deleteCity(countryId, stateId, cityIndex) {
    const userConfirm = confirm("Are you sure you want to delete city?");

    if (!userConfirm) {
      return;
    }

    const updatedCountries = countries.map((country) => {
      if (country.id === countryId) {
        const updatedStates = country.states.map((state) => {
          if (state.id === stateId) {
            const updatedCities = state.cities.filter((city, index) => {
              return index !== cityIndex;
            });

            return {
              ...state,
              cities: updatedCities,
            };
          }

          return state;
        });

        return {
          ...country,
          states: updatedStates,
        };
      }

      return country;
    });

    setCountries(updatedCountries);
  }

  return (
    <div className="app-container">
      <h1>Country State City Management</h1>

      <button onClick={addCountry}>Add Country</button>

      <CountryList
        countries={countries}
        editCountry={editCountry}
        deleteCountry={deleteCountry}
        addState={addState}
        editState={editState}
        deleteState={deleteState}
        addCity={addCity}
        deleteCity={deleteCity}
      />
    </div>
  );
}

export default App;
