import { EditOutlined } from "@ant-design/icons";
import { Input, Modal } from "antd";
import { useState } from "react";

export const EditModal = ({
  isModalOpen,
  handleCancel,
  showModal,
  oldUser,
  setIsModalOpen,
  users,
  setUsers,
}) => {
  const [user, setUser] = useState({
    name: oldUser.name || "",
    email: oldUser.email || "",
    phone: oldUser.phone || "",
    website: oldUser.website || "",
  });

  const handleChange = (e) => {
    const { value, name } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleOk = () => {
    const bool =
      user.name.trim().length > 0 &&
      user.email.trim().length > 0 &&
      user.phone.trim().length > 0 &&
      user.website.trim().length > 0;

    if (bool) {
      const updatedUsers = users.map((singleUser) =>
        singleUser.id === oldUser.id ? { ...user } : singleUser
      );

      setUsers(updatedUsers);
      setIsModalOpen(false);
    }
  };

  const emailRegex = /^[^s@]+@[^s@]+.[^s@]{2,}$/i;

  return (
    <>
      <EditOutlined className="icon edit cursor-pointer" onClick={showModal} />
      <Modal
        title="Basic Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <form
          onSubmit={handleOk}
          className="flex flex-col py-6 border-t border-b border-[#e8e8e8]"
        >
          <div className="flex flex-col mb-3 gap-1">
            <div>
              <label className="flex gap-3 items-center">
                <span className="flex gap-1 w-3/12 justify-end">
                  <span className="text-[#f5222d]">*</span> Name:
                </span>
                <Input
                  placeholder="Basic usage"
                  className="border border-[#e8e8e8] rounded w-9/12"
                  value={user.name}
                  onChange={handleChange}
                  name="name"
                />
              </label>
            </div>
            {user.name.trim() === "" && (
              <div className="flex">
                <span className="w-3/12"></span>
                <span className="text-[#f5222d] w-9/12">
                  This field is required
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-col mb-3 gap-1">
            <div>
              <label className="flex gap-3 items-center">
                <span className="flex gap-1 w-3/12 justify-end">
                  <span className="text-[#f5222d]">*</span> Email:
                </span>
                <Input
                  placeholder="Basic usage"
                  className="border border-[#e8e8e8] rounded w-9/12"
                  value={user.email}
                  onChange={handleChange}
                  name="email"
                />
              </label>
            </div>
            {user.email.trim() === "" && (
              <div className="flex">
                <span className="w-3/12"></span>
                <span className="text-[#f5222d] w-9/12">
                  This field is required
                </span>
              </div>
            )}
            {!emailRegex?.test(user.email) && user.email.trim() !== "" && (
              <div className="flex">
                <span className="w-3/12"></span>
                <span className="text-[#f5222d] w-9/12">Invalid Email</span>
              </div>
            )}
          </div>

          <div className="flex flex-col mb-3 gap-1">
            <div>
              <label className="flex gap-3 items-center">
                <span className="flex gap-1 w-3/12 justify-end">
                  <span className="text-[#f5222d]">*</span> Phone:
                </span>
                <Input
                  placeholder="Basic usage"
                  className="border border-[#e8e8e8] rounded w-9/12"
                  value={user.phone}
                  onChange={handleChange}
                  name="phone"
                />
              </label>
            </div>
            {user.phone.trim() === "" && (
              <div className="flex">
                <span className="w-3/12"></span>
                <span className="text-[#f5222d] w-9/12">
                  This field is required
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-col mb-3 gap-1">
            <div>
              <label className="flex gap-3 items-center">
                <span className="flex gap-1 w-3/12 justify-end">
                  <span className="text-[#f5222d]">*</span> Website:
                </span>
                <Input
                  placeholder="Basic usage"
                  className="border border-[#e8e8e8] rounded w-9/12"
                  value={user.website}
                  onChange={handleChange}
                  name="website"
                />
              </label>
            </div>
            {user.website.trim() === "" && (
              <div className="flex">
                <span className="w-3/12"></span>
                <span className="text-[#f5222d] w-9/12">
                  This field is required
                </span>
              </div>
            )}
          </div>
        </form>
      </Modal>
    </>
  );
};
