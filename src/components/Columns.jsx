import Column from "./Column";

function Columns( { columns, plans, addPlan, deletePlan, editPlan, movePlan } ) {
  return (
    <div className="columns">
      {columns.map((column) => (
        <Column
          key={column.id}
          column={column}
          plans={plans}
          addPlan={addPlan}
          deletePlan={deletePlan}
          editPlan={editPlan}
          movePlan={movePlan}
          columns={columns}
        />
      ))}
    </div>
  );
}

export default Columns;
