interface PasswordTimeValidatorProps {
  password: string;
  startTime: number | null;
}

export const PasswordTimeValidator = ({
  password,
  startTime,
}: PasswordTimeValidatorProps) => {
  let seconds = "0.00";
  let message = "Start typing password";
  let color = "gray";

  if (password && startTime) {
    // eslint-disable-next-line react-hooks/purity
    const elapsedTime = Date.now() - startTime;
    seconds = (elapsedTime / 1000).toFixed(2);

    const isValid = elapsedTime >= 5000;

    message = isValid
      ? "Password was typed in acceptable time"
      : "Password was typed too quickly";

    color = isValid ? "green" : "red";
  }

  return (
    <div>
      <p>Typing time: {seconds} seconds</p>
      <p className={color}>{message}</p>
    </div>
  );
};
