import { Button } from '@/components/ui/button';
import Input from '@/components/ui/InputField';
import Select from '@/components/ui/Select';
import { Table, TableBody, TableHeader } from '@/components/ui/table';
import { PenIcon, Plus, Trash2 } from 'lucide-react';
import { IoMdSearch } from 'react-icons/io';
import { LuFilter } from 'react-icons/lu';

const Division = () => {
  const type = [
    {
      label: 'abc',
      value: 'abc',
    },
  ];
  return (
    <div className="flex flex-col w-full gap-3 p-3">
      <div className="flex flex-col w-full h-full">
        <h1 className="text-2xl font-bold">Divisions</h1>
        <p className="text-sm">View and Manage The Divisions</p>
      </div>

      <div className="flex flex-row w-full h-full justify-between max-sm:flex-wrap-reverse gap-3">
        <div className="select rounded-md bg-[#08ABCA] w-50 h-13.5 flex">
          <LuFilter className="h-12 mr-1 text-white text-2xl" />
          <Select
            data={type}
            placeholder="All Division"
            className="text-white p-5"
          />
        </div>
        <div className="flex flex-row w-fit h-full gap-3">
          <div className="input h-13.5 xl:w-101">
            <IoMdSearch className="text-2xl" />
            <Input
              type="search"
              className="py-5 focus:outline-none"
              placeholder="Search"
            />
          </div>
          <Button
            variant={'default'}
            className="btn bg-[#08ABCA] hover:bg-[#08ABCA] max-sm:w-13.5 xl:w-43 h-13.5"
          >
            <Plus />
            <p className="mt-0.5 max-sm:hidden">New Division</p>
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table className="table bg-neutral">
          <TableHeader>
            <th>No</th>
            <th>Division Code</th>
            <th>Division</th>
            <th>Description</th>
            <th>Actions</th>
          </TableHeader>
          <TableBody>
            <th>1</th>
            <td>dHUId128</td>
            <td>Developer</td>
            <td>Makinf smoe Feateur</td>
            <td>
              <div className="flex gap-2.5">
                <Trash2 className="text-red-500" />
                <PenIcon className="text-cyan-700" />
              </div>
            </td>
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Division;
