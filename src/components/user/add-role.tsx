import { useEffect, useState } from 'react';
import Modal, { closeModal, openModal } from '../ui/Modal';
import { Role } from '@/restApi/utils/user';
import userStore from '@/store/user.store';
import rolesStore from '@/store/roles.store';
import { BsPersonAdd } from 'react-icons/bs';

const addRoles: React.FC<{ roleItem: Role[]; id: string; index: number }> = ({
  roleItem,
  id,
  index,
}) => {
  const { addRoleUser, allUser } = userStore();
  const { getAllRoles, roles } = rolesStore();
  const [triger, setTriger] = useState<boolean>(false);
  const [idUser, setIdUser] = useState<string>('');
  const [selectedRoles, setSelectedRoles] = useState<Role[]>([]);

  const addRole = async () => {
    const data = {
      roles: selectedRoles.map((item) => item.id),
    };
    closeModal(`add-role ${index}`);
    await addRoleUser(idUser, data);
    setTriger(!triger);
    setSelectedRoles([]);
  };

  const getRoles = async (roleItem: Role[], id: string, index: number) => {
    await getAllRoles();
    openModal(`add-role ${index}`);
    setIdUser(id);
    setSelectedRoles((prevSelectedRoles) => [
      ...prevSelectedRoles,
      ...roleItem,
    ]);
  };

  useEffect(() => {
    const payload = '';
    allUser(payload);
  }, [triger]);

  return (
    <>
      <button
        className="btn btn-sm btn-ghost tooltip tooltip-info"
        data-tip="add roles"
        onClick={() => {
          getRoles(roleItem, id, index);
        }}
      >
        <BsPersonAdd />
      </button>
      <Modal id={`add-role ${index}`} width="w-11/12 max-w-5xl">
        <h3 className="font-bold text-lg">Role</h3>
        <div className="overflow-x-auto w-full mt-3">
          <table className="table table-auto table-zebra sm:table-fixed w-full">
            <thead>
              <tr>
                <th className="w-12">
                  <input
                    type="checkbox"
                    className="checkbox checkbox-accent"
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedRoles(roles?.items ?? []);
                      } else {
                        setSelectedRoles([]);
                      }
                    }}
                  />
                </th>
                <th>Code</th>
                <th>Role</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {roles?.items.map((item: Role, index: number) => (
                <tr key={index}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedRoles.some(
                        (role) => role.id === item.id
                      )}
                      className="checkbox checkbox-accent"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedRoles([...selectedRoles, item]);
                        } else {
                          setSelectedRoles(
                            selectedRoles.filter((role) => role.id !== item.id)
                          );
                        }
                      }}
                    />
                  </td>
                  <td>{item.code}</td>
                  <td>{item.name}</td>
                  <td>{item.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="w-full flex justify-end gap-3 mt-5">
          <button
            className="btn btn-outline btn-sm"
            onClick={() => {
              closeModal(`add-role ${index}`), setSelectedRoles([]);
            }}
          >
            Close
          </button>
          <button
            className="btn btn-primary text-white btn-sm"
            onClick={addRole}
          >
            Submit
          </button>
        </div>
      </Modal>
    </>
  );
};

export default addRoles;
