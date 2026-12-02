import { CurriculumDossier } from '@/components/CurriculumDossier';
import { PROFILE } from '@/data/jairo';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': '#profile-page',
      name: `${PROFILE.name} — Currículo Executivo`,
      inLanguage: 'pt-BR',
      description:
        'Currículo executivo de Jairo Araujo Rocha em Vitória da Conquista (BA): mais de 30 anos em pós-vendas automotivo, consultoria comercial, perícia de sinistros e planejamento operacional.',
      mainEntity: {
        '@id': '#person-jairo',
      },
    },
    {
      '@type': 'Person',
      '@id': '#person-jairo',
      name: PROFILE.name,
      jobTitle:
        'Gestor de Pós-vendas, Consultor Comercial, Perito Automotivo e Planejamento Operacional',
      description:
        'Profissional baseado em Vitória da Conquista (BA) com mais de 30 anos de experiência em pós-vendas automotivo, consultoria comercial, regulação de sinistros e planejamento operacional.',
      email: `mailto:${PROFILE.email}`,
      telephone: '+55-73-98118-7114',
      worksFor: {
        '@type': 'Organization',
        name: 'JD Auto Center',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Vitória da Conquista',
        addressRegion: 'BA',
        addressCountry: 'BR',
      },
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'FASB' },
        { '@type': 'CollegeOrUniversity', name: 'UNIME' },
        { '@type': 'CollegeOrUniversity', name: 'UNIFACS' },
      ],
      knowsAbout: [
        'Gestão de Pós-vendas Automotivo',
        'Gestão de Equipes',
        'Consultoria Comercial e Frotas',
        'Perícia e Regulação de Sinistros',
        'Planejamento e Controle Operacional',
        'Gestão de Cronogramas e Custos',
        'Audatex',
        'Logística Empresarial',
        'CRM e Indicadores CSI',
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <CurriculumDossier />
    </>
  );
}
