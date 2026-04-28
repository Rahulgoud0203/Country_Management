import "./city.css";

function CityList(props) {
  const { countryId, state, deleteCity } = props;

  return (
    <div className="city-list-container">
      {state.cities.length === 0 ? (
        <p className="empty-message">
          No cities added yet.
        </p>
      ) : (
        state.cities.map((city, index) => {
          return (
            <div
              className="city-row"
              key={index}
            >
              <span className="city-name">
                {city}
              </span>

              <button
                onClick={() =>
                  deleteCity(
                    countryId,
                    state.id,
                    index
                  )
                }
              >
                Delete
              </button>
            </div>
          );
        })
      )}
    </div>
  );
}

export default CityList;