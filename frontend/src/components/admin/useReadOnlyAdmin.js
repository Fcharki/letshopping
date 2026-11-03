import { useSelector } from 'react-redux';

// Demo admins can browse the dashboard but must not modify data.
const useReadOnlyAdmin = () => {
  const user = useSelector((state) => state.user.user);
  return Boolean(user?.role === 'admin' && user?.isDemo);
};

export default useReadOnlyAdmin;
