import { Button } from "./ui/button";
import {
  ArrowLeft,
  Copy,
  Check,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";

interface WhatsAppPageProps {
  onBack: () => void;
}

export function WhatsAppPage({ onBack }: WhatsAppPageProps) {
  const [copied, setCopied] = useState(false);
  const phoneNumber = "083176638877";

  const handleCopy = () => {
    // Gunakan fallback method yang lebih kompatibel
    const textArea = document.createElement("textarea");
    textArea.value = phoneNumber;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    textArea.style.top = "-999999px";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
      const successful = document.execCommand("copy");
      if (successful) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } else {
        // Jika execCommand gagal, select text di tampilan
        selectPhoneNumber();
      }
    } catch (err) {
      console.error("Copy failed:", err);
      // Fallback: select text yang visible
      selectPhoneNumber();
    }

    document.body.removeChild(textArea);
  };

  const selectPhoneNumber = () => {
    const phoneElement =
      document.getElementById("phone-number");
    if (phoneElement) {
      const range = document.createRange();
      range.selectNodeContents(phoneElement);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleOpenWhatsApp = () => {
    window.open(`https://wa.me/${phoneNumber}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 pb-16 relative overflow-hidden">
      {/* Dark Grid Pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      ></div>

      {/* Green Glow from Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-green-500/20 via-emerald-500/10 to-transparent blur-3xl"></div>

      {/* Subtle Vignette */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/50"></div>

      {/* Floating Orbs */}
      <div
        className="absolute top-20 left-10 w-32 h-32 bg-green-500/10 rounded-full blur-3xl float-orb"
        style={{ animationDelay: "0s" }}
      ></div>
      <div
        className="absolute top-40 right-20 w-24 h-24 bg-emerald-500/10 rounded-full blur-3xl float-orb"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute bottom-32 left-1/4 w-28 h-28 bg-green-400/10 rounded-full blur-3xl float-orb"
        style={{ animationDelay: "4s" }}
      ></div>

      <div className="w-full max-w-md relative z-10">
        {/* Back Button */}
        <Button
          onClick={onBack}
          variant="ghost"
          className="mb-8 text-white hover:text-white hover:bg-white/10"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Kembali
        </Button>

        {/* WhatsApp Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-2xl border border-green-400/30">
              <MessageCircle className="w-12 h-12 text-white" />
            </div>
            {/* Glow Effect */}
            <div className="absolute -inset-3 bg-green-500 rounded-full blur-2xl opacity-30 -z-10"></div>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-center text-white mb-2">
          Hubungi Kami di WhatsApp
        </h2>
        <p className="text-center text-gray-400 mb-10">
          Salin nomor WhatsApp kami
        </p>

        {/* Phone Number Display */}
        <div className="relative overflow-hidden rounded-2xl p-5 mb-6 border border-white/10">
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900"></div>
          <p
            id="phone-number"
            className="relative text-center text-white text-2xl tracking-wider select-all cursor-text"
          >
            {phoneNumber}
          </p>
        </div>

        {/* Copy Button */}
        <button
          onClick={handleCopy}
          className="button-shine w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl h-14 px-5 transition-all duration-200 flex items-center justify-between"
        >
          {copied ? (
            <>
              <span className="text-white">Tersalin!</span>
              <Check className="w-5 h-5 text-green-400" />
            </>
          ) : (
            <>
              <span className="text-white">Salin Nomor</span>
              <Copy className="w-5 h-5 text-green-400" />
            </>
          )}
        </button>
      </div>

      {/* Fixed Footer */}
      <div className="fixed bottom-0 left-0 right-0 pb-6 pt-4 bg-gradient-to-t from-black via-black to-transparent z-20">
        <p className="text-center text-gray-500 text-sm">
          © 2025 Ucup Store
        </p>
      </div>
    </div>
  );
}