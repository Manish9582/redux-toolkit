import { useDispatch, useSelector } from "react-redux"
import { Decrement, Increament, ResetCounter } from "../redux/slices/counterSlice";

export const CounterHome = () => {

  const CounterData = useSelector((state) => state.CounterStore.counter)
  const dispatch = useDispatch();

  return (
    <div className='w-full h-full flex justify-center items-center'>
      <div className='text-center'>
        <div>
          <p className='text-3xl'>{CounterData}</p>
        </div>
        <div>
          <div className='flex gap-5 mt-3'>
            <button className='bg-blue-600 px-4 py-2 rounded-md text-white cursor-pointer' onClick={() => { dispatch(Increament(1)) }}>Increament</button>
            <button className='bg-blue-600 px-4 py-2 rounded-md text-white cursor-pointer' onClick={() => { dispatch(Decrement(1)) }}>Decreament</button>
            <button className='bg-blue-600 px-4 py-2 rounded-md text-white cursor-pointer' onClick={() => { dispatch(ResetCounter(0)) }}>reset</button>
          </div>
        </div>
      </div>
    </div>
  )
}
