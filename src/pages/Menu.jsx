import React from "react";
import BottomNav from "../components/shared/BottomNav";
import BackButton from "../components/shared/BackButton";
import { IoMdRestaurant } from "react-icons/io";
import MenuContainer from "../components/menu/MenuContainer";
import Customerinfo from "../components/menu/Customerinfo";
import Cartinfo from "../components/menu/Cartinfo";
import Bill from "../components/menu/Bill";
import { useSelector } from "react-redux";

const Menu = () => {
  const customerData = useSelector((state) => state.customer);
  console.log(customerData);
  return (
    <>
      <section className="flex bg-[#1f1f1f] h-[calc(100vh-5rem)] overflow-hidden gap-3">
        {/* Left Div */}
        <div className="flex-[3]">
          <div className="flex items-center justify-between px-10 py-4">
            <div className="flex items-center gap-4">
              <BackButton />
              <h1 className="text-[#f5f5f5] text-2xl font-bold tracking-wider">
                Menu
              </h1>
            </div>
            <div className="flex items-center justify-around gap-4">
              <div className="flex items-center gap-3 cursor-pointer">
                <IoMdRestaurant className="text-[#f5f5f5] text-4xl" />
                <div className="flex flex-col items-start">
                  <h1 className="text-md text-[#f5f5f5] font-semibold">
                    {customerData.customerName || "Customer Name"}
                  </h1>
                  <p className="text-xs text-[#ababab] font-medium">
                    Table: {customerData.table?.tableNo || "N/A"}
                    {console.log(
                      "Redux customer:",
                      JSON.stringify(customerData, null, 2)
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <MenuContainer />
        </div>
        {/* Right Div */}
        <div className="flex-[1] bg-[#1a1a1a] mt-4 mr-3 h-[780px] rounded-lg pt-2">
          {/* customet info */}
          <Customerinfo />
          <hr className="border-[#2a2a2a] border-t-2" />
          {/* Cart items */}
          <Cartinfo />
          <hr className="border-[#2a2a2a] border-t-2" />
          {/* Bill */}
          <Bill />
        </div>
        <BottomNav />
      </section>
    </>
  );
};

export default Menu;
