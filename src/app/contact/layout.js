import Head from 'next/head';

export const metadata = {
  title: 'Contact Us | PMAK KENYA LIMITED',
  description: 'Get in touch with PMAK Kenya for inquiries about performance management training, research, and consultancy. Visit us in Nairobi or contact us via phone/email.',
};

export default function ContactLayout({ children }) {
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
