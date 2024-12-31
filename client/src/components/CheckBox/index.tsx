import "./styles.scss";

interface CheckBoxTypes {
  checked: boolean;
  onSelect: (checked: boolean) => void;
}

export default function CheckBox({ checked, onSelect }: CheckBoxTypes) {
  return (
    <div className="custom-checkbox">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onSelect(e.currentTarget.checked)}
      />
    </div>
  );
}
