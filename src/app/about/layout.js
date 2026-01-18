import Head from 'next/head';

export const metadata = {
  title: 'About Us | PMAK KENYA LIMITED',
  description: 'Learn about PMAK Kenya Limited, a leader in Performance Management, Research, Training, and Consultancy dedicated to enhancing efficiency in the public and private sectors.',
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
