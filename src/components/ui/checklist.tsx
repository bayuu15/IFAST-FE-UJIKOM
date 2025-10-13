import clsx from 'clsx';

interface checklistProps {
  checked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  placeholder: string;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLInputElement>;
}

export const Checklist: React.FC<checklistProps> = ({
  checked,
  onChange,
  className,
  placeholder,
  onClick,
}) => {
  return (
    <label className="flex items-center w-fit mx-2">
      <input
        type="checkbox"
        className={clsx(`peer checkbox checkbox-accent`, className)}
        defaultChecked={false}
        checked={checked}
        onChange={onChange}
        onClick={onClick}
      />
      <p className="mx-2 rounded-lg peer-checked:bg-cyan-100 peer-checked:font-semibold select-none max-sm:text-base">
        {placeholder}
      </p>
    </label>
  );
};
