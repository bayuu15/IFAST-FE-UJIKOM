import { FilterIcon } from 'lucide-react';
import { CloseIcon } from './ui/Icon';
import { useState } from 'react';
import { Accordion } from './ui/accordion';

export const Modal = () => {
  const [make, setMake] = useState(false);

  const useButton = () => {
    setMake(!make);
  };
  const [isCheckedAll, setIsCheckedAll] = useState(false);
  const [isSubCheckedAll, setIsSubCheckedAll] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  const checkAllHandler = () => {
    setIsCheckedAll(!isCheckedAll);
  };
  const checkAllSubHandler = () => {
    setIsSubCheckedAll(!isSubCheckedAll);
  };
  const checkHandler = () => {
    setIsChecked(!isChecked);
  };

  return (
    <>
      <button
        className="btn m-1 bg-[#08ABCA] text-white p-6 rounded-lg"
        onClick={useButton}
      >
        New Permission
      </button>
      {make === true ? (
        <>
          <div className="absolute top-0 left-0 bottom-0 right-0 bg-black/10 flex justify-center items-center">
            <div className="bg-white w-252 h-fit max-h-200 overflow-y-auto py-2.5 px-8 rounded-2xl flex flex-col gap-3.5">
              <div className="flex justify-end items-end">
                <button className="m-3" onClick={() => setMake(false)}>
                  <CloseIcon />
                </button>
              </div>

              <div className="flex justify-between">
                <div>
                  <details className="dropdown w-113 h-14">
                    <summary className="btn m-1 bg-[#08ABCA] text-white p-6 rounded-lg">
                      <FilterIcon />
                      <p>All Roles</p>
                    </summary>
                    <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                      <li>
                        <a>Item 1</a>
                      </li>
                      <li>
                        <a>Item 2</a>
                      </li>
                    </ul>
                  </details>
                </div>

                <label className="flex justify-between gap-2.5">
                  <input
                    type="checkbox"
                    className="toggle toggle-info"
                    onChange={checkAllHandler}
                  />
                  Check All Main
                </label>
              </div>

              <Accordion
                checked={isCheckedAll || isSubCheckedAll || isChecked}
                onChange={checkAllSubHandler}
                onChange1={checkHandler}
              >
                abc
              </Accordion>

              <div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="btn bg-[#08ABCA] text-white p-6 rounded-md my-5"
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <></>
      )}
    </>
  );
};
