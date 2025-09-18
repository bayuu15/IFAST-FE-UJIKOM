import { ReactNode } from 'react';

interface AccordionProps {
  children: ReactNode;
  checked: boolean;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  onChange1: React.ChangeEventHandler<HTMLInputElement>;
}

export const Accordion: React.FC<AccordionProps> = ({
  checked,
  onChange,
  onChange1,
}) => {
  return (
    <div className="flex bg-base-100 border border-base-300 collapse">
      <div className="collapse mb-1  collapse-arrow">
        <input type="checkbox" name="my-accordion-1" className="w-fit" />
        <div className="collapse-title font-semibold text-[#0F5B72] flex gap-3">
          <p>Dashboard Page</p>
          <input
            type="checkbox"
            className="toggle toggle-accent z-2"
            onChange={onChange}
          />
        </div>

        <div className="collapse-content text-sm">
          <div>
            <div className="flex mb-5 gap-5">
              <p className="text-base font-medium text-[#0F718F]">
                Sub-Page Access
              </p>
            </div>
            <div className="flex flex-wrap gap-5">
              <label className="flex items-center gap-1 w-fit">
                <input
                  type="checkbox"
                  className="peer checkbox checkbox-accent"
                  defaultChecked={false}
                  checked={checked}
                  onChange={onChange1}
                />
                <p className="py-1 px-3 rounded-lg peer-checked:bg-cyan-100 peer-checked:font-semibold select-none">
                  Checklist
                </p>
              </label>
            </div>

            <div className="flex my-5 gap-5">
              <p className="text-base font-medium text-[#0F718F]">
                Data Access
              </p>
            </div>
            <div className="flex flex-wrap gap-5">
              <label className="flex items-center gap-1 w-fit">
                <input
                  type="checkbox"
                  className="peer checkbox checkbox-accent"
                  checked={checked}
                  onChange={onChange1}
                />
                <p className="py-1 px-3 rounded-lg peer-checked:bg-cyan-100 peer-checked:font-semibold select-none">
                  Checklist
                </p>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
