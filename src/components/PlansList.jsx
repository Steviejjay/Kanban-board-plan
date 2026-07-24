import PlanDetail from "./PlanDetail";

function PlansList({ plans, deletePlan, editPlan, movePlan, columns }) {
  return (
    <div className="plans-list">
      {plans.map((plan) => (
        <PlanDetail key={plan.id} plan={plan} deletePlan={deletePlan} editPlan={editPlan} movePlan={movePlan} columns={columns} />
      ))}
    </div>
  );
}

export default PlansList;
