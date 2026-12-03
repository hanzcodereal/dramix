"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Coffee, ExternalLink, History, Languages, Mail, Megaphone, Send } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslations } from "@/lib/i18n";
import { APP_VERSION, DATA_SOURCE, DEVELOPER } from "@/lib/app-info";
import { LogoMark } from "@/components/Logo";
import { cn } from "@/lib/utils";

interface RowProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  href?: string;
  external?: boolean;
}

function Row({ icon, label, value, href, external }: RowProps) {
  const content = (
    <>
      <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center text-muted-foreground">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px]">{label}</span>
        {value && <span className="block truncate text-sm text-muted-foreground">{value}</span>}
      </span>
      {href &&
        (external ? (
          <ExternalLink className="h-4 w-4 flex-shrink-0 text-muted-foreground" strokeWidth={1.5} />
        ) : (
          <ChevronRight className="h-5 w-5 flex-shrink-0 text-muted-foreground" strokeWidth={1.5} />
        ))}
    </>
  );
  const cls = "flex min-h-14 items-center gap-4 px-5 py-2";

  if (!href) return <div className={cls}>{content}</div>;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cn(cls, "state-layer")}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cn(cls, "state-layer")}>
      {content}
    </Link>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="mb-2 px-2 text-sm font-medium text-muted-foreground">{title}</h2>
      <div className="overflow-hidden rounded-3xl bg-card">{children}</div>
    </section>
  );
}

export default function AboutPage() {
  const { language, displayLanguage, setLanguage } = useLanguage();
  const t = getTranslations(displayLanguage);

  return (
    <main className="min-h-screen pt-16 pb-28">
      <div className="container mx-auto max-w-xl px-4 pt-2">
        <Section title={t.about.appSection}>
          <div className="flex items-center gap-4 px-5 py-5">
            <LogoMark size={56} />
            <div className="min-w-0">
              <p className="text-xl font-medium">{t.about.appName}</p>
              <p className="text-sm text-muted-foreground">
                {t.about.version} {APP_VERSION}
              </p>
            </div>
          </div>
          <p className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground">{t.about.appDesc}</p>
          <Row
            icon={<History className="h-5 w-5" strokeWidth={1.5} />}
            label={t.about.history}
            href="/history"
          />
          <div className="flex min-h-14 items-center gap-4 px-5 py-2">
            <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center text-muted-foreground">
              <Languages className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <span className="flex-1 text-[15px]">{t.about.language}</span>
            <div className="flex rounded-full bg-accent p-1" role="group" aria-label={t.about.language}>
              {(["id", "en"] as const).map((code) => (
                <button
                  key={code}
                  onClick={() => setLanguage(code)}
                  aria-pressed={language === code}
                  className={cn(
                    "h-8 min-w-12 rounded-full px-3 text-sm font-medium transition-colors duration-150",
                    language === code ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                  )}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          <Row
            icon={<ExternalLink className="h-5 w-5" strokeWidth={1.5} />}
            label={t.about.dataSource}
            value={DATA_SOURCE.label}
            href={DATA_SOURCE.url}
            external
          />
        </Section>

        <Section title={t.about.developerSection}>
          <div className="flex items-center gap-4 px-5 py-5">
            <span className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-full bg-accent">
              <Image src="/developer.jpg" alt={DEVELOPER.name} fill className="object-cover" sizes="64px" />
            </span>
            <div className="min-w-0">
              <p className="text-lg font-medium">{DEVELOPER.name}</p>
              <p className="text-sm text-muted-foreground">{t.about.developerRole}</p>
            </div>
          </div>
          <Row
            icon={<Send className="h-5 w-5" strokeWidth={1.5} />}
            label={t.about.telegram}
            value="@hanzdevoffc"
            href={DEVELOPER.telegram}
            external
          />
          <Row
            icon={<Mail className="h-5 w-5" strokeWidth={1.5} />}
            label={t.about.email}
            value={DEVELOPER.email}
            href={`mailto:${DEVELOPER.email}`}
            external
          />
          <Row
            icon={<Coffee className="h-5 w-5" strokeWidth={1.5} />}
            label={t.about.coffee}
            value="saweria.co/hanzreally"
            href={DEVELOPER.coffee}
            external
          />
          <Row
            icon={<Megaphone className="h-5 w-5" strokeWidth={1.5} />}
            label={t.about.smm}
            value="smmhanz.suntik.id"
            href={DEVELOPER.smm}
            external
          />
        </Section>
      </div>
    </main>
  );
}
