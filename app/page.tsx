'use client';

import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  RadialLinearScale,
} from 'chart.js';
import { Line, Radar } from 'react-chartjs-2';
import styles from "./page.module.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  RadialLinearScale
);

export default function Home() {
  const [activeJourneyTab, setActiveJourneyTab] = useState('journey-awareness');
  const [activeAudienceTab, setActiveAudienceTab] = useState('icp');
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const [currentDate, setCurrentDate] = useState('');

  const journeyData = {
    'journey-awareness': {
      title: 'Phase 1 : Prise de Conscience (Awareness)',
      content: "Le prospect découvre Gust principalement par une recommandation, du bouche-à-oreille ou une prospection directe. À ce stade, les émotions sont positives : <strong>intrigue, curiosité, intérêt</strong>. Gust est perçu comme une solution potentielle à un besoin.",
      emotion: 'Positif'
    },
    'journey-consideration': {
      title: 'Phase 2 : Considération',
      content: "Le premier réflexe du prospect est de vérifier en ligne. La découverte d'un site web aux sections principales inaccessibles transforme l'intérêt en <strong>confusion, frustration, et doute</strong> sur le professionnalisme de l'agence. L'émotion bascule brutalement dans le négatif. C'est le point de friction critique.",
      emotion: 'Très Négatif'
    },
    'journey-decision': {
      title: 'Phase 3 : Décision',
      content: "Si le prospect persévère, l'équipe de Gust doit surcompenser par une excellence relationnelle et commerciale pour remonter la pente. Un contact humain de qualité peut transformer le doute en <strong>espoir</strong> et restaurer la <strong>confiance</strong>.",
      emotion: 'Neutre → Positif'
    },
    'journey-service': {
      title: 'Phase 4 : Prestation (Service)',
      content: "Le moment de vérité où la promesse de l'agence est mise à l'épreuve. Une exécution impeccable, une communication fluide et des résultats tangibles génèrent de la <strong>satisfaction</strong> et de la <strong>sécurité</strong>, renforçant la conviction du client d'avoir fait le bon choix.",
      emotion: 'Très Positif'
    },
    'journey-advocacy': {
      title: 'Phase 5 : Ambassadeur (Advocacy)',
      content: "Un client pleinement satisfait devient un promoteur actif. Il alimente le bouche-à-oreille positif et devient la source de la phase de 'Prise de Conscience' pour de nouveaux prospects, bouclant ainsi un <strong>cercle vertueux</strong>.",
      emotion: 'Excellent'
    }
  };

  const icpData = [
    {
      title: 'Marque de Luxe & Beauté',
      icon: '💎',
      attributes: 'CA > 500M€, présence mondiale, départements marketing structurés.',
      challenges: "Maintenir une image d'exclusivité, engager une audience jeune, trouver des ambassadeurs authentiques."
    },
    {
      title: 'Acteur Agroalimentaire (FMCG)',
      icon: '🍏',
      attributes: 'CA > 1Md€, marques grand public, forte concurrence en distribution.',
      challenges: "Renouveler l'image de marques établies, générer du contenu viral, engager sur les réseaux sociaux."
    },
    {
      title: 'Équipementier Sportif / Événementiel',
      icon: '🏆',
      attributes: 'Marque de renommée mondiale, partenariats avec des athlètes, communication rythmée par les événements.',
      challenges: "Capitaliser sur les moments forts et éphémères, gérer l'image des athlètes, engager les communautés de fans."
    }
  ];

  const personasData = [
    {
      name: 'Charlotte Dubois',
      role: 'Directrice Marketing & Com (Luxe)',
      icon: '👩‍💼',
      goals: 'Assurer la cohérence de l\'image, innover avec des campagnes "buzz", justifier le ROI.',
      pains: 'Crainte de la "fausse note", difficulté à mesurer l\'impact de l\'influence, manque de temps.',
      channels: 'LinkedIn, Vogue Business, Stratégies, événements professionnels.'
    },
    {
      name: 'Maxime Leroy',
      role: 'Brand Manager Senior (FMCG)',
      icon: '👨‍💻',
      goals: 'Atteindre les objectifs de vente, créer des campagnes créatives avec budget contraint, se démarquer.',
      pains: 'Processus de validation internes longs, pression sur les résultats, difficulté à produire du contenu engageant.',
      channels: 'Veille sur Instagram/TikTok, newsletters sectorielles, webinaires d\'agences.'
    }
  ];

  const actionPlanData = [
    {
      priority: 'Priorité 1 : Reconstruire les Fondations Digitales',
      icon: '🏗️',
      summary: "La première étape, non négociable, est de réparer la vitrine digitale de l'agence pour la mettre au niveau de son expertise.",
      actions: [
        "<strong>Finaliser et optimiser le site web :</strong> Rendre toutes les sections accessibles, en particulier 'Nos offres', 'Work' et 'L'agence'. Enrichir la section 'Work' avec des études de cas détaillées (défi, stratégie, résultats).",
        "<strong>Clarifier la proposition de valeur :</strong> Communiquer une vision qui dépasse la simple liste de services.",
        "<strong>S'attaquer à la découvrabilité (SEO) :</strong> Cibler des expressions clés spécifiques comme 'Agence influence Paris' ou 'Agence celebrity marketing luxe' pour contrer le nom générique 'Gust'."
      ]
    },
    {
      priority: 'Priorité 2 : Activer les Canaux Sociaux et Définir une Voix',
      icon: '📢',
      summary: "Une fois la vitrine réparée, il faut y amener du trafic qualifié et construire une image de marque cohérente.",
      actions: [
        "<strong>Développer une stratégie de contenu sur LinkedIn :</strong> Mettre en avant l'expertise via des analyses de tendances, des décryptages de campagnes et des points de vue sur le secteur pour toucher les personas B2B.",
        "<strong>Utiliser Instagram de manière stratégique :</strong> Raconter l'histoire de l'agence, montrer les coulisses, humaniser l'équipe et affirmer une direction artistique forte.",
        "<strong>Définir une 'brand story' claire :</strong> Répondre à la question 'Quelle est notre philosophie de la communication ?' pour se différencier (authenticité, performance, innovation...)."
      ]
    },
    {
      priority: 'Priorité 3 : Explorer de Nouveaux Territoires de Croissance',
      icon: '🚀',
      summary: "Avec des fondations solides, Gust pourra explorer des leviers de croissance plus proactifs et scalables.",
      actions: [
        "<strong>Mettre en place un marketing de contenu (Inbound) :</strong> Créer des contenus à forte valeur ajoutée (livres blancs, webinaires) pour capturer des leads qualifiés.",
        "<strong>Lancer des campagnes Paid Media ciblées :</strong> Utiliser LinkedIn Ads pour promouvoir les contenus et toucher directement les profils des entreprises cibles (ICP).",
        "<strong>Mettre en place une stratégie d'Account-Based Marketing (ABM) :</strong> Pour les comptes à très fort potentiel, déployer une approche sur-mesure combinant prospection personnalisée et contenu dédié."
      ]
    }
  ];

  // Configuration du graphique Chart.js
  const chartData = {
    labels: ['Prise de Conscience', 'Considération', 'Décision', 'Prestation', 'Ambassadeur'],
    datasets: [{
      label: 'Niveau Émotionnel du Prospect',
      data: [4, 1, 3, 4.5, 5],
      borderColor: '#d97706',
      backgroundColor: 'rgba(217, 119, 6, 0.1)',
      tension: 0.4,
      fill: true,
      pointBackgroundColor: '#d97706',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: '#d97706',
      pointRadius: 6,
      pointHoverRadius: 8,
      pointBorderWidth: 3,
      borderWidth: 3,
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        max: 5,
        ticks: {
          callback: function (value: number | string) {
            const labels = {
              0: 'Nul',
              1: 'Très Négatif',
              2: 'Négatif',
              3: 'Neutre',
              4: 'Positif',
              5: 'Excellent'
            };
            return labels[value as keyof typeof labels];
          },
          color: '#64748b'
        },
        grid: {
          color: '#e2e8f0',
          drawBorder: false
        }
      },
      x: {
        ticks: {
          color: '#64748b',
          maxRotation: 0
        },
        grid: {
          display: false
        }
      }
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: '#1e293b',
        titleColor: '#fff',
        bodyColor: '#cbd5e1',
        padding: 12,
        cornerRadius: 8
      }
    }
  } as const;

  // Configuration du graphique radar concurrentiel
  const radarData = {
    labels: ['Site Web & Contenu', 'SEO', 'LinkedIn', 'Instagram/TikTok', 'RP & Awards'],
    datasets: [
      {
        label: 'Agence Gust (Supposé)',
        data: [1, 1, 2, 2, 1],
        borderColor: '#f97316',
        backgroundColor: 'rgba(249, 115, 22, 0.2)',
        borderWidth: 2,
        pointBackgroundColor: '#f97316',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
      },
      {
        label: 'We Are Social',
        data: [5, 4, 5, 4, 4],
        borderColor: '#0284c7',
        backgroundColor: 'rgba(2, 132, 199, 0.2)',
        borderWidth: 2,
        pointBackgroundColor: '#0284c7',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
      },
      {
        label: 'ODW',
        data: [4, 3, 4, 4, 5],
        borderColor: '#16a34a',
        backgroundColor: 'rgba(22, 163, 74, 0.2)',
        borderWidth: 2,
        pointBackgroundColor: '#16a34a',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
      },
      {
        label: 'Mimetism',
        data: [3, 3, 3, 5, 2],
        borderColor: '#7c3aed',
        backgroundColor: 'rgba(124, 58, 237, 0.2)',
        borderWidth: 2,
        pointBackgroundColor: '#7c3aed',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
      }
    ]
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        angleLines: {
          color: '#e2e8f0',
          lineWidth: 1
        },
        grid: {
          color: '#e2e8f0',
          lineWidth: 1
        },
        pointLabels: {
          color: '#475569'
        },
        ticks: {
          backdropColor: 'rgba(255, 255, 255, 0.8)',
          color: '#64748b',
          stepSize: 1
        },
        min: 0,
        max: 5
      }
    },
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#334155',
          padding: 20,
          usePointStyle: true
        }
      },
      tooltip: {
        backgroundColor: '#1e293b',
        titleColor: '#fff',
        bodyColor: '#cbd5e1',
        padding: 12,
        cornerRadius: 8
      }
    }
  } as const;

  useEffect(() => {
    const date = new Date().toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    setCurrentDate(date);
  }, []);

  // Scroll to section functionality
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      const navLinks = document.querySelectorAll(`.${styles.navLink}`);

      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 80) {
          current = section.getAttribute('id') || '';
        }
      });

      navLinks.forEach(link => {
        link.classList.remove(styles.active);
        const href = link.getAttribute('href');
        if (href && href.includes(current)) {
          link.classList.add(styles.active);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <div className={styles.navContent}>
            <div className={styles.logo}>
              <h1>Analyse Stratégique <span className={styles.brandName}>Gust</span></h1>
            </div>
            <div className={styles.navLinks}>
              <a href="#diagnostic" className={styles.navLink}>Diagnostic</a>
              <a href="#audience" className={styles.navLink}>Audience</a>
              <a href="#concurrents" className={styles.navLink}>Concurrents</a>
              <a href="#plan-action" className={styles.navLink}>Plan d&apos;Action</a>
            </div>
          </div>
        </nav>
      </header>

      <main className={styles.main}>
        {/* Section Diagnostic */}
        <section id="diagnostic" className={styles.section}>
          <h2 className={styles.sectionTitle}>Le Diagnostic : Un Parcours Client Rompu</h2>
          <p className={styles.sectionDescription}>
            L&apos;analyse révèle une faille critique dans l&apos;expérience digitale de l&apos;Agence Gust.
            Alors que la première impression est positive, la phase de recherche en ligne crée une chute émotionnelle brutale,
            mettant en péril l&apos;acquisition de nouveaux clients. Ce graphique illustre le &quot;moment de vérité&quot; raté qui doit être corrigé en priorité.
          </p>

          <div className={styles.chartContainer}>
            <h3 className={styles.chartTitle}>Courbe Émotionnelle du Prospect</h3>
            <div className={styles.chartWrapper}>
              <Line data={chartData} options={chartOptions} />
            </div>
          </div>

          <div className={styles.journeyTabs}>
            <div className={styles.tabButtons}>
              {Object.entries(journeyData).map(([key]) => (
                <button
                  key={key}
                  className={`${styles.tabButton} ${activeJourneyTab === key ? styles.active : ''}`}
                  onClick={() => setActiveJourneyTab(key)}
                >
                  {key === 'journey-awareness' ? '1. Prise de Conscience' :
                    key === 'journey-consideration' ? '2. Considération' :
                      key === 'journey-decision' ? '3. Décision' :
                        key === 'journey-service' ? '4. Prestation' : '5. Ambassadeur'}
                </button>
              ))}
            </div>
            <div className={styles.tabContent}>
              <h4 className={styles.tabContentTitle}>{journeyData[activeJourneyTab as keyof typeof journeyData].title}</h4>
              <p dangerouslySetInnerHTML={{ __html: journeyData[activeJourneyTab as keyof typeof journeyData].content }}></p>
            </div>
          </div>
        </section>

        {/* Section Audience */}
        <section id="audience" className={styles.section}>
          <h2 className={styles.sectionTitle}>L&apos;Audience Cible : Qui sont les Clients de Gust ?</h2>
          <p className={styles.sectionDescription}>
            Pour une stratégie d&apos;acquisition efficace, il est crucial de comprendre précisément qui l&apos;on cherche à atteindre.
            L&apos;analyse a permis de définir des profils de clients idéaux (ICP) et de leur donner vie à travers des personas détaillés.
            Ces profils guident chaque action marketing et commerciale.
          </p>

          <div className={styles.audienceToggle}>
            <button
              className={`${styles.toggleButton} ${activeAudienceTab === 'icp' ? styles.active : ''}`}
              onClick={() => setActiveAudienceTab('icp')}
            >
              Profils Clients Idéaux (ICP)
            </button>
            <button
              className={`${styles.toggleButton} ${activeAudienceTab === 'personas' ? styles.active : ''}`}
              onClick={() => setActiveAudienceTab('personas')}
            >
              Buyer Personas
            </button>
          </div>

          {activeAudienceTab === 'icp' && (
            <div className={styles.cardsGrid}>
              {icpData.map((icp, index) => (
                <div key={index} className={styles.card}>
                  <div className={styles.cardIcon}>{icp.icon}</div>
                  <h4 className={styles.cardTitle}>{icp.title}</h4>
                  <p className={styles.cardAttributes}>{icp.attributes}</p>
                  <p className={styles.cardChallenges}><strong>Défis :</strong> {icp.challenges}</p>
                </div>
              ))}
            </div>
          )}

          {activeAudienceTab === 'personas' && (
            <div className={styles.personasGrid}>
              {personasData.map((persona, index) => (
                <div key={index} className={styles.personaCard}>
                  <div className={styles.personaHeader}>
                    <div className={styles.personaIcon}>{persona.icon}</div>
                    <div>
                      <h4 className={styles.personaName}>{persona.name}</h4>
                      <p className={styles.personaRole}>{persona.role}</p>
                    </div>
                  </div>
                  <div className={styles.personaDetails}>
                    <p><strong>Objectifs :</strong> {persona.goals}</p>
                    <p><strong>Points de douleur :</strong> {persona.pains}</p>
                    <p><strong>Canaux :</strong> {persona.channels}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Section Concurrents */}
        <section id="concurrents" className={styles.section}>
          <h2 className={styles.sectionTitle}>Écosystème Concurrentiel : Se Mesurer aux Leaders</h2>
          <p className={styles.sectionDescription}>
            Gust n&apos;évolue pas en vase clos. L&apos;agence fait face à des concurrents aux positionnements clairs et aux stratégies d&apos;acquisition matures.
            Ce graphique compare Gust à trois acteurs clés sur des canaux fondamentaux. Il met en lumière les domaines où Gust doit impérativement investir pour exister.
          </p>

          <div className={styles.competitorContainer}>
            <h3 className={styles.chartTitle}>Positionnement Concurrentiel sur les Canaux d&apos;Acquisition</h3>
            <div className={styles.chartWrapper}>
              <Radar data={radarData} options={radarOptions} />
            </div>
          </div>
        </section>

        {/* Section Plan d'Action */}
        <section id="plan-action" className={styles.section}>
          <h2 className={styles.sectionTitle}>Le Plan d&apos;Action : Reconstruire et Croître</h2>
          <p className={styles.sectionDescription}>
            Face à ce diagnostic, une approche hiérarchisée est essentielle. Les recommandations suivantes sont organisées par ordre de priorité
            pour d&apos;abord colmater les brèches, puis construire des bases solides, et enfin accélérer la croissance de manière durable.
          </p>

          <div className={styles.accordion}>
            {actionPlanData.map((item, index) => (
              <div key={index} className={styles.accordionItem}>
                <button
                  className={styles.accordionHeader}
                  onClick={() => setOpenAccordion(openAccordion === index ? null : index)}
                >
                  <span className={styles.accordionHeaderContent}>
                    <span className={styles.accordionIcon}>{item.icon}</span>
                    <span>
                      <span className={styles.accordionTitle}>{item.priority}</span>
                      <span className={styles.accordionSummary}>{item.summary}</span>
                    </span>
                  </span>
                  <span className={`${styles.accordionChevron} ${openAccordion === index ? styles.open : ''}`}>
                    +
                  </span>
                </button>
                <div className={`${styles.accordionContent} ${openAccordion === index ? styles.open : ''}`}>
                  <ul className={styles.actionList}>
                    {item.actions.map((action, actionIndex) => (
                      <li key={actionIndex} dangerouslySetInnerHTML={{ __html: action }}></li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p>Rapport Interactif - Analyse Stratégique pour l&apos;Agence Gust</p>
          <p className={styles.footerDate}>Généré le {currentDate}</p>
        </div>
      </footer>
    </div>
  );
}

