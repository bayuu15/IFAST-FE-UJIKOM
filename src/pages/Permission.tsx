// Import Icons
import { LuFilter } from 'react-icons/lu';
import { RiDeleteBin6Fill } from 'react-icons/ri';
import { FaSearchPlus } from 'react-icons/fa';
import { FaPen } from 'react-icons/fa';
import { RiCloseLargeFill } from 'react-icons/ri';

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
        { label: 'F3', value: 'F3' },
        { label: 'F4', value: 'F4' },
        { label: 'F5', value: 'F5' },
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
      roles: 'admin',
      permission: ['mengelola semua data', 'menguasai kerajaan'],
    },
    {
      no: 2,
      roles: 'manager',
      permission: ['mengelola sebagian data', 'penasihat kerajaan'],
    },
    {
      no: 3,
      roles: 'member',
      permission: ['mengelola beberapa data', 'demo'],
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
              <Select data={a.type} placeholder="All Roles" />
            ))}
          </div>
          <div className="flex">
            <Input type="search" />
            <Button variant={'default'} onClick={handleNewPermission}>
              New Permissions
            </Button>
          </div>
        </div>

        <div>
          <Table>
            <TableHeader>
              <th>No</th>
              <th>Roles</th>
              <th>Permissions</th>
              <th>Actions</th>
            </TableHeader>
            {tabel.map((table) => (
              <TableBody>
                <th>{table.no}</th>
                <th>{table.roles}</th>
                <th>{table.permission}</th>
                <th>
                  <div className="flex justify-center">
                    <RiDeleteBin6Fill />
                    <FaSearchPlus />
                    <FaPen />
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
                    <div className="flex items-center">
                      <Select
                        data={permission.type}
                        placeholder="Role List"
                        className="w-fit"
                      />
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
                <Button>Submit</Button>
              </div>
            </div>
          </Modal>
        </div>
      </div>
    </>
  );
};

export default Permission;

// import { NewPermission } from '@/components/CreatePermission';
// import { FilterIcon } from '@/components/ui/Icon';
// import { SearchIcon } from 'lucide-react';

// const Permission = () => {
//   return (
//     <div className=" flex flex-col justify-around p-3 gap-2.5">
//       <div>
//         <h1 className="text-2xl font-bold text-cyan-900">Permissions</h1>
//         <p className="text-sm font-normal">View and manage your Permissions</p>
//       </div>

//       <div className="flex justify-between">
//         <div className="flex gap-2">
//           <details className="dropdown w-113 h-14">
//             <summary className="btn m-1 bg-[#08ABCA] text-white p-6 rounded-lg">
//               <FilterIcon />
//               <p>All Roles</p>
//             </summary>
//             <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
//               <li>
//                 <a>Item 1</a>
//               </li>
//               <li>
//                 <a>Item 2</a>
//               </li>
//             </ul>
//           </details>
//         </div>

//         <div className="flex gap-[10px]">
//           <label className="input w-113 h-14">
//             <SearchIcon />
//             <input type="search" required placeholder="Search" />
//           </label>
//           <NewPermission />
//         </div>
//       </div>

//       <div className="bg-white shadow-lg rounded-xl">
//         <table className="w-full text-center">
//           <thead className="h-[52px]">
//             <th>No</th>
//             <th>Roles</th>
//             <th>Permissions</th>
//             <th>Actions</th>
//           </thead>
//           <tbody className="h-[123px] w-full">
//             <th>1</th>
//             <td>FE DEV</td>
//             <td>
//               <a className="bg-blue-200 p-1 rounded mx-1">Permission 1</a>
//               <a className="bg-blue-200 p-1 rounded mx-1">Permission 2</a>
//               <a className="bg-blue-200 p-1 rounded mx-1">Permission 3</a>
//             </td>
//             <td>
//               <button className="btn btn-square rounded bg-transparent mx-1">
//                 <svg
//                   width="24"
//                   height="25"
//                   viewBox="0 0 24 25"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     d="M7 21.5C6.45 21.5 5.97917 21.3042 5.5875 20.9125C5.19583 20.5208 5 20.05 5 19.5V6.5H4V4.5H9V3.5H15V4.5H20V6.5H19V19.5C19 20.05 18.8042 20.5208 18.4125 20.9125C18.0208 21.3042 17.55 21.5 17 21.5H7ZM9 17.5H11V8.5H9V17.5ZM13 17.5H15V8.5H13V17.5Z"
//                     fill="#D22424"
//                   />
//                 </svg>
//               </button>

//               <button className="btn btn-square rounded bg-transparent mx-1">
//                 <svg
//                   width="20"
//                   height="21"
//                   viewBox="0 0 20 21"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     d="M5 8.5H8M8 8.5H11M8 8.5V5.5M8 8.5V11.5M13 13.5L19 19.5M8 15.5C4.13401 15.5 1 12.366 1 8.5C1 4.63401 4.13401 1.5 8 1.5C11.866 1.5 15 4.63401 15 8.5C15 12.366 11.866 15.5 8 15.5Z"
//                     stroke="#0F718F"
//                     stroke-width="2"
//                     stroke-linecap="round"
//                     stroke-linejoin="round"
//                   />
//                 </svg>
//               </button>

//               <button className="btn btn-square rounded bg-transparent mx-1">
//                 <svg
//                   width="18"
//                   height="19"
//                   viewBox="0 0 18 19"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     d="M1 13.5001V17.5001L5 17.5001L15.8686 6.63146L15.8695 6.63061C16.265 6.23516 16.4628 6.03736 16.5369 5.8092C16.6021 5.60835 16.6022 5.39201 16.5369 5.19117C16.4627 4.96284 16.2646 4.76474 15.8686 4.36872L14.1288 2.62892C13.7345 2.2346 13.5369 2.03704 13.3091 1.96301C13.1082 1.89775 12.8919 1.89775 12.691 1.96301C12.463 2.03709 12.2652 2.23488 11.8704 2.62976L11.8686 2.63146L1 13.5001Z"
//                     stroke="#0F718F"
//                     stroke-width="2"
//                     stroke-linecap="round"
//                     stroke-linejoin="round"
//                   />
//                 </svg>
//               </button>
//             </td>
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Permission;
