import React from "react";
import { getTotalPrice, removeAllitems } from "../../redux/slices/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { enqueueSnackbar } from "notistack";
import { addOrder, createOrderPaymob, updateTable } from "../../https";
import { useMutation } from "@tanstack/react-query";
import { removeCustomer } from "../../redux/slices/customerSlice";

function loadScript(src) {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };
    document.body.appendChild(script);
  });
}

const Bill = () => {
  const cartData = useSelector((state) => state.cart);
  const customerData = useSelector((state) => state.customer);
  const dispatch = useDispatch();
  const taxRate = 5.25;
  const total = Number(useSelector(getTotalPrice) || 0);
  const tax = Number(((total * taxRate) / 100).toFixed(2));
  const totalPriceWithTax = Number((total + tax).toFixed(2));
  const [paymentMethod, setPaymentMethod] = useState();
  const handlePlaceOrder = async () => {
    if (!paymentMethod) {
      enqueueSnackbar("Please select a payment method!", {
        variant: "warning",
      });
      return;
    }

    const orderData = {
      customerDetails: {
        name: customerData.customeName,
        phone: customerData.customerPhone,
        guests: customerData.guests,
      },
      bills: {
        total: total,
        tax: tax,
        totalPriceWithTax: totalPriceWithTax,
      },
      items: cartData,
      table: customerData.table.tableid,
      paymentMethod: paymentMethod,
    };
    setTimeout(() => {
      orderMutation.mutate(orderData);
    }, 1500);

    if (paymentMethod === "Cash") {
      enqueueSnackbar("Order placed with Cash 💵", {
        variant: "success",
      });
      return;
    }

    try {
      const reqData = {
        amount: totalPriceWithTax,
      };

      const { data } = await createOrderPaymob(reqData);

      // 🔴 Paymob flow
      window.location.href = data.iframeUrl;
    } catch (error) {
      console.log(error);
      enqueueSnackbar("Payment failed!", { variant: "error" });
    }
  };

  const orderMutation = useMutation({
    mutationFn: (reqData) => addOrder(reqData),
    onSuccess: (resData) => {
      const { data } = resData.data;
      console.log(data);
      // Updata Table
      const tableData = {
        status: "Booked",
        orderid: data._id,
        table: data.table,
      };

      setTimeout(() => {
        tableUpdateMutation.mutate(tableData);
      }, 1500);
      enqueueSnackbar("Order Placed!", { variant: "Success" });
    },
    onError: (error) => {
      console.log(error);
    },
  });

  const tableUpdateMutation = useMutation({
    mutationFn: (reqData) => updateTable(reqData),
    onSuccess: (resData) => {
      console.log(resData);
      dispatch(removeCustomer());
      dispatch(removeAllitems());
    },
    onError: (error) => {
      console.log(error);
    },
  });
  return (
    <>
      <div className="flex items-center justify-between px-5 mt-2">
        <p className="text-xs text-[#ababab] font-medium mt-2">
          items({cartData.length})
        </p>
        <h1 className="text-[#f5f5f5] text-md font-bold">${total}</h1>
      </div>
      <div className="flex items-center justify-between px-5 mt-2">
        <p className="text-xs text-[#ababab] font-medium mt-2">Tax(5.25%)</p>
        <h1 className="text-[#f5f5f5] text-md font-bold">${tax.toFixed(2)}</h1>
      </div>
      <div className="flex items-center justify-between px-5 mt-2">
        <p className="text-xs text-[#ababab] font-medium mt-2">
          Totoal With Tax
        </p>
        <h1 className="text-[#f5f5f5] text-md font-bold">
          ${totalPriceWithTax.toFixed(2)}
        </h1>
      </div>
      <div className="flex items-center gap-3 px-5 mt-4">
        <button
          onClick={() => setPaymentMethod("Cash")}
          className={`bg-[#1f1f1f] px-4 py-3 w-full rounded-lg text-[#ababab] font-semibold ${
            paymentMethod === "Cash" ? "bg-[#383937]" : ""
          }`}
        >
          Cash
        </button>
        <button
          onClick={() => setPaymentMethod("Visa")}
          className={`bg-[#1f1f1f] px-4 py-3 w-full rounded-lg text-[#ababab] font-semibold ${
            paymentMethod === "Visa" ? "bg-[#383937]" : ""
          }`}
        >
          Visa
        </button>
      </div>
      <div className="flex items-center gap-3 px-5 mt-4">
        <button className="bg-[#025cca] px-4 py-3 w-full rounded-lg text-[#f5f5f5] font-semibold text-lg">
          Print Receipt
        </button>
        <button
          onClick={handlePlaceOrder}
          className="bg-[#f6b100] px-4 py-3 w-full rounded-lg text-[#1f1f1f] font-semibold text-lg"
        >
          Place Order
        </button>
      </div>
    </>
  );
};

export default Bill;
