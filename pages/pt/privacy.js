import Head from 'next/head'
import Header from '../../components/Header'
import CookieBanner from '../../components/CookieBanner'
import Footer from '../../components/Footer'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

export default function Page(){ 
  return (
    <>
      <Head>
        <title>Política de Privacidade</title>
        <meta name="description" content="<h1>Política de Privacidade</h1><p>Utilizamos os seus dados apenas para processar reservas e responder a pedidos.</p>" />
        <meta property="og:title" content="Política de Privacidade" />
        <meta property="og:description" content="<h1>Política de Privacidade</h1><p>Utilizamos os seus dados apenas para processar reservas e responder a pedidos.</p>" />
      </Head>
      <Header />
      <main className="container" style={paddingTop:24,paddingBottom:48}>
        <div className="card"><h1>Política de Privacidade</h1><p>Utilizamos os seus dados apenas para processar reservas e responder a pedidos.</p></div>
      </main>
      <CookieBanner />
      <Footer />
    </>
  )
}

export async function getStaticProps({ locale }){
  return { props: { ...(await serverSideTranslations(locale || 'pt', ['privacy'])) } }
}
