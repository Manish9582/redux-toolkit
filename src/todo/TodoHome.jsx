import { useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { AddTodo, DeleteTodo, EditTodo } from "../redux/slices/todoSlice";


export const TodoHome = () => {
  const data = useSelector((state) => state.toDoStore.todoList);
  const [DataTodo, setDataTodo] = useState('')
  const [condition, setcondition] = useState(true)
  const [TodoId, setTodoId] = useState('')
  const dispatch = useDispatch();
  function AddDataOnSTate() {
    if (DataTodo === "") return;
    dispatch(AddTodo(DataTodo))
    setDataTodo('')
  }

  function updateStateValue(id) {
    if (id != "") {
      setcondition(false)
    }
    setcondition(false)
    const GetData = data.find((item) => item.id === id);
    if (GetData) setDataTodo(GetData?.data);
    setTodoId(id);
  }

  function SetTheUpadteValue() {
    dispatch(EditTodo({
      data: DataTodo,
      id: TodoId
    }))
    setDataTodo('');
    setcondition(true);
  }
  return (
    <div className="max-w-5xl mx-auto my-3">
      <div className="flex items-center gap-2">
        <input type="text" value={DataTodo} onChange={(e) => setDataTodo(e.target.value)} className="w-full py-2 px-3 outline-none border border-gray-500 rounded-md" />
        <button onClick={condition ? AddDataOnSTate : SetTheUpadteValue} className="text-nowrap bg-blue-800 text-white px-4 py-2 rounded-md cursor-pointer">
          {condition ? "Add TODO" : "Update TODO"}
        </button>
      </div>
      <div className="mt-4">
        {data.map((data) =>
          <div key={data.id} className="mb-3 border border-gray-400 py-2 px-3 rounded-md flex justify-between items-center">
            <div>
              <p>{data.data}</p>
            </div>
            <div className="flex gap-6">
              <button className="bg-blue-800 rounded-md text-white px-4 py-2" onClick={() => { updateStateValue(data.id) }}>Edit</button>
              <button className="bg-blue-800 rounded-md text-white px-4 py-2" onClick={() => { dispatch(DeleteTodo(data.id)) }}>Delete</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
