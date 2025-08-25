import React, { useState } from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../store/authUser";

export default function SignUpPage() {

  const { searchParams } = new URL(document.location);
  const emailValue = searchParams.get("email")

  const [email, setEmail] = useState(emailValue || "");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const {signup} = useAuthStore();

  const handleSignup = (e) => {
    e.preventDefault();
    // console.log(email, username, password)
    signup({email, username, password});
    
  }

  return (
    <div className="h-screen w-full hero-bg">
      <header className="max-w-6xl mx-auto flex items-center justify-between p-5">
        <Link to={"/"}>
          <img src="/netflix-logo.png" alt="logo" className="w-52" />
        </Link>
      </header>

      {/* form with input elements */}
      <div className="flex justify-center items-center mt-20 mx-3">
        <div className="w-full max-w-md p-8 space-y-6 bg-black/60 rounded-lg shadow-md">
          <h1 className="text-center text-white text-2xl font-bold mb-4">
            Sign Up
          </h1>

          <form className="space-y-4" onSubmit={handleSignup}>
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="text-sm font-medium text-gray-300 block"
              >
                Email
              </label>
              <input
                type="email"
                className="w-full px-3 py-2 mt-2 border border-gray-700 rounded-md bg-transparent text-white focus:outline-none focus:ring"
                placeholder="you@example.com"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* username */}
            <div>
              <label
                htmlFor="username"
                className="text-sm font-medium text-gray-300 block"
              >
                Username
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 mt-2 border border-gray-700 rounded-md bg-transparent text-white focus:outline-none focus:ring"
                placeholder="janedoe"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            {/* password */}
            <div>
              <label
                htmlFor="password"
                className="text-sm font-medium text-gray-300 block"
              >
                Password
              </label>
              <input
                type="password"
                className="w-full px-3 py-2 mt-2 border border-gray-700 rounded-md bg-transparent text-white focus:outline-none focus:ring"
                placeholder="••••••••••"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button className="w-full py-2 font-semibold rounded-md text-white bg-red-600 hover:bg-red-700">Sign Up</button>
          </form>

          <div className="text-center text-gray-400">
            Already a member? {/*{" "}  i kept px-2 in the Link*/}
            <Link to={"/login"} className="text-red-500 hover:underline px-2">Sign in</Link>
          </div>

        </div>
      </div>
    </div>
  );
}
