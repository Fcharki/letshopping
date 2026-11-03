import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import AuthLayout from './authLayout';

const apiUrl = import.meta.env.VITE_APP_API_URL

const VerifyEmail = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    const verifyUserEmail = async () => {
      try {
        const response = await axios.get(`${apiUrl}/api/users/verify-email/${token}`);
        setMessage(response.data.message);
        setError(false);

        setTimeout(() => {
          navigate('/login');
        }, 3000);
      } catch (err) {
        setMessage(err.response?.data?.message || 'Verification failed. Please try again.');
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    verifyUserEmail();
  }, [token, navigate]);

  return (
    <AuthLayout
      title="Email verification"
      subtitle="We're confirming the email address linked to your account."
    >
      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm font-medium text-slate-700">Verifying your email...</p>
          <p className="mt-2 text-sm text-slate-600">This will only take a moment.</p>
        </div>
      ) : (
        <div
          className={`rounded-xl border p-5 ${
            error
              ? 'border-red-200 bg-red-50'
              : 'border-emerald-200 bg-emerald-50'
          }`}
        >
          <p className={`text-sm font-medium ${error ? 'text-red-700' : 'text-emerald-700'}`}>
            {message}
          </p>
          <p className="mt-2 text-sm text-slate-600">
            {error
              ? 'If the issue persists, please contact support.'
              : 'Redirecting to the login page...'}
          </p>
        </div>
      )}

      <div className="mt-5 text-center">
        <Link to="/login" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
          Go to login
        </Link>
      </div>
    </AuthLayout>
  );
};

export default VerifyEmail;
