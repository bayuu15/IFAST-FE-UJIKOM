import { FC } from 'react';
import { BsFillBellFill } from 'react-icons/bs';
import { CiCircleList, CiSun } from 'react-icons/ci';
import { FaMoon } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '@/store/auth.store';
import userStore from '@/store/user.store';
import { useEffect } from 'react';

interface NavbarProps {
  toggleTheme: () => void;
  theme: 'lofi' | 'night';
  logoutHandler: () => void;
}

const Navbar: FC<NavbarProps> = ({ toggleTheme, theme, logoutHandler }) => {
  const navigate = useNavigate();
  const { logout } = useAuthStore();
  const { user, dataUser } = userStore();

  useEffect(() => {
    dataUser();
  }, [dataUser]);

  logoutHandler = () => {
    logout();
    navigate('/');
  };
  return (
    <div className="navbar bg-base-white  px-5">
      <div className="navbar-start">
        <label
          htmlFor="my-drawer-2"
          className="drawer-button lg:hidden text-xl cursor-pointer"
        >
          <CiCircleList />
        </label>
      </div>

      <div className="navbar-end gap-4">
        <label className="toggle text-base-content">
          <input
            type="checkbox"
            onChange={toggleTheme}
            checked={theme === 'night'}
          />
          <CiSun aria-label="enable" />
          <FaMoon aria-label="disabled" />
        </label>
        <button className="btn btn-ghost btn-circle">
          <div className="indicator">
            <BsFillBellFill className="text-xl" />
            <span className="badge badge-xs badge-primary indicator-item"></span>
          </div>
        </button>
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a className="justify-between">Your Profile</a>
            </li>
            <ul>
              <li className="justify-between">Change Role</li>
              {user?.roles.map((role) => (
                <li
                  onClick={() => localStorage.setItem('role', role.code)}
                  key={role.id}
                  className={
                    role.code === localStorage.getItem('role')
                      ? 'bg-primary text-blue-300'
                      : ''
                  }
                >
                  {role.name}
                </li>
              ))}
            </ul>
            <li>
              <a onClick={logoutHandler}>Logout</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
