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
    <div>
      {data?.map((item) => (
        <p key={item.id}>{item.title}</p>
      ))}
    </div>
  );
};
