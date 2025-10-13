interface checklistProps {
  checked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  placeholder: string;
  onClick?: React.MouseEventHandler<HTMLInputElement>;
}

export const Checklist: React.FC<checklistProps> = ({
  checked,
  onChange,
  placeholder,
  onClick,
}) => {
  return (
    <label className="flex items-center gap-1 w-fit">
      <input
        type="checkbox"
        className="peer checkbox checkbox-accent"
        defaultChecked={false}
        checked={checked}
        onChange={onChange}
        onClick={onClick}
      />
      <p className="py-1 px-3 rounded-lg peer-checked:bg-cyan-100 peer-checked:font-semibold select-none">
        {placeholder}
      </p>
    </label>
  );
};
