import React, { useState } from "react";
import restaurant from "../assets/images/restaurant-img.jpg";
import logo from "../assets/images/logo.png";
import Register from "../components/auth/Register";
import Login from "../components/auth/Login";

const Auth = () => {
  const [isRegister, setisRegister] = useState(false);
  return (
    <>
      <div className="flex min-h-screen w-full">
        {/* Left Section */}
        <div className="w-1/2 relative flex items-center justify-center bg-cover">
          {/* BG image */}
          <img
            className="w-full h-full object-cover"
            src={restaurant}
            alt="restaurant image"
          />
          {/* clack overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-80"></div>
          {/* Qute at bottom */}
          <blockquote className="absolute bottom-10 px-8 mb-10 text-2xl italic text-white">
            "Serve customers the best food with prompt and friendly service in a
            welcoming atmosphere, and they'll coming back."
            <br />
            <span className="block mt-4 text-yellow-400 ">
              - Founder of Restro
            </span>
          </blockquote>
        </div>
        {/* Right Section */}
        <div className="w-1/2 min-h-screen bg-[#1a1a1a] p-10">
          <div className="flex flex-col items-center gap-2">
            <img
              className="h-14 w-14 border-2 rounded-full border-amber-50 p-1"
              src={logo}
              alt="Restaurant logo"
            />
            <h1 className="text-lg font-semibold text-[#f5f5f5] tracking-wide">
              Restro
            </h1>
          </div>
          <h2 className="text-4xl text-center mt-10 font-bold text-yellow-400 mb-10">
            {isRegister ? "Employee Register" : "Employee Log in"}
          </h2>
          {/* Components */}
          {isRegister ? <Register setisRegister={setisRegister} /> : <Login />}

          <div className="flex justify-center mt-6">
            <p className="text-sm text-[#ababab]">
              {isRegister
                ? "Already have an account?"
                : "Don't have an account?"}
            </p>
            <a
              onClick={() => setisRegister(!isRegister)}
              className="text-yellow-400 font-semibold hover:underline"
              href="#"
            >
              {isRegister ? "Sign in" : "Sign up"}
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Auth;
