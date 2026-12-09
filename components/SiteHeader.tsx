"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { I18N_DICT, LOCALE_LABELS, SUPPORTED_LOCALES, type Locale } from "@/lib/i18n";

interface UserInfo {
  id: string;
  email: string;
  displayName: string;
  isGuest: boolean;
  credits: number;
}

export function SiteHeader({ locale = "en" }: { locale?: Locale }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<UserInfo | null>(null);

  const detectedLocale: Locale = (() => {
    const seg = (pathname || "/").split("/")[1];
    if (SUPPORTED_LOCALES.includes(seg as Locale) && seg !== "en") {
      return seg as Locale;
    }
    return locale;
  })();

  const dict = I18N_DICT[detectedLocale] || I18N_DICT.en;

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { user?: UserInfo | null } | null) => {
        if (active && data?.user) setUser(data.user);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  const handleLocaleChange = (next: string) => {
    const target = LOCALE_LABELS[next as Locale]?.href || "/";
    router.push(target);
  };

  return (
    <header className="ls-header">
      <div className="ls-container ls-header-inner">
        <Link href={LOCALE_LABELS[detectedLocale].href} className="ls-brand">
          <img
            src="/icon.svg"
            alt="LabelShelf"
            width={34}
            height={34}
            className="ls-brand-mark"
          />
          <span>LabelShelf</span>
        </Link>

        <nav className="ls-nav" aria-label="Primary Navigation">
          <Link href="/#studio" className="ls-nav-link">
            {dict.navStudio}
          </Link>
          <Link href="/#presets" className="ls-nav-link">
            {dict.navPresets}
          </Link>
          <Link href="/pricing" className="ls-nav-link">
            {dict.navPricing}
          </Link>
          <Link href="/library" className="ls-nav-link">
            {dict.navLibrary}
          </Link>
          <Link href="/about" className="ls-nav-link">
            {dict.navAbout}
          </Link>
        </nav>

        <div className="ls-header-actions">
          <label htmlFor="ls-lang-picker" className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden" }}>
            Language
          </label>
          <select
            id="ls-lang-picker"
            aria-label="Language"
            className="ls-lang-select"
            value={detectedLocale}
            onChange={(e) => handleLocaleChange(e.target.value)}
          >
            {SUPPORTED_LOCALES.map((loc) => (
              <option key={loc} value={loc}>
                {LOCALE_LABELS[loc].code} · {LOCALE_LABELS[loc].native}
              </option>
            ))}
          </select>

          {user ? (
            <Link href="/library" className="ls-credit-pill">
              <span>{user.credits}</span>
              <span>{dict.creditsUnit}</span>
            </Link>
          ) : (
            <Link href="/auth" className="ls-btn ls-btn-outline ls-btn-sm">
              {dict.navSignIn}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
