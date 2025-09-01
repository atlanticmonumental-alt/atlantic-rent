import Head from 'next/head'
import Header from '../../components/Header'
import CookieBanner from '../../components/CookieBanner'
import Footer from '../../components/Footer'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

export default function Page(){ 
  return (
    <>
      <Head>
        <title>Atlantic Rent-a-Car</title>
        <meta name="description" content="<h1>Atlantic Rent-a-Car</h1><p>Welcome to Atlantic Rent-a-Car — your best choice in Funchal.</p>" />
        <meta property="og:title" content="Atlantic Rent-a-Car" />
        <meta property="og:description" content="<h1>Atlantic Rent-a-Car</h1><p>Welcome to Atlantic Rent-a-Car — your best choice in Funchal.</p>" />
      </Head>
      <Header />
      <main className="container" style={paddingTop:24,paddingBottom:48}>
        <div className="card"><h1>Atlantic Rent-a-Car</h1><p>Welcome to Atlantic Rent-a-Car — your best choice in Funchal.</p></div>
      </main>
      <CookieBanner />
      <Footer />
    </>
  )
}

export async function getStaticProps({ locale }){
  return { props: { ...(await serverSideTranslations(locale || 'en', ['home'])) } }
}
