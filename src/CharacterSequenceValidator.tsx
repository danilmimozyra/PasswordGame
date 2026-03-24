interface CharacterSequenceValidatorProps {
  password: string;
}

export const CharacterSequenceValidator = ({
  password,
}: CharacterSequenceValidatorProps) => {
  let sequences = 0;

  for (let i = 0; i < password.length - 3; i++) {
    const part = password.slice(i, i + 4);

    const hasLower = /[a-z]/.test(part);
    const hasUpper = /[A-Z]/.test(part);
    const hasNumber = /[0-9]/.test(part);
    const hasSpecial = /[!@#$%^&*]/.test(part);

    if (hasLower && hasUpper && hasNumber && hasSpecial) {
      sequences++;
    }
  }

  const isValid = sequences > 0;

  return (
    <div>
      <p className={isValid ? "green" : "red"}>
        Character sequence requirement:{" "}
        {isValid ? "Valid sequence found" : "No valid sequence"}
      </p>

      <p>Sequences found: {sequences}</p>
    </div>
  );
};
