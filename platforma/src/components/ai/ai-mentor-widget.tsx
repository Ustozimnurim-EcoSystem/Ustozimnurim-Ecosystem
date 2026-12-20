"use client";

import Script from "next/script";

type MyChatBotOyna = {
  MyChatBot?: {
    mount: (selektor: string, sozlamalar: Record<string, unknown>) => void;
  };
};

const WIDGET_ASOSI = "https://storage.googleapis.com/mychatbot-widget-assets/v1";

/**
 * AI mentor — MyChatBot sayt widgeti.
 * Skript yuklangach pastki o‘ng burchakda suhbat tugmasi paydo bo‘ladi.
 */
export function AiMentorWidget() {
  return (
    <>
      <div id="my-chat-widget-container" />
      {/*
        Widget (~570 KB) sahifa to‘liq yuklanib, brauzer bo‘shaganda yuklanadi
        (lazyOnload) — preload qilinmaydi va asosiy kontentni sekinlashtirmaydi.
        Uslublar fayli ham faqat shu paytda qo‘shiladi.
      */}
      <Script
        id="mychatbot-widget"
        src={`${WIDGET_ASOSI}/widget.js`}
        strategy="lazyOnload"
        onLoad={() => {
          if (!document.getElementById("mychatbot-uslub")) {
            const uslub = document.createElement("link");
            uslub.id = "mychatbot-uslub";
            uslub.rel = "stylesheet";
            uslub.href = `${WIDGET_ASOSI}/style.css`;
            document.head.appendChild(uslub);
          }
          const oyna = window as unknown as MyChatBotOyna;
          oyna.MyChatBot?.mount("#my-chat-widget-container", {
            account_id: "9754b595-8eb8-415c-9464-c52212deff6a",
            widget_id: "site-38891",
            api_url: "https://api.mychatbot.app",
            assistant_name: "Ustozim Nurim yordamchisi",
            color: "#e5b454",
            lang: "en",
            // Ixcham tugma: kichikroq, brend yozuvisiz.
            button_scale: 0.8,
            button_scale_mobile: 0.9,
            hide_branding: true,
            ad_widget_title: "",
            ad_widget_description: "",
            ad_popup_messages: [],
          });
        }}
      />
    </>
  );
}
