// Import Icons
import { LuFilter } from 'react-icons/lu';
import { RiDeleteBin6Fill } from 'react-icons/ri';
import { FaSearchPlus } from 'react-icons/fa';
import { FaPen } from 'react-icons/fa';
import { RiCloseLargeFill } from 'react-icons/ri';
import { IoMdSearch } from 'react-icons/io';

// Import Components
import { Button } from '@/components/ui/button';
import Input from '@/components/ui/InputField';
import Select from '@/components/ui/Select';
import { Table, TableBody, TableHeader } from '@/components/ui/table';
import Modal, { closeModal, openModal } from '@/components/ui/Modal';
import {
  Accordion,
  AccordionBody,
  AccordionGroup,
  AccordionHeader,
} from '@/components/ui/accordion';
import { Checklist } from '@/components/ui/checklist';
import { DummyPermission } from '@/store/Dummy.store';

// array data
const Permission = () => {
  const type = [
    {
      label: 'Admin',
      value: 'admin',
    },
    {
      label: 'Direktor',
      value: 'direktor',
    },
    {
      label: 'manager',
      value: 'mannager',
    },
  ];

  const tabel = [
    {
      no: 1,
      roles: 'Admin',
      permission: [
        {
          list: 'Data Satu',
        },
        {
          list: 'Page Satu',
        },
        {
          list: 'Data Satu',
        },
      ],
    },
    {
      no: 2,
      roles: 'Direktor',
      permission: [
        {
          list: 'Data Dua',
        },
        {
          list: 'Page Dua',
        },
      ],
    },
    {
      no: 3,
      roles: 'Manager',
      permission: [
        {
          list: 'Data Tuga',
        },
        {
          list: 'Page TIga',
        },
      ],
    },
  ];

  // function
  const handleNewPermission = async () => {
    openModal('new-permission');
  };

  return (
    <>
      <div className="w-full p-3">
        <div className="w-full">
          <h1 className="text-2xl font-bold">Permissions</h1>
          <p className="text-sm">View and manage your Permissions</p>
        </div>
        <div className="flex mt-3 items-center justify-between">
          <div>
            <div className="select rounded-md bg-[#08ABCA] w-50 h-13.5 flex px-3">
              <LuFilter className="h-13.5 mr-1 text-white text-2xl" />
              <Select
                data={type}
                placeholder="All Roles"
                className="p-5 text-white"
              />
            </div>
          </div>
          <div className="flex gap-5">
            <div className="input w-101 h-13.5">
              <IoMdSearch className="text-2xl" />
              <Input
                type="search"
                className="py-5 focus:outline-none"
                placeholder="Search"
              />
            </div>
            <Button
              variant={'default'}
              onClick={handleNewPermission}
              className="btn bg-[#08ABCA] hover:bg-[#08ABCA] w-43 h-13.5"
            >
              New Permissions
            </Button>
          </div>
        </div>

        <div className="border-2 border-gray-200 bg-white rounded-2xl mt-3 p-10">
          <Table className="table">
            <TableHeader>
              <th className="border-r-2 border-gray-200">No</th>
              <th className="border-r-2 border-gray-200">Roles</th>
              <th className="border-r-2 border-gray-200">Permissions</th>
              <th>Actions</th>
            </TableHeader>
            {tabel.map((table) => (
              <TableBody>
                <th className="w-1 text-center">{table.no}</th>
                <th>{table.roles}</th>
                <th>
                  <div className="flex flex-wrap gap-1">
                    {table.permission.map((permis) => (
                      <p className="bg-blue-500 p-1 rounded text-white">
                        {permis.list}
                      </p>
                    ))}
                  </div>
                </th>
                <th className="w-10">
                  <div className="flex w-fit text-xl gap-5">
                    <RiDeleteBin6Fill className="text-[#D22424]" />
                    <FaSearchPlus className="text-[#0F718F]" />
                    <FaPen className="text-[#0F718F]" />
                  </div>
                </th>
              </TableBody>
            ))}
          </Table>
          <Modal id="new-permission">
            <div className="w-full h-full flex flex-col gap-2.5">
              <div className="flex justify-end">
                <RiCloseLargeFill
                  onClick={() => closeModal('new-permission')}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="select rounded-md bg-[#08ABCA] w-40 h-12 flex px-3">
                  <LuFilter className="h-13.5 mr-1 text-white text-2xl" />
                  <Select
                    data={type}
                    placeholder="All Roles"
                    className="p-5 text-white"
                  />
                </div>
                <div className="flex gap-2.5">
                  <p className="w-20">Check All</p>
                  <input
                    type="checkbox"
                    className="toggle toggle-accent"
                    // checked={}
                  />
                </div>
              </div>
              <AccordionGroup>
                {DummyPermission.map((dashboard) => (
                  <>
                    <Accordion>
                      <AccordionHeader>
                        <p>Dashboard Page</p>
                        <div className="flex gap-2.5">
                          <input
                            type="checkbox"
                            className="toggle toggle-accent z-1"
                            // checked={}
                          />
                          <p className="font-normal">Check All</p>
                        </div>
                      </AccordionHeader>
                      <AccordionBody>
                        {dashboard.content.map((abc) => (
                          <div className="flex flex-col gap-5">
                            <p>Sub-Page Access</p>
                            <div className="flex">
                              {abc.subPageAccess.map((spa) => (
                                <Checklist
                                  placeholder={spa.name}
                                  // checked={}
                                />
                              ))}
                            </div>
                            <p>Data Access</p>
                            <div className="flex">
                              {abc.dataAccess.map((da) => (
                                <Checklist
                                  placeholder={da.name}
                                  // checked={}
                                />
                              ))}
                            </div>
                          </div>
                        ))}
                      </AccordionBody>
                    </Accordion>
                  </>
                ))}
              </AccordionGroup>
              <div className="flex justify-end w-full">
                <Button
                  variant={'default'}
                  className="btn bg-[#08ABCA] hover:bg-[#08ABCA] w-34.5 h-11"
                >
                  Submit
                </Button>
              </div>
            </div>
          </Modal>
        </div>
      </div>
    </>
  );
};

export default Permission;
