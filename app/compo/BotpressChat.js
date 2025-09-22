"use client";
import { useEffect } from "react";
import Script from "next/script";

export default function BotpressChat() {
  useEffect(() => {
    const interval = setInterval(() => {
      if (window.botpressWebChat) {
        window.botpressWebChat.init({
          configUrl:
            "https://files.bpcontent.cloud/2025/09/22/08/20250922085546-FSARO1EN.json",
        });
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* ✅ Correct way to load external script in Next.js */}
    <script src="https://cdn.botpress.cloud/webchat/v3.2/inject.js" defer></script>
<script src="https://files.bpcontent.cloud/2025/09/22/08/20250922085546-U8WEBYFE.js" defer></script>

    </>
  );
}
