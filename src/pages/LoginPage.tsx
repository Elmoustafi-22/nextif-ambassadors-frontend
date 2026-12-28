import { useState } from "react";
import LoginShell from "../components/LoginShell";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, ArrowRight } from "../components/NextIFIcons";
import Input from "../components/Input";
import Button from "../components/Button";
import axiosInstance from "../api/axiosInstance";
import { useAuthStore } from "../store/useAuthStore";

const LoginPage = () => {
  const [role] = useState<"ambassador">("ambassador");
  const [isFirstLogin, setIsFirstLogin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    lastName: "",
  });

  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      let endpoint = "";
      let payload = {};

      if (isFirstLogin) {
        endpoint = `/auth/${role}/first-login`;
        payload = { email: formData.email, lastName: formData.lastName };
      } else {
        endpoint = `/auth/${role}/login`;
        payload = { email: formData.email, password: formData.password };
      }

      const response = await axiosInstance.post(endpoint, payload);
      const { user, token } = response.data;

      setAuth(user, token);

      if (user.isFirstLogin) {
        navigate("/reset-password");
      } else {
        navigate("/dashboard");
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LoginShell portal="Ambassador" description="View your assigned tasks, updates and progress in one place.">
      <header className="mb-7">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          {isFirstLogin ? "Set up your account" : "Sign in"}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {isFirstLogin ? "Enter your registered email and last name to get started." : "Access the NextIF Ambassador Portal."}
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="name@nextif.com"
          required
          value={formData.email}
          onChange={e => setFormData({ ...formData, email: e.target.value })}
          icon={<Mail className="h-4 w-4 text-slate-500" />}
        />
        {isFirstLogin ? (
          <Input label="Last name" autoComplete="family-name" placeholder="Enter your last name"
            required value={formData.lastName}
            onChange={e => setFormData({ ...formData, lastName: e.target.value })} />
        ) : (
          <div>
            <Input label="Password" type="password" autoComplete="current-password" required
              placeholder="Enter your password" value={formData.password}
              onChange={e => setFormData({ ...formData, password: e.target.value })}
              icon={<Lock className="h-4 w-4 text-slate-500" />} />
            <div className="mt-2 text-right">
              <button type="button" onClick={() => navigate("/forgot-password")}
                className="text-sm font-semibold text-blue-700 hover:underline">Forgot password?</button>
            </div>
          </div>
        )}
        {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
        <Button type="submit" className="w-full" isLoading={isLoading} rightIcon={<ArrowRight size={18} />}>
          {isFirstLogin ? "Get started" : "Sign in"}
        </Button>
      </form>
      <div className="mt-6 border-t border-slate-200 pt-5 text-center">
        <button type="button" disabled={isLoading} onClick={() => {
          setIsFirstLogin(!isFirstLogin);
          setError("");
        }} className="text-sm font-semibold text-blue-700 hover:underline">
          {isFirstLogin ? "Back to sign in" : "First time logging in?"}
        </button>
      </div>
    </LoginShell>
  );
};

export default LoginPage;
