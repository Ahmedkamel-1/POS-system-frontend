import React, { useState } from "react";
import { register } from "../../https";
import { useMutation } from "@tanstack/react-query";
import { enqueueSnackbar } from "notistack";

const Register = ({ setisRegister }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRoleSelection = (selectedRole) => {
    setFormData({ ...formData, role: selectedRole });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    registerMutation.mutate(formData);
  };

  const registerMutation = useMutation({
    mutationFn: (reqData) => register(reqData),
    onSuccess: (res) => {
      const { data } = res;
      enqueueSnackbar(data.message, { variant: "success" });
      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
        role: "",
      });

      setTimeout(() => {
        setisRegister(false);
      }, 1500);
    },
    onError: (error) => {
      const { response } = error;
      enqueueSnackbar(response.data.message, { variant: "error" });
    },
  });

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="mt-4">
          <label
            htmlFor="name"
            className="block text-[#ababab] mb-2 text-sm font-medium"
          >
            Employee Name
          </label>
          <div className="flex items-center rounded-lg p-5 px-4 bg-[#1f1f1f]">
            <input
              value={formData.name}
              onChange={handleChange}
              type="text"
              name="name"
              placeholder="Enter employee name"
              className="bg-transparent flex-1 text-white focus-outline-none focus:border-none"
              required
              id="name"
            />
          </div>
        </div>
        <div className="mt-4">
          <label
            htmlFor="email"
            className="block text-[#ababab] mb-2 text-sm font-medium"
          >
            Employee Email
          </label>
          <div className="flex items-center rounded-lg p-5 px-4 bg-[#1f1f1f]">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter employee email"
              className="bg-transparent flex-1 text-white focus:outline-none focus:border-none"
              required
              id="email"
            />
          </div>
        </div>
        <div className="mt-4">
          <label
            htmlFor="phone"
            className="block text-[#ababab] mb-2 text-sm font-medium"
          >
            Employee Phone
          </label>
          <div className="flex items-center rounded-lg p-5 px-4 bg-[#1f1f1f]">
            <input
              type="number"
              value={formData.phone}
              onChange={handleChange}
              name="phone"
              placeholder="Enter employee phone"
              className="bg-transparent flex-1 text-white focus:outline-none focus:border-none"
              required
              id="phone"
            />
          </div>
        </div>
        <div className="mt-4">
          <label
            htmlFor="password"
            className="block text-[#ababab] mb-2 text-sm font-medium"
          >
            Employee Password
          </label>
          <div className="flex items-center rounded-lg p-5 px-4 bg-[#1f1f1f]">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="bg-transparent flex-1 text-white focus:outline-none focus:border-none"
              required
              id="password"
            />
          </div>
        </div>
        <div>
          <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
            Choose your Role
          </label>
          <div className="flex items-center gap-3 mt-4">
            {["Waiter", "Cashier", "Admin"].map((role) => {
              return (
                <button
                  onClick={() => handleRoleSelection(role)}
                  key={role}
                  type="button"
                  className={`bg-[#1f1f1f] px-4 py-3 w-full rounded-lg text-[#ababab] cursor-pointer ${
                    formData.role === role ? "bg-indigo-700 text-white" : ""
                  }`}
                >
                  {role}
                </button>
              );
            })}
          </div>
        </div>
        <button
          type="submit"
          className="w-full mt-6 py-3 text-lg bg-yellow-400 text-gray-900 font-bold rounded-lg"
        >
          Sign up
        </button>
      </form>
    </>
  );
};

export default Register;
