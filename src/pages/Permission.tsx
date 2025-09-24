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

// array data
const Permission = () => {
  const DummyPermission = [
    {
      isCheckedAll: false,
      type: [
        { label: 'Admin', value: 'admin' },
        { label: 'Direktor', value: 'direktor' },
        { label: 'Manager', value: 'mannager' },
      ],
      abc: [
        {
          idDashboard: 1,
          isSubCheckAll: false,
          content: [
            {
              subPageAccess: [
                {
                  id: 1,
                  name: 'Halaman 1',
                  isClicked: false,
                },
                {
                  id: 2,
                  name: 'Halaman 2',
                  isClicked: false,
                },
                {
                  id: 3,
                  name: 'Halaman 3',
                  isClicked: false,
                },
              ],
              dataAccess: [
                {
                  id: 1,
                  name: 'Keuangan 1',
                  isClicked: false,
                },
                {
                  id: 2,
                  name: 'Keuangan 2',
                  isClicked: false,
                },
                {
                  id: 3,
                  name: 'Keuangan 3',
                  isClicked: false,
                },
              ],
            },
          ],
        },
        {
          idDashboard: 2,
          isSubCheckAll: false,
          content: [
            {
              subPageAccess: [
                {
                  id: 1,
                  name: 'Halaman 1',
                  isClicked: false,
                },
                {
                  id: 2,
                  name: 'Halaman 2',
                  isClicked: false,
                },
                {
                  id: 3,
                  name: 'Halaman 3',
                  isClicked: false,
                },
              ],
              dataAccess: [
                {
                  id: 1,
                  name: 'Keuangan 1',
                  isClicked: false,
                },
                {
                  id: 2,
                  name: 'Keuangan 2',
                  isClicked: false,
                },
                {
                  id: 3,
                  name: 'Keuangan 3',
                  isClicked: false,
                },
              ],
            },
          ],
        },
        {
          idDashboard: 3,
          isSubCheckAll: false,
          content: [
            {
              subPageAccess: [
                {
                  id: 1,
                  name: 'Halaman 1',
                  isClicked: false,
                },
                {
                  id: 2,
                  name: 'Halaman 2',
                  isClicked: false,
                },
                {
                  id: 3,
                  name: 'Halaman 3',
                  isClicked: false,
                },
              ],
              dataAccess: [
                {
                  id: 1,
                  name: 'Keuangan 1',
                  isClicked: false,
                },
                {
                  id: 2,
                  name: 'Keuangan 2',
                  isClicked: false,
                },
                {
                  id: 3,
                  name: 'Keuangan 3',
                  isClicked: false,
                },
              ],
            },
          ],
        },
      ],
    },
  ];

  const tabel = [
    {
      no: 1,
      roles: 'Admin',
      permission: ['Data Satu', 'Page 1'],
    },
    {
      no: 2,
      roles: 'Direktor',
      permission: ['Data Dua', 'Page 2'],
    },
    {
      no: 3,
      roles: 'Manager',
      permission: ['Data Tiag', 'Page 3'],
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
            {DummyPermission.map((a) => (
              <div className="select rounded-md bg-[#08ABCA] w-50 h-13.5 flex px-3">
                <LuFilter className="h-13.5 mr-1 text-white text-2xl" />
                <Select
                  data={a.type}
                  placeholder="All Roles"
                  className="p-5 text-white"
                />
              </div>
            ))}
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
              <th className="border-r-2 border-gray-200">Actions</th>
            </TableHeader>
            {tabel.map((table) => (
              <TableBody>
                <th>{table.no}</th>
                <th>{table.roles}</th>
                <th>{table.permission}</th>
                <th>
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
              <AccordionGroup>
                {DummyPermission.map((permission) => (
                  <>
                    <div className="flex items-center justify-between mb-5">
                      <div className="select rounded-md bg-[#08ABCA] w-40 h-13.5 flex px-3">
                        <LuFilter className="h-13.5 mr-1 text-white text-2xl" />
                        <Select
                          data={permission.type}
                          placeholder="All Roles"
                          className="p-5 text-white"
                        />
                      </div>
                      <div className="flex gap-2.5">
                        <p className="w-20">Check All</p>
                        <input
                          type="checkbox"
                          className="toggle toggle-accent"
                          checked={permission.isCheckedAll}
                        />
                      </div>
                    </div>
                    {permission.abc.map((dashboard) => (
                      <Accordion key={dashboard.idDashboard}>
                        <AccordionHeader>
                          <p>Dashboard Page</p>
                          <div className="flex gap-2.5">
                            <input
                              type="checkbox"
                              className="toggle toggle-accent z-1"
                              checked={dashboard.isSubCheckAll}
                            />
                            <p className="font-normal">Check All</p>
                          </div>
                        </AccordionHeader>
                        <AccordionBody>
                          {dashboard.content.map((type) => (
                            <div className="flex flex-col gap-5">
                              <p>Sub-Page Access</p>
                              <div className="flex">
                                {type.subPageAccess.map((spa) => (
                                  <>
                                    <Checklist
                                      key={spa.id}
                                      placeholder={spa.name}
                                      checked={spa.isClicked}
                                    />
                                  </>
                                ))}
                              </div>
                              <p>Data Access</p>
                              <div className="flex">
                                {type.dataAccess.map((da) => (
                                  <>
                                    <Checklist
                                      key={da.id}
                                      placeholder={da.name}
                                      checked={da.isClicked}
                                    />
                                  </>
                                ))}
                              </div>
                            </div>
                          ))}
                        </AccordionBody>
                      </Accordion>
                    ))}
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
