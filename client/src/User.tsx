import  { useState } from "react";
import {  useQuery,
  
} from "@apollo/client";
import { GET_USER } from "./graphql/query/getUser";

function UserDetails({ userId }: { userId: string }) {
  const { loading, error, data } = useQuery(GET_USER, {
    variables: { id: userId },
  });

  if (loading) return <p>Loading user...</p>;
  if (error) return <p>Error loading user</p>;

  const user = data.getUser;
  return (
    <div>
      <h2>User Details</h2>
      <p>
        <strong>Name:</strong> {user.name}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Phone:</strong> {user.phone}
      </p>
      <p>
        <strong>Website:</strong> {user.website}
      </p>
    </div>
  );
}
const User = () => {
      const [selectedUserId, ] = useState("1");
  return (
    <div><UserDetails userId={selectedUserId} /></div>
  )
}

export default User