import { useState } from "react";
import Columns from "./components/Columns";


function App() {
  const [columns, setColumns] = useState([
    { id: 1, name: "To Do" },
    { id: 2, name: "In Progress" },
    { id: 3, name: "Done" },
  ]);
  const [plans, setPlans] = useState([]);

  const handleAddPlan = (columnId, planTitle) => {
    setPlans(prevPlans => [...prevPlans, {id: Date.now(), columnId, title: planTitle}] )
  };

  const handleDeletePlan = (planId) => {
    setPlans((prevPlans) => prevPlans.filter(plan => plan.id !== planId))
  }

  const handleEditPlan = (planId, newTitle) => {
    setPlans(prevPlans => prevPlans.map(plan => plan.id === planId ? {...plan, title: newTitle} : plan))
  };

  const handleMovePlan = (planId, newColumnId) => {
    setPlans(prevPlans => prevPlans.map(plan => plan.id === planId ? {...plan, columnId: newColumnId} : plan))
  };

  return (
    <div>
      <h2>Board planner</h2>
      <Columns columns={columns} plans={plans} addPlan={handleAddPlan} deletePlan={handleDeletePlan} editPlan={handleEditPlan} movePlan={handleMovePlan} />
    </div>
  );
}

export default App;
