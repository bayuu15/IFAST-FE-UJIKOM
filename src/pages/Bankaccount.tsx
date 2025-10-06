import Input from '@/components/ui/InputField';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BsPencil, BsTrash } from 'react-icons/bs';
import Modal, { closeModal, openModal } from '@/components/ui/Modal';
import { SubmitHandler, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { addBankAccountSchema } from '@/schema/bankaccount';
import { AddBankAccount } from '@/type/bankaccount';
import { getBankAccounts, createBankAccount } from '@/restApi/bankaccount.api';
import type { BankAccount } from '@/restApi/bankaccount.api';

const bankaccount = () => {
  const [search, setSearch] = useState<string>('');
  const [trigger, setTrigger] = useState<boolean>(false);
  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([]);

    useEffect(() => {
    const fetchData = async () => {
        try {
        const res = await getBankAccounts();
        setBankAccounts(res.data.items);
        } catch (error) {
        }
    };

    fetchData();
    }, [trigger]);

  // Form add bank account
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AddBankAccount>({
    defaultValues: {
      name: '',
      bankName: '',
      number: '',
    },
    resolver: yupResolver(addBankAccountSchema),
  });

  const handleAdd = (modalId: string) => {
    openModal(modalId);
  };

  const onSubmit: SubmitHandler<AddBankAccount> = async (value) => {
    await createBankAccount(value);
    closeModal('add-bankaccount');
    reset();
    setTrigger(!trigger);
  };

  return (
    <>
      <div className="w-full p-3">
        <div className="w-full">
          <p className="text-2xl font-bold">Bank Account</p>
          <p className="text-sm">View and manage your Bank Accounts</p>
        </div>

        <div className="mt-3 flex justify-end bg-neutral p-3 rounded shadow">
          <div className="flex gap-2 items-end">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Cari</legend>
              <Input
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </fieldset>
            <button
              className="btn btn-secondary mb-1"
              onClick={() => handleAdd('add-bankaccount')}
            >
              <Plus />
              Add
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="mt-3 flex flex-col bg-neutral p-3 rounded shadow">
          <div className="overflow-x-auto w-full">
            <table className="table table-auto table-zebra sm:table-fixed w-full">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Employee Name</th>
                  <th>Bank Name</th>
                  <th>Bank Account Number</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {bankAccounts.length > 0 ? (
                  bankAccounts
                    .filter((item) =>
                      item.name.toLowerCase().includes(search.toLowerCase())
                    )
                    .map((item, i) => (
                      <tr key={item.id}>
                        <th>{i + 1}</th>
                        <td>{item.name}</td>
                        <td>{item.bankName}</td>
                        <td>{item.number}</td>
                        <td>
                          <div>
                            <button
                              className="btn btn-sm btn-ghost tooltip tooltip-warning"
                              data-tip="Edit"
                            >
                              <BsPencil />
                            </button>
                            <button
                              className="btn btn-sm btn-ghost tooltip tooltip-error"
                              data-tip="Delete"
                            >
                              <BsTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                ) : (
                  <tr>
                    <td colSpan={5} className="text-center text-gray-500">
                      No data found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Modal id="add-bankaccount">
        <h3 className="font-bold text-lg">Add Bank Account</h3>
        <form>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Name</legend>
            <Input
              type="text"
              placeholder="Rekening Mas Bagus"
              error={errors?.name}
              {...register('name')}
            />
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Bank Name</legend>
            <Input
              type="text"
              placeholder="BCA / BRI / Mandiri"
              error={errors?.bankName}
              {...register('bankName')}
            />
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Bank Number</legend>
            <Input
              type="text"
              placeholder="1234567890"
              error={errors?.number}
              {...register('number')}
            />
          </fieldset>
        </form>

        <div className="w-full flex justify-end gap-3 mt-5">
          <button
            className="btn btn-outline btn-sm"
            onClick={() => closeModal('add-bankaccount')}
          >
            Close
          </button>
          <button
            className="btn btn-primary text-white btn-sm"
            onClick={handleSubmit(onSubmit)}
          >
            Submit
          </button>
        </div>
      </Modal>
    </>
  );
};

export default bankaccount;
