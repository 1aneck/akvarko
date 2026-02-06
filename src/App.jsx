import { useState } from "react";
import "./App.css";
import rawData from "./rybicky.json";
import RybickyList from "./components/rybickyList";
import RybickyForm from "./components/RybickyForm";
import AkvariumForm from "./components/AkvariumForm";

function App() {
  const [listOfRybicky, setListOfRybicky] = useState(rawData.rybicky);

  const [isActive, setIsActive] = useState(true);

  const handleDelete = (idToDel) => {
    const tmpList = listOfRybicky.filter((rybka) => rybka.Id !== idToDel);
    setListOfRybicky(tmpList);
  };
  const handleAdd = (newRybicka) => {
    setListOfRybicky([...listOfRybicky, newRybicka]);
  };

  const handleActive = (status) => {
    setIsActive(status);
  };
  return (
    <div className="container">
      <div className="toggler">
        <button
          type="button"
          className={`${isActive ? "active" : ""}`}
          name="fish"
          onClick={() => handleActive(true)}
        >
          Rybicky
        </button>
        <button
          type="button"
          className={`${!isActive ? "active" : ""}`}
          name="glasshouse"
          onClick={() => handleActive(false)}
        >
          Akvarko
        </button>
      </div>
      {isActive ? (
        <>
          <RybickyList data={listOfRybicky} onDelete={handleDelete} />
          <RybickyForm data={listOfRybicky} onAdd={handleAdd} />
        </>
      ) : (
        <>
          <AkvariumForm />
        </>
      )}
    </div>
  );
}

export default App;
