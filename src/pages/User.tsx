import Pagination from '@/components/ui/Pagination';
import { Plus, User2Icon, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import userStore from '../store/user.store';
import divisionStore from '../store/division.store';
import rolesStore from '../store/roles.store';
import HirarkyStore from '../store/hirarky.store';
import Swal from 'sweetalert2';
import { Hirarky, HirarkyLevel, Role, User } from '@/restApi/utils/user';
import { BsPencil, BsPersonAdd, BsTrash } from 'react-icons/bs';
import { VscTypeHierarchySub } from 'react-icons/vsc';
import { IoMdSearch } from 'react-icons/io';
import Modal, { closeModal, openModal } from '@/components/ui/Modal';
import Select from '@/components/ui/Select';
import { SubmitHandler, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { addUser } from '@/type/user';
import { addUserShcema } from '@/schema/user';
import { Button } from '@/components/ui/button';
import Input from '@/components/ui/InputField';

interface type {
  label: string;
  value: string;
}

const UserPage = () => {
  const {
    userList,
    user,
    allUser,
    oneUser,
    error,
    createUser,
    addRoleUser,
    removeRoleUser,
    addHirarkyUser,
  } = userStore();
  const { division, getAll } = divisionStore();
  const { roles, getAllRoles } = rolesStore();
  const { hirarkyList, getAllHirarky } = HirarkyStore();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [search, setSearch] = useState<string>('');
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [Division, setDivision] = useState<type[]>([]);
  const [triger, setTriger] = useState<boolean>(false);
  const [selectedRoles, setSelectedRoles] = useState<Role[]>([]);
  const [selectedHirarky, setSelectedHirarky] = useState<Hirarky>();
  const [idUser, setIdUser] = useState<string>('');

  useEffect(() => {
    if (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error,
      });
    }
  }, [error]);

  useEffect(() => {
    if (division) {
      const type = division.items.map((item) => ({
        label: item.name,
        value: item.id,
      }));
      setDivision(type);
    }
  }, [division]);

  useEffect(() => {
    user;
  }, [user]);

  useEffect(() => {
    const payload: string = `limit=${itemsPerPage}&page=${currentPage}&search=fullName:${search}`;
    allUser(payload);
  }, [itemsPerPage, currentPage, search, triger]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
  };

  const getDivision = async () => {
    await getAll();
    openModal('add-user');
  };

  const getOneUser = async (id: string) => {
    await oneUser(id);
    openModal('edit-user');
  };

  const getRoles = async (roles: Role[], id: string) => {
    await getAllRoles();
    openModal('add-role');
    setIdUser(id);
    setSelectedRoles((prevSelectedRoles) => [...prevSelectedRoles, ...roles]);
  };
  const getHirarky = async (hirarky: Hirarky, id: string) => {
    await getAllHirarky();
    openModal('add-hirarky');
    setIdUser(id);
    setSelectedHirarky(hirarky);
  };

  const addRole = async () => {
    const data = {
      roles: selectedRoles.map((item) => item.id),
    };
    closeModal('add-role');
    await addRoleUser(idUser, data);
    setTriger(!triger);
    setSelectedRoles([]);
  };

  const addHirarky = async () => {
    const data = {
      hirarkyId: selectedHirarky?.id,
    };
    closeModal('add-hirarky');
    await addHirarkyUser(idUser, data);
    setTriger(!triger);
    setSelectedRoles([]);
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
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<addUser>({
    defaultValues: {
      email: '',
      password: '',
      confirm_password: '',
      fullName: '',
      phoneWA: '',
      nik: '',
      divisionId: '',
    },
    resolver: yupResolver(addUserShcema),
  });

  const onSubmit: SubmitHandler<addUser> = async (value) => {
    await createUser(value);
    closeModal('add-user');
    reset();
    setTriger(!triger);
  };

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
                      <button
                        className="btn btn-sm btn-ghost tooltip tooltip-info"
                        data-tip="add roles"
                        onClick={() => getRoles(item.roles, item.id)}
                      >
                        <BsPersonAdd />
                      </button>
                      <button
                        className="btn btn-sm btn-ghost tooltip tooltip-accent"
                        data-tip="Hierarchy"
                        onClick={() => getHirarky(item.hirarky, item.id)}
                      >
                        <VscTypeHierarchySub />
                      </button>
                      <button
                        className="btn btn-sm btn-ghost tooltip tooltip-warning"
                        data-tip="edit"
                        onClick={() => {
                          getOneUser(item.id);
                        }}
                      >
                        <BsPencil />
                      </button>
                      <button
                        className="btn btn-sm btn-ghost tooltip tooltip-error"
                        data-tip="delete"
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
      <Modal id="add-user">
        <div className="flex justify-end">
          <X
            className="btn btn-square btn-ghost"
            onClick={() => closeModal('add-user')}
          >
            Close
          </X>
        </div>
        <h1 className="text-2xl font-semibold">New User</h1>
        <div className="flex justify-between gap-1">
          <fieldset className="fieldset w-full">
            <legend className="fieldset-legend">Full Name</legend>
            <div className="w-full">
              <Input
                icon="abc"
                type="text"
                placeholder="Full Name"
                error={errors?.fullName}
                {...register('fullName')}
              />
            </div>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Division</legend>
            <div>
              <Select
                data={Division}
                className="select"
                placeholder="Division"
                error={errors?.divisionId}
                {...register('divisionId')}
              />
            </div>
          </fieldset>
        </div>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">Password</legend>
          <div>
            <Input
              type="password"
              placeholder="Password"
              error={errors?.password}
              {...register('password')}
            />
          </div>
        </fieldset>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">Repeat Password</legend>
          <div>
            <Input
              type="password"
              placeholder="Repeat Password"
              error={errors?.confirm_password}
              {...register('confirm_password')}
            />
          </div>
        </fieldset>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">Employee ID Number</legend>
          <div>
            <Input
              type="number"
              placeholder="Employee ID Number"
              className="[&::-webkit-inner-spin-button]:appearance-none"
              error={errors?.nik}
              {...register('nik')}
            />
          </div>
        </fieldset>
        <div className="flex gap-1">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">E-Mail</legend>
            <div>
              <Input
                type="email"
                placeholder="E-Mail"
                error={errors?.email}
                {...register('email')}
              />
            </div>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">WhatsApp Number</legend>
            <div>
              <Input
                type="tel"
                placeholder="Number"
                className="[&::-webkit-inner-spin-button]:appearance-none"
                error={errors?.phoneWA}
                {...register('phoneWA')}
              />
            </div>
          </fieldset>
        </div>
        <div className="flex justify-end mt-5">
          <Button
            variant={'default'}
            className="btn bg-[#08ABCA] hover:bg-[#08ABCA] w-34.5 h-11"
            onClick={handleSubmit(onSubmit)}
          >
            Submit
          </Button>
        </div>
      </Modal>

      <Modal id="edit-user">
        <div className="flex justify-end">
          <X
            className="btn btn-square btn-ghost"
            onClick={() => closeModal('edit-user')}
          >
            Close
          </X>
        </div>
        <h1 className="text-2xl font-semibold">Edit User</h1>
        <div className="flex gap-1">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Full Name</legend>
            <div>
              <Input
                type="text"
                placeholder="Full Name"
                // error={errors?.fullName}
                {...register('fullName')}
              />
            </div>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Division</legend>
            <div>
              <Select
                data={Division}
                className="select rounded-md"
                placeholder="Division"
                value={user?.divisionId}
                // error={errors?.divisionId}
                {...register('divisionId')}
              />
            </div>
          </fieldset>
        </div>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">Password</legend>
          <div>
            <Input
              type="password"
              placeholder="Password"
              // error={errors?.password}
              // {...register('password')}
            />
          </div>
        </fieldset>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">Repeat Password</legend>
          <div>
            <Input
              type="password"
              placeholder="Repeat Password"
              // error={errors?.confirm_password}
              // {...register('confirm_password')}
            />
          </div>
        </fieldset>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">Employee ID Number</legend>
          <div>
            <Input
              type="text"
              placeholder="Employee ID Number"
              value={user?.nik}
              className="[&::-webkit-inner-spin-button]:appearance-none"
              // error={errors?.nik}
              {...register('nik')}
            />
          </div>
        </fieldset>
        <div className="flex gap-1">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">E-Mail</legend>
            <div>
              <Input
                type="email"
                placeholder="Full Name"
                value={user?.email}
                // error={errors?.email}
                {...register('email')}
              />
            </div>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">WhatsApp Number</legend>
            <div>
              <Input
                type="number"
                placeholder="Full Name"
                value={user?.phoneWA}
                className="[&::-webkit-inner-spin-button]:appearance-none"
                // error={errors?.phoneWA}
                {...register('phoneWA')}
              />
            </div>
          </fieldset>
        </div>
        <div className="flex justify-end mt-5">
          <Button
            key={user?.id}
            variant={'default'}
            className="btn bg-[#08ABCA] hover:bg-[#08ABCA] w-34.5 h-11"
            // onClick={handleSubmit(onEdit)}
          >
            Submit
          </Button>
        </div>
      </Modal>

      <Modal id="add-role" width="w-11/12 max-w-5xl">
        <h3 className="font-bold text-lg">Role</h3>
        <div className="overflow-x-auto w-full mt-3">
          <table className="table table-auto table-zebra sm:table-fixed w-full">
            <thead>
              <tr>
                <th className="w-12">
                  <input
                    type="checkbox"
                    className="checkbox checkbox-accent"
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedRoles(roles?.items ?? []);
                      } else {
                        setSelectedRoles([]);
                      }
                    }}
                  />
                </th>
                <th>Code</th>
                <th>Role</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {roles?.items.map((item: Role, index: number) => (
                <tr key={index}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedRoles.some(
                        (role) => role.id === item.id
                      )}
                      className="checkbox checkbox-accent"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedRoles([...selectedRoles, item]);
                        } else {
                          setSelectedRoles(
                            selectedRoles.filter((role) => role.id !== item.id)
                          );
                        }
                      }}
                    />
                  </td>
                  <td>{item.code}</td>
                  <td>{item.name}</td>
                  <td>{item.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="w-full flex justify-end gap-3 mt-5">
          <button
            className="btn btn-outline btn-sm"
            onClick={() => {
              closeModal('add-role'), setSelectedRoles([]);
            }}
          >
            Close
          </button>
          <button
            className="btn btn-primary text-white btn-sm"
            onClick={addRole}
          >
            Submit
          </button>
        </div>
      </Modal>

      <Modal id="add-hirarky" width="w-11/12 max-w-5xl">
        <h3 className="font-bold text-lg">Hierarchy</h3>
        <div className="overflow-x-auto w-full mt-3">
          <table className="table table-auto table-zebra sm:table-fixed w-full">
            <thead>
              <tr>
                <th className="w-12"></th>
                <th>Name</th>
                <th>Level</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {hirarkyList?.items.map((item: Hirarky, index: number) => (
                <tr key={index}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedHirarky?.id === item.id}
                      className="checkbox checkbox-accent"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedHirarky(item);
                        }
                      }}
                    />
                  </td>
                  <td>{item.name}</td>
                  <td className="flex flex-col">
                    {item.levels.map((item: HirarkyLevel, i: number) => (
                      <span key={i}>
                        level {item.sequence} - {item.requiredRole} (
                        {item.approver.fullName})
                      </span>
                    ))}
                  </td>
                  <td>{item.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="w-full flex justify-end gap-3 mt-5">
          <button
            className="btn btn-outline btn-sm"
            onClick={() => {
              closeModal('add-hirarky'), setSelectedHirarky(undefined);
            }}
          >
            Close
          </button>
          <button
            className="btn btn-primary text-white btn-sm"
            onClick={addHirarky}
          >
            Submit
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default UserPage;
