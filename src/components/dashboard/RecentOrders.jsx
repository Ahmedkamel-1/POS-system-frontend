import React from "react";
import { GrUpdate } from "react-icons/gr";
import { orders } from "../../constants";
import { getOrders, updateOrderStatus } from "../../https";
import {
  keepPreviousData,
  QueryClient,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { enqueueSnackbar } from "notistack";
import { formDateAndTime } from "../../utils";

const RecentOrders = () => {
  const QueryClient = useQueryClient();
  const handleStatusChange = (orderid, orderStatus) => {
    orderStatudUpdateMutation.mutate({ orderid, orderStatus });
  };

  const orderStatudUpdateMutation = useMutation({
    mutationFn: ({ orderid, orderStatus }) =>
      updateOrderStatus({ orderid, orderStatus }),
    onSuccess: (data) => {
      enqueueSnackbar("Order Status updated successfully!", {
        variant: "Success",
      });
      QueryClient.invalidateQueries(["orders"]);
    },
  });

  const { data: resData, isError } = useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      return await getOrders();
    },
    placeholderData: keepPreviousData,
  });
  if (isError) {
    enqueueSnackbar("Something went wrong!", { variant: "Error" });
  }

  return (
    <div className="container mx-auto bg-[#262626] p-4 rounded-lg">
      <h2 className="text-[#f5f5f5] text-xl font-semibold mb-4">
        Recent Orders
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[#f5f5f5]">
          <thead className="bg-[#333] text-[#ababab]">
            <tr>
              <th className="p-3">Order id</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date Time</th>
              <th className="p-3">Items</th>
              <th className="p-3">Table No</th>
              <th className="p-3">Total</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {resData?.data.data.map((order, index) => (
              <tr
                key={index}
                className="border-b border-gray-600 hover:bg-[#333]"
              >
                <td className="p-4">
                  #{Math.floor(new Date(order.orderDate).getTime())}
                </td>
                <td className="p-4">{order.customerDetails.name}</td>
                <td className="p-4">
                  <select
                    className={`bg-[#1a1a1a] border border-gray-50 ${
                      order.orderStatus === "Ready"
                        ? "text-green-500"
                        : "text-yellow-500"
                    }`}
                    value={order.orderStatus}
                    onChange={(e) =>
                      handleStatusChange(order._id, e.target.value)
                    }
                  >
                    <option className="text-yellow-500" value="in Progress">
                      in Progress
                    </option>
                    <option className="text-green-500" value="Ready">
                      Ready
                    </option>
                  </select>
                </td>
                <td className="p-4">{formDateAndTime(order.orderDate)}</td>
                <td className="p-4">{order.items.length}</td>
                <td className="p-4">{order.table?.tableNo ?? "N/A"}</td>
                <td className="p-4">${order.bills.totalWithTax}</td>
                <td className="p-4">
                  <button className="text-blue-400 hover:text-blue-500 transition">
                    <GrUpdate size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrders;
