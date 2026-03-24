interface PasswordStrengthProps {
  password: string;
  passwordStrength: string;
}

export const PasswordStrength = ({
  password,
  passwordStrength,
}: PasswordStrengthProps) => {
  const hasMinLength = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*]/.test(password);

  const score =
    Number(hasMinLength) +
    Number(hasUpperCase) +
    Number(hasNumber) +
    Number(hasSpecial);

  const strengthColor = () => {
    if (score <= 1) return "red";
    if (score <= 3) return "orange";
    return "green";
  };

  return (
    <div>
      <p className={strengthColor()}>
        Strength: <strong>{passwordStrength}</strong>
      </p>

      <ul>
        <li className={hasMinLength ? "green" : "red"}>
          At least 8 characters.
        </li>
        <li className={hasUpperCase ? "green" : "red"}>
          At least 1 upper case letter.
        </li>
        <li className={hasNumber ? "green" : "red"}>At least 1 number.</li>
        <li className={hasSpecial ? "green" : "red"}>
          At least 1 special character.
        </li>
      </ul>
    </div>
  );
};
