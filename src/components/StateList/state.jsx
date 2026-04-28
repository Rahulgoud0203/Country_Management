import CityList from "../CityList/city.jsx";
import "./state.css";

function StateList(props) {
  const {
    country,
    editState,
    deleteState,
    addCity,
    deleteCity
  } = props;

  return (
    <div className="state-list-container">
      {country.states.length === 0 ? (
        <p className="empty-message">
          No states added yet.
        </p>
      ) : (
        country.states.map((state) => {
          return (
            <div
              className="state-card"
              key={state.id}
            >
              {/* State Header */}
              <div className="state-header">
                <h3 className="state-name">
                  {state.name}
                </h3>

                <div className="state-buttons">
                  <button
                    onClick={() =>
                      editState(
                        country.id,
                        state.id
                      )
                    }
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      deleteState(
                        country.id,
                        state.id
                      )
                    }
                  >
                    Delete
                  </button>

                  <button
                    onClick={() =>
                      addCity(
                        country.id,
                        state.id
                      )
                    }
                  >
                    Add City
                  </button>
                </div>
              </div>

              {/* City List */}
              <CityList
                countryId={country.id}
                state={state}
                deleteCity={deleteCity}
              />
            </div>
          );
        })
      )}
    </div>
  );
}

export default StateList;