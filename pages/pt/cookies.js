import Head from 'next/head'
import Header from '../../components/Header'
import CookieBanner from '../../components/CookieBanner'
import Footer from '../../components/Footer'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

export default function Page(){ 
  return (
    <>
      <Head>
        <title>Política de Cookies</title>
        <meta name="description" content="<h1>Política de Cookies</h1><p>Utilizamos cookies para melhorar a experiência do utilizador.</p>" />
        <meta property="og:title" content="Política de Cookies" />
        <meta property="og:description" content="<h1>Política de Cookies</h1><p>Utilizamos cookies para melhorar a experiência do utilizador.</p>" />
      </Head>
      <Header />
      <main className="container" style={paddingTop:24,paddingBottom:48}>
        <div className="card"><h1>Política de Cookies</h1><p>Utilizamos cookies para melhorar a experiência do utilizador.</p></div>
      </main>
      <CookieBanner />
      <Footer />
    </>
  )
}

export async function getStaticProps({ locale }){
  return { props: { ...(await serverSideTranslations(locale || 'pt', ['privacy'])) } }
}
