import { ReactNode } from 'react';

interface AccordionProps {
  children: ReactNode;
}

export const AccordionGroup: React.FC<AccordionProps> = ({ children }) => {
  return <div>{children}</div>;
};

export const Accordion: React.FC<AccordionProps> = ({ children }) => {
  return (
    <div className="collapse collapse-arrow bg-base-100 border border-base-300 my-1 ">
      <input type="radio" name="my-accordion-2" />
      {children}
    </div>
  );
};

export const AccordionHeader: React.FC<AccordionProps> = ({ children }) => {
  return (
    <div className="collapse-title font-semibold flex gap-2.5 items-center ">
      {children}
    </div>
  );
};

export const AccordionBody: React.FC<AccordionProps> = ({ children }) => {
  return (
    <div className="collapse-content text-sm flex flex-wrap items-center w-full">
      {children}
    </div>
  );
};
