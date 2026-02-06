import React, { useState } from "react";

function RybickyForm({ data, onAdd }) {
  const nextId = () =>
    data.length > 0 ? Math.max(...data.map((item) => item.Id)) + 1 : 1;
  const [newRybka, setNewRybka] = useState({
    Id: nextId(),
    jmeno: "",
    druh: "",
  });

  const handleChange = (e) => {
    const source = e.target.name;
    const val = e.target.value;
    let tmpRybka;
    switch (source) {
      case "input-jmeno": {
        tmpRybka = { ...newRybka, jmeno: val };
        break;
      }
      case "radio-druh": {
        tmpRybka = { ...newRybka, druh: val };
        break;
      }
      default:
        break;
    }
    setNewRybka(tmpRybka);
  };

  const resetForm = () => {
    setNewRybka({
      Id: nextId() + 1,
      jmeno: "",
      druh: "",
    });
  };

  const handleAdd = () => {
    if (!newRybka.jmeno || !newRybka.druh) {
      alert("Vypln vsechna pole!");
      return;
    }
    onAdd(newRybka);
    resetForm();
  };

  return (
    <div>
      <form>
        <label htmlFor="input-jmeno">Jmeno: </label>
        <input
          type="text"
          name="input-jmeno"
          id="input-jmeno"
          value={newRybka.jmeno}
          onChange={handleChange}
        />
        <label htmlFor="radio-small">Mala rybka </label>
        <input
          type="radio"
          name="radio-druh"
          id="radio-small"
          value="mala"
          checked={newRybka.druh === "mala"}
          onChange={handleChange}
        />
        <label htmlFor="radio-large">Velka rybka </label>
        <input
          type="radio"
          name="radio-druh"
          id="radio-large"
          value="velka"
          checked={newRybka.druh === "velka"}
          onChange={handleChange}
        />
        <button type="button" onClick={handleAdd}>
          Add rybka
        </button>
      </form>
    </div>
  );
}

export default RybickyForm;
