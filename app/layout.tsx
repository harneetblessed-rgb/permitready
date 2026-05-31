import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PermitReady — India Construction Compliance Checker',
  description: 'AI-powered tool to check your construction plan against government building codes across all major Indian states. Get instant compliance reports and fix issues before they delay your project.',
  keywords: 'construction compliance India, building permit checker, building regulations India, floor area ratio, setback requirements, FSI compliance',
  openGraph: {
    title: 'PermitReady — Check Construction Compliance Instantly',
    description: 'Upload your building details and get an AI compliance report in seconds. Supports all major Indian states.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
