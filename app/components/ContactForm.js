'use client';
import {language} from '../lib/language';
import {useId,useRef,useState} from 'react';

const WEB3FORMS_KEY = '56817e00-58b1-4168-9fb8-789862ade95d';

export default function ContactForm({lang='de', household=false,estimate='',topic=''}) {
  const {t, url} = language(lang);
  const de = lang !== 'en';
  
 const [status,set]=useState('idle'), [error,setError]=useState('');const lock=useRef(false),id=useId();
 async function submit(e){
   e.preventDefault();if(lock.current)return;const form=e.currentTarget;
   const formData=new FormData(form);
   if(String(formData.get('ws_hp_check')||'').trim()){set('sent');form.reset();return;}
   const first=String(formData.get('first')||'').trim();
   const last=String(formData.get('last')||'').trim();
   const email=String(formData.get('email')||'').trim();
   const phone=String(formData.get('phone')||'').trim();
   const zip=String(formData.get('zip')||'').trim();
   const message=String(formData.get('message')||'').trim();
   const fullName=`${first} ${last}`.trim();
   // Unique subject per enquiry: Gmail groups mails with identical subjects into one
   // conversation, which made separate enquiries look like a single (or missing) email.
   const ref=new Date().toISOString().replace(/\D/g,'').slice(2,14);
   const payload={
     access_key:WEB3FORMS_KEY,
     name:fullName,
     // Constant sender name: a visitor's name as display name next to notify@web3forms.com
     // looks like spoofing to Gmail's spam filter.
     from_name:'White Stone Website',
     replyto:email,
     subject:`White Stone | ${household?'Haushaltsanfrage':'Kontaktanfrage'}${topic?` (${topic})`:''} von ${fullName} · #${ref}`,
     first,
     last,
     email,
     ...(phone?{phone}:{}),
     ...(zip?{zip}:{}),
     message,
     kind:household?'haushalt':'kontakt',
     ...(topic?{topic}:{}),
     ...(estimate?{estimate}:{})
   };
   lock.current=true;set('sending');setError('');
   try{
     const res=await fetch('https://api.web3forms.com/submit',{
       method:'POST',
       headers:{'Content-Type':'application/json','Accept':'application/json'},
       body:JSON.stringify(payload)
     });
     const raw=await res.text();
     let data={};
     try{data=JSON.parse(raw);}catch{}
     if(!res.ok||!data.success)throw Error(data.message||t("Der Versand ist fehlgeschlagen. Bitte versuchen Sie es erneut."));
     set('sent');form.reset();
     window.dispatchEvent(new CustomEvent('whitestone:enquiry-sent', {
       detail: {form: household ? 'household' : 'contact', language: lang}
     }));
   }catch(err){
     setError(err.message==='Failed to fetch'?t("Die Verbindung ist unterbrochen. Ihre Eingaben bleiben erhalten."):err.message);
     set('idle');
   }
   finally{lock.current=false;}
 }
 if(status==='sent')return <div className="ws-receipt" role="status"><b aria-hidden="true">✓</b><h3>{t("Vielen Dank für Ihre Anfrage.")}</h3><p>{t("Ihre Nachricht wurde erfolgreich versendet. Wir melden uns unter den angegebenen Kontaktdaten bei Ihnen.")}</p><button className="ws-text-link" onClick={()=>set('idle')}>{t("Weitere Anfrage stellen ↗")}</button></div>;
 return <form className="ws-form" onSubmit={submit} aria-label={household?t("Anfrage für den Haushalt"):t("Kontaktanfrage")}><div className="ws-fields">
  <label>{t("Vorname")}<input name="first" autoComplete="given-name" maxLength="80" required/></label>
  <label>{t("Nachname")}<input name="last" autoComplete="family-name" maxLength="80" required/></label>
  <label>{t("E-Mail-Adresse")}<input name="email" type="email" autoComplete="email" maxLength="254" required/></label>
  <label>{de?"Handynummer ":t("Telefonnummer ")}<small>{de?"(optional)":t("(freiwillig)")}</small><input name="phone" type="tel" autoComplete="tel" maxLength="45"/></label>
  {household&&<label className="ws-full">{t("Postleitzahl des Haushalts ")}<small>{t("(freiwillig)")}</small><input name="zip" autoComplete="postal-code" inputMode="numeric" pattern="[0-9]{5}" maxLength="5" placeholder={t("z. B. 80331")}/></label>}
  <label className="ws-full">{de?"Ihre Nachricht":t("Nachricht")}<textarea name="message" rows="5" minLength="3" maxLength="5000" required placeholder={household?t("Welche Aufgaben möchten Sie abgeben?"):(de?undefined:t("Wobei können wir Sie unterstützen?"))}/></label></div>
  <div className="ws-hp" aria-hidden="true"><label htmlFor={id}>{t("Internetseite")}</label><input id={id} name="ws_hp_check" tabIndex="-1" autoComplete="new-password"/></div>
  <p className="ws-form-note">{t("Wir verwenden diese Angaben, um Ihre Anfrage zu beantworten. ")}<a href={url("/datenschutz")}>{t("Datenschutzhinweise")}</a></p>
  {error&&<p role="alert" className="ws-error">{error}</p>}
  <button className="ws-go" type="submit" disabled={status==='sending'}>{status==='sending'?t("Wird gesendet …"):(de?"Nachricht senden":t("Senden"))}<span aria-hidden="true">↗</span></button>
 </form>;
}
