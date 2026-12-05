import {getCatalog} from './content';
import {localizedPath} from './paths';
import {company} from './company';
import {photos} from './photos';

// The host serves the site on www and 308-redirects the bare domain there, so every
// canonical, hreflang and sitemap URL must use www; otherwise each points to a redirect.
const configuredOrigin = new URL(process.env.SITE_URL || 'https://www.whitestonegmbh.de');
if (configuredOrigin.hostname === 'whitestonegmbh.de') configuredOrigin.hostname = 'www.whitestonegmbh.de';
export const siteOrigin = configuredOrigin.origin;
const descriptions = {
 '/':[['Reinigung, Regalservice und Haushalt in München','White Stone betreut Gebäude, Verkaufsflächen und private Haushalte. Entdecken Sie unsere drei Leistungsbereiche und fragen Sie Ihren Einsatz in München an.'],['Cleaning, shelf services and household help in Munich','Explore cleaning for buildings, retail shelf services and household help in Munich. Find the right service and request a personal quote from White Stone.']],
 '/leistungen':[['Unsere drei Leistungsbereiche','Vergleichen Sie Reinigung, Regalservice und Haushalt. Finden Sie die passende Unterstützung für Gewerbe, Einzelhandel oder Ihr Zuhause.'],['Our three service areas','Compare commercial cleaning, retail shelf services and household help. Choose the support that fits your building, shop or home.']],
 '/reinigung':[['Gebäudereinigung in München','Glas, Büro, Hotel, Baustelle, Fassade, Kita und Schule: Sieben Reinigungsleistungen im Überblick.'],['Building cleaning in Munich','Explore seven cleaning specialities for glass, offices, hotels, construction sites, façades, nurseries and schools, including scope and scheduling.']],
 '/regalservice':[['Regalservice und Warenverräumung in München','Regalbefüllung, Warenrotation, Preiskontrolle und Aktionsaufbau für Ihre Filiale. So plant White Stone den Einsatz mit Ihrer Marktleitung.'],['Retail shelf services in Munich','Shelf replenishment, stock rotation, price checks and promotional displays for your store. Find out how we plan each shift with the store manager.']],
 '/haushalt':[['Haushaltshilfe in München mit Preisrechner','Planen Sie die Reinigung für Ihren Haushalt. Berechnen Sie ein Preisbeispiel je Besuch und stellen Sie Ihre persönliche Anfrage.'],['Household help in Munich and cost calculator','Plan cleaning for your home. Estimate the cost of one visit or regular support, then request an individual quote.']],
 '/ueber-uns':[['Über White Stone in München','Lernen Sie White Stone kennen: unsere Arbeitsweise, unsere Einsatzgebiete und unser Umgang mit Materialien, Ressourcen und Ihrem Zeitplan.'],['About White Stone in Munich','Learn how White Stone coordinates building care, retail services and household visits, from planning and material selection to a clear handover.']],
 '/team':[['Geschäftsführer Saqib Ali','Saqib Ali ist Geschäftsführer der White Stone GmbH. Lernen Sie Ihren Ansprechpartner für Reinigung, Regalservice und Haushalt kennen.'],['Managing director Saqib Ali','Meet Saqib Ali, managing director of White Stone GmbH and your contact for coordinating cleaning, shelf services and household support.']],
 '/ratgeber':[['Ratgeber für Reinigung, Handel und Haushalt','Praktische Beiträge zu Gebäude- und Glaspflege, Warenpräsentation und Haushaltshilfe. Finden Sie Hinweise für die Planung Ihres nächsten Einsatzes.'],['Guides to cleaning, retail and home care','Practical guidance on building care, shelf presentation and household support. Find checklists and advice to prepare for your next service visit.']],
 '/kontakt':[['Kontakt und Angebotsanfrage','Schreiben Sie White Stone über das Kontaktformular. Nennen Sie Ihren Standort, die gewünschten Leistungen und den vorgesehenen Termin.'],['Contact and quote enquiries','Contact White Stone about a single visit or regular support. Tell us your location, the services you need and your preferred date.']],
 '/impressum':[['Impressum','Unternehmensangaben und Informationen zur Geschäftsführung der White Stone GmbH.'],['Legal notice','Company information and details of the management of White Stone GmbH.']],
 '/datenschutz':[['Datenschutz','Informationen zur Verarbeitung von Anfragen, Kontaktangaben und technischen Verbindungsdaten auf der Website der White Stone GmbH.'],['Privacy information','How White Stone handles enquiry details, household estimates and technical connection data on this website.']],
 '/agb':[['Allgemeine Geschäftsbedingungen (AGB)','Allgemeine Geschäftsbedingungen der White Stone GmbH für Gebäudereinigung, Regalservice und Haushaltshilfe.'],['Terms and Conditions','General Terms and Conditions of White Stone GmbH for building cleaning, shelf services and household support.']]
};
// Search-result titles only (the <title> tag and social previews). Visible page headings keep
// page.title; these target the phrases people type into Google for Munich.
const searchTitles = {
 '/':['Reinigungsfirma München: Gebäudereinigung, Regalservice & Haushaltshilfe','Cleaning Company Munich: Commercial Cleaning, Shelf Services & Household Help'],
 '/leistungen':['Reinigungsdienstleistungen München: Gebäude, Handel & Haushalt','Cleaning Services in Munich: Buildings, Retail & Homes'],
 '/reinigung':['Gebäudereinigung München: Büro, Glas, Hotel, Fassade, Kita & Schule','Commercial Cleaning Munich: Office, Window, Hotel, Facade & Schools'],
 '/regalservice':['Regalservice & Warenverräumung München für den Einzelhandel','Retail Shelf Services & Merchandising in Munich'],
 '/haushalt':['Haushaltshilfe München: Haushaltsreinigung mit Preisrechner','Household Help & House Cleaning in Munich with Cost Calculator'],
 '/ueber-uns':['Über White Stone – Ihre Reinigungsfirma aus München','About White Stone – Your Cleaning Company in Munich'],
 '/team':['Geschäftsführer Saqib Ali – White Stone Reinigung München','Managing Director Saqib Ali – White Stone Cleaning Munich'],
 '/ratgeber':['Ratgeber Reinigung: Tipps für Gebäude, Handel & Haushalt','Cleaning Guides: Tips for Buildings, Retail & Homes'],
 '/kontakt':['Kontakt & Angebot anfragen – Reinigungsfirma München','Contact & Request a Quote – Cleaning Company Munich']
};
export function routeRecords(lang='de'){
 const {cleaningServices,adviceArticles}=getCatalog(lang);
 const commonPhotos={'/':'glas','/reinigung':'reinigung','/leistungen':'buero','/regalservice':'regalservice_mitarbeiter','/haushalt':'haushalt','/ueber-uns':'buero','/team':'ali','/ratgeber':'glas','/kontakt':'reinigung_card'};
 return [
   ...Object.entries(descriptions).map(([key,pair])=>{const [title,description]=pair[lang==='en'?1:0];return {key,title,description,photo:commonPhotos[key]||'reinigung'};}),
   ...cleaningServices.map(service=>({key:'/reinigung/'+service.slug,title:service.title,description:service.summary,photo:service.photoKey,service})),
   ...adviceArticles.map(article=>({key:'/ratgeber/'+article.slug,title:article.title,description:article.summary,photo:article.photoKey,article}))
 ];
}
export function absolute(key,lang){return siteOrigin+localizedPath(key,lang);}
export function pageMetadata(page,lang){
 const searchTitle = searchTitles[page.key]?.[lang === 'en' ? 1 : 0];
 const localTitle = searchTitle || (page.service &&!/münchen|munich/i.test(page.title)
   ? page.title + (lang === 'en' ? ' in Munich' : ' in München') : page.title);
 const title=localTitle+' | White Stone GmbH', url=absolute(page.key,lang),image=siteOrigin+photos[page.photo].src;
 const verification = page.key === '/' && process.env.GOOGLE_SITE_VERIFICATION
   ? {google: process.env.GOOGLE_SITE_VERIFICATION} : undefined;
 return {title,verification,description:page.description,robots:process.env.VERCEL_ENV==='preview'?{index:false,follow:false}:{index:true,follow:true,googleBot:{'max-image-preview':'large'}},alternates:{canonical:url,languages:{de:absolute(page.key,'de'),en:absolute(page.key,'en'),'x-default':absolute(page.key,'de')}},
 openGraph:{type:page.article?'article':'website',siteName:'White Stone GmbH',locale:lang==='en'?'en_GB':'de_DE',alternateLocale:lang==='en'?'de_DE':'en_GB',title,description:page.description,url,images:[{url:image,width:photos[page.photo].width,height:photos[page.photo].height}]},
 twitter:{card:'summary_large_image',title,description:page.description,images:[image]},
 // Regional signals for search engines that read them (Bing, regional directories).
 other:{'geo.region':'DE-BY','geo.placename':'München'}};
}
export function schemaGraph(page,lang){
 const url=absolute(page.key,lang),org=siteOrigin+'/#company',home=absolute('/',lang);
 const catalog=getCatalog(lang);
 const offers=[...catalog.cleaningServices.map(s=>({name:s.title,url:absolute('/reinigung/'+s.slug,lang)})),
  {name:catalog.retailService.shortTitle,url:absolute('/regalservice',lang)},
  {name:catalog.householdService.shortTitle,url:absolute('/haushalt',lang)}];
 const records=[{'@type':['LocalBusiness','HousekeepingService'],'@id':org,name:company.name,legalName:company.name,alternateName:['White Stone','White Stone München','whitestonegmbh'],url:siteOrigin,
 logo:siteOrigin+'/assets/white-stone-logo.png',image:siteOrigin+photos.reinigung_card.src,
 ...(company.email && {email:company.email}), ...(company.phone && {telephone:[company.phone,company.mobile].filter(Boolean)}),
 address:{'@type':'PostalAddress',...company.postal},
 areaServed:{'@type':'City',name:'München'},
 knowsLanguage:['de','en'],
 ...(company.phone && {contactPoint:{'@type':'ContactPoint',contactType:'customer service',telephone:company.phone,...(company.email && {email:company.email}),areaServed:'DE',availableLanguage:['German','English']}}),
 hasOfferCatalog:{'@type':'OfferCatalog',name:lang==='en'?'Services':'Leistungen',itemListElement:offers.map(o=>({'@type':'Offer',itemOffered:{'@type':'Service',name:o.name,url:o.url}}))}}];
 const isService=page.service||['/reinigung','/regalservice','/haushalt'].includes(page.key);
 const type=page.article?'Article':isService?'Service':page.key==='/kontakt'?'ContactPage':page.key==='/ueber-uns'?'AboutPage':'WebPage';
 const item={'@type':type,'@id':url+'#content',url,name:page.title,description:page.description,image:siteOrigin+photos[page.photo].src};
 if(isService){item.provider={'@id':org};item.areaServed={'@type':'City',name:'München'};item.serviceType=page.service?.shortTitle||page.title;}else item.inLanguage=lang;
 if(page.article){item.datePublished=page.article.date;item.dateModified=page.article.date;item.headline=page.title;item.author={'@id':org};item.publisher={'@id':org};item.mainEntityOfPage=url;}
 records.push(item);
 if(page.key!=='/'){
  const crumbs=[{name:lang==='en'?'Home':'Startseite',item:home}];
  if(page.article||page.service){const parent=page.article?'/ratgeber':'/reinigung';crumbs.push({name:descriptions[parent][lang==='en'?1:0][0],item:absolute(parent,lang)});}
  crumbs.push({name:page.title,item:url});records.push({'@type':'BreadcrumbList',itemListElement:crumbs.map((c,i)=>({'@type':'ListItem',position:i+1,...c}))});
 }else records.push({'@type':'WebSite','@id':siteOrigin+'/#website',name:'White Stone GmbH',alternateName:['White Stone','White Stone München'],url:siteOrigin,inLanguage:['de','en'],publisher:{'@id':org}});
 return {'@context':'https://schema.org','@graph':records};
}
