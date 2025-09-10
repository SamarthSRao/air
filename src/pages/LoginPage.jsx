import React, { useState } from "react";

function LoginPage({ onLogin }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      onLogin();
    }, 1500);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <form
        onSubmit={handleLogin}
        className="bg-gray-800 p-8 rounded shadow-md flex flex-col gap-4 w-80"
      >
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        <input
          className="p-2 rounded bg-gray-700 border border-gray-600 text-white"
          type="text"
          placeholder="Username"
          required
        />
        <input
          className="p-2 rounded bg-gray-700 border border-gray-600 text-white"
          type="password"
          placeholder="Password"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white rounded p-2"
          disabled={isLoading}
        >
          {isLoading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;