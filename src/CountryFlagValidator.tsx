/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import "./index.css";
import { countries } from "./countries";

interface CountryFlagValidatorProps {
  password: string;
}

export const CountryFlagValidator = ({
  password,
}: CountryFlagValidatorProps) => {
  const [selectedCountry, setSelectedCountry] = useState("");
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    const random = countries[Math.floor(Math.random() * countries.length)];
    setSelectedCountry(random);
  }, []);

  useEffect(() => {
    if (!selectedCountry) return;

    const normalizedPassword = password.toUpperCase();
    const normalizedCountry = selectedCountry.toUpperCase();

    setIsValid(normalizedPassword.includes(normalizedCountry));
  }, [password, selectedCountry]);

  return (
    <div>
      <p>Required code of this country</p>

      {selectedCountry && (
        <img
          src={`https://countryflagsapi.netlify.app/flag/${selectedCountry}.svg`}
          alt={selectedCountry}
          width="80"
        />
      )}

      <p style={{ color: isValid ? "green" : "red" }}>
        {isValid
          ? "Password contains country code"
          : "Password must contain country code"}
      </p>
    </div>
  );
};
