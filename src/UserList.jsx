import { useEffect, useState } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
  <div>
    <h2>Users</h2>

    {listOfUser.map((user) => (
      <div key={user.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>City:</strong> {user.address.city}</p>
      </div>
    ))}
  </div>
);

};

export default UserList;
