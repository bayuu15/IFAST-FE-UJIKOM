import { Dropdown, DropdownItem } from "flowbite-react";

const Permission = () => {
  return (
    <div className=' flex flex-col justify-around px-3 gap-2.5'>
      <div>
        <h1 className='text-2xl font-bold text-cyan-950'>Permissions</h1>
        <p className='text-black font-normal '>View and manage your Permissions</p>
      </div>

      <div className='flex justify-between'>
        <div className='flex gap-2'>
          <Dropdown label="" dismissOnClick={false} renderTrigger={() => <span className="border bg-[#08ABCA] text-white p-4 rounded-2xl w-50">All Roles</span>}>
            <DropdownItem>Dashboard</DropdownItem>
            <DropdownItem>Settings</DropdownItem>
            <DropdownItem>Earnings</DropdownItem>
            <DropdownItem>Sign out</DropdownItem>
          </Dropdown>

          <Dropdown label="" dismissOnClick={false} renderTrigger={() => <span className="border bg-[#08ABCA] text-white p-4 rounded-2xl w-50">All Divisions</span>}>
            <DropdownItem>Dashboard</DropdownItem>
            <DropdownItem>Settings</DropdownItem>
            <DropdownItem>Earnings</DropdownItem>
            <DropdownItem>Sign out</DropdownItem>
          </Dropdown>
        </div>

        <div className='flex gap-[10px]'>
          <input type="search" className='w-[451px] h-[54px] px-3 bg-white rounded-[10px]' placeholder='Search'/>
          <button className='bg-[#08ABCA] text-white p-2.5 w-[173px] h-[54px] rounded-[10px]'>
            New Permissions
          </button>
        </div>

      </div>

      <div className='bg-white shadow-lg rounded-[20px]'>
        <table className='w-full text-center'>
          <thead className='h-[52px]'>
            <th>ID</th>
            <th>Roles</th>
            <th>Divisions</th>
            <th>Permissions</th>
            <th>Actions</th>
          </thead>
          <tbody className='h-[123px] w-full'>
            <th>01256</th>
            <td>FE DEV</td>
            <td>Developers</td>
            <td>Permissions</td>
            <td>
              <button className='w-6 h-6 border-1 '>
              
              </button>

              <button className='w-6 h-6 border-1'>
              
              </button>

              <button className='w-6 h-6 border-1'>
              
              </button>
            </td>
          </tbody>
        </table>
      </div>

    </div>
  )
}

export default Permission