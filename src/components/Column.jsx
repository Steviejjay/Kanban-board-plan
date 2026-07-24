import AddPlan from "./AddPlan";
import PlansList from "./PlansList";

function Column({ column, plans, addPlan, deletePlan, editPlan, movePlan, columns }) {
  const myPlans = plans.filter(plan => plan.columnId === column.id)
  return (
    <section className="column">
      <h3>{column.name}</h3>
      <AddPlan columnId={column.id} addPlan={addPlan} />
      <PlansList
        plans={myPlans}
        deletePlan={deletePlan}
        editPlan={editPlan}
        movePlan={movePlan}
        columns={columns}
      />
    </section>
  );
}

export default Column;
