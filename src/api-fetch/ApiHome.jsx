import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { apiThinks } from "../redux/thunks/postThunks";

export const ApiHome = () => {
  const dispatch = useDispatch();

  const { data, loading, error } = useSelector((state) => state.api);

  useEffect(() => {
    dispatch(apiThinks());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="flex justify-center w-full h-full">
      <div>
        {data?.map((item, index) => (
          <p key={item.id} className="mt-1">{index + 1} {item.title}</p>
        ))}
      </div>
    </div>
  );
};
