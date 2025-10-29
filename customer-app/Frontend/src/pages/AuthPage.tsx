import React, { useState } from "react";

const AuthPage: React.FC = () => {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Replace this with backend API call later
    alert(
      `Submitted ${mode === "login" ? "login" : "signup"}: ` +
        JSON.stringify(form, null, 2)
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <div className="w-full max-w-md bg-card shadow-card rounded-xl p-8">
        <div className="flex mb-8">
          <button
            className={`flex-1 py-2 rounded-l-lg transition-smooth ${
              mode === "login"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-accent"
            }`}
            onClick={() => setMode("login")}
            type="button"
          >
            Login
          </button>
          <button
            className={`flex-1 py-2 rounded-r-lg transition-smooth ${
              mode === "signup"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-accent"
            }`}
            onClick={() => setMode("signup")}
            type="button"
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div>
              <label className="block mb-1 font-medium" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg bg-muted text-foreground border border-border focus:ring-2 focus:ring-primary outline-none"
                autoComplete="off"
              />
            </div>
          )}
          <div>
            <label className="block mb-1 font-medium" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-muted text-foreground border border-border focus:ring-2 focus:ring-primary outline-none"
              autoComplete="off"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-muted text-foreground border border-border focus:ring-2 focus:ring-primary outline-none"
              autoComplete="off"
            />
          </div>
          <button
            type="submit"
            className="w-full mt-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary-glow transition-smooth font-semibold"
          >
            {mode === "login" ? "Login" : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;
