import Button from "../../components/Button";
const TaskAction = () => {
  return (
    <div className="mb-14 items-center justify-between sm:flex">
      <h2 className="text-2xl font-semibold max-sm:mb-4">Your Tasks</h2>
      <div className="flex items-center space-x-5">
        <Button name="Add Task" colorClass="bg-blue-500" />
        <Button name=" Delete All" colorClass="bg-red-500" />
      </div>
    </div>
  );
};

export default TaskAction;
