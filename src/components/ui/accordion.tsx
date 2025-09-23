import { ReactNode } from 'react';

interface AccordionProps {
  children: ReactNode;
}

export const AccordionGroup: React.FC<AccordionProps> = ({ children }) => {
  return <div>{children}</div>;
};

export const Accordion: React.FC<AccordionProps> = ({ children }) => {
  return (
    <div className="collapse collapse-arrow bg-base-100 border border-base-300 my-1">
      <input type="radio" name="my-accordion-2" />
      {children}
    </div>
  );
};

export const AccordionHeader: React.FC<AccordionProps> = ({ children }) => {
  return (
    <div className="collapse-title font-semibold flex gap-2.5 items-center">
      {children}
    </div>
  );
};

export const AccordionBody: React.FC<AccordionProps> = ({ children }) => {
  return (
    <div className="collapse-content text-sm flex flex-wrap items-center">
      {children}
    </div>
  );
};

// import { Checklist } from './checklist';

// interface AccordionProps {}

// export const Accordion: React.FC<AccordionProps> = ({}) => {
//   return (
//     <div>
//       <div className="flex bg-base-100 border border-base-300 collapse">
//         <div className="collapse mb-1 collapse-arrow">
//           <input type="radio" name="my-accordion-1" className="w-fit" />
//           <div className="collapse-title font-semibold text-[#0F5B72] flex gap-3">
//             <p>Dashboard Page</p>
//             <input type="checkbox" className="toggle toggle-accent z-2" />
//           </div>

//           <div className="collapse-content text-sm">
//             <div>
//               <div className="flex mb-5 gap-5">
//                 <p className="text-base font-medium text-[#0F718F]">
//                   Sub-Page Access
//                 </p>
//               </div>
//               <div className="flex flex-wrap gap-6">
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//               </div>

//               <div className="flex my-5 gap-5">
//                 <p className="text-base font-medium text-[#0F718F]">
//                   Data Access
//                 </p>
//               </div>
//               <div className="flex flex-wrap gap-6">
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="flex bg-base-100 border border-base-300 collapse">
//         <div className="collapse mb-1 collapse-arrow">
//           <input type="radio" name="my-accordion-1" className="w-fit" />
//           <div className="collapse-title font-semibold text-[#0F5B72] flex gap-3">
//             <p>Dashboard Page</p>
//             <input type="checkbox" className="toggle toggle-accent z-2" />
//           </div>

//           <div className="collapse-content text-sm">
//             <div>
//               <div className="flex mb-5 gap-5">
//                 <p className="text-base font-medium text-[#0F718F]">
//                   Sub-Page Access
//                 </p>
//               </div>
//               <div className="flex flex-wrap gap-6">
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//               </div>

//               <div className="flex my-5 gap-5">
//                 <p className="text-base font-medium text-[#0F718F]">
//                   Data Access
//                 </p>
//               </div>
//               <div className="flex flex-wrap gap-6">
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="flex bg-base-100 border border-base-300 collapse">
//         <div className="collapse mb-1 collapse-arrow">
//           <input type="radio" name="my-accordion-1" className="w-fit" />
//           <div className="collapse-title font-semibold text-[#0F5B72] flex gap-3">
//             <p>Dashboard Page</p>
//             <input type="checkbox" className="toggle toggle-accent z-2" />
//           </div>

//           <div className="collapse-content text-sm">
//             <div>
//               <div className="flex mb-5 gap-5">
//                 <p className="text-base font-medium text-[#0F718F]">
//                   Sub-Page Access
//                 </p>
//               </div>
//               <div className="flex flex-wrap gap-6">
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//               </div>

//               <div className="flex my-5 gap-5">
//                 <p className="text-base font-medium text-[#0F718F]">
//                   Data Access
//                 </p>
//               </div>
//               <div className="flex flex-wrap gap-6">
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//                 <Checklist placeholder="Checklist" />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
