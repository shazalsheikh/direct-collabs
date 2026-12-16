import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WebinarLanding } from "@/components/webinar/WebinarLanding";

// proxy.ts rewrites "/" with ?a= or utm_content here. While the webinar is the homepage, every variant shows it,
// so ad links with utm_content still land on the webinar page.
export const metadata: Metadata = { robots: { index: false, follow: false }, alternates: { canonical: "/" } };

export function generateStaticParams() {
  return [1, 2, 3, 4, 5, 6, 7].map((n) => ({ variant: String(n) }));
}

export default async function VariantPage(props: PageProps<"/v/[variant]">) {
  const { variant } = await props.params;
  const n = Number(variant);
  if (!Number.isInteger(n) || n < 1 || n > 7) notFound();
  return <WebinarLanding />;
}
