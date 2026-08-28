import { useEffect, useState } from "react";
import { getTouristPlaces } from "./components/TouristPlace";

function App() {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    async function search() {
      try {
        const data = await getTouristPlaces("Baravat");

        setPlaces(data);
      } catch (error) {
        console.error("ERROR:", error);
      }
    }

    search();
  }, []);

  return (
    <div>
      {places.map((place) => (
        <div key={place.name}>
          <h2>{place.name}</h2>

          {place.image && (
            <img
              src={place.image}
              alt={place.name}
              width="300"
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default App;