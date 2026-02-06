import React from "react";
import "./components.css";

function RybickyList({ data, onDelete }) {
  return (
    <div className="list">
      <h2>Dostupne rybicky</h2>
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Jmeno</th>
            <th>Druh</th>
            <th>Odebrat</th>
          </tr>
        </thead>
        {data.map((item) => {
          return (
            <tbody key={item.Id}>
              <tr>
                <td>{item.Id}</td>
                <td>{item.jmeno}</td>
                <td>{item.druh}</td>
                <td>
                  <button
                    type="button"
                    className="sm-btn"
                    onClick={() => onDelete(item.Id)}
                  >
                    -
                  </button>
                </td>
              </tr>
            </tbody>
          );
        })}
      </table>
    </div>
  );
}

export default RybickyList;
