import React, { useEffect, useState } from "react";
import axios from "axios";

function CostTracking({ projectId }) {
  const [manpower, setManpower] = useState("");
  const [material, setMaterial] = useState("");
  const [overhead, setOverhead] = useState("");
  const [budget, setBudget] = useState("");
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/cost/${projectId}`)
      .then(res => {
        if (res.data) {
          setManpower(res.data.manpower_cost);
          setMaterial(res.data.material_cost);
          setOverhead(res.data.overhead_cost);
          setBudget(res.data.budget);
          setTotal(res.data.total_cost);
          setStatus(res.data.status);
        }
      });
  }, [projectId]);

  const saveCost = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/cost/save",
      {
        projectId,
        manpower,
        material,
        overhead,
        budget,
        updatedBy: user.username
      }
    );
    setTotal(res.data.total);
    setStatus(res.data.status);
  };

  /* Role protection */
  if (user.role !== "manager" && user.role !== "admin") {
    return <h3>Access Denied</h3>;
  }

  return (
    <div className="auth-card">
      <h2>Cost Tracking</h2>

      <input className="auth-input"
        type="number"
        placeholder="Manpower Cost"
        value={manpower}
        onChange={e => setManpower(e.target.value)}
      />

      <input className="auth-input"
        type="number"
        placeholder="Material Cost"
        value={material}
        onChange={e => setMaterial(e.target.value)}
      />

      <input className="auth-input"
        type="number"
        placeholder="Overhead Cost"
        value={overhead}
        onChange={e => setOverhead(e.target.value)}
      />

      <input className="auth-input"
        type="number"
        placeholder="Project Budget"
        value={budget}
        onChange={e => setBudget(e.target.value)}
      />

      <button className="auth-button" onClick={saveCost}>
        Save Cost
      </button>

      <hr />

      <p><b>Total Cost:</b> ₹{total}</p>
      <p style={{
        color: status === "Budget Exceeded" ? "red" : "green",
        fontWeight: "bold"
      }}>
        {status}
      </p>
    </div>
  );
}

export default CostTracking;
