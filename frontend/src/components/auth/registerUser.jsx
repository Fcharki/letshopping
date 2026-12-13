import { useState, useEffect } from 'react';
import axios from 'axios';
import Joi from 'joi';
import regimg from "../../assets/images/reg-img.avif";
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import AuthLayout, {
    AuthField,
    authButtonClass,
    authInputClass,
} from './authLayout';

const validateSignUp = (obj) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        email: Joi.string().pattern(new RegExp(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)).required()
            .messages({ 'string.pattern.base': `The email address is not valid. Here is an example of a valid email: example@gmail.com.` }),
        password: Joi.string().pattern(new RegExp(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)).required()
            .messages({ 'string.pattern.base': `The password must contain at least 8 characters, including at least one lowercase letter, one uppercase letter, one digit, and one special character (@$!%*?&).` }),
        address: Joi.string().required(),
        phone: Joi.string().trim().length(10).required().messages({ 'string.length': `The phone number must contain exactly 10 digits.` }),
        role: Joi.string().valid('customer', 'admin')
    });

    return schema.validate(obj);
}

const apiUrl = import.meta.env.VITE_APP_API_URL

const Register = () => {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [address, setAddress] = useState('');
    const [phone, setPhone] = useState('');
    const [validationSchema, setValidationSchema] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        const fetchValidationSchema = async () => {
            try {
                const response = await axios.get(`${apiUrl}/api/users/validation-schema`);
                setValidationSchema(response.data);
            } catch (error) {
                console.error("Error fetching validation schema: ", error);
            } finally {
                setLoading(false);
            }
        };

        fetchValidationSchema();
    }, []);

    const notifySuccess = () => {
        toast.success('🎉 Success! Please verify your email!', {});
    };

    const notifyError = (message) => {
        toast.error(`❌ Registration Failed: ${message}`, {});
    };

    const validateInputs = () => {
        if (!validationSchema) {
            return { error: { details: [{ message: "Validation schema is not yet loaded." }] } };
        }

        const { error } = validateSignUp({
            name,
            email,
            password,
            address,
            phone
        });

        return error;
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        const error = validateInputs();

        if (error) {
            notifyError(error.details[0].message);
            return;
        }

        try {
            const response = await axios.post(`${apiUrl}/api/users/register`, {
                name,
                email,
                password,
                address,
                phone,
            });

            if (response.data) {
                notifySuccess();
                setTimeout(() => {
                    navigate("/login");
                }, 3000);
            }

            setName('');
            setEmail('');
            setPhone('');
            setPassword("");
            setAddress('');
        } catch (error) {
            console.error("Registration Error: ", error);
            notifyError(error.response?.data?.message || "An unexpected error occurred.");
        }
    };

    return (
        <AuthLayout
            title="Create your account"
            subtitle="Join LetShopping to start browsing products and placing orders."
            image={regimg}
            imageAlt="Create a LetShopping account"
            footer={
                <p className="text-center text-sm text-slate-600">
                    Already have an account?{" "}
                    <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-700">
                        Sign in
                    </Link>
                </p>
            }
        >
            <form onSubmit={handleRegister} className="space-y-4">
                <AuthField label="Full name" htmlFor="name">
                    <input
                        type="text"
                        id="name"
                        placeholder="Youssef El Amrani"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        autoComplete="name"
                        className={authInputClass}
                    />
                </AuthField>

                <AuthField label="Email address" htmlFor="email">
                    <input
                        type="email"
                        id="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                        className={authInputClass}
                    />
                </AuthField>

                <AuthField
                    label="Password"
                    htmlFor="password"
                    hint="Use at least 8 characters with an uppercase letter, a lowercase letter, a number, and a symbol."
                >
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            name="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            autoComplete="new-password"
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

                <div className="grid gap-4 sm:grid-cols-2">
                    <AuthField label="Address" htmlFor="address">
                        <input
                            type="text"
                            id="address"
                            placeholder="Rue Mohammed V, Casablanca"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            required
                            autoComplete="street-address"
                            className={authInputClass}
                        />
                    </AuthField>

                    <AuthField label="Phone" htmlFor="phone" hint="10 digits, e.g. 0600000000">
                        <input
                            type="tel"
                            id="phone"
                            placeholder="0600000000"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                            autoComplete="tel"
                            className={authInputClass}
                        />
                    </AuthField>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className={authButtonClass}
                >
                    {loading ? "Loading..." : "Create account"}
                </button>
            </form>

            <ToastContainer />
        </AuthLayout>
    );
};

export default Register;
