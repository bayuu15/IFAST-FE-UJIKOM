import { FC } from 'react';
import { BsFillBellFill } from 'react-icons/bs';
import { CiCircleList, CiSun } from 'react-icons/ci';
import { FaMoon } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '@/store/auth.store';
import userStore from '@/store/user.store';
import { useEffect } from 'react';
import Modal, { closeModal, openModal } from '@/components/ui/Modal';
import { IoMdClose } from 'react-icons/io';
import { MdOutlineManageAccounts } from 'react-icons/md';
import submissionStore from '@/store/submissions.store';

interface NavbarProps {
  toggleTheme: () => void;
  theme: 'lofi' | 'night';
  logoutHandler: () => void;
}

const Navbar: FC<NavbarProps> = ({ toggleTheme, theme, logoutHandler }) => {
  const navigate = useNavigate();
  const { userId, setRole, role } = submissionStore();
  const { logout } = useAuthStore();
  const { dataUser, userList } = userStore();

  useEffect(() => {
    dataUser();
  }, [dataUser]);

  logoutHandler = () => {
    logout();
    navigate('/');
  };
  const openModalHandler = () => {
    openModal('selectUser');
  };

  const closeModalHandler = () => {
    closeModal('selectUser');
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
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-5 shadow gap-4"
          >
            <li>
              <a
                className="text-sm font-bold"
                onClick={() => openModalHandler()}
              >
                <MdOutlineManageAccounts className="text-xl" />
                Select Role
              </a>
            </li>
            <li className="text-red-500">
              <a onClick={logoutHandler} className="font-bold text-sm">
                Logout
              </a>
            </li>
          </ul>
        </div>
      </div>

      <Modal id="selectUser">
        <div
          className="w-full flex justify-end text-2xl cursor-pointer pb-4"
          onClick={() => closeModalHandler()}
        >
          <IoMdClose />
        </div>
        <div className="w-full flex items-center gap-4 pb-4">
          <MdOutlineManageAccounts className="text-2xl" />
          <h1 className="text-xl font-bold">Select Role</h1>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {userList?.items
            .find((user) => user.id === userId)
            ?.roles.map((user) => (
              <div
                className={`${user.code === role ? 'border-1 border-cyan-200 bg-sky-50 hover:border-cyan-300  hover:bg-sky-50 ease-in-out duration-400  p-3 flex flex-col gap-4 rounded-lg cursor-pointer' : 'border-1 border-gray-200 hover:border-cyan-300  hover:bg-sky-50 ease-in-out duration-400  p-3 flex flex-col gap-4 rounded-lg cursor-pointer'}`}
                key={user.id}
                onClick={() => {
                  setRole(user.code);
                  closeModalHandler();
                }}
              >
                <h1 className="font-bold text-lg">{user.name}</h1>
                <p className="text-sm">{user.description}</p>
              </div>
            ))}
        </div>
      </Modal>
    </div>
  );
};

export default Navbar;
