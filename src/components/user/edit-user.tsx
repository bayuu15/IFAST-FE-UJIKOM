import { useEffect, useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Modal, { closeModal, openModal } from '../ui/Modal';
import Input from '../ui/InputField';
import Select from '../ui/Select';
import { Button } from '../ui/button';
import userStore from '@/store/user.store';
import divisionStore from '@/store/division.store';
import { BsPencil } from 'react-icons/bs';
import { addUserShcema } from '@/schema/user';
import { X } from 'lucide-react';
import { editUser } from '@/type/user';

interface type {
  label: string;
  value: string;
}

const editUsers: React.FC<{ id: string; index: number }> = ({ id, index }) => {
  const { division, getAll } = divisionStore();
  const { allUser, oneUser, user, ID, updateUser } = userStore();
  const [triger, setTriger] = useState<boolean>(false);
  const [Division, setDivision] = useState<type[]>([]);
  const [DivID, setDivID] = useState<string>('');

  const getOneUser = async (id: string) => {
    await oneUser(id);
    await getAll();
    openModal(`edit-user ${index}`);
  };
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<editUser>({
    defaultValues: {
      email: user?.email,
      password: '',
      confirm_password: '',
      fullName: user?.fullName,
      phoneWA: user?.phoneWA,
      nik: user?.nik.toLocaleString(),
      divisionId: user?.divisionId,
    },
    resolver: yupResolver(addUserShcema),
  });

  const onSubmit: SubmitHandler<editUser> = async (value) => {
    await updateUser(value, ID);
    closeModal(`edit-user ${index}`);
    reset();
    setTriger(!triger);
  };

  useEffect(() => {
    const payload = '';
    allUser(payload);
  }, [triger]);

  useEffect(() => {
    setDivID(user?.divisionId ?? '');
    if (division) {
      const type = division.items.map((item) => ({
        label: item.name,
        value: item.id,
      }));
      setDivision(type);
    }
  }, [division]);

  return (
    <>
      <button
        className="btn btn-sm btn-ghost tooltip tooltip-warning"
        data-tip="edit"
        onClick={() => {
          getOneUser(id);
        }}
      >
        <BsPencil />
      </button>
      <Modal id={`edit-user ${index}`}>
        <div className="flex justify-end">
          <X
            className="btn btn-square btn-ghost"
            onClick={() => closeModal(`edit-user ${index}`)}
          >
            Close
          </X>
        </div>
        <h1 className="text-2xl font-semibold">Edit User</h1>
        <div className="flex justify-between gap-1">
          <fieldset className="fieldset w-full">
            <legend className="fieldset-legend">Full Name</legend>
            <div className="w-full">
              <Input
                type="text"
                placeholder="Full Name"
                defaultValue={user?.fullName}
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
                value={DivID}
                error={errors?.divisionId}
                {...register('divisionId', {
                  onChange: (e) => {
                    setDivID(e.target.value);
                  },
                })}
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
              defaultValue={user?.nik}
              className="[&::-webkit-inner-spin-button]:appearance-none"
              error={errors?.nik}
              {...register('nik')}
            />
          </div>
        </fieldset>
        <div className="w-full flex gap-1">
          <fieldset className="fieldset w-full">
            <legend className="fieldset-legend">E-Mail</legend>
            <div>
              <Input
                type="email"
                placeholder="E-Mail"
                defaultValue={user?.email}
                error={errors?.email}
                {...register('email')}
              />
            </div>
          </fieldset>
          <fieldset className="fieldset w-full">
            <legend className="fieldset-legend">WhatsApp Number</legend>
            <div>
              <Input
                type="tel"
                placeholder="Number"
                defaultValue={user?.phoneWA}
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
    </>
  );
};
export default editUsers;
