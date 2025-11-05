import { User } from "./User";

export const Users = ({ users, setUsers }) => {
  return (
    <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 m-4 gap-8">
      {users.map((user) => (
        <User key={user.id} user={user} users={users} setUsers={setUsers} />
      ))}
    </div>
  );
};
