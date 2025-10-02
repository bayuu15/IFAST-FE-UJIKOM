// Import React
import { useEffect, useState } from 'react';

// Import Store
import rolesStore from '../store/roles.store';
import { PermissionStore } from '@/store/permission.store';
import rolePermissionStore from '@/store/rolePermission.store';

// Import Api
import { Role, RolePermission } from '@/restApi/utils/user';

// Local Api
import { permisssionList } from '@/store/dummyPermission.store';

// Import Components
import { Button } from '@/components/ui/button';
import Input from '@/components/ui/InputField';
import Select from '@/components/ui/Select';
import { Table, TableBody, TableHeader } from '@/components/ui/table';
import Modal, { closeModal, openModal } from '@/components/ui/Modal';
import Pagination from '@/components/ui/Pagination';
import { Checklist } from '@/components/ui/checklist';
import {
  Accordion,
  AccordionBody,
  AccordionGroup,
  AccordionHeader,
} from '@/components/ui/accordion';

// Import Icons
import { LuFilter } from 'react-icons/lu';
import { RiDeleteBin6Fill } from 'react-icons/ri';
import { FaSearchPlus } from 'react-icons/fa';
import { FaPen } from 'react-icons/fa';
import { RiCloseLargeFill } from 'react-icons/ri';
import { IoMdSearch } from 'react-icons/io';
import { MdOutlineAdd } from 'react-icons/md';

const Permission = () => {
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [search, setSearch] = useState<string>('');
  const [filter, setFilter] = useState<string>('');
  const { permissionList, getAllPermission } = PermissionStore();
  const { getAllRoles, roles } = rolesStore();
  const { getAllRolePermission, rolePermission, deleteRolePermission } =
    rolePermissionStore();
  const handleNewPermission = async () => {
    openModal('new-permission');
  };
  const type =
    roles?.items.map((role) => ({
      label: role.code,
      value: role.code,
    })) ?? [];

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };
  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
  };

  useEffect(() => {
    const payload: string = `limit=${itemsPerPage}&page=${currentPage}&search=name:${filter}${search}`;
    getAllRolePermission(payload);
    getAllPermission(payload);
    getAllRoles();
  }, [itemsPerPage, currentPage, search, filter]);

  return (
    <div className="flex flex-col w-full gap-3 p-3">
      <div className="flex flex-col w-full h-full">
        <h1 className="text-2xl font-bold">Permissions</h1>
        <p className="text-sm">View and manage your Permissions</p>
      </div>

      <div className="flex flex-row w-full h-full justify-between max-sm:flex-wrap-reverse gap-3 bg-neutral shadow p-3">
        <div className="select rounded-md bg-[#08ABCA] w-50 h-13.5 flex">
          <LuFilter className="h-12 mr-1 text-white text-2xl" />
          <Select
            data={type}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="All Roles"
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
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button
            variant={'default'}
            onClick={handleNewPermission}
            className="btn bg-[#08ABCA] hover:bg-[#08ABCA] max-sm:w-13.5 xl:w-43 h-13.5"
          >
            <MdOutlineAdd className="xl:hidden" />
            <p className="max-sm:hidden">New Permissions</p>
          </Button>
        </div>
      </div>

      <div className="flex flex-col w-full h-full bg-neutral shadow">
        <Table className="table w-full">
          <TableHeader>
            <th className="border-r-2 border-gray-200">No</th>
            <th className="border-r-2 border-gray-200">Roles</th>
            <th className="border-r-2 border-gray-200">Permissions</th>
            <th>
              <p className="max-sm:hidden">Actions</p>
            </th>
          </TableHeader>
          {rolePermission?.items === null ? (
            <>
              <p>None</p>
            </>
          ) : (
            <>
              {rolePermission?.items.map(
                (role: RolePermission, index: number) => (
                  <TableBody className="max-sm:border-b-2 max-sm:border-base-300/50">
                    <th className="w-[1px] text-center">{index + 1}</th>
                    <th>{role.name}</th>
                    <th>
                      <div className="flex flex-wrap gap-1">
                        {role.permission.map((a) => (
                          <p className="bg-blue-500 p-1 rounded text-white">
                            {a.permissions.name}
                          </p>
                        ))}
                      </div>
                    </th>
                    <th className="w-15 max-sm:w-50">
                      <div className="flex max-sm:flex-col w-fit m-3 gap-6 text-xl">
                        <RiDeleteBin6Fill
                          className="text-[#D22424] w-fit"
                          onClick={() => deleteRolePermission(role.id)}
                        />
                        <FaSearchPlus className="text-[#0F718F] w-fit" />
                        <FaPen className="text-[#0F718F] w-fit" />
                      </div>
                    </th>
                  </TableBody>
                )
              )}
            </>
          )}
        </Table>
        <div className="flex justify-end m-5">
          <Pagination
            totalItems={roles?.total_items ?? 0}
            itemsPerPage={itemsPerPage}
            currentPage={currentPage}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
          />
        </div>
      </div>

      <div>
        <Modal id="new-permission">
          <div className="w-full h-full flex flex-col gap-2.5">
            <div className="flex justify-end">
              <RiCloseLargeFill onClick={() => closeModal('new-permission')} />
            </div>
            <div className="flex items-center justify-between">
              <div className="select rounded-md bg-[#08ABCA] w-40 max-sm:w-36 h-13 flex px-3">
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
              {permisssionList.data.items.map((permis) => (
                <Accordion>
                  <AccordionHeader>
                    <div className="flex flex-row gap-2.5 items-center">
                      <h1 className="max-sm:text-2xl">{permis.label}</h1>
                      <input
                        type="checkbox"
                        className="toggle toggle-accent z-2"
                      />
                      <p className="font-normal max-sm:hidden">Check All</p>
                    </div>
                  </AccordionHeader>
                  <AccordionBody>
                    <div className="flex flex-col gap-5">
                      <div className="flex flex-col">
                        <h2 className="max-sm:text-xl font-medium">
                          Sub-Page Access
                        </h2>
                        <div className="flex flex-wrap ">
                          {permis.subPage?.map((subPage) => (
                            <>
                              <Checklist
                                placeholder={subPage.label}
                                checked={subPage.Read}
                                className="m-2"
                              />
                            </>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <h2 className="max-sm:text-xl font-medium">
                          Data Access
                        </h2>
                        <div className="flex flex-wrap">
                          {permis.subPage?.map((subPage) => (
                            <div className="flex flex-col m-2">
                              <h3 className="max-sm:text-lg">
                                {subPage.label}
                              </h3>
                              <div className="flex flex-wrap">
                                <Checklist
                                  placeholder="Create"
                                  checked={subPage.Create}
                                  className="m-2"
                                />
                                <Checklist
                                  placeholder="Update"
                                  checked={subPage.Update}
                                  className="m-2"
                                />
                                <Checklist
                                  placeholder="Delete"
                                  checked={subPage.Delete}
                                  className="m-2"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </AccordionBody>
                </Accordion>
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
  );
};

export default Permission;
