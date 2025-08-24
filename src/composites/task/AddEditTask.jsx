import { useEffect, useState } from "react";

const AddTask = ({ isOpen, onClose, onSaveTask, taskToUpdate }) => {
  const initialData = {
    id: crypto.randomUUID(),
    title: "",
    description: "",
    tags: [],
    priority: "",
    isFavorite: false,
  };
  const [formData, setFormData] = useState(taskToUpdate || initialData);
  const [isAdd, setIsAdd] = useState(false);

  useEffect(() => {
    setFormData(() => taskToUpdate || initialData);
    setIsAdd(() => (taskToUpdate ? false : true));
  }, [taskToUpdate]);

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === "tags") {
      value = value.split(",").map((tag) => tag.trim());
    }
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveTask(formData, isAdd);
    setFormData(initialData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-gray-300 opacity-10"
        onClick={onClose}
      ></div>

      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative transform overflow-hidden rounded-lg bg-[#191D26] text-left shadow-xl transition-all w-full max-w-[740px]">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <form onSubmit={handleSubmit} className="p-9 max-md:px-4 lg:p-11">
            <h2 className="mb-9 text-center text-2xl font-bold text-white lg:mb-11 lg:text-[28px]">
              {isAdd ? "Add New Task" : "Edit Task"}
            </h2>

            <div className="space-y-9 text-white lg:space-y-10">
              <div className="space-y-2 lg:space-y-3">
                <label htmlFor="title">Title</label>
                <input
                  className="block w-full rounded-md bg-[#2D323F] px-3 py-2.5"
                  type="text"
                  name="title"
                  id="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2 lg:space-y-3">
                <label htmlFor="description">Description</label>
                <textarea
                  className="block min-h-[120px] w-full rounded-md bg-[#2D323F] px-3 py-2.5 lg:min-h-[180px]"
                  name="description"
                  id="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="grid-cols-2 gap-x-4 max-md:space-y-9 md:grid lg:gap-x-10 xl:gap-x-20">
                <div className="space-y-2 lg:space-y-3">
                  <label htmlFor="tags">Tags</label>
                  <input
                    className="block w-full rounded-md bg-[#2D323F] px-3 py-2.5"
                    type="text"
                    name="tags"
                    id="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2 lg:space-y-3">
                  <label htmlFor="priority">Priority</label>
                  <select
                    className="block w-full cursor-pointer rounded-md bg-[#2D323F] px-3 py-2.5"
                    name="priority"
                    id="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Priority</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-16 flex justify-center space-x-4 lg:mt-20">
              <button
                type="button"
                onClick={onClose}
                className="rounded bg-gray-600 px-4 py-2 text-white transition-all hover:opacity-80"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded bg-blue-600 px-4 py-2 text-white transition-all hover:opacity-80"
              >
                {isAdd ? "Create new Task" : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddTask;
