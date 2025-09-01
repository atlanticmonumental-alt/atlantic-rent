    import Head from 'next/head'
    import Header from '../../components/Header'
    import CookieBanner from '../../components/CookieBanner'
    import Footer from '../../components/Footer'
    import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

    export default function Page(){ 
      return (
        <>
          <Head>
            <title>Reserva</title>
            <meta name="description" content="<h1>Reserva</h1> <p>Preencha os dados e envie via WhatsApp ou Email.</p> <form onsubmit="return false">   <div style="display:flex;gap:8px;f" />
            <meta property="og:title" content="Reserva" />
            <meta property="og:description" content="<h1>Reserva</h1> <p>Preencha os dados e envie via WhatsApp ou Email.</p> <form onsubmit="return false">   <div style="display:flex;gap:8px;f" />
          </Head>
          <Header />
          <main className="container" style={paddingTop:24,paddingBottom:48}>
            <div className="card"><h1>Reserva</h1>
<p>Preencha os dados e envie via WhatsApp ou Email.</p>
<form onsubmit="return false">
  <div style="display:flex;gap:8px;flex-wrap:wrap">
    <input name="name" placeholder="Nome" style="padding:.5rem;border:1px solid #e5e7eb;border-radius:.375rem;width:100%"/>
    <input name="email" placeholder="Email" style="padding:.5rem;border:1px solid #e5e7eb;border-radius:.375rem;width:100%"/>
    <input name="phone" placeholder="Telefone" style="padding:.5rem;border:1px solid #e5e7eb;border-radius:.375rem;width:100%"/>
    <input name="pickup" type="date" style="padding:.5rem;border:1px solid #e5e7eb;border-radius:.375rem;width:100%"/>
    <input name="dropoff" type="date" style="padding:.5rem;border:1px solid #e5e7eb;border-radius:.375rem;width:100%"/>
    <textarea name="message" placeholder="Mensagem" style="padding:.5rem;border:1px solid #e5e7eb;border-radius:.375rem;width:100%"></textarea>
  </div>
  <div style="margin-top:12px;display:flex;gap:8px">
    <button onclick="sendWA()" class="btn btn-primary">WhatsApp</button>
    <button onclick="sendMail()" class="btn">Email</button>
  </div>
</form>
<script>
function getFields(){ const f=document.forms[0]; return {name:f.name.value||'', email:f.email.value||'', phone:f.phone.value||'', pickup:f.pickup.value||'', dropoff:f.dropoff.value||'', message:f.message.value||''}; }
function sendWA(){ const v=getFields(); const text=encodeURIComponent('Reserva Atlantic Rent-a-Car:\nNome: '+v.name+'\nEmail: '+v.email+'\nTelefone: '+v.phone+'\nPick-up: '+v.pickup+'\nDrop-off: '+v.dropoff+'\nMensagem: '+v.message); window.open('https://wa.me/351291762660?text='+text,'_blank'); }
function sendMail(){ const v=getFields(); const subj=encodeURIComponent('Reserva - Atlantic Rent-a-Car ('+v.name+')'); const body=encodeURIComponent('Nome: '+v.name+'\nEmail: '+v.email+'\nTelefone: '+v.phone+'\nPick-up: '+v.pickup+'\nDrop-off: '+v.dropoff+'\nMensagem: '+v.message); window.open('mailto:reservations@atlanticrentacar.pt?subject='+subj+'&body='+body); }
</script>
</div>
          </main>
          <CookieBanner />
          <Footer />
        </>
      )
    }

    export async function getStaticProps({ locale }){
      return { props: { ...(await serverSideTranslations(locale || 'pt', ['home'])) } }
    }
