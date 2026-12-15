type State<T> = (state: React.SetStateAction<T>) => void;

export function handleChange<T>(set: State<T>) {
  return (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    set(prev => ({
      ...prev,
      [name]: value
    }))
  }
}
