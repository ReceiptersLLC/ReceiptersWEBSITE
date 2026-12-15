"use client";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, LayoutDashboard, Menu, UserRound, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { productHref, productsFor, serviceRequestHref, services } from "@/lib/siteLinks";
import { useRegion } from "@/components/RegionProvider";
import { LANGUAGE_LABELS, REGIONS, regionContent, regionLanguages, type Region } from "@/lib/region";
import { useAuth } from "@/context/AuthContext";


type MenuKey = "product" | "services" | "blogs" | null;

export default function Navigator() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  // Set by the owners console when someone signs in to it (lib/console/auth.ts), so they can get back to it.
  const [consoleSignedIn, setConsoleSignedIn] = useState(false);
  const pathname = usePathname();
  const { t, i18n: i18nInstance } = useTranslation("common");
  const navRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuth();
  useEffect(() => {
    setConsoleSignedIn(/(?:^|;\s*)rc_console_hint=1(?:;|$)/.test(document.cookie));
  }, [pathname]);
  // Receipters staff signed in to the website also get the link; /console still asks for its own sign-in if needed.
  const showConsole = consoleSignedIn || Boolean(user?.email?.toLowerCase().endsWith("@receipters.com"));

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  // Close an open dropdown on outside click or Escape
  useEffect(() => {
    if (!openMenu) return;
    const onClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpenMenu(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  const handleLanguageChange = async (newLanguage: string) => {
    try {
      await i18nInstance.changeLanguage(newLanguage);
    } catch (error) {
      console.error("Error switching language:", error);
    }
  };

  const { region, setRegion } = useRegion();
  const languages = regionLanguages[region].map((code) => ({ code, label: LANGUAGE_LABELS[code] }));
  const currentLanguage = i18nInstance.resolvedLanguage || i18nInstance.language;

  // A language from the other country version (Swahili or Spanish) switches back to English.
  useEffect(() => {
    if (currentLanguage && !regionLanguages[region].includes(currentLanguage)) {
      i18nInstance.changeLanguage("en");
    }
  }, [region, currentLanguage, i18nInstance]);

  const isActive = (href: string) => pathname === href;
  const toggle = (key: MenuKey) => setOpenMenu(openMenu === key ? null : key);
  const close = () => setOpenMenu(null);

  const productItems = (
    <>
      <MenuItem href="/product" onClick={close} strong>
        {t("navbar.allProducts")}
      </MenuItem>
      {productsFor(region).map((product) => (
        <MenuItem key={product.slug} href={productHref(product)} onClick={close}>
          {product.name}
        </MenuItem>
      ))}
    </>
  );

  const serviceItems = (
    <>
      <MenuItem href="/services" onClick={close} strong>
        {t("navbar.allServices")}
      </MenuItem>
      {services.map((service) => (
        <MenuItem key={service.slug} href={serviceRequestHref(service.slug)} onClick={close}>
          {t(service.titleKey)}
        </MenuItem>
      ))}
    </>
  );

  const blogItems = (
    <>
      <MenuItem href="/blogs" onClick={close}>
        {t("navbar.link.blogs")}
      </MenuItem>
      <MenuItem href="/blogs/announcement" onClick={close}>
        {t("navbar.link.announcement")}
      </MenuItem>
    </>
  );

  return (
    <div className="sticky top-0 z-50">
      {/* Top strip */}
      <div className="bg-ink text-white">
        <div className="mx-auto flex min-h-[38px] max-w-7xl items-center justify-between gap-4 px-5 text-xs sm:px-8">
          <div className="flex items-center gap-2.5 font-medium text-white/85">
            <span className="inline-block size-[7px] shrink-0 bg-skyDeep" aria-hidden="true" />
            <span className="hidden sm:inline">{t("footer.tagline")}</span>
            <span className="sm:hidden">{regionContent[region].companyName}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="mailto:info@receipters.com" className="hidden text-white/75 hover:text-white md:inline">
              info@receipters.com
            </a>
            <a
              href="mailto:support@receipters.com"
              className="hidden border-l border-white/25 pl-4 text-white/75 hover:text-white lg:inline"
            >
              support@receipters.com
            </a>
            <select
              aria-label={t("region.label")}
              title={t("region.label")}
              className="border border-white/25 bg-ink px-1.5 py-1 text-xs text-white"
              onChange={(e) => setRegion(e.target.value as Region)}
              value={region}
            >
              {REGIONS.map((code) => (
                <option key={code} value={code}>
                  {t(`region.${code}`)}
                </option>
              ))}
            </select>
            <select
              aria-label="Language"
              className="border border-white/25 bg-ink px-1.5 py-1 text-xs text-white"
              onChange={(e) => handleLanguageChange(e.target.value)}
              value={currentLanguage}
            >
              {languages.map(({ code, label }) => (
                <option key={code} value={code}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <nav className="border-b border-skyDeep/60 border-t-[3px] border-t-primary bg-sky" ref={navRef}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex h-[92px] items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <span className="relative block h-14 w-[38px]">
                <Image src="/img/logo.svg" alt="" fill className="object-contain" />
              </span>
              <span className="font-serif text-[1.75rem] font-medium tracking-tight text-ink">Receipters</span>
            </Link>

            {/* Desktop navigation */}
            <div className="ml-auto hidden items-stretch self-stretch lg:flex">
              <NavLink href="/" label={t("navbar.link.home")} active={isActive("/")} />
              <NavLink href="/about" label={t("navbar.link.about")} active={isActive("/about")} />
              <Dropdown
                label={t("navbar.link.product")}
                active={pathname.startsWith("/product") || pathname.startsWith("/features")}
                open={openMenu === "product"}
                onToggle={() => toggle("product")}
              >
                {productItems}
              </Dropdown>
              <Dropdown
                label={t("navbar.link.services")}
                active={pathname.startsWith("/services")}
                open={openMenu === "services"}
                onToggle={() => toggle("services")}
                wide
              >
                {serviceItems}
              </Dropdown>
              <Dropdown
                label={t("navbar.link.blogs")}
                active={pathname.startsWith("/blogs")}
                open={openMenu === "blogs"}
                onToggle={() => toggle("blogs")}
              >
                {blogItems}
              </Dropdown>
              <NavLink href="/careers" label={t("navbar.link.careers")} active={isActive("/careers")} />
              <NavLink href="/contact" label={t("navbar.link.contact")} active={isActive("/contact")} />
            </div>

            {/* Account */}
            <div className="ml-2 hidden items-center gap-1 lg:flex xl:ml-3">
              {showConsole && (
                <Link
                  href="/console"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-[15px] font-semibold text-white hover:bg-ink xl:text-[17px]"
                >
                  <LayoutDashboard className="size-4" aria-hidden="true" />
                  Console
                </Link>
              )}
              {user && (
                <Link
                  href="/download"
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-[15px] font-semibold xl:text-[17px] ${
                    pathname === "/download" ? "text-primary underline decoration-2 underline-offset-8" : "text-ink hover:text-primary"
                  }`}
                >
                  <UserRound className="size-4" aria-hidden="true" />
                  My account
                </Link>
              )}
              {user ? (
                <button
                  type="button"
                  onClick={() => logout()}
                  className="px-3 py-2 text-[15px] font-semibold text-red-600 xl:text-[17px] hover:text-red-700 hover:underline"
                >
                  {t("navbar.button.signOut")}
                </button>
              ) : (
                <Link href="/login" className="px-3 py-2 text-[15px] font-semibold text-ink hover:text-primary xl:text-[17px]">
                  {t("navbar.button.login")}
                </Link>
              )}
            </div>

            {/* Mobile toggle */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 text-ink lg:hidden"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="absolute left-0 top-full z-50 max-h-[calc(100vh-133px)] w-full overflow-y-auto border-b border-line bg-white lg:hidden">
            <div className="mx-auto max-w-7xl px-5 py-3 sm:px-8">
              <NavLink href="/" label={t("navbar.link.home")} active={isActive("/")} mobile />
              <NavLink href="/about" label={t("navbar.link.about")} active={isActive("/about")} mobile />
              <MobileGroup
                label={t("navbar.link.product")}
                open={openMenu === "product"}
                onToggle={() => toggle("product")}
              >
                {productItems}
              </MobileGroup>
              <MobileGroup
                label={t("navbar.link.services")}
                open={openMenu === "services"}
                onToggle={() => toggle("services")}
              >
                {serviceItems}
              </MobileGroup>
              <MobileGroup
                label={t("navbar.link.blogs")}
                open={openMenu === "blogs"}
                onToggle={() => toggle("blogs")}
              >
                {blogItems}
              </MobileGroup>
              <NavLink href="/careers" label={t("navbar.link.careers")} active={isActive("/careers")} mobile />
              <NavLink href="/contact" label={t("navbar.link.contact")} active={isActive("/contact")} mobile />

              <div className="mb-2 mt-3 grid grid-cols-2 gap-3 border-t border-line pt-4">
                {showConsole && (
                  <Link href="/console" className="col-span-2 inline-flex items-center justify-center gap-2 bg-primary px-4 py-3 text-sm font-semibold text-white">
                    <LayoutDashboard className="size-4" aria-hidden="true" />
                    Owners console
                  </Link>
                )}
                {user && (
                  <Link href="/download" className="col-span-2 inline-flex items-center justify-center gap-2 border border-ink px-4 py-3 text-sm font-semibold text-ink">
                    <UserRound className="size-4" aria-hidden="true" />
                    My account
                  </Link>
                )}
                {user ? (
                  <button
                    type="button"
                    onClick={() => logout()}
                    className="col-span-2 border border-red-600 px-4 py-3 text-center text-sm font-semibold text-red-600"
                  >
                    {t("navbar.button.signOut")}
                  </button>
                ) : (
                  <Link href="/login" className="col-span-2 border border-ink px-4 py-3 text-center text-sm font-semibold text-ink">
                    {t("navbar.button.login")}
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}

function Dropdown({
  label,
  active,
  open,
  onToggle,
  wide = false,
  children,
}: {
  label: string;
  active: boolean;
  open: boolean;
  onToggle: () => void;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="relative flex">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={onToggle}
        className={`flex items-center gap-1 px-3 text-[15px] font-semibold transition-colors xl:px-4 xl:text-[17px] ${
          active ? "text-primary" : open ? "bg-white/60 text-ink" : "text-ink hover:bg-white/50"
        }`}
      >
        <span className={active ? "underline decoration-2 underline-offset-8" : ""}>{label}</span>
        <ChevronDown size={17} className={`transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && (
        <div
          className={`absolute left-0 top-full z-50 border border-line border-t-[3px] border-t-primary bg-white py-1.5 shadow-[0_16px_32px_-12px_rgba(14,20,51,0.28)] ${
            wide ? "w-80" : "w-64"
          }`}
        >
          {children}
        </div>
      )}
    </div>
  );
}

function MenuItem({
  href,
  onClick,
  strong = false,
  children,
}: {
  href: string;
  onClick: () => void;
  strong?: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`block px-4 py-3 text-base hover:bg-sky ${
        strong ? "mb-1 border-b border-line pb-3 font-semibold text-primary" : "text-ink"
      }`}
    >
      {children}
    </Link>
  );
}

function MobileGroup({
  label,
  open,
  onToggle,
  children,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex w-full items-center justify-between px-3 py-3 text-base font-semibold text-ink"
      >
        <span>{label}</span>
        <ChevronDown size={18} className={`transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && <div className="mb-2 ml-3 border-l border-line">{children}</div>}
    </div>
  );
}

function NavLink({
  href,
  label,
  active,
  mobile = false,
}: {
  href: string;
  label: string;
  active: boolean;
  mobile?: boolean;
}) {
  if (mobile) {
    return (
      <Link
        href={href}
        className={`block px-3 py-3 text-base font-semibold ${
          active ? "text-primary underline decoration-2 underline-offset-8" : "text-ink"
        }`}
      >
        {label}
      </Link>
    );
  }
  return (
    <Link
      href={href}
      className={`flex items-center px-3 text-[15px] font-semibold transition-colors xl:px-4 xl:text-[17px] ${
        active ? "text-primary underline decoration-2 underline-offset-8" : "text-ink hover:bg-white/50"
      }`}
    >
      {label}
    </Link>
  );
}
