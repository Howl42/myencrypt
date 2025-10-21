interface ModeSwitchProps {
  mode: "encrypt" | "decrypt";
  setMode: (mode: "encrypt" | "decrypt") => void;
}

export default function ModeSwitch({ mode, setMode }: ModeSwitchProps) {
  const isEncrypt = mode === "encrypt";

  return (
    <div className="flex justify-between items-center">
      <span className="text-sm font-medium text-gray-600">
        Mode: {isEncrypt ? "Encrypt" : "Decrypt"}
      </span>
      <button
        onClick={() => setMode(isEncrypt ? "decrypt" : "encrypt")}
        className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-lg hover:bg-indigo-200 transition"
      >
        🔄 Switch Mode
      </button>
    </div>
  );
}
