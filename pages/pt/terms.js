import Head from 'next/head'
import Header from '../../components/Header'
import CookieBanner from '../../components/CookieBanner'
import Footer from '../../components/Footer'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

export default function Page(){ 
  return (
    <>
      <Head>
        <title>Termos e Condições</title>
        <meta name="description" content="<h1>Termos e Condições</h1><p>Estes são termos padrão de exemplo. Personalize conforme as regras da sua empresa.</p>" />
        <meta property="og:title" content="Termos e Condições" />
        <meta property="og:description" content="<h1>Termos e Condições</h1><p>Estes são termos padrão de exemplo. Personalize conforme as regras da sua empresa.</p>" />
      </Head>
      <Header />
      <main className="container" style={paddingTop:24,paddingBottom:48}>
        <div className="card"><h1>Termos e Condições</h1><p>Estes são termos padrão de exemplo. Personalize conforme as regras da sua empresa.</p></div>
      </main>
      <CookieBanner />
      <Footer />
    </>
  )
}

export async function getStaticProps({ locale }){
  return { props: { ...(await serverSideTranslations(locale || 'pt', ['terms'])) } }
}
