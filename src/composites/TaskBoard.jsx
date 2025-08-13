import { useState } from "react";
import { SearchBar } from "../components/task";
import { TaskAction, TaskList } from "../composites/task";

const TaskBoard = () => {
  const tasks = [
    {
      id: 1,
      title: "Integration API",
      description:
        "Connect an existing API to a third-party database using secure methods and handle data exchange efficiently.",
      tags: ["Web", "Python", "API"],
      priority: "High",
      isStared: false,
    },
    {
      id: 2,
      title: "Extra API",
      description:
        "Implement additional API endpoints for enhanced functionality and data retrieval.",
      tags: ["Javascript"],
      priority: "Medium",
      isStared: false,
    },
  ];
  const [taskList, setTaskList] = useState(tasks);
  const handleToggleStaredIcon = (id) => {
    const modifiedTasks = taskList.map((task) => {
      if (task.id === id) {
        return { ...task, isStared: !task.isStared };
      }
      return task;
    });
    setTaskList(modifiedTasks);
  };

  function handleTaskDelete(id) {
    setTaskList((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }

  return (
    <section className="flex flex-col items-center justify-center">
      <div className="container lg:px-20">
        <SearchBar />
        <div className="rounded-xl border border-[rgba(206,206,206,0.12)] bg-[#1D212B] px-6 py-8 md:px-9 md:py-16">
          <TaskAction
            handleAdd={() => setTaskList([...tasks])}
            handleDeleteAll={() => setTaskList([])}
          />
          <TaskList
            list={taskList}
            handleStared={handleToggleStaredIcon}
            handleDelete={handleTaskDelete}
          />
        </div>
      </div>
    </section>
  );
};

export default TaskBoard;
