// /llms.txt: a plain-text site summary that AI search tools (ChatGPT, Perplexity, Gemini)
// read to understand and cite the business. Built from the same records as the sitemap.
import {absolute, routeRecords} from '../lib/search';
import {company} from '../lib/company';

export const dynamic = 'force-static';

export function GET() {
  const pages = routeRecords('de');
  const line = p => `- [${p.title}](${absolute(p.key, 'de')}): ${p.description}`;
  const section = (heading, list) => list.length ? `## ${heading}\n\n${list.map(line).join('\n')}\n` : '';
  const main = pages.filter(p => !p.service && !p.article && !['/impressum', '/datenschutz', '/agb'].includes(p.key));
  const text = [
    `# ${company.name}`,
    '',
    `> Reinigungsfirma in München: Gebäudereinigung, Regalservice für den Einzelhandel und Haushaltshilfe. Adresse: ${company.address}. Telefon: ${company.phone}, ${company.mobile}. E-Mail: ${company.email}. Website auf Deutsch und Englisch (${absolute('/', 'en')}).`,
    '',
    section('Hauptseiten', main),
    section('Reinigungsleistungen in München', pages.filter(p => p.service)),
    section('Ratgeber', pages.filter(p => p.article))
  ].join('\n');
  return new Response(text, {headers: {'Content-Type': 'text/plain; charset=utf-8'}});
}
