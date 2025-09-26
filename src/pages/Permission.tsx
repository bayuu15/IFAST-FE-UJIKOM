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
import { DummyPermission } from '@/store/dummy.store';
import rolesStore from '../store/roles.store';

// import api
import { PermissionStore } from '@/store/permission.store';
import { useEffect, useState } from 'react';
import { Role } from '@/restApi/utils/user';

// array data
const Permission = () => {
  useEffect(() => {
    const payload: string = `limit=${itemsPerPage}&page=${currentPage}&search=name:${search}`;
    getAllPermission(payload);
  }, []);

  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [search, setSearch] = useState<string>('');

  const { permissionList, getAllPermission } = PermissionStore();
  const { roles } = rolesStore();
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

  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;

  return (
    <>
      <div className="w-full p-3">
        <div className="w-full">
          <h1 className="text-2xl font-bold">Permissions</h1>
          <p className="text-sm">View and manage your Permissions</p>
        </div>
        <div
          className="flex items-center justify-between mt-3 "
          style={{ gap: screenWidth * 0.02 }}
        >
          <div className="select rounded-md bg-[#08ABCA] max-sm:w-30 xl:w-50 h-13 flex">
            <LuFilter className="h-13 mr-1 text-white text-2xl max-sm:text-4xl" />
            <Select
              data={type}
              placeholder="All Roles"
              className="text-white"
            />
          </div>
          <div className="flex" style={{ gap: screenWidth * 0.02 }}>
            <div className="input h-13 xl:w-100">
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
              className="btn bg-[#08ABCA] hover:bg-[#08ABCA] xl:w-43 h-13"
            >
              <p className="max-sm:text-xl xl:hidden">+</p>
              <p className="max-sm:hidden">New Permissions</p>
            </Button>
          </div>
        </div>

        <div className="border-2 border-gray-200 bg-white rounded-2xl mt-3 max-sm:p-1 xl:p-10">
          <Table className="table">
            <TableHeader>
              <th className="border-r-2 border-gray-200">No</th>
              <th className="border-r-2 border-gray-200">Roles</th>
              <th className="border-r-2 border-gray-200">Permissions</th>
              <th>Actions</th>
            </TableHeader>
            {roles?.items.map((role: Role, index: number) => (
              <TableBody>
                <th className="w-1 text-center">{index}</th>
                <th>{role.name}</th>
                <th>
                  <div className="flex flex-wrap gap-1">
                    {permissionList?.items.map((permis) => (
                      <p className="bg-blue-500 p-1 rounded text-white">
                        {permis != null ? (
                          <>
                            {permis.name}
                            <p>abc</p>
                          </>
                        ) : (
                          <>
                            <p>kosong</p>
                          </>
                        )}
                      </p>
                    ))}
                  </div>
                </th>
                <th className="w-10">
                  <div className="flex flex-wrap w-fit text-xl gap-5">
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
              <div
                className="flex items-center justify-between"
                style={{ gap: screenWidth * 0.03 }}
              >
                <div className="select rounded-md bg-[#08ABCA] w-40 h-12 flex px-3">
                  <LuFilter className="h-13 mr-1 text-white text-2xl" />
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
                        <div className="flex gap-2.5 items-center">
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
                            <div className="flex flex-wrap">
                              {abc.subPageAccess.map((spa) => (
                                <Checklist
                                  placeholder={spa.name}
                                  className="my-2"
                                  // checked={}
                                />
                              ))}
                            </div>
                            <p>Data Access</p>
                            <div className="flex flex-wrap">
                              {abc.dataAccess.map((da) => (
                                <Checklist
                                  placeholder={da.name}
                                  className="my-2"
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
