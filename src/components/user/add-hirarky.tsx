import { useEffect, useState } from 'react';
import Modal, { closeModal, openModal } from '../ui/Modal';
import { Hirarky, HirarkyLevel } from '@/restApi/utils/user';
import HirarkyStore from '@/store/hirarky.store';
import userStore from '@/store/user.store';
import { VscTypeHierarchySub } from 'react-icons/vsc';

const addHierarchy: React.FC<{
  hirarkyItem: Hirarky;
  id: string;
  index: number;
}> = ({ hirarkyItem, id, index }) => {
  const [idUser, setIdUser] = useState<string>('');
  const [triger, setTriger] = useState<boolean>(false);
  const { hirarkyList, getAllHirarky } = HirarkyStore();
  const { addHirarkyUser, allUser } = userStore();
  const addHirarky = async () => {
    const data = {
      hirarkyId: selectedHirarky?.id,
    };
    closeModal(`add-hirarky ${index}`);
    await addHirarkyUser(idUser, data);
    setTriger(!triger);
  };

  const getHirarky = async (hirarky: Hirarky, id: string, index: number) => {
    await getAllHirarky();
    openModal(`add-hirarky ${index}`);
    setIdUser(id);
    setSelectedHirarky(hirarky);
  };

  const [selectedHirarky, setSelectedHirarky] = useState<Hirarky>();

  useEffect(() => {
    const payload = '';
    allUser(payload);
  }, [triger]);

  return (
    <>
      <button
        className="btn btn-sm btn-ghost tooltip tooltip-accent"
        data-tip="Hierarchy"
        onClick={() => getHirarky(hirarkyItem, id, index)}
      >
        <VscTypeHierarchySub />
      </button>
      <Modal id={`add-hirarky ${index}`} width="w-11/12 max-w-5xl">
        <h3 className="font-bold text-lg">Hierarchy</h3>
        <div className="overflow-x-auto w-full mt-3">
          <table className="table table-auto table-zebra sm:table-fixed w-full">
            <thead>
              <tr>
                <th className="w-12"></th>
                <th>Name</th>
                <th>Level</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {hirarkyList?.items.map((item: Hirarky, index: number) => (
                <tr key={index}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedHirarky?.id === item.id}
                      className="checkbox checkbox-accent"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedHirarky(item);
                        }
                      }}
                    />
                  </td>
                  <td>{item.name}</td>
                  <td className="flex flex-col">
                    {item.levels.map((item: HirarkyLevel, i: number) => (
                      <span key={i}>
                        level {item.sequence} - {item.requiredRole} (
                        {item.approver.fullName})
                      </span>
                    ))}
                  </td>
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
              closeModal(`add-hirarky ${index}`), setSelectedHirarky(undefined);
            }}
          >
            Close
          </button>
          <button
            className="btn btn-primary text-white btn-sm"
            onClick={addHirarky}
          >
            Submit
          </button>
        </div>
      </Modal>
    </>
  );
};

export default addHierarchy;
