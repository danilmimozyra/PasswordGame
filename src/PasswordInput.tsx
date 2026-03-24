import { useState } from "react";
import "./index.css";

interface PasswordInputProps {
  password: string;
  setPassword: (password: string) => void;
}

export const PasswordInput = ({
  password,
  setPassword,
}: PasswordInputProps) => {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <h1 className="title">Password</h1>
      <input
        type={visible ? "text" : "password"}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Hide Password" : "Show Password"}
      </button>
    </div>
  );
};
