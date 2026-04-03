import { useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { AddTodo } from "../redux/slices/todoSlice";


export const TodoHome = () => {
  const data = useSelector((state) => state.toDoStore.todoList);
  const [DataTodo, setDataTodo] = useState('')
  const dispatch = useDispatch();
  function AddDataOnSTate() {
    if (DataTodo === "") return;
    dispatch(AddTodo(DataTodo))
    setDataTodo('')
  }
  return (
    <div className="max-w-5xl mx-auto my-3">

      <div className="flex items-center gap-2">
        <input type="text" value={DataTodo} onChange={(e) => setDataTodo(e.target.value)} className="w-full py-2 px-3 outline-none border border-gray-500 rounded-md" />
        <button onClick={AddDataOnSTate} className="text-nowrap bg-blue-800 text-white px-4 py-2 rounded-md cursor-pointer">
          Add todo
        </button>
      </div>
      <div className="mt-4">
        {data.map((data) =>
          <div key={data.id} className="mb-3 border border-gray-400 py-2 px-3 rounded-md flex justify-between items-center">
            <div>
              <p>{data.data}</p>
            </div>
            <div className="flex gap-6">
              <button className="bg-blue-800 rounded-md text-white px-4 py-2">Edit</button>
              <button className="bg-blue-800 rounded-md text-white px-4 py-2">Delete</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
