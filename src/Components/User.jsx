import { useState } from "react";
import {
  DeleteFilled,
  GlobalOutlined,
  HeartFilled,
  HeartOutlined,
  MailOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import { EditModal } from "./EditModal";

export const User = ({ user, users, setUsers }) => {
  const defaultImage =
    "https://avatars.dicebear.com/v2/avataaars/Karianne.svg?options[mood][]=happy";

  const handleLike = (userId) => {
    const updatedUsers = users.map((user) =>
      user.id === userId
        ? {
            ...user,
            liked: !user?.liked,
          }
        : user
    );
    setUsers(updatedUsers);
  };

  const handleDelete = (userId) => {
    const updatedUsers = users.filter((user) => user.id !== userId);
    setUsers(updatedUsers);
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <div key={user.id} className="flex flex-col border border-[#e8e8e8]">
      <div className="bg-[#f5f5f5] flex items-center justify-center">
        {/* {user?.avatar} */}
        <img
          src={defaultImage}
          height={200}
          width={200}
          loading="lazy"
          alt="user avatar"
        />
      </div>
      <div className="flex flex-col gap-1 p-6">
        <h3 className="text-[#000000d9] font-medium text-[16px]">
          {user.name}
        </h3>
        <div className="flex flex-col gap-1.5">
          <p className="text-[14px] mb-0 text-[#000000a6]">
            <span className="mr-2.5">
              <MailOutlined style={{ fontSize: "18px" }} />
            </span>
            {user.email}
          </p>
          <p className="text-[14px] mb-0 text-[#000000a6]">
            <span className="mr-2.5">
              <PhoneOutlined style={{ fontSize: "18px" }} />
            </span>

            {user.phone}
          </p>
          <p className="text-[14px] mb-0 text-[#000000a6]">
            <span className="mr-2.5">
              <GlobalOutlined style={{ fontSize: "18px" }} />
            </span>
            http://{user.website}
          </p>
        </div>
      </div>
      <div className="flex justify-around items-center bg-[#fafafa] border-t border-[#e8e8e8]">
        <span className="my-3 flex flex-1 justify-center items-center">
          {user.liked ? (
            <HeartFilled
              className="icon heart cursor-pointer"
              onClick={() => handleLike(user.id)}
            />
          ) : (
            <HeartOutlined
              className="icon heart cursor-pointer"
              onClick={() => handleLike(user.id)}
            />
          )}
        </span>
        <span className="my-3 flex flex-1 justify-center items-center border-l border-r border-[#e8e8e8]">
          <EditModal
            isModalOpen={isModalOpen}
            showModal={showModal}
            handleCancel={handleCancel}
            oldUser={user}
            setIsModalOpen={setIsModalOpen}
            users={users}
            setUsers={setUsers}
          />
        </span>
        <span className="my-3 flex flex-1 justify-center items-center ">
          <DeleteFilled
            className="icon delete cursor-pointer"
            onClick={() => handleDelete(user.id)}
          />
        </span>
      </div>
    </div>
  );
};
