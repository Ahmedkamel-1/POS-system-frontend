import React, { useState } from "react";
import { MdTableBar, MdCategory } from "react-icons/md";
import { BiSolidDish } from "react-icons/bi";
import Metrics from "../components/dashboard/Metrics";
import RecentOrders from "../components/dashboard/RecentOrders";
import Modal from "../components/dashboard/Modal";
const buttons = [
  { lable: "Add Table", icon: <MdTableBar />, action: "table" },
  { lable: "Add Category", icon: <MdCategory />, action: "category" },
  { lable: "Add Dishes", icon: <BiSolidDish />, action: "dishes" },
];

const tabs = ["Metrics", "Orders", "Payment"];

const Dashboard = () => {
  const [isTableModalOpen, setisTableModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Metrics");
  const handleOpenModal = (action) => {
    if (action === "table") setisTableModalOpen(true);
  };
  return (
    <>
      <div className="bg-[#1f1f1f] h-[calc(100vh-5rem)]">
        <div className="container mx-auto flex items-center justify-between py-14 px-6 md:px-4">
          <div className="flex items-center gap-3">
            {buttons.map(({ lable, icon, action }) => {
              return (
                <button
                  onClick={() => handleOpenModal(action)}
                  key={action}
                  className="bg-[#1a1a1a] hover:bg-[#262626] px-8 py-3 rounded-lg text-[#f5f5f5] font-semibold text-md flex items-center gap-2"
                >
                  {lable} {icon}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-3">
            {tabs.map((tab, index) => {
              return (
                <button
                  key={index}
                  className={`cursor-pointer px-8 py-3 rounded-lg text-[#f5f5f5] font-semibold text-md flex items-center gap-2 ${
                    activeTab === tab
                      ? "bg-[#262626]"
                      : "bg-[#1a1a1a] hover:bg-[#262626]"
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
        {activeTab === "Metrics" && <Metrics />}
        {activeTab === "Orders" && <RecentOrders />}
        {isTableModalOpen && (
          <Modal setisTableModalOpen={setisTableModalOpen} />
        )}
      </div>
    </>
  );
};

export default Dashboard;
