"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { LEARN_MORE_HREF } from "@/lib/siteLinks";
import {
  ReceiptText,
  PenLine,
  KeyRound,
  Database,
  Smartphone,
  ChartLine,
  ShieldCheck,
  LockKeyhole,
  Braces,
  Webhook,
} from "lucide-react";

const modules = [
  { key: "digitalReceipting", Icon: ReceiptText, href: LEARN_MORE_HREF },
  { key: "eSignatures", Icon: PenLine, href: "https://sign.receipters.com" },
  { key: "receiptStorage", Icon: Database, href: LEARN_MORE_HREF },
  { key: "receiptersApp", Icon: Smartphone, href: LEARN_MORE_HREF },
  { key: "dataAnalysis", Icon: ChartLine, href: LEARN_MORE_HREF },
  { key: "secureSignIn", Icon: KeyRound, href: "https://pass.receipters.com" },
];

const reasons = [
  { key: "builtForCompliance", Icon: ShieldCheck },
  { key: "secureByDesign", Icon: LockKeyhole },
  { key: "aiReadyData", Icon: Braces },
  { key: "developerFriendlyApis", Icon: Webhook },
];

export function Modules() {
  const { t } = useTranslation("common");

  return (
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                {t("landing.features.newTitle")}
              </h2>
            </div>
          </div>

          <div className="mt-12 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {modules.map(({ key, Icon, href }) => (
              <Link
                key={key}
                href={href}
                className="group relative flex min-h-[11rem] flex-col border-b border-r border-line bg-white p-7 transition-all hover:z-10 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_20px_32px_-16px_rgba(14,20,51,0.18)]"
              >
                <Icon className="size-7 text-primary" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-6 text-lg font-semibold text-ink">
                  {t(`landing.features.${key}.title`)}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {t(`landing.features.${key}.description`)}
                </p>
                <span className="mt-auto pt-5 text-sm font-semibold text-primary underline-offset-4 group-hover:underline">
                  {t("learn More")}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
  );
}

export function WhyReceipters() {
  const { t } = useTranslation("common");

  return (
      <section id="compliance" className="scroll-mt-28 border-t border-line bg-mist">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:py-28">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                {t("landing.features.whyReceipters.title")}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                {t("landing.features.whyReceipters.description")}
              </p>
            </div>
          </div>
          <div className="grid border-l border-t border-line sm:grid-cols-2 lg:col-span-8">
            {reasons.map(({ key, Icon }) => (
              <div key={key} className="border-b border-r border-line bg-white p-7 transition-colors hover:bg-mist/60 sm:min-h-[17rem]">
                <Icon className="size-6 text-primary" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-6 text-lg font-semibold text-ink">
                  {t(`landing.features.${key}.title`)}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {t(`landing.features.${key}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
