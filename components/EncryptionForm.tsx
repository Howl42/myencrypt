"use client";
import React, { useState } from "react";
import { encrypt, decrypt } from "@/lib/crypto";
import ModeSwitch from "./Modeswitch";

export default function EncryptionForm() {
  const [mode, setMode] = useState<"encrypt" | "decrypt">("encrypt");
  const [text, setText] = useState("");
  const [key, setKey] = useState("");
  const [output, setOutput] = useState("");

  const handleProcess = () => {
    if (!text.trim() || !key.trim()) {
      alert("Teks dan Key tidak boleh kosong!");
      return;
    }

    const result = mode === "encrypt" ? encrypt(text, key) : decrypt(text, key);
    setOutput(result);
  };

  const labelText = mode === "encrypt" ? "Text to Encrypt" : "Text to Decrypt";
  const outputLabel =
    mode === "encrypt" ? "Encrypted Output" : "Decrypted Output";

  return (
    <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md transition-all duration-300">
      <ModeSwitch mode={mode} setMode={setMode} />

      <div className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            {labelText}
          </label>
          <textarea
            placeholder="Masukkan teks..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 h-24 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Key
          </label>
          <input
            type="text"
            placeholder="Masukkan key (bebas)"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />
        </div>

        <button
          onClick={handleProcess}
          className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition"
        >
          {mode === "encrypt" ? "🔒 Encrypt" : "🔓 Decrypt"}
        </button>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            {outputLabel}
          </label>
          <textarea
            readOnly
            placeholder="Hasil akan muncul di sini..."
            value={output}
            className="w-full border border-gray-300 rounded-lg p-3 h-24 bg-gray-50 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
