import Head from 'next/head'
import Header from '../../components/Header'
import CookieBanner from '../../components/CookieBanner'
import Footer from '../../components/Footer'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

export default function Page(){ 
  return (
    <>
      <Head>
        <title>Privacy Policy</title>
        <meta name="description" content="<h1>Privacy Policy</h1><p>We use your data only to process bookings and answer inquiries.</p>" />
        <meta property="og:title" content="Privacy Policy" />
        <meta property="og:description" content="<h1>Privacy Policy</h1><p>We use your data only to process bookings and answer inquiries.</p>" />
      </Head>
      <Header />
      <main className="container" style={paddingTop:24,paddingBottom:48}>
        <div className="card"><h1>Privacy Policy</h1><p>We use your data only to process bookings and answer inquiries.</p></div>
      </main>
      <CookieBanner />
      <Footer />
    </>
  )
}

export async function getStaticProps({ locale }){
  return { props: { ...(await serverSideTranslations(locale || 'en', ['privacy'])) } }
}
