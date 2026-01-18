import Head from 'next/head';

export const metadata = {
  title: 'Our Services | PMAK KENYA LIMITED',
  description: 'Explore our comprehensive services including Research, Training, Certification, Policy Forums, and Consultancy designed to enhance organizational performance and accountability.',
};

export default function AboutLayout({ children }) {
  return (
    <>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </Head>
      <main>{children}</main>
    </>
  );
}
