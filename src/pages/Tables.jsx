import React, { useState } from "react";
import BottomNav from "../components/shared/BottomNav";
import BackButton from "../components/shared/BackButton";
import TableCard from "../components/tables/TableCard";
import { tables } from "../constants";
import { useDispatch } from "react-redux";
import { data, useNavigate } from "react-router-dom";
import { updatetable } from "../redux/slices/customerSlice";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getTables } from "../https";
import { enqueueSnackbar } from "notistack";

const Tables = () => {
  const [status, setStatus] = useState("all");
  const { data: resData, isError } = useQuery({
    queryKey: ["tables"],
    queryFn: async () => {
      return await getTables();
    },
    placeholderData: keepPreviousData,
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleSelectTable = (table) => {
    dispatch(updatetable({ tableNo: table.name }));
    navigate("/menu");
  };
  if (isError) {
    enqueueSnackbar("Something went wrong", { variant: "error" });
  }
  console.log(resData);
  return (
    <section className="bg-[#1f1f1f] h-[calc(100vh-5rem)] overflow-hidden">
      <div className="flex items-center justify-between px-10 py-4">
        <div className="flex items-center gap-4">
          <BackButton />
          <h1 className="text-[#f5f5f5] text-2xl font-bold tracking-wider">
            Tables
          </h1>
        </div>
        <div className="flex items-center  justify-around gap-4">
          <button
            onClick={() => setStatus("all")}
            className={`text-[#ababab] text-lg ${
              status === "all" && "bg-[#383838]"
            } rounded-lg py-2 px-5 font-semibold`}
          >
            All
          </button>
          <button
            onClick={() => setStatus("booked")}
            className={`text-[#ababab] text-lg ${
              status === "booked" && "bg-[#383838]"
            } rounded-lg py-2 px-5 font-semibold`}
          >
            Booked
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-5 px-10 py-5 overflow-y-scroll h-[700px] no-scrollbar">
        {resData?.data.data.map((table) => {
          return (
            <TableCard
              id={table._id}
              name={table.tableNo}
              status={table.status}
              initials={table?.currentOrder?.customerDetails.name}
              seats={table.seats}
              table={table}
              onSelect={handleSelectTable}
            />
          );
        })}
      </div>
      <BottomNav />
    </section>
  );
};

export default Tables;
