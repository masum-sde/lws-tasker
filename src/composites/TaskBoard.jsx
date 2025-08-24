import { useState } from "react";
import { SearchBar } from "../components/task";
import { AddEditTask, TaskAction, TaskList } from "../composites/task";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTasks } from "@fortawesome/free-solid-svg-icons";
const TaskBoard = () => {
  const tasks = [
    {
      id: crypto.randomUUID(),
      title: "Integration API",
      description:
        "Connect an existing API to a third-party database using secure methods and handle data exchange efficiently.",
      tags: ["Web", "Python", "API"],
      priority: "High",
      isStared: false,
    },
    {
      id: crypto.randomUUID(),
      title: "Extra API",
      description:
        "Implement additional API endpoints for enhanced functionality and data retrieval.",
      tags: ["Javascript"],
      priority: "Medium",
      isStared: false,
    },
  ];
  const [taskList, setTaskList] = useState(tasks);
  const [showAddModal, setShowAddModal] = useState(false);
  const [taskToUpdate, setTaskToUpdate] = useState(null);

  const handleToggleStaredIcon = (id) => {
    const modifiedTasks = taskList.map((task) => {
      if (task.id === id) {
        return { ...task, isStared: !task.isStared };
      }
      return task;
    });
    setTaskList(modifiedTasks);
  };

  function handleAddEditTask(task, isAdd) {
    if (isAdd) {
      setTaskList((prevTasks) => [...prevTasks, task]);
    } else {
      const updatedTasks = taskList.map((t) => (t.id === task.id ? task : t));
      setTaskList(updatedTasks);
    }

    setShowAddModal(false);
  }

  function handleEditTask(task) {
    setTaskToUpdate(task);
    setShowAddModal(true);
  }
  function handleTaskDelete(id) {
    setTaskList((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }
  function handleCloseClick() {
    setShowAddModal(false);
    setTaskToUpdate(null);
  }
  function handleTitleSearch(title) {
    if (title.isEmpty) {
      setTaskList(tasks);
    } else {
      const filteredTask = tasks.filter((task) =>
        task.title.toLowerCase().includes(title.toLowerCase())
      );
      setTaskList(filteredTask);
    }
  }

  return (
    <section className="flex flex-col items-center justify-center relative">
      <AddEditTask
        isOpen={showAddModal}
        onClose={handleCloseClick}
        onSaveTask={handleAddEditTask}
        taskToUpdate={taskToUpdate}
      />
      <div className="container lg:px-20">
        <SearchBar onSearch={handleTitleSearch} />
        <div className="rounded-xl border border-[rgba(206,206,206,0.12)] bg-[#1D212B] px-6 py-8 md:px-9 md:py-16">
          <TaskAction
            handleAdd={() => setShowAddModal(true)}
            handleDeleteAll={() => setTaskList([])}
          />
          {taskList.length > 0 ? (
            <TaskList
              list={taskList}
              handleStared={handleToggleStaredIcon}
              handleEdit={handleEditTask}
              handleDelete={handleTaskDelete}
            />
          ) : (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-600 mb-4">
                <FontAwesomeIcon icon={faTasks} beatFade />
              </div>
              <h3 className="text-lg font-medium text-white mb-1">
                No tasks found
              </h3>            
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TaskBoard;
