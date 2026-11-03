import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import requestImage from "../../assets/images/reset-request.jpg";
import AuthLayout, {
  AuthField,
  authButtonClass,
  authInputClass,
} from './authLayout';

const apiUrl = import.meta.env.VITE_APP_API_URL

const RequestPasswordReset = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${apiUrl}/api/users/request-password-reset`, { email });
      toast.success('Password reset link has been sent to your email!');
      setEmail('');
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error sending password reset email.';
      toast.error(`❌ ${errorMessage}`);
    }
  };

  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle="Enter the email address linked to your account and we'll send you a reset link."
      image={requestImage}
      imageAlt="Password reset"
      footer={
        <p className="text-center text-sm text-slate-600">
          Remembered it?{" "}
          <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-700">
            Back to login
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <AuthField label="Email address" htmlFor="email">
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            className={authInputClass}
            placeholder="you@example.com"
          />
        </AuthField>

        <button type="submit" className={authButtonClass}>
          Send reset link
        </button>
      </form>

      <ToastContainer position="top-right" autoClose={3000} />
    </AuthLayout>
  );
};

export default RequestPasswordReset;
