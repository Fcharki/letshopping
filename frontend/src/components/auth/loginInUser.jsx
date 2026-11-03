import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import logimg from "../../assets/images/login-img.avif";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure } from '../../redux/userSlice';
import AuthLayout, {
  AuthField,
  authButtonClass,
  authInputClass,
} from './authLayout';

const apiUrl = import.meta.env.VITE_APP_API_URL

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [demoAccounts, setDemoAccounts] = useState([]);

  const { email, password } = formData;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.user);

  useEffect(() => {
    let cancelled = false;

    axios
      .get(`${apiUrl}/api/users/demo-accounts`)
      .then(({ data }) => {
        if (!cancelled) setDemoAccounts(data.accounts || []);
      })
      .catch(() => {
        if (!cancelled) setDemoAccounts([]);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const notifySuccess = () => {
    toast.success('🎉 Logged In Successfully!', {
      position: 'top-right',
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  const notifyError = (message) => {
    toast.error(`❌ ${message}`, {
      position: 'top-right',
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  const performLogin = async (loginEmail, loginPassword) => {
    dispatch(loginStart());

    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };
      const body = JSON.stringify({ email: loginEmail, password: loginPassword });

      const loginResponse = await axios.post(
        `${apiUrl}/api/users/login`,
        body,
        config
      );

      const { user, token, redirectTo } = loginResponse.data;
      dispatch(loginSuccess({ user, token }));
      localStorage.setItem("token", token);

      notifySuccess();
      setFormData({ email: "", password: "" });

      setTimeout(() => {
        navigate(redirectTo);
      }, 3000);

    } catch (err) {
      console.error(err);
      const errorMessage = err.response?.data?.message || 'Invalid email or password. Please try again.';
      dispatch(loginFailure(errorMessage));
      notifyError(errorMessage);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    performLogin(email, password);
  };

  const onDemoLogin = (account) => {
    if (loading) return;
    setFormData({ email: account.email, password: account.password });
    performLogin(account.email, account.password);
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue shopping or manage your store."
      image={logimg}
      imageAlt="Shopping with LetShopping"
      footer={
        <div className="space-y-2 text-center text-sm text-slate-600">
          <p>
            Forgot your password?{" "}
            <Link to="/reset-password" className="font-medium text-indigo-600 hover:text-indigo-700">
              Reset it
            </Link>
          </p>
          <p>
            Don&apos;t have an account?{" "}
            <Link to="/register" className="font-medium text-indigo-600 hover:text-indigo-700">
              Create one
            </Link>
          </p>
        </div>
      }
    >
      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-4">
        <AuthField label="Email address" htmlFor="email">
          <input
            type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            value={email}
            onChange={onChange}
            required
            autoComplete="email"
            className={authInputClass}
          />
        </AuthField>

        <AuthField label="Password" htmlFor="password">
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              placeholder="Enter your password"
              value={password}
              onChange={onChange}
              required
              autoComplete="current-password"
              className={`${authInputClass} pr-12`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 transition hover:text-slate-700"
            >
              {showPassword ? (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
        </AuthField>

        <button
          type="submit"
          className={authButtonClass}
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      {demoAccounts.length > 0 && (
        <div className="mt-5 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-slate-800">Try the demo</p>
            <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
              Read-only admin
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Demo sessions and their data are deleted 1 hour after login.
          </p>
          <div className="mt-3 space-y-2">
            {demoAccounts.map((account) => (
              <button
                key={account.key}
                type="button"
                onClick={() => onDemoLogin(account)}
                disabled={loading}
                className="w-full rounded-lg border border-indigo-200 bg-white px-4 py-2.5 text-left transition hover:border-indigo-300 hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span className="block text-sm font-medium text-slate-900">
                  Continue as {account.role === "admin" ? "Demo Admin" : "Demo Customer"}
                </span>
                <span className="block text-xs text-slate-500">{account.email}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <ToastContainer />
    </AuthLayout>
  );
};

export default Login;
