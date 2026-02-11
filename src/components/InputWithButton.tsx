import React, { useState } from "react";

interface Props {
  label?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  buttonText?: string;
  onApiCall?: (value: string) => Promise<void>;
}

const InputWithButton: React.FC<Props> = ({
  label,
  value,
  onChange,
  placeholder = "",
  buttonText = "Fetch",
  onApiCall,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleClick = async () => {
    if (!onApiCall) return;

    try {
      setLoading(true);
      setError("");
      await onApiCall(value);
    } catch (err: any) {
      setError(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      {label && <label className="block mb-1 text-sm">{label}</label>}
      <div className="flex">
        <input
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={loading}
          className="flex-1 border border-gray-300 rounded-l-lg px-3 py-2"
        />
        <button
          onClick={handleClick}
          disabled={loading}
          className="bg-blue-600 text-white px-4 rounded-r-lg"
        >
          {loading ? "Loading..." : buttonText}
        </button>
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default InputWithButton;
