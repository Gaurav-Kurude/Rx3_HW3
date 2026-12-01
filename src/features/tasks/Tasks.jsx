import { useSelector, useDispatch } from "react-redux";
import { fetchTasks, toggleTaskStatus } from "./taskSlice";
import { useEffect } from "react";

const Tasks = () => {
  const dispatch = useDispatch();

  const { tasks, status, error } = useSelector((state) => state.tasks);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleTaskClick = (taskId) => {
  dispatch(toggleTaskStatus(taskId));
};

  if (status === "loading") {
    return <p>Loading tasks...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>My Task List</h1>

      {tasks.map((dateGroup) => (
        <div key={dateGroup.date}>
          <h2>{dateGroup.date}</h2>

          {dateGroup.tasks.map((task) => (
            <div key={task.taskId}>
              <span>{task.task}</span>

              <button onClick={() => handleTaskClick(task.taskId)}>
                {task.taskStatus === "Pending" ? "Pending" : "Completed"}
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Tasks;
