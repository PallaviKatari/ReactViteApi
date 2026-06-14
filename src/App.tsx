import React from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

const App = () => {
  const { data, isLoading, error } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: async () => {
      const res = await axios.get(
        "https://jsonplaceholder.typicode.com/todos?_limit=10",
      );
      return res.data;
    },
  });

  if (isLoading) return <p>Loading.....</p>;
  if (error) return <p>Something went wrong.....</p>;

  return (
    <div>
      <h1>Todos</h1>
      <ul>
        {data?.map((todo) => (
          <li key={todo.id}>
            {todo.title}-{todo.completed}?"Yes":"No"
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
