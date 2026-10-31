"use client";

import { GithubLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react";

import { useLanguage } from "@/components/providers/language-provider";
import { HiddenDuck } from "@/components/HiddenDuck";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="page-gutter">
        <div className="site-footer__top">
          <p>{t.footer.social}</p>
          <div className="footer-socials">
          <a href="https://instagram.com/enz0rd" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <InstagramLogoIcon
              size={24}
              weight="fill"
            />
          </a>
          <a href="https://linkedin.com/in/enz0rd" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedinLogoIcon
              size={24}
              weight="fill"
            />
          </a>
          <a href="https://github.com/enz0rd" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GithubLogoIcon
              size={24}
              weight="fill"
            />
          </a>
          </div>
        </div>
        <a href="#home" className="footer-mark" aria-label="Voltar ao início">
          enz0rd
        </a>
        <div className="site-footer__bottom">
          <span>{t.footer.builtWith}</span>
          <HiddenDuck />
          <a href="#home">↑ {t.nav.presentation}</a>
        </div>
      </div>
    </footer>
  );
}
