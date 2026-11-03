import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  ChevronDown,
  LayoutDashboard,
  Menu as MenuIcon,
  Package,
  Search,
  ShoppingBag,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { setUserFromToken } from '../../redux/userSlice';
import LogoutButton from '../auth/logOutUser';

const iconLinkClass =
  'inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100 hover:text-indigo-600';
const mobileLinkClass =
  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600';
const menuLinkClass =
  'flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-indigo-600';

const SearchForm = ({ searchTerm, setSearchTerm, onSubmit, className = '' }) => (
  <form onSubmit={onSubmit} role="search" className={`relative ${className}`}>
    <input
      type="search"
      value={searchTerm}
      onChange={(event) => setSearchTerm(event.target.value)}
      placeholder="Search products..."
      aria-label="Search products"
      className="h-10 w-full rounded-full border border-slate-200 bg-slate-50 pl-4 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-100"
    />
    <button
      type="submit"
      aria-label="Search"
      className="absolute right-1 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-indigo-600 text-white transition hover:bg-indigo-700"
    >
      <Search className="h-4 w-4" />
    </button>
  </form>
);

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const accountRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.user);

  const isAdmin = isAuthenticated && user?.role === 'admin';
  const initial = user?.name?.trim()?.charAt(0)?.toUpperCase() || 'U';

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      dispatch(setUserFromToken({ token }));
    }
  }, [dispatch]);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsAccountOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isAccountOpen) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setIsAccountOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsAccountOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isAccountOpen]);

  const handleSearch = (event) => {
    event.preventDefault();
    const term = searchTerm.trim();
    if (!term) {
      return;
    }
    navigate(`/search/${encodeURIComponent(term)}`);
    setIsMenuOpen(false);
  };

  const accountRole = `${user?.role || 'customer'}${user?.isDemo ? ' · demo' : ''}`;

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <ShoppingBag className="h-5 w-5" />
          </span>
          <span className="brand-font text-xl font-bold tracking-tight text-indigo-600 sm:text-2xl">
            Let'Shopping
          </span>
        </Link>

        <div className="hidden min-w-0 flex-1 justify-center px-4 md:flex">
          <SearchForm
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            onSubmit={handleSearch}
            className="w-full max-w-xl"
          />
        </div>

        <div className="ml-auto hidden items-center gap-1 md:flex">
          {isAuthenticated ? (
            <>
              <Link to="/cart" className={iconLinkClass} aria-label="Cart" title="Cart">
                <ShoppingCart className="h-5 w-5" />
              </Link>

              <div className="relative" ref={accountRef}>
                <button
                  type="button"
                  onClick={() => setIsAccountOpen((open) => !open)}
                  aria-label="Account menu"
                  aria-haspopup="menu"
                  aria-expanded={isAccountOpen}
                  className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-2 transition hover:bg-slate-50"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                    {initial}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-500 transition-transform ${isAccountOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {isAccountOpen && (
                  <div className="absolute right-0 mt-2 w-60 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl">
                    <div className="border-b border-slate-100 px-4 py-3">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {user?.name || 'Your account'}
                      </p>
                      <p className="mt-0.5 text-xs capitalize text-slate-500">{accountRole}</p>
                    </div>

                    <Link to="/profile" className={menuLinkClass} onClick={() => setIsAccountOpen(false)}>
                      <User className="h-4 w-4" />
                      Profile
                    </Link>
                    <Link to="/orders" className={menuLinkClass} onClick={() => setIsAccountOpen(false)}>
                      <Package className="h-4 w-4" />
                      Orders
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/admin/users"
                        className={menuLinkClass}
                        onClick={() => setIsAccountOpen(false)}
                      >
                        <LayoutDashboard className="h-4 w-4" />
                        Admin dashboard
                      </Link>
                    )}

                    <div className="my-1 border-t border-slate-100" />
                    <LogoutButton className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm font-medium text-red-600 transition hover:bg-red-50" />
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        <div className="ml-auto flex items-center gap-1 md:hidden">
          {isAuthenticated && (
            <Link to="/cart" className={iconLinkClass} aria-label="Cart" title="Cart">
              <ShoppingCart className="h-5 w-5" />
            </Link>
          )}
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            className={iconLinkClass}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="absolute inset-x-0 top-full max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-6 pt-4 shadow-xl md:hidden">
          <SearchForm
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            onSubmit={handleSearch}
            className="w-full"
          />

          <div className="mt-4 space-y-1">
            <Link to="/" className={mobileLinkClass} onClick={() => setIsMenuOpen(false)}>
              <ShoppingBag className="h-4 w-4" />
              Home
            </Link>
            {isAuthenticated && (
              <>
                <Link to="/cart" className={mobileLinkClass} onClick={() => setIsMenuOpen(false)}>
                  <ShoppingCart className="h-4 w-4" />
                  Cart
                </Link>
                <Link to="/orders" className={mobileLinkClass} onClick={() => setIsMenuOpen(false)}>
                  <Package className="h-4 w-4" />
                  Orders
                </Link>
                <Link to="/profile" className={mobileLinkClass} onClick={() => setIsMenuOpen(false)}>
                  <User className="h-4 w-4" />
                  Profile
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin/users"
                    className={mobileLinkClass}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Admin dashboard
                  </Link>
                )}
              </>
            )}
          </div>

          <div className="mt-4 border-t border-slate-100 pt-4">
            {isAuthenticated ? (
              <div className="space-y-3">
                <div className="px-3">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {user?.name || 'Your account'}
                  </p>
                  <p className="mt-0.5 text-xs capitalize text-slate-500">{accountRole}</p>
                </div>
                <LogoutButton className="flex w-full items-center justify-center rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100" />
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  className="rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="rounded-lg bg-indigo-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
