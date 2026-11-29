import Head from 'next/head';
import Home from '../src/app/home';

const TITLE = 'Kaic Bento | Software Developer';
const DESCRIPTION = 'Portfólio de Kaic Bento, desenvolvedor de software';

const Page = () => (
  <>
    <Head>
      <title>{TITLE}</title>
      <meta name='description' content={DESCRIPTION} />
      <meta name='author' content='Kaic Bento' />
      <meta name='keywords' content='software, developer' />
    </Head>
    <Home />
  </>
);

export default Page;

export async function getStaticProps() {
  try {
    const messages = await import(`../locales/en.json`);

    return {
      props: {
        messages: messages.default,
      },
    };
  } catch (error) {
    console.error('Error loading translations:', error);
    return {
      props: {
        messages: {},
      },
    };
  }
}
