import { useId } from "react";

type FieldProps = {
  label: string;
  children: (id: string) => React.ReactNode
}

export default function Field({label, children}: FieldProps) {
  const id = useId();
  return (
    <p className="input">
      <label htmlFor={id}>{label}</label>
      {children(id)}
    </p>
  );
};
