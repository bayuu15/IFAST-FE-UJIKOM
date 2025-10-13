import Input from '@/components/ui/InputField';
import { useEffect, useState } from 'react';
import { getBankAccounts } from '@/restApi/bankaccount.api';
import type { BankAccount } from '@/restApi/bankaccount.api';

const bankaccount = () => {
  const [search, setSearch] = useState<string>('');
  const [trigger] = useState<boolean>(false);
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

  return (
    <>
      <div className="w-full p-3">
        <div className="w-full">
          <p className="text-2xl font-bold">Bank Account</p>
          <p className="text-sm">View and manage your Bank Accounts</p>
        </div>

        <div className="mt-5 flex justify-start bg-neutral p-3 rounded shadow">
          <div className="flex gap-2 items-end">
            <fieldset className="fieldset">
              <Input
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </fieldset>
          </div>
        </div>

        <div className="mt-3 flex flex-col bg-neutral p-3 rounded shadow">
          <div className="overflow-x-auto w-full">
            <table className="table table-auto table-zebra sm:table-fixed w-full">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Employee Name</th>
                  <th>Bank Name</th>
                  <th>Bank Account Number</th>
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
    </>
  );
};

export default bankaccount;
