import { useState } from "react";
import { useSeo } from "../../hooks/useSeo";

const Account = () => {
  useSeo({ title: "My Account" });
  const [mode, setMode] = useState<"login" | "register">("login");

  return (
    <div className="mx-auto max-w-md px-6 py-20">
      <h1 className="text-center text-3xl font-medium text-neutral-900">
        {mode === "login" ? "Login" : "Create Account"}
      </h1>

      <div className="mt-4 flex justify-center gap-6 text-sm">
        <button
          onClick={() => setMode("login")}
          className={mode === "login" ? "text-neutral-900 underline underline-offset-4" : "text-neutral-500"}
        >
          Sign in
        </button>
        <button
          onClick={() => setMode("register")}
          className={mode === "register" ? "text-neutral-900 underline underline-offset-4" : "text-neutral-500"}
        >
          Register
        </button>
      </div>

      <form className="mt-10 space-y-4" onSubmit={(e) => e.preventDefault()}>
        {mode === "register" && (
          <input
            type="text"
            placeholder="Full name"
            className="w-full border border-neutral-300 bg-white px-4 py-3.5 text-sm outline-none transition-colors focus:border-neutral-900"
          />
        )}
        <input
          type="email"
          placeholder="Email"
          className="w-full border border-neutral-300 bg-white px-4 py-3.5 text-sm outline-none transition-colors focus:border-neutral-900"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full border border-neutral-300 bg-white px-4 py-3.5 text-sm outline-none transition-colors focus:border-neutral-900"
        />
        {mode === "login" && (
          <div className="text-right">
            <a href="#" className="text-sm text-neutral-500 hover:text-neutral-900">
              Forgot your password?
            </a>
          </div>
        )}
        <button
          type="submit"
          className="w-full bg-neutral-900 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
        >
          {mode === "login" ? "Sign in" : "Create account"}
        </button>
      </form>
    </div>
  );
};

export default Account;
