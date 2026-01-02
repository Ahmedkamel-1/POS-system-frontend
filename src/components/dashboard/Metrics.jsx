import React from "react";
import { metricsData, itemsData } from "../../constants";

const Metrics = () => {
  return (
    <div className="container mx-auto py-2 px-6 md:px-4">
      {/* Overall Performance */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-semibold text-[#f5f5f5] text-xl">
            Overall Performance
          </h2>
          <p className="text-sm text-[#ababab]">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            Laboriosam, ducimus.
          </p>
        </div>
        <button className="flex items-center gap-1 px-4 py-2 rounded-md text-[#f5f5f5] bg-[#1a1a1a]">
          Last 1 Month
          <svg
            className="w-3 h-3"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="4"
          >
            <path d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Metrics Cards */}
      <div className="mt-6 grid grid-cols-4 gap-4">
        {metricsData.map((metric, index) => (
          <div
            key={index}
            className="shadow-sm rounded-lg p-4"
            style={{ backgroundColor: metric.color }}
          >
            <div className="flex justify-between items-center">
              <p className="font-medium text-xs text-[#f5f5f5]">
                {metric.title}
              </p>
              <div className="flex items-center gap-1 text-xs font-semibold">
                <span
                  className={`${
                    metric.isincrease ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {metric.isincrease ? "↑" : "↓"}
                </span>
                <span className="text-[#f5f5f5]">{metric.percentage}</span>
              </div>
            </div>
            <p className="mt-1 font-semibold text-2xl text-[#f5f5f5]">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Item Details */}
      <div className="flex flex-col justify-between mt-12">
        <div>
          <h2 className="font-semibold text-[#f5f5f5] text-xl">Item Details</h2>
          <p className="text-sm text-[#ababab]">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            Laboriosam, ducimus.
          </p>
        </div>
        <div className="mt-6 grid grid-cols-4 gap-4">
          {itemsData.map((item, index) => (
            <div
              key={index}
              className="shadow-sm rounded-lg p-4"
              style={{ backgroundColor: item.color }}
            >
              <div className="flex justify-between items-center">
                <p className="font-medium text-xs text-[#f5f5f5]">
                  {item.title}
                </p>
                <div className="flex items-center gap-1 text-xs font-semibold">
                  <span
                    className={`${
                      item.isincrease ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {item.isincrease ? "↑" : "↓"}
                  </span>
                  <span className="text-[#f5f5f5]">{item.percentage}</span>
                </div>
              </div>
              <p className="mt-1 font-semibold text-2xl text-[#f5f5f5]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Metrics;
