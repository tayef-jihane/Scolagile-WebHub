import '../styles/globals.css';
import Layout from '../components/Layout';

export default function App({ Component, pageProps }) {
  const { user } = pageProps;
  return (
    <Layout user={user}>
      <Component {...pageProps} />
    </Layout>
  );
}
