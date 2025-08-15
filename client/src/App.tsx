import {  useQuery } from "@apollo/client";
import { GET_TODOS } from "./graphql/query/getTodos";
import type {Todo} from "./types/TodoTypes";
import User from "./User";


function App() {
  const { loading, error, data } = useQuery(GET_TODOS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h1>Todos</h1>
      <ul>
        {data.getTodos.slice(0, 10).map((todo: Todo) => (
          <li key={todo.id}>
            <strong>{todo.title}</strong> —{" "}
            {todo.completed ? "✅" : "❌"} — User: {todo.user.name}
          </li>
        ))}
      </ul>
      <h1>User</h1>
      <User/>
    </div>
  );
}

export default App;
