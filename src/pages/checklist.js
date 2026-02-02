import { useState } from "react";
import { options } from "../utils/constant";

const CheckList = () => {
  const [selected, setSelected] = useState([]);

  const handleChange = (evt) => {
    const { value, checked } = evt.target;
    setSelected(prev => checked ? [...prev, value] : prev.filter(elm => elm !== value));
  }

  return <div>
    <h3>CheckLists</h3>
    <div className="checklist-options">
      {
        options.map((op, index) => {
          return <label key={`op-${index}`}>
            <input type="checkbox" name={op} value={op} onChange={handleChange} />
            {op}
          </label>
        })
      }
    </div>

    <div>
      <h4>Selected Options</h4>
      <ul>
        {
          selected.map((elm) => {
            return <li key={`selected-${elm}`}>{elm}</li>
          })
        }
      </ul>
    </div>
  </div>
}

export default CheckList;