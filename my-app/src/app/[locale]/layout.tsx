import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import "../../globals.css";
import { routing } from "@/src/i18n/routing";
import { notFound } from "next/navigation";
import Providers from "../../components/Providers";
import LanguageSwitcher from "../../components/LanguageSwitcher";


import { ThemeProvider } from "@/src/components/ThemeProvider";

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const messages = await getMessages();

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="antialiased bg-background min-h-screen">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Providers>
            <NextIntlClientProvider messages={messages} locale={locale}>
              <header className="bg-background border-b sticky top-0 z-50 shadow-sm">
                <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
                  <div className="font-bold text-xl text-blue-600 tracking-tight">Exam Project</div>
                  <LanguageSwitcher />
                </div>
              </header>
              <main className="max-w-7xl mx-auto p-6">
                {children}
              </main>
            </NextIntlClientProvider>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}