import React from "react";
import { FaCheckDouble, FaLongArrowAltRight } from "react-icons/fa";
import { FaCircle } from "react-icons/fa";
import { formDateAndTime, getAvatarName } from "../../utils";
const OrderCard = ({ order }) => {
  console.log(order);

  return (
    <>
      {/* <div className="a">
        <div className="flex items-center justify-between px-10 py-4">
          <h1 className="text-[#f5f5f5] text-2xl font-bold tracking-wider">
            Orders
          </h1>
          <div className="flex items-center justify-around gap-4">
            <button className="text-[#ababab] text-lg rounded-lg px-5 py-2 "></button>
            <button className="text-[#ababab] text-lg rounded-lg px-5 py-2"></button>
            <button className="text-[#ababab] text-lg rounded-lg px-5 py-2"></button>
            <button className="text-[#ababab] text-lg rounded-lg px-5 py-2"></button>
          </div>
        </div>
      </div> */}
      <div className="w-[500px] bg-[#262626] p-4 rounded-lg mb-4">
        <div className="flex items-center gap-5">
          <button className="bg-[#f6b100] p-3 text-xl font-bold rounded-lg">
            {getAvatarName(order.customerDetails.name)}
          </button>
          <div className="flex items-center justify-between w-[100%]">
            <div className="flex flex-col items-start gap-1">
              <h1 className="text-[#f5f5f5] text-lg font-semibold tracking-wide">
                {order.customerDetails.name}
              </h1>
              <p className="text-[#ababab] text-sm">
                #{Math.floor(new Date(order.orderDate).getTime())}/ Die in
              </p>
              <p className="text-[#ababab] text-sm">
                Table{" "}
                <FaLongArrowAltRight className="text-[#ababab] ml-2 inline" />{" "}
                {order.table?.tableNo ?? "N/A"}
              </p>
            </div>
            <div className="a"></div>
            <div className="flex flex-col items-end">
              {order.orderStatus === "Ready" ? (
                <>
                  <p className="text-green-600 bg-[#2e4a40] p-2 py-1 rounded-lg">
                    <FaCheckDouble className="inline mr-2" />
                    {order.orderStatus}
                  </p>
                  <p className="text-[#ababab] text-sm">
                    <FaCircle className="inline mr-2 text-green-600" />
                    Ready to serve
                  </p>
                </>
              ) : (
                <>
                  <p className="text-yellow-600 bg-[#4a452e] p-2 py-1 rounded-lg">
                    <FaCircle className="inline mr-2" />
                    {order.orderStatus}
                  </p>
                  <p className="text-[#ababab] text-sm">
                    <FaCircle className="inline mr-2 text-yellow-600" />
                    Preparing your order
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center mt-4 text-[#ababab]">
          <p>{formDateAndTime(order.createdAt)}</p>
          <p>{order.items.length} items</p>
        </div>
        <hr className="w-full mt-4 border-gray-500 bprder-t-1" />
        <div className="flex items-center justify-between mt-4">
          <h1 className="text-[#f5f5f5] text-lg font-semibold">Total</h1>
          <p className="text-[#f5f5f5] text-lg font-semibold">
            $ {order.bills.totalWithTax.toFixed(2)}
          </p>
        </div>
      </div>
    </>
  );
};

export default OrderCard;
