"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";

export default function MissionVision() {
  const { t } = useTranslation("common");

  return (
    <section className="border-t border-line bg-mist">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            {t("landing.mission.title")}
          </h2>
          <Link href="/about" className="text-sm font-semibold text-primary underline-offset-4 hover:underline">
            {t("landing.mission.link")}
          </Link>
        </div>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">{t("landing.mission.intro")}</p>

        <div className="mt-10 grid border-l border-t border-line lg:grid-cols-2">
          <div className="border-b border-r border-line bg-white p-7 sm:p-9">
            <h3 className="text-lg font-semibold text-ink">{t("about.mission.title")}</h3>
            <p className="mt-3 text-[17px] leading-relaxed text-muted">{t("landing.mission.missionText")}</p>
          </div>
          <div className="border-b border-r border-line bg-white p-7 sm:p-9">
            <h3 className="text-lg font-semibold text-ink">{t("about.vision.title")}</h3>
            <p className="mt-3 text-[17px] leading-relaxed text-muted">{t("landing.mission.visionText")}</p>
          </div>
        </div>

        <h3 className="mt-14 font-serif text-2xl font-medium tracking-tight text-ink">{t("landing.mission.pillarsTitle")}</h3>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="rounded-xl border border-line bg-white p-6">
              <h4 className="text-base font-semibold text-ink">{t(`landing.mission.pillar${n}Title`)}</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{t(`landing.mission.pillar${n}Text`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
