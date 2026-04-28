import StateList from "../StateList/state.jsx";
import "./country.css";

function CountryList(props) {
  const {
    countries,
    editCountry,
    deleteCountry,
    addState,
    editState,
    deleteState,
    addCity,
    deleteCity
  } = props;

  return (
    <div className="country-list-container">
      {countries.length === 0 ? (
        <p className="empty-message">No countries added yet.</p>
      ) : (
        countries.map((country) => {
          return (
            <div className="country-card" key={country.id}>
              {/* Country Header */}
              <div className="country-header">
                <h2 className="country-name">{country.name}</h2>

                <div className="country-buttons">
                  <button
                    onClick={() => editCountry(country.id)}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteCountry(country.id)}
                  >
                    Delete
                  </button>

                  <button
                    onClick={() => addState(country.id)}
                  >
                    Add State
                  </button>
                </div>
              </div>

              {/* State List */}
              <StateList
                country={country}
                editState={editState}
                deleteState={deleteState}
                addCity={addCity}
                deleteCity={deleteCity}
              />
            </div>
          );
        })
      )}
    </div>
  );
}

export default CountryList;