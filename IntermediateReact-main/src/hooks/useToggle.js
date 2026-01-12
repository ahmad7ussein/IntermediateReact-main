import { useState } from "react";

export default function useToggle(initial = false) {
  const [value, setValue] = useState(Boolean(initial));
  const toggle = () => setValue(v => !v);
  const setOn = () => setValue(true);
  const setOff = () => setValue(false);
  return [value, toggle, setOn, setOff];
}
