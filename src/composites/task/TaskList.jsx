import { Pill } from "../../components/task";
import greenStarIcon from "../../assets/green-star.svg";
import whiteStarIcon from "../../assets/white-star.svg";
import Button from "../../components/Button";

const TaskList = ({ list, handleStared, handleEdit,handleDelete }) => {
  return (
    <div className="overflow-auto">
      <table className="table-fixed overflow-auto xl:w-full">
        <thead>
          <tr>
            <th className="p-4 pb-8 text-sm font-semibold capitalize w-1/12 text-left"></th>
            <th className="p-4 pb-8 text-sm font-semibold capitalize w-2/12 text-left">
              Title
            </th>
            <th className="p-4 pb-8 text-sm font-semibold capitalize w-4/12 text-left">
              Description
            </th>
            <th className="p-4 pb-8 text-sm font-semibold capitalize w-2/12 text-left">
              Tags
            </th>
            <th className="p-4 pb-8 text-sm font-semibold capitalize w-1/12 text-left">
              Priority
            </th>
            <th className="p-4 pb-8 text-sm font-semibold capitalize w-2/12 text-left">
              Options
            </th>
          </tr>
        </thead>
        <tbody>
          {list.map((task) => (
            <tr
              key={task.id}
              className="border-b border-[#2E3443] [&>td]:align-baseline [&>td]:px-4 [&>td]:py-2"
            >
              <td className="w-1/12 text-left">
                <div
                  onClick={() => handleStared(task.id)}
                  className="cursor-pointer"
                >
                  {task.isStared ? (
                    <img
                      src={greenStarIcon}
                      alt="Star Icon"
                      className="h-5 w-5"
                    />
                  ) : (
                    <img
                      src={whiteStarIcon}
                      alt="Star Icon"
                      className="h-5 w-5"
                    />
                  )}
                </div>
              </td>
              <td className="w-2/12 text-left">{task.title}</td>
              <td className="w-4/12 text-left">
                <div>{task.description}</div>
              </td>
              <td className="w-2/12 text-left">
                <ul className="flex justify-start gap-1.5 flex-wrap">
                  {task.tags.map((tag, index) => (
                    <li key={index}>
                      <Pill name={tag} colorClass="bg-gray-500" />
                    </li>
                  ))}
                </ul>
              </td>
              <td className="w-1/12 text-left">{task.priority}</td>
              <td className="w-2/12 text-left">
                <div className="flex items-center justify-start space-x-3">
                  <Button
                    name="Delete"
                    colorClass="border border-red-500 text-red-500"
                    onSmash={() => handleDelete(task.id)}
                  />
                  <Button
                    name="Edit"
                    colorClass="border border-blue-500 text-blue-500"
                    onSmash={() => handleEdit(task)}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskList;
