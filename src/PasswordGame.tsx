import { useEffect, useState } from "react";
import { PasswordInput } from "./PasswordInput";
import { PasswordStrength } from "./PasswordStrength";
import { CharacterSequenceValidator } from "./CharacterSequenceValidator";
import { PasswordTimeValidator } from "./PasswordTimeValidator";
import { CountryFlagValidator } from "./CountryFlagValidator";
import "./index.css";

function PasswordGame() {
  const [password, setPassword] = useState<string>("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [passwordStrength, setPasswordStrength] = useState<string>("");

  const handlePasswordChange = (value: string) => {
    if (value === "") {
      setStartTime(null);
    }

    if (!startTime && value !== "") {
      setStartTime(Date.now());
    }

    setPassword(value);
  };

  const evaluatePassword = (password: string): string => {
    const hasMinLength = password.length >= 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*]/.test(password);

    const score =
      Number(hasMinLength) +
      Number(hasUpperCase) +
      Number(hasNumber) +
      Number(hasSpecial);

    if (score <= 1) return "Weak";
    if (score <= 3) return "Medium";
    return "Strong";
  };

  useEffect(() => {
    const strength = evaluatePassword(password);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPasswordStrength(strength);
  }, [password]);

  useEffect(() => {
    document.title = `Síla hesla: ${passwordStrength}`;
  }, [passwordStrength]);

  useEffect(() => {
    const sabotageInterval = setInterval(() => {
      setPassword((prevPassword) => {
        const action = Math.random() < 0.5 ? "add" : "remove";
        const symbol = "*";
        if (action === "add") {
          return prevPassword + symbol;
        } else {
          if (prevPassword.length === 0) return prevPassword + symbol;
          const index = Math.floor(Math.random() * prevPassword.length);
          console.log(
            prevPassword.slice(0, index) + prevPassword.slice(index + 1),
          );
          return prevPassword.slice(0, index) + prevPassword.slice(index + 1);
        }
      });
    }, 10000);
    return () => clearInterval(sabotageInterval);
  }, []);

  return (
    <div className="app">
      <div className="card">
        <PasswordInput password={password} setPassword={handlePasswordChange} />
        <PasswordStrength
          password={password}
          passwordStrength={passwordStrength}
        />
        <CharacterSequenceValidator password={password} />
        <PasswordTimeValidator password={password} startTime={startTime} />
        <CountryFlagValidator password={password} />
      </div>
    </div>
  );
}

export default PasswordGame;
