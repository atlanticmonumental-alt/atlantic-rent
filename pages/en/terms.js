import Head from 'next/head'
import Header from '../../components/Header'
import CookieBanner from '../../components/CookieBanner'
import Footer from '../../components/Footer'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

export default function Page(){ 
  return (
    <>
      <Head>
        <title>Terms and Conditions</title>
        <meta name="description" content="<h1>Terms and Conditions</h1><p>These are sample standard terms. Customize to your company's policies.</p>" />
        <meta property="og:title" content="Terms and Conditions" />
        <meta property="og:description" content="<h1>Terms and Conditions</h1><p>These are sample standard terms. Customize to your company's policies.</p>" />
      </Head>
      <Header />
      <main className="container" style={paddingTop:24,paddingBottom:48}>
        <div className="card"><h1>Terms and Conditions</h1><p>These are sample standard terms. Customize to your company's policies.</p></div>
      </main>
      <CookieBanner />
      <Footer />
    </>
  )
}

export async function getStaticProps({ locale }){
  return { props: { ...(await serverSideTranslations(locale || 'en', ['terms'])) } }
}
