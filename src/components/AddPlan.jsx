import { useState } from "react";
function AddPlan({ columnId, addPlan }) {
  const [newPlanTitle, setNewPlanTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newPlanTitle) {
      addPlan(columnId, newPlanTitle);
      setNewPlanTitle("");
    }
  };
  return (
    <form className="add-plan" onSubmit={handleSubmit}>
      <input
        placeholder="Add a plan"
        value={newPlanTitle}
        onChange={(e) => setNewPlanTitle(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddPlan;
