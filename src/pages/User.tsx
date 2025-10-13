import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { Button } from '@/components/ui/button';
import { openModal } from '@/components/ui/Modal';
import Pagination from '@/components/ui/Pagination';
import AddUsers from '@/components/user/add-user';
import EditUsers from '@/components/user/edit-user';
import AddHirarky from '@/components/user/add-hirarky';
import AddRoles from '@/components/user/add-role';
import { Role, User } from '@/restApi/utils/user';
import divisionStore from '@/store/division.store';
import userStore from '@/store/user.store';
import { Plus } from 'lucide-react';
import { BsTrash } from 'react-icons/bs';
import { IoMdSearch } from 'react-icons/io';

const UserPage = () => {
  const [search, setSearch] = useState<string>('');
  const [triger, setTriger] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const { getAll } = divisionStore();
  const { allUser, userList, removeRoleUser, deleteUser } = userStore();
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };
  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
  };

  const handleDeleteUser = async (id: string) => {
    const user = userList?.items.find((user) => user.id === id);
    Swal.fire({
      title: `Are you sure, delete ${user?.fullName}?`,
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then(async (result) => {
      if (result.isConfirmed) {
        await deleteUser(id);
        setTriger(!triger);
      }
    });
  };
  const handleDeleteRole = async (idUser: string, idRole: string) => {
    const data = {
      roles: [idRole],
    };
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then(async (result) => {
      if (result.isConfirmed) {
        await removeRoleUser(idUser, data);
        setTriger(!triger);
      }
    });
  };
  const getDivision = async () => {
    await getAll();
    openModal('add-user');
  };
  useEffect(() => {
    const payload: string = `limit=${itemsPerPage}&page=${currentPage}&search=fullName:${search}`;
    allUser(payload);
  }, [itemsPerPage, currentPage, search, triger, allUser]);
  return (
    <div className="flex flex-col w-full gap-3 p-3 overflow-x-hidden">
      <div className="w-full">
        <p className="text-2xl font-bold">User List</p>
        <p className="text-sm">View and manage your submision list</p>
      </div>
      <div className="flex flex-row w-full h-full justify-end max-sm:flex-wrap-reverse gap-3">
        <div className="flex flex-row w-fit h-full gap-3">
          <div className="input h-13.5 xl:w-101">
            <IoMdSearch className="text-2xl" />
            <input
              type="search"
              className="py-5 focus:outline-none"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button
            variant={'default'}
            onClick={() => getDivision()}
            className="btn bg-[#08ABCA] hover:bg-[#08ABCA] max-sm:w-13.5 xl:w-43 h-13.5"
          >
            <Plus />
            <p className="max-sm:hidden mt-0.5">New User</p>
          </Button>
          <AddUsers />
        </div>
      </div>
      <div className="border-5 border-neutral rounded-[20px] shadow-lg">
        <div className="overflow-x-auto">
          <table className="table bg-neutral overflow-x-auto">
            <thead>
              <tr>
                <th>No</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>WhatsApp</th>
                <th>Role</th>
                <th>Hierarchy</th>
                <th>Divisi</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {userList?.items.map((item: User, index: number) => (
                <tr key={index}>
                  <th>{index + 1}</th>
                  <td>{item.fullName}</td>
                  <td>{item.email}</td>
                  <td>{item.phoneWA}</td>
                  <td className="flex flex-wrap gap-1">
                    {item.roles.map((role: Role, index: number) => (
                      <div key={index} className="relative inline-block group">
                        <span className="badge badge-accent">{role?.name}</span>
                        <button
                          className="btn btn-xs absolute top-0 right-0 hidden group-hover:block btn-error tooltip tooltip-error"
                          data-tip="delete role"
                          onClick={() => handleDeleteRole(item.id, role.id)}
                        >
                          <BsTrash />
                        </button>
                      </div>
                    ))}
                  </td>
                  <td>
                    <span>{item.hirarky?.name}</span>
                  </td>
                  <td>{item.division.name}</td>
                  <td>
                    <span
                      className={`badge ${
                        item.status ? 'badge-success' : 'badge-error'
                      }`}
                    >
                      {item.status ? 'Aktif' : 'Suspend'}
                    </span>
                  </td>
                  <td>
                    <div className="flex">
                      <AddRoles
                        index={index + 1}
                        roleItem={item.roles}
                        id={item.id}
                      />
                      <AddHirarky
                        index={index + 1}
                        hirarkyItem={item.hirarky}
                        id={item.id}
                      />
                      <EditUsers index={index + 1} id={item.id} />
                      <button
                        className="btn btn-sm btn-ghost tooltip tooltip-error"
                        data-tip="delete"
                        onClick={() => handleDeleteUser(item.id)}
                      >
                        <BsTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="w-full mt-5 flex justify-end">
          <Pagination
            totalItems={userList?.total_items ?? 0}
            itemsPerPage={itemsPerPage}
            currentPage={currentPage}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
          />
        </div>
      </div>
    </div>
  );
};

export default UserPage;
