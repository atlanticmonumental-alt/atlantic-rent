    import Head from 'next/head'
    import Header from '../../components/Header'
    import CookieBanner from '../../components/CookieBanner'
    import Footer from '../../components/Footer'
    import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

    export default function Page(){ 
      return (
        <>
          <Head>
            <title>Reservation</title>
            <meta name="description" content="<h1>Reservation</h1> <p>Fill in the details and send via WhatsApp or Email.</p> <form onsubmit="return false">   <div style="display:flex;ga" />
            <meta property="og:title" content="Reservation" />
            <meta property="og:description" content="<h1>Reservation</h1> <p>Fill in the details and send via WhatsApp or Email.</p> <form onsubmit="return false">   <div style="display:flex;ga" />
          </Head>
          <Header />
          <main className="container" style={paddingTop:24,paddingBottom:48}>
            <div className="card"><h1>Reservation</h1>
<p>Fill in the details and send via WhatsApp or Email.</p>
<form onsubmit="return false">
  <div style="display:flex;gap:8px;flex-wrap:wrap">
    <input name="name" placeholder="Name" style="padding:.5rem;border:1px solid #e5e7eb;border-radius:.375rem;width:100%"/>
    <input name="email" placeholder="Email" style="padding:.5rem;border:1px solid #e5e7eb;border-radius:.375rem;width:100%"/>
    <input name="phone" placeholder="Phone" style="padding:.5rem;border:1px solid #e5e7eb;border-radius:.375rem;width:100%"/>
    <input name="pickup" type="date" style="padding:.5rem;border:1px solid #e5e7eb;border-radius:.375rem;width:100%"/>
    <input name="dropoff" type="date" style="padding:.5rem;border:1px solid #e5e7eb;border-radius:.375rem;width:100%"/>
    <textarea name="message" placeholder="Message" style="padding:.5rem;border:1px solid #e5e7eb;border-radius:.375rem;width:100%"></textarea>
  </div>
  <div style="margin-top:12px;display:flex;gap:8px">
    <button onclick="sendWA()" class="btn btn-primary">WhatsApp</button>
    <button onclick="sendMail()" class="btn">Email</button>
  </div>
</form>
<script>
function getFields(){ const f=document.forms[0]; return {name:f.name.value||'', email:f.email.value||'', phone:f.phone.value||'', pickup:f.pickup.value||'', dropoff:f.dropoff.value||'', message:f.message.value||''}; }
function sendWA(){ const v=getFields(); const text=encodeURIComponent('Booking Atlantic Rent-a-Car:\nName: '+v.name+'\nEmail: '+v.email+'\nPhone: '+v.phone+'\nPick-up: '+v.pickup+'\nDrop-off: '+v.dropoff+'\nMessage: '+v.message); window.open('https://wa.me/351291762660?text='+text,'_blank'); }
function sendMail(){ const v=getFields(); const subj=encodeURIComponent('Booking - Atlantic Rent-a-Car ('+v.name+')'); const body=encodeURIComponent('Name: '+v.name+'\nEmail: '+v.email+'\nPhone: '+v.phone+'\nPick-up: '+v.pickup+'\nDrop-off: '+v.dropoff+'\nMessage: '+v.message); window.open('mailto:reservations@atlanticrentacar.pt?subject='+subj+'&body='+body); }
</script>
</div>
          </main>
          <CookieBanner />
          <Footer />
        </>
      )
    }

    export async function getStaticProps({ locale }){
      return { props: { ...(await serverSideTranslations(locale || 'en', ['home'])) } }
    }
