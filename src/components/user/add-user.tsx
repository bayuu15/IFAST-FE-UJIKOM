import { useEffect, useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Modal, { closeModal } from '../ui/Modal';
import Input from '../ui/InputField';
import Select from '../ui/Select';
import { Button } from '../ui/button';
import userStore from '@/store/user.store';
import divisionStore from '@/store/division.store';
import { addUser } from '@/type/user';
import { addUserShcema } from '@/schema/user';
import { X } from 'lucide-react';

interface type {
  label: string;
  value: string;
}

const addUsers = () => {
  const [triger, setTriger] = useState<boolean>(false);
  const [Division, setDivision] = useState<type[]>([]);
  const { division, getAll } = divisionStore();
  const { createUser, allUser } = userStore();
  const getDivision = async () => {
    await getAll();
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

  useEffect(() => {
    getDivision;
    if (division) {
      const type = division.items.map((item) => ({
        label: item.name,
        value: item.id,
      }));
      setDivision(type);
    }
  }, [division]);

  useEffect(() => {
    const payload = '';
    allUser(payload);
  }, [triger]);

  return (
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
      <div className="w-full flex gap-1">
        <fieldset className="fieldset w-full">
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
        <fieldset className="fieldset w-full">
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
  );
};
export default addUsers;
