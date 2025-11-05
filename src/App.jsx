import { useEffect, useState } from "react";
import "antd/dist/reset.css"; // for AntD v5+
import "./App.css";

import { Spinner } from "./Components/Spinner";
import { base_url } from "./api";
import { Users } from "./Components/Users";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(base_url);
        const users = await response.json();
        if (users.length > 0) {
          // const updatedUsers = users.map((user) => {
          //   async function fetchAvatar(name) {
          //     const avatarApi = `https://api.dicebear.com/9.x/lorelei/svg?seed=${name}`;

          //     const response = await fetch(avatarApi);
          //     const avatar = await response.json();
          //     return await avatar;
          //   }

          //   const avatar = fetchAvatar(user.name);

          //   return { ...user, avatar };
          // });

          // console.log("updatedUsers: ", updatedUsers);

          setUsers(users);
        }
      } catch (e) {
        alert("Failed to fetch users!");
        console.log("Error: ", e);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <>
      {loading && <Spinner />}
      {users.length > 0 && !loading && (
        <Users setUsers={setUsers} users={users} />
      )}
    </>
  );
}

export default App;
