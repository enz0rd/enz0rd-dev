"use client";

import { Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";

const CONTACT_EMAIL = "enzorossidaltoe@hotmail.com.br";

export function ContactButton({ className }: { className?: string }) {
  const { t } = useLanguage();
  const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.contact.subject)}`;

  return (
    <Button asChild className={`contact-button ${className ?? ""}`}>
      <a href={href} aria-label={t.contact.label}>
        <Mail className="size-4 text-primary-foreground" />
        <span className="hidden sm:inline text-primary-foreground">{t.contact.label}</span>
      </a>
    </Button>
  );
}
