import React, { useState } from "react";
import "./components.css";

function AkvariumForm() {
  const [vaseRybicky, setVaseRybicky] = useState({
    male: 0,
    velke: 0,
  });

  const [rozmery, setRozmery] = useState({
    delka: 0,
    sirka: 0,
    vyska: 0,
  });

  const minObjem = vaseRybicky.male * 10 + vaseRybicky.velke * 20;
  const realnyObjem = (rozmery.delka * rozmery.sirka * rozmery.vyska) / 1000;

  const handleChange = (e) => {
    const source = e.target.id;
    const val = parseInt(e.target.value) || 0;

    if (val < 0) {
      alert("Zadej kladná čísla!");
      return;
    }

    if (source === "ks-male") {
      setVaseRybicky({ ...vaseRybicky, male: val });
    } else if (source === "ks-velke") {
      setVaseRybicky({ ...vaseRybicky, velke: val });
    }
  };

  const handleRozmery = (e) => {
    const { id, value } = e.target;
    setRozmery({ ...rozmery, [id]: parseInt(value) || 0 });
  };

  const handleSubmit = () => {
    if (realnyObjem >= minObjem && minObjem > 0) {
      alert("Objednáno!");
    } else {
      alert("Akvárium je příliš malé nebo prázdné!");
    }
  };

  return (
    <div className="list">
      <h2>Sestavte si akvarium</h2>
      <span>
        <p>Minimalni pozadavky: Mala ryba: 10l, Velka ryba: 20l</p>
      </span>
      <div>
        <form id="hlavni-form">
          <p>Prvni zadejte kolik planujete mit rybicek:</p>

          <label htmlFor="ks-male">Male rybicky (ks): </label>
          <input
            type="number"
            id="ks-male"
            min={0}
            value={vaseRybicky.male}
            onChange={handleChange}
          />

          <label htmlFor="ks-velke">Velke rybicky (ks): </label>
          <input
            type="number"
            id="ks-velke"
            min={0}
            value={vaseRybicky.velke}
            onChange={handleChange}
          />

          <div id="objem-akvaria-sekce">
            <p>Pozadovany objem: {minObjem} litrů</p>

            <label htmlFor="delka">Delka (cm)</label>
            <input
              type="number"
              id="delka"
              min={0}
              value={rozmery.delka}
              onChange={handleRozmery}
            />

            <label htmlFor="sirka">Hloubka (cm)</label>
            <input
              type="number"
              id="sirka"
              min={0}
              value={rozmery.sirka}
              onChange={handleRozmery}
            />

            <label htmlFor="vyska">Vyska (cm)</label>
            <input
              type="number"
              id="vyska"
              min={0}
              value={rozmery.vyska}
              onChange={handleRozmery}
            />

            <p>Váš objem: {realnyObjem} litrů</p>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={realnyObjem < minObjem || minObjem === 0}
            >
              Objednat
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AkvariumForm;
