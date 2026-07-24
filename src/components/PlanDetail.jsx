import { useState } from "react";

function PlanDetail({ plan, deletePlan, editPlan, movePlan, columns }) {
  const [editTitle, setEditTitle] = useState(plan.title);
  const [isEditing, setIsEditing] = useState(false);


  return (
    <div className="plan-detail">
      {isEditing ? (
        <div>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <button
            onClick={() => {
              editPlan(plan.id, editTitle);
              setIsEditing(false);
            }}
          >
            Save
          </button>
        </div>
      ) : (
        <div>
          <p>{editTitle}</p>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </div>
      )}
      <button onClick={() => deletePlan(plan.id)}>Delete</button>
      <label> Current Column</label>
      <select onChange={(e) => movePlan(plan.id, parseInt(e.target.value))} value={plan.columnId}>
        {columns.map((column) => (
          <option key={column.id} value={column.id}>
            {column.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default PlanDetail;


