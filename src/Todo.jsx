import React, { useState } from "react";
import { RiDeleteBack2Line } from "react-icons/ri";
import { MdEditDocument, MdSave } from "react-icons/md";

function Todo() {
  const [activity, setActivity] = useState("");
  const [tasks, setTasks] = useState([]);

  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  // ADD TASK
  function addTask() {
    if (!activity.trim()) return;
    setTasks([...tasks, activity]);
    setActivity("");
  }

  // DELETE TASK
  function deleteTask(index) {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  }

  // START EDIT
  function startEdit(index) {
    setEditIndex(index);
    setEditValue(tasks[index]);
  }

  // SAVE EDIT
  function saveEdit(index) {
    const updatedTasks = [...tasks];
    updatedTasks[index] = editValue;
    setTasks(updatedTasks);
    setEditIndex(null);
    setEditValue("");
  }

  return (
    <div className="w-full max-w-xl flex flex-col gap-6">

      {/* Input Section */}
      <div className="flex gap-3">
        <input
          type="text"
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
          placeholder="Enter task..."
          className="flex-1 px-4 py-3 text-lg rounded-lg outline-none bg-white text-black"
        />
        <button
          onClick={addTask}
          className="bg-blue-500 px-6 text-white rounded-lg text-lg active:scale-90 transition"
        >
          Add
        </button>
      </div>

      {/* Task List */}
      {tasks.map((task, i) => (
        <div
          key={i}
          className="bg-white text-black flex justify-between items-center px-4 py-3 rounded-lg shadow"
        >
          {/* LEFT SIDE */}
          <div className="flex items-center gap-3 flex-1">

            <span className="bg-yellow-300 px-3 py-1 rounded">
              {i + 1}
            </span>

            {/* EDIT MODE */}
            {editIndex === i ? (
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                className="flex-1 px-2 py-1 border rounded outline-none"
              />
            ) : (
              <span className="text-lg break-words">{task}</span>
            )}
          </div>

          {/* RIGHT SIDE ICONS */}
          <div className="flex gap-4 ml-3">

            {/* SAVE OR EDIT */}
            {editIndex === i ? (
              <MdSave
                className="text-2xl text-green-600 cursor-pointer"
                onClick={() => saveEdit(i)}
              />
            ) : (
              <MdEditDocument
                className="text-2xl cursor-pointer"
                onClick={() => startEdit(i)}
              />
            )}

            {/* DELETE */}
            <RiDeleteBack2Line
              className="text-2xl text-red-600 cursor-pointer"
              onClick={() => deleteTask(i)}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default Todo;
