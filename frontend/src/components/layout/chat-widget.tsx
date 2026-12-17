"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { MessageCircle, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { siteConfig } from "@/config/site";

type SiteSettings = {
  whatsappUrl?: string;
  facebookMessengerUrl?: string;
  socialLinks?: Array<{ label: string; href: string }>;
};

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  // Fetch dynamic settings from API
  const { data: settings } = useQuery<{ settings: SiteSettings }>({
    queryKey: ["site-settings"],
    queryFn: async () => {
      const response = await fetch("/api/v1/site-settings");
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const chatOptions = [
    {
      label: "WhatsApp",
      description: "Chat with us directly",
      href: settings?.settings?.whatsappUrl || siteConfig.whatsappUrl,
      icon: MessageCircle,
      className: "chat-option-whatsapp",
    },
    {
      label: "Facebook Messenger",
      description: "Send us a message",
      href: settings?.settings?.facebookMessengerUrl || siteConfig.facebookMessengerUrl,
      icon: null,
      className: "chat-option-facebook",
    },
  ];

  useEffect(() => {
    if (!isOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <div className={`chat-widget${isOpen ? " is-open" : ""}`}>
      <div id="chat-options" className="chat-options" aria-hidden={!isOpen}>
        <p className="chat-options-heading">Start a conversation</p>
        {chatOptions.map(({ label, description, href, icon: Icon, className }, index) => (
          <a
            key={label}
            className={`chat-option ${className}`}
            href={href}
            target="_blank"
            rel="noreferrer"
            tabIndex={isOpen ? 0 : -1}
            style={{ "--chat-option-index": index } as CSSProperties}
          >
            <span className="chat-option-icon" aria-hidden="true">
              {Icon ? (
                <Icon size={19} strokeWidth={2} />
              ) : (
                <span className="chat-facebook-mark">f</span>
              )}
            </span>
            <span className="chat-option-copy">
              <strong>{label}</strong>
              <small>{description}</small>
            </span>
            <span className="chat-option-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        ))}
      </div>

      <button
        className="chat-launcher"
        type="button"
        aria-label={isOpen ? "Close chat options" : "Open chat options"}
        aria-expanded={isOpen}
        aria-controls="chat-options"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="chat-launcher-icon chat-launcher-chat" aria-hidden="true">
          <MessageCircle size={22} strokeWidth={2} />
        </span>
        <span className="chat-launcher-icon chat-launcher-close" aria-hidden="true">
          <X size={22} strokeWidth={2} />
        </span>
        <span className="chat-launcher-ping" aria-hidden="true" />
      </button>
    </div>
  );
}
