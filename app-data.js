// ============================================================
// DROIT ADMINISTRATIF L2 — DATA
// ============================================================

const JURIS_DATA = [
  // SOURCES
  { id:'j1', year:'1873', court:'TC', name:'Blanco', theme:'Responsabilité', tag:'★ Fondateur', summary:'Autonomie du droit administratif. Les règles de la responsabilité de l\'État ne sont ni générales ni absolues. Compétence du juge administratif.' },
  { id:'j2', year:'1936', court:'CE Sect.', name:'Arrighi', theme:'Sources', tag:'', summary:'Théorie de la loi-écran : le juge administratif ne contrôle pas la constitutionnalité d\'une loi.' },
  { id:'j3', year:'1950', court:'CE Ass.', name:'Dame Lamotte', theme:'REP', tag:'★ Fondateur', summary:'Le REP est ouvert même sans texte contre tout acte administratif, et assure le respect de la légalité.' },
  { id:'j4', year:'1989', court:'CE Ass.', name:'Nicolo', theme:'Sources', tag:'★ Fondateur', summary:'Le CE accepte d\'écarter une loi française contraire à un traité même postérieure. Fin de la jurisprudence Semoules (1968).' },
  { id:'j5', year:'1989', court:'CE Ass.', name:'Compagnie Alitalia', theme:'Sources', tag:'', summary:'Obligation pour le gouvernement d\'abroger les règlements contraires à une directive et de transposer les directives.' },
  { id:'j6', year:'2009', court:'CE Ass.', name:'Mme Perreux', theme:'Sources', tag:'★', summary:'Tout justiciable peut invoquer une directive non transposée contre un acte individuel si elle est précise, inconditionnelle, et le délai de transposition expiré.' },
  { id:'j7', year:'2016', court:'CE Ass.', name:'Czabaj', theme:'Procédure', tag:'★', summary:'Même sans mention des voies de recours, le recours doit être formé dans un délai raisonnable d\'un an.' },
  { id:'j8', year:'2011', court:'CE Ass.', name:'Danthony et autres', theme:'REP', tag:'★', summary:'Un vice de procédure n\'entraîne pas l\'annulation s\'il n\'a pas exercé d\'influence sur la décision ni privé d\'une garantie.' },
  { id:'j9', year:'2021', court:'CE Ass.', name:'French Data Network', theme:'Sources', tag:'TD', summary:'La Constitution reste la norme suprême. Le juge peut écarter le droit UE pour préserver une exigence constitutionnelle spécifique.' },
  { id:'j10', year:'2002', court:'CE Sect.', name:'Mme Duvignères', theme:'REP', tag:'★', summary:'Distinction circulaires interprétatives (non attaquables) vs circulaires impératives (attaquables en REP).' },
  { id:'j11', year:'2020', court:'CE Sect.', name:'GISTI', theme:'REP', tag:'★', summary:'Toute circulaire ou document de portée générale émanant d\'une autorité publique peut faire l\'objet d\'un REP s\'il produit des effets notables.' },
  { id:'j12', year:'2016', court:'CE Ass.', name:'Fairvesta et NC Numericable', theme:'REP', tag:'', summary:'Extension du REP aux actes de droit souple des autorités de régulation quand ils produisent des effets notables (économiques).' },
  // REP
  { id:'j13', year:'1906', court:'CE', name:'Syndicat patrons coiffeurs Limoges', theme:'REP', tag:'', summary:'Premier arrêt reconnaissant l\'intérêt à agir d\'un syndicat pour défendre les intérêts collectifs de la profession.' },
  { id:'j14', year:'1914', court:'CE', name:'Gomel', theme:'REP', tag:'', summary:'Le juge contrôle la qualification juridique des faits (contrôle normal).' },
  { id:'j15', year:'1916', court:'CE', name:'Camino', theme:'REP', tag:'', summary:'Le juge contrôle l\'exactitude matérielle des faits. Un acte reposant sur des faits inexacts est illégal.' },
  { id:'j16', year:'1933', court:'CE', name:'Benjamin', theme:'REP', tag:'★', summary:'Contrôle de proportionnalité en matière de police : une mesure d\'interdiction totale est illégale si des mesures moins restrictives suffisent.' },
  { id:'j17', year:'1971', court:'CE Ass.', name:'Ville Nouvelle Est', theme:'REP', tag:'★', summary:'Contrôle du bilan coûts-avantages pour les DUP : l\'utilité publique est refusée si les inconvénients l\'emportent sur les avantages.' },
  { id:'j18', year:'2004', court:'CE Ass.', name:'Association AC !', theme:'REP', tag:'★', summary:'Le juge peut moduler dans le temps les effets d\'une annulation pour préserver les situations constituées.' },
  { id:'j19', year:'1976', court:'CE', name:'Comité riverains aéroport Paris-Nord', theme:'REP', tag:'TD', summary:'Vice de forme : l\'absence de signature de l\'auteur d\'un acte constitue un vice de forme entraînant l\'annulation.' },
  { id:'j20', year:'2013', court:'CE Ass.', name:'Dahan', theme:'REP', tag:'', summary:'Le contentieux des sanctions disciplinaires de la fonction publique relève du plein contentieux avec contrôle de proportionnalité.' },
  // PROCÉDURE
  { id:'j21', year:'1979', court:'CE Ass.', name:'Rassemblement nvx avocats de France', theme:'Procédure', tag:'', summary:'PGD du caractère contradictoire de la procédure administrative contentieuse : toute pièce doit être communiquée.' },
  { id:'j22', year:'2001', court:'CE Sect.', name:'Commune de Venelles', theme:'Procédure', tag:'', summary:'La libre administration des collectivités territoriales est une liberté fondamentale au sens du référé-liberté.' },
  // RESPONSABILITÉ
  { id:'j23', year:'1873', court:'TC', name:'Pelletier', theme:'Responsabilité', tag:'★', summary:'Fondation de la distinction faute personnelle / faute de service. Formule de Laferrière : la faute personnelle révèle « l\'homme avec ses faiblesses ».' },
  { id:'j24', year:'1895', court:'CE', name:'Cames', theme:'Responsabilité', tag:'★', summary:'Première responsabilité sans faute fondée sur le risque professionnel subi par les agents.' },
  { id:'j25', year:'1905', court:'CE', name:'Tomaso Grecco', theme:'Responsabilité', tag:'', summary:'La responsabilité du service de police peut être engagée sans faute en cas de risque créé.' },
  { id:'j26', year:'1911', court:'CE Ass.', name:'Anguet', theme:'Responsabilité', tag:'', summary:'Cumul de fautes : une même situation peut révéler à la fois une faute personnelle et une faute de service.' },
  { id:'j27', year:'1918', court:'CE', name:'Lemonnier', theme:'Responsabilité', tag:'', summary:'Cumul de responsabilités : une faute personnelle non dépourvue de tout lien avec le service engage aussi la responsabilité de l\'administration.' },
  { id:'j28', year:'1919', court:'CE', name:'Regnault-Desroziers', theme:'Responsabilité', tag:'★', summary:'Responsabilité sans faute fondée sur le risque exceptionnel créé par l\'administration pour le voisinage.' },
  { id:'j29', year:'1923', court:'CE', name:'Couitéas', theme:'Responsabilité', tag:'', summary:'Responsabilité sans faute : refus d\'exécution d\'une décision de justice pour maintien de l\'ordre public.' },
  { id:'j30', year:'1935', court:'TC', name:'Thépaz', theme:'Responsabilité', tag:'', summary:'Toute infraction pénale ne constitue pas nécessairement une faute personnelle. Une erreur en service = faute de service.' },
  { id:'j31', year:'1938', court:'CE Ass.', name:'Société La Fleurette', theme:'Responsabilité', tag:'★', summary:'Responsabilité sans faute du fait des lois : rupture d\'égalité devant les charges publiques créée par une loi.' },
  { id:'j32', year:'1951', court:'CE Ass.', name:'Laruelle et Delville', theme:'Responsabilité', tag:'★', summary:'Actions récursoires : Laruelle = l\'administration se retourne contre l\'agent. Delville = l\'agent se retourne contre l\'administration.' },
  { id:'j33', year:'1961', court:'CE Ass.', name:'Letisserand', theme:'Responsabilité', tag:'', summary:'Reconnaissance du préjudice moral dans la responsabilité administrative.' },
  { id:'j34', year:'1971', court:'CE Ass.', name:'Dpt du Var c/ Bec frères', theme:'Responsabilité', tag:'★', summary:'Travaux publics : tiers = sans faute / usagers = faute présumée (présomption renversable).' },
  { id:'j35', year:'1973', court:'CE Ass.', name:'Sadoudi', theme:'Responsabilité', tag:'★', summary:'Faute sans lien avec le service : 3 conditions (négligence, moyen régulièrement détenu, risque particulier).' },
  { id:'j36', year:'1978', court:'CE Ass.', name:'Darmont', theme:'Responsabilité', tag:'', summary:'Responsabilité de la justice administrative : faute lourde requise.' },
  { id:'j37', year:'1992', court:'CE Ass.', name:'Époux V.', theme:'Responsabilité', tag:'★', summary:'Abandon de la faute lourde en matière médicale. La faute simple suffit pour engager la responsabilité des hôpitaux.' },
  { id:'j38', year:'2002', court:'CE Ass.', name:'Magiera', theme:'Responsabilité', tag:'★', summary:'Faute simple suffit pour le retard excessif de la justice administrative (délai raisonnable de l\'art. 6 CEDH).' },
  { id:'j39', year:'2011', court:'CE', name:'Krupa', theme:'Responsabilité', tag:'★', summary:'Abandon de la faute lourde en matière fiscale. La faute simple suffit pour l\'administration fiscale.' },
  { id:'j40', year:'1889', court:'CE', name:'Cadot', theme:'Compétence', tag:'★', summary:'Abandon de la théorie du « ministre juge ». Le CE devient juge de droit commun en premier et dernier ressort.' },
  { id:'j41', year:'2013', court:'TC', name:'Bergoend', theme:'Compétence', tag:'★', summary:'Voie de fait : atteinte à la liberté individuelle ou extinction d\'un droit de propriété immobilière (compétence judiciaire).' },
  { id:'j42', year:'1944', court:'CE Sect.', name:'Dame veuve Trompier-Gravier', theme:'REP', tag:'', summary:'PGD des droits de la défense : tout acte défavorable doit être précédé d\'une mise en demeure.' },
  { id:'j43', year:'1925', court:'CE Ass.', name:'Rodière', theme:'REP', tag:'★', summary:'L\'annulation d\'un acte a un effet rétroactif erga omnes : l\'acte est censé n\'avoir jamais existé.' },
  { id:'j44', year:'2008', court:'CE Ass.', name:'Commune d\'Annecy', theme:'Sources', tag:'', summary:'Le principe de précaution de l\'art. 5 de la Charte de l\'environnement a valeur constitutionnelle.' },
  { id:'j45', year:'1963', court:'CE Sect.', name:'Commune de Gavarnie', theme:'Responsabilité', tag:'', summary:'Responsabilité sans faute du fait des règlements légaux causant une rupture d\'égalité devant les charges.' },
  { id:'j46', year:'1949', court:'CE Ass.', name:'Consorts Lecomte', theme:'Responsabilité', tag:'', summary:'Armes à feu : faute simple si la victime était visée, sans faute si elle est un tiers fortuit.' },
  { id:'j47', year:'1995', court:'CE Ass.', name:'Consorts N\'Guyen', theme:'Responsabilité', tag:'', summary:'Responsabilité sans faute de l\'État pour contamination par transfusion sanguine (VIH).' },
  { id:'j48', year:'2010', court:'CE Ass.', name:'Cheriet-Benseghir', theme:'Sources', tag:'', summary:'Le juge apprécie lui-même la condition de réciprocité des traités, sans renvoyer au ministre des Affaires étrangères.' },
  { id:'j49', year:'1987', court:'CC', name:'Conseil de la concurrence', theme:'Compétence', tag:'', summary:'PFRLR : réserve de compétence de la juridiction administrative consacrée comme principe fondamental.' },
  { id:'j50', year:'1953', court:'CE Ass.', name:'de Bayo', theme:'Compétence', tag:'', summary:'Un même organe peut remplir à la fois des fonctions juridictionnelles et administratives.' },
];

const MNEMO_DATA = [
  {
    id: 'm1',
    title: 'Les moyens du REP · « ICPVD »',
    short: 'ICPVD',
    content: 'Légalité externe : Incompétence (MOP) · Comment (Vice de procédure) · Présentation (Vice de forme)\n\nLégalité interne : Violation de la loi · Détournement de pouvoir\n\nFormule : « Il Coche Par Violence Dedans »',
  },
  {
    id: 'm2',
    title: 'Les 3 intensités de contrôle · « Min · Nor · Max »',
    short: 'Min / Nor / Max',
    content: 'Minimum (restreint) : légalité externe + erreur de droit + EMA.\n\nNormal : + qualification juridique des faits (Gomel).\n\nMaximum (bilan) : proportionnalité entière (Ville Nouvelle Est). DUP, police (Benjamin), licenciements protégés.',
  },
  {
    id: 'm3',
    title: 'Référé-liberté · « U.A.L »',
    short: 'U · A · L',
    content: 'U = Urgence caractérisée\nA = Atteinte grave et manifestement illégale\nL = Liberté fondamentale\n\n⚠️ Les 3 conditions sont CUMULATIVES.',
  },
  {
    id: 'm4',
    title: 'Préjudice réparable · « PDCE »',
    short: 'P · D · C · É',
    content: 'P = Personnel\nD = Direct\nC = Certain\nÉ = Évaluable en argent\n\nPour rupture d\'égalité : + SA (Spécial et Anormal)',
  },
  {
    id: 'm5',
    title: 'Resp. sans faute · « RR »',
    short: 'Risque · Rupture',
    content: 'Risque : matériel/physique exceptionnel imposé par l\'administration (Regnault-Desroziers, Consorts Lecomte, Bec frères).\n\nRupture d\'égalité devant les charges publiques (La Fleurette, Couitéas, Gavarnie).',
  },
  {
    id: 'm6',
    title: 'Faute lourde qui reste · « CTJ »',
    short: 'C · T · J',
    content: 'C = Contrôle / Tutelle (préfet)\nT = Terrain de police difficile\nJ = Justice judiciaire (L.141-1 COJ)\n\nSauf retard : Magiera (faute simple).',
  },
  {
    id: 'm7',
    title: 'Types d\'incompétence · « MLT »',
    short: 'M · L · T',
    content: 'Ratione Materiae (la plus fréquente)\nRatione Loci (territoire)\nRatione Temporis (délai)\n\n⚠️ Moyen d\'ORDRE PUBLIC que le juge soulève d\'office.',
  },
  {
    id: 'm8',
    title: 'Test Danthony pour vice de procédure',
    short: 'Influence · Garantie',
    content: 'Deux questions (1 réponse positive = annulation) :\n\n1. Le vice a-t-il exercé une influence sur le sens de la décision ?\n\n2. Le vice a-t-il privé les intéressés d\'une garantie substantielle ?\n\nSi aucune → l\'acte reste légal.',
  },
  {
    id: 'm9',
    title: 'Laruelle / Delville',
    short: 'LA-ruelle = l\'Administration',
    content: 'Laruelle (1951) : L\'Administration se retourne contre l\'agent.\n\nDelville (1951) : L\'agent se retourne contre l\'Administration.\n\nAstuce : « LA-ruelle » commence comme « L\'Administration ».',
  },
  {
    id: 'm10',
    title: 'Exceptions à la loi-écran',
    short: '4 exceptions',
    content: '1. Loi-écran transparent : pas de normes de fond (Sté Smanor, 1986)\n2. Absence de loi : contrôle direct (Sté Eky, 1960)\n3. QPC : contrôle a posteriori via CC\n4. Conventionnalité : Nicolo (1989)',
  },
];

const ARTICLES_DATA = [
  { ref: 'Art. 5 C°', objet: 'Continuité de l\'État par le PdR' },
  { ref: 'Art. 16 C°', objet: 'Pouvoirs exceptionnels en cas de crise grave' },
  { ref: 'Art. 20 al. 2 C°', objet: 'Le gouvernement dispose de l\'administration' },
  { ref: 'Art. 21 C°', objet: 'Pouvoir réglementaire de droit commun du PM' },
  { ref: 'Art. 34 C°', objet: 'Domaine de la loi' },
  { ref: 'Art. 37 C°', objet: 'Domaine du règlement autonome' },
  { ref: 'Art. 38 C°', objet: 'Ordonnances' },
  { ref: 'Art. 55 C°', objet: 'Primauté des traités sur la loi (sous réciprocité)' },
  { ref: 'Art. 61-1 C°', objet: 'Question prioritaire de constitutionnalité (QPC)' },
  { ref: 'L. 521-1 CJA', objet: 'Référé-suspension (urgence + doute sérieux)' },
  { ref: 'L. 521-2 CJA', objet: 'Référé-liberté (urgence + atteinte grave + liberté fondamentale)' },
  { ref: 'L. 521-3 CJA', objet: 'Référé mesures utiles (subsidiaire)' },
  { ref: 'R. 421-1 CJA', objet: 'Délai de recours contentieux de 2 mois' },
  { ref: 'L. 911-1 CJA', objet: 'Injonction positive' },
  { ref: 'L. 911-3 CJA', objet: 'Astreinte prononcée par le juge' },
  { ref: 'CRPA L. 211-2', objet: 'Motivation obligatoire (actes individuels défavorables)' },
  { ref: 'COJ L. 141-1', objet: 'Responsabilité du service judiciaire (faute lourde)' },
  { ref: 'CSP L. 1142-1', objet: 'Aléa thérapeutique · ONIAM' },
];

const CHAPTERS_DATA = [
  {
    id: 'intro',
    num: '00',
    title: 'Vue d\'ensemble',
    subtitle: 'Architecture du cours',
    color: '#1a2332',
    accent: '#b8842d',
    icon: '⚖',
    group: null,
    sections: [
      {
        id: 'intro-s1',
        title: 'L\'architecture du cours',
        blocks: [
          { type: 'para', text: 'Tout le semestre tourne autour d\'une idée simple : l\'administration agit, mais son action doit être contrôlée. Deux axes structurent ce contrôle.' },
          { type: 'two-cols', left: { title: 'Titre 1 & 2 · La légalité', text: 'L\'action de l\'administration doit respecter la hiérarchie des normes. Quand elle ne le fait pas, le juge peut annuler ses actes. Fleuron : le REP.\n\nSources → Limites → Juge → Procédure → Décision.' }, right: { title: 'Titre 3 · La responsabilité', text: 'Quand l\'administration cause un dommage, elle doit le réparer. Régime autonome : parfois pour faute, parfois sans faute.\n\nConditions → Engagement → Réparation.' } },
          { type: 'callout', variant: 'essential', title: 'Les 3 principes fondateurs', text: '§ Principe de légalité : l\'administration est soumise au Droit.\n§ Dualité de juridiction : ordre judiciaire vs ordre administratif.\n§ Autonomie du DA : les règles civiles ne s\'appliquent pas (TC, Blanco, 1873).' },
          { type: 'pyramid', levels: ['Constitution · Bloc de constitutionnalité', 'Traités & Droit de l\'UE (Art. 55)', 'Lois (ordinaires, organiques, référendaires)', 'Jurisprudence & PGD (infra-légi, supra-décrétale)', 'Actes administratifs réglementaires', 'Actes individuels & contrats'] },
        ]
      }
    ]
  },
  {
    id: 'methodo',
    num: '✎',
    title: 'Méthodo cas pratique',
    subtitle: 'La grille du cas pratique',
    color: '#a8321c',
    accent: '#a8321c',
    icon: '✎',
    group: null,
    sections: [
      {
        id: 'methodo-s1',
        title: 'Les 3 questions dans l\'ordre',
        blocks: [
          { type: 'para', text: 'Un cas pratique suit toujours la même grammaire. Avant de foncer dans les règles, pose-toi ces trois questions dans l\'ordre.' },
          { type: 'process', steps: [
            { n:'1', title:'Qualification juridique des faits', text:'Qui fait quoi ? Personne publique ? Quel acte ? Quelle activité ? REP, plein contentieux, référé ou responsabilité ?' },
            { n:'2', title:'Identification du juge compétent', text:'JA ou JJ ? Quel échelon (TA, CAA, CE) ? Exception (voie de fait, emprise, texte attributif) ? TC en jeu ?' },
            { n:'3', title:'Fond et procédure', text:'Qualité pour agir, décision préalable, délai, moyens de légalité externe puis interne, degré de contrôle, décision du juge.' },
          ]},
          { type: 'callout', variant: 'prof', title: 'L\'annotation du prof', text: '« Si question de REP, il faut bien préciser l\'ORGANE EN CAUSE » → identifie précisément l\'auteur de l\'acte (maire, préfet, ministre, AAI…) avant de chercher les règles.\n\n« Si question de justice administrative = probabilité 100% de question de personne publique responsable »' },
          { type: 'callout', variant: 'memo', title: 'Structure type', text: 'Pour chaque problème de droit : Majeure (règle) → Mineure (faits) → Conclusion.\n\nNe cite jamais une jurisprudence sans expliciter ce qu\'elle apporte au raisonnement. 2 arrêts bien exploités > 10 arrêts listés.' },
        ]
      }
    ]
  },
  {
    id: 'titre1',
    num: 'I',
    title: 'Légalité administrative',
    subtitle: 'Sources et limites',
    color: '#2d4a7a',
    accent: '#b8842d',
    icon: '§',
    group: 'Titre 1',
    sections: [
      {
        id: 'ch1-sources',
        title: 'Ch. 1 · Les sources',
        blocks: [
          { type: 'para', text: 'Le DA a ses sources forgées par le juge avant d\'être codifiées. Deux niveaux : sources écrites (Constitution, traités, lois) et non écrites (jurisprudence, PGD).' },
          { type: 'h3', text: 'A. Le bloc de constitutionnalité' },
          { type: 'para', text: 'Il regroupe tout ce qui a valeur constitutionnelle : Constitution du 4/10/1958, Préambule de 1958, DDHC 1789, Préambule de 1946 (PFRLR + PPNNT), Charte de l\'environnement 2004.' },
          { type: 'callout', variant: 'memo', title: 'PFRLR à connaître', text: '§ Liberté d\'association (CE Ass., Amicale des Annamites, 1956)\n§ Droits de la défense\n§ Liberté individuelle\n§ Indépendance de la JA (CC, 1980)\n§ Réserve de compétence JA (CC, 1987, Conseil de la concurrence)\n§ Interdiction d\'extradition politique (CE Ass., Moussa Koné, 1996)\n§ Laïcité (CE, SNES, 2001)' },
          { type: 'callout', variant: 'warning', title: 'La théorie de la loi-écran (CE Sect., Arrighi, 1936)', text: 'Quand une loi s\'interpose entre l\'acte et la Constitution, le JA ne contrôle pas la constitutionnalité.\n\nException : loi-écran transparent (pas de normes de fond → Sté Smanor, 1986). La QPC contourne cette limite depuis 2008.' },
          { type: 'h3', text: 'B. La QPC' },
          { type: 'process', steps: [
            { n:'1', title:'Juge du fond', text:'Examine sans délai. Transmet au CE dans les 8 jours si 3 conditions remplies.' },
            { n:'2', title:'3 conditions cumulatives', text:'Disposition applicable au litige · Non déjà déclarée conforme · Caractère sérieux ou nouveau.' },
            { n:'3', title:'Conseil d\'État', text:'3 mois pour statuer et transmettre (ou non) au CC.' },
            { n:'4', title:'Conseil constitutionnel', text:'3 mois. Abrogation si inconstitutionnelle (avec modulation possible dans le temps).' },
          ]},
          { type: 'callout', variant: 'prof', title: 'Détail procédural', text: 'La QPC se soulève par MÉMOIRE DISTINCT ET MOTIVÉ. Oublier cette précision peut coûter des points.' },
          { type: 'h3', text: 'C. Les traités internationaux' },
          { type: 'juris', ref: 'CE Ass., 20 octobre 1989, Nicolo', tag: '★ Fondateur', text: 'Le CE accepte d\'écarter une loi française contraire à un traité même postérieure. Fin de la jurisprudence Semoules.' },
          { type: 'para', text: 'Conditions pour invoquer un traité : effet direct (CE Sect., GISTI, 1997) · Ratification régulière (Roujansky, 1984) · Publication · Réciprocité appréciée par le juge (Cheriet-Benseghir, 2010).' },
          { type: 'callout', variant: 'essential', title: 'Perreux (2009) à maîtriser absolument', text: 'Depuis Perreux, une directive non transposée peut être invoquée contre un acte réglementaire (toujours) ou individuel (si précise, inconditionnelle, délai expiré).\n\nFrench Data Network (2021) : la Constitution reste suprême sur le droit UE.' },
        ]
      },
      {
        id: 'ch2-limites',
        title: 'Ch. 2 · Les limites à la légalité',
        blocks: [
          { type: 'para', text: 'Trois grandes limites encadrent le principe de légalité : le pouvoir discrétionnaire, les actes de gouvernement, et les circonstances exceptionnelles.' },
          { type: 'h3', text: 'A. Pouvoir discrétionnaire vs compétence liée' },
          { type: 'two-cols', left: { title: 'Compétence liée', text: 'L\'administration est obligée d\'agir d\'une certaine façon. Le juge exerce un contrôle maximum.' }, right: { title: 'Pouvoir discrétionnaire', text: 'L\'administration a le choix. Le juge n\'exerce qu\'un contrôle minimum ou normal (erreur manifeste d\'appréciation).' } },
          { type: 'h3', text: 'B. Les actes de gouvernement' },
          { type: 'para', text: 'Les actes de gouvernement sont insusceptibles de tout recours juridictionnel (ni JA ni JJ). Ce sont les actes relatifs aux rapports entre les pouvoirs constitutionnels et aux relations diplomatiques.' },
          { type: 'h3', text: 'C. Les circonstances exceptionnelles' },
          { type: 'callout', variant: 'warning', title: 'Théorie des circonstances exceptionnelles', text: 'En cas de circonstances graves, l\'administration peut prendre des mesures qui seraient illégales en temps normal (CE, Heyriès, 1918 ; CE, Dames Dol et Laurent, 1919).\n\nLimites : nécessité absolue, fin avec les circonstances.' },
          { type: 'juris', ref: 'Art. 16 C°', tag: 'Important', text: 'Pouvoirs exceptionnels : crise grave menaçant les institutions, indépendance nationale ou intégrité territoriale. Durée limitée par le CC (révision 2008).' },
        ]
      }
    ]
  },
  {
    id: 'titre2a',
    num: 'II-A',
    title: 'Dualité des ordres',
    subtitle: 'Séparation & compétences',
    color: '#4a3a7a',
    accent: '#6a5acd',
    icon: '⚔',
    group: 'Titre 2',
    sections: [
      {
        id: 'dualite-s1',
        title: 'Séparation des ordres',
        blocks: [
          { type: 'para', text: 'La dualité de juridiction est un PFRLR consacré par le CC en 1987 (Conseil de la concurrence). Elle repose historiquement sur la loi des 16-24 août 1790 et le décret du 16 fructidor an III.' },
          { type: 'callout', variant: 'essential', title: 'TC, Blanco, 8 février 1873', text: 'Arrêt fondateur de l\'autonomie du droit administratif. La responsabilité de l\'État ne peut être régie par les principes établis dans le Code civil. Elle n\'est ni générale ni absolue : elle a ses règles spéciales.' },
          { type: 'h3', text: 'Les exceptions : voie de fait et emprise' },
          { type: 'juris', ref: 'TC, Bergoend, 2013', tag: '★', text: 'Voie de fait : atteinte à la liberté individuelle au sens de l\'art. 66 C° OU extinction d\'un droit de propriété immobilière par une décision ou un agissement manifestement insusceptible d\'être rattaché à un pouvoir administratif.' },
          { type: 'para', text: 'Le Tribunal des conflits est composé depuis 2015 de 4 membres du CE et 4 membres de la Cour de cassation. Il tranche les conflits positifs, négatifs, et les conflits de fond (depuis 1932).' },
        ]
      },
      {
        id: 'repartition-s1',
        title: 'Répartition des compétences',
        blocks: [
          { type: 'para', text: 'La compétence du JA repose sur deux critères alternatifs : la présence d\'une personne publique + service public, ou l\'utilisation de prérogatives de puissance publique.' },
          { type: 'callout', variant: 'warning', title: 'Les blocs de compétence judiciaire à connaître', text: 'JJ toujours compétent pour :\n§ Voie de fait (Bergoend, 2013)\n§ Emprise irrégulière sur propriété privée immobilière\n§ État civil et nationalité\n§ Service public judiciaire (L. 141-1 COJ)\n§ Droit du travail des salariés de droit privé\n§ Actes de droit privé des SPIC' },
        ]
      }
    ]
  },
  {
    id: 'titre2b',
    num: 'II-B',
    title: 'Juridiction administrative',
    subtitle: 'Organisation & procédure',
    color: '#2a5a4a',
    accent: '#4a6b5b',
    icon: '⛩',
    group: 'Titre 2',
    sections: [
      {
        id: 'organisation-s1',
        title: 'Organisation de l\'ordre administratif',
        blocks: [
          { type: 'para', text: 'L\'ordre administratif comprend trois niveaux : Tribunaux administratifs (TA) en 1re instance, Cours administratives d\'appel (CAA) en appel, Conseil d\'État (CE) en cassation.' },
          { type: 'callout', variant: 'memo', title: 'Formations du CE', text: 'CE (simple) : affaire courante.\nCE, Sect. : importance accrue.\nCE, Ass. : portée maximale, revirements ou principes fondamentaux.\n\nLe CE siège depuis 1799 (Constitution de l\'an VIII). Formé de Conseillers d\'État + Maîtres des requêtes + Auditeurs.' },
          { type: 'two-cols', left: { title: 'TA (loi 30/09/1953)', text: 'Juges de droit commun en 1re instance. Compétence territoriale : siège de l\'auteur de l\'acte (R. 312-1 CJA). 42 TA en France.' }, right: { title: 'CAA (loi 31/12/1987)', text: 'Créées pour soulager le CE. 9 CAA. Jugent les appels contre les TA. Ministère d\'avocat obligatoire (R. 811-7 CJA).' } },
        ]
      },
      {
        id: 'procedure-s1',
        title: 'Procédure contentieuse',
        blocks: [
          { type: 'para', text: 'Le contentieux administratif a 4 caractères originaux qui le distinguent de la procédure civile.' },
          { type: 'callout', variant: 'definition', title: 'Les 4 caractères', text: '§ Inquisitoire : le juge dirige la procédure, fixe les délais.\n§ Écrit : principe d\'une procédure écrite.\n§ Contradictoire (PGD, CE Ass., RNAF, 1979) : toute pièce doit être communiquée.\n§ Public : exigence du procès équitable (art. 6 §1 CEDH).' },
          { type: 'callout', variant: 'essential', title: 'Règle de la décision préalable', text: 'On ne saisit pas directement le juge administratif. Il faut d\'abord provoquer une décision de l\'administration.\n\nSilence de 2 mois = rejet implicite (CRPA, L. 114-1).\n\nDélai de recours : 2 mois à compter de la publication ou notification (R. 421-1 CJA).' },
          { type: 'callout', variant: 'warning', title: 'Czabaj (2016) — Piège majeur', text: 'Même sans mention des voies de recours, le recours doit être formé dans un délai raisonnable en principe fixé à 1 an.\n\nFin de l\'idée selon laquelle le délai ne courait jamais sans mention.' },
        ]
      },
      {
        id: 'referes-s1',
        title: 'Les référés',
        blocks: [
          { type: 'para', text: 'La loi du 30 juin 2000 a instauré 3 référés principaux. Tu dois les connaître par cœur.' },
          { type: 'callout', variant: 'essential', title: 'Référé-liberté (L. 521-2 CJA)', text: '3 conditions cumulatives :\n1. Urgence caractérisée\n2. Atteinte grave et manifestement illégale\n3. À une liberté fondamentale\n\nJuge statue en 48h. Peut ordonner toute mesure nécessaire.\n\nMnémo : U · A · L' },
          { type: 'callout', variant: 'definition', title: 'Référé-suspension (L. 521-1 CJA)', text: '2 conditions cumulatives :\n1. Urgence\n2. Doute sérieux sur la légalité\n\n⚠ Le doute sérieux n\'est pas la certitude de l\'illégalité. Il peut n\'être qu\'apparent.' },
          { type: 'para', text: 'Référé mesures utiles (L. 521-3 CJA) : subsidiaire. Toutes mesures utiles non affectées à un autre type de référé.\n\nLibertés fondamentales reconnues : libre administration CT, droit de propriété, liberté d\'aller et venir, droit d\'asile, vie privée, liberté d\'expression, droit de grève, droit à un hébergement d\'urgence.' },
        ]
      }
    ]
  },
  {
    id: 'rep',
    num: 'REP',
    title: 'Le REP',
    subtitle: 'Cœur du cours',
    color: '#a8321c',
    accent: '#a8321c',
    icon: '⚡',
    group: 'Titre 2',
    sections: [
      {
        id: 'rep-def',
        title: 'Définition et caractères',
        blocks: [
          { type: 'callout', variant: 'definition', title: 'Définition · REP', text: 'Recours contentieux d\'annulation dirigé contre un acte administratif unilatéral au nom du principe de légalité.\n\nFondé sur le PGD consacré par CE Ass., Dame Lamotte, 1950 : « Il existe un recours pour excès de pouvoir ouvert même sans texte contre tout acte administratif. »' },
          { type: 'para', text: 'Caractères : Objectif (légalité d\'un acte, non droits subjectifs) · Ouvert même sans texte (Dame Lamotte) · Dispensé du ministère d\'avocat devant le TA · Effet erga omnes de l\'annulation (rétroactif, CE Ass., Rodière, 1925).' },
          { type: 'callout', variant: 'essential', title: 'Structure d\'analyse du REP', text: '1. Recevabilité : qualité + intérêt + nature de l\'acte + délai\n2. Moyens : légalité externe (comment) + légalité interne (pourquoi)\n3. Contrôle du juge : minimum, normal ou maximum\n4. Décision : annulation, rejet, modulation' },
        ]
      },
      {
        id: 'rep-recevabilite',
        title: 'Recevabilité',
        blocks: [
          { type: 'callout', variant: 'essential', title: 'L\'intérêt à agir · 5 qualités', text: '1. Personnel et direct (« froissé »)\n2. Né et actuel\n3. Matériel ou moral\n4. Légitime\n5. Existant au moment de l\'introduction du pourvoi' },
          { type: 'para', text: 'Pour les associations/syndicats : le juge apprécie l\'intérêt en rapport avec l\'objet statutaire, le champ géographique, et la spécialité de l\'acte contesté.' },
          { type: 'callout', variant: 'prof', title: 'TRÈS IMPORTANT — L\'annotation du prof', text: '« Si question de REP, il faut bien préciser l\'ORGANE EN CAUSE » et « DÉCISOIRE ».\n\nDans ton cas pratique, tu dois identifier : QUI a pris l\'acte (organe) ET si cet acte est bien décisoire (fait grief). Sans ces deux étapes, tu rates la recevabilité.' },
          { type: 'h3', text: 'Actes attaquables — évolution droit souple' },
          { type: 'juris', ref: 'CE Sect., 18 déc. 2002, Mme Duvignères', tag: '★', text: 'Circulaires interprétatives (non attaquables) vs circulaires impératives (attaquables si elles ajoutent à la loi).' },
          { type: 'juris', ref: 'CE, 12 juin 2020, GISTI', tag: '★', text: 'Généralisation : toute circulaire/note/document de portée générale peut faire l\'objet d\'un REP si elle produit des effets notables sur les droits des personnes.' },
        ]
      },
      {
        id: 'rep-moyens',
        title: 'Moyens du REP',
        blocks: [
          { type: 'callout', variant: 'memo', title: 'ICPVD — La structure à mémoriser', text: 'LÉGALITÉ EXTERNE (comment l\'acte a été pris) :\n§ Incompétence (matérielle, territoriale, temporelle) → MOP\n§ Vice de procédure (consultation, contradictoire, enquête)\n§ Vice de forme (signature, contreseing, motivation)\n\nLÉGALITÉ INTERNE (pourquoi l\'acte a été pris) :\n§ Violation de la loi (objet ou motifs)\n§ Détournement de pouvoir (but autre que l\'intérêt général)' },
          { type: 'callout', variant: 'prof', title: 'Vice de forme — très important pour le partiel', text: 'Exemples : omission de signature (CE, 31/12/1976, Comité riverains) · Absence de contreseing · Motivation obligatoire (CRPA, L. 211-2 — loi 11 juillet 1979) pour les actes individuels défavorables.\n\nL\'absence de motivation = vice de forme → annulation.' },
          { type: 'callout', variant: 'warning', title: 'Danthony (2011) — Vice de procédure non automatique', text: 'Un vice de procédure n\'entraîne PAS l\'annulation si :\n1. Il n\'a pas privé les intéressés d\'une garantie substantielle\n2. Il n\'a pas exercé d\'influence sur le sens de la décision\n\nTu dois toujours vérifier ces deux conditions.' },
        ]
      },
      {
        id: 'rep-controle',
        title: 'Degrés de contrôle',
        blocks: [
          { type: 'callout', variant: 'definition', title: 'Les 3 niveaux de contrôle', text: 'MINIMUM (restreint) : légalité externe + erreur de droit + erreur de fait + EMA. Matières à fort pouvoir discrétionnaire.\n\nNORMAL : + qualification juridique des faits (CE, Gomel, 1914). Standard.\n\nMAXIMUM (bilan) : contrôle entier de proportionnalité. Rare : DUP (Ville Nouvelle Est, 1971), police (Benjamin, 1933), licenciements salariés protégés.' },
          { type: 'juris', ref: 'CE, 19 mai 1933, Benjamin', tag: '★ Police', text: 'Contrôle de proportionnalité en matière de police : une mesure d\'interdiction totale est illégale si des mesures moins restrictives et tout aussi efficaces existent.' },
          { type: 'juris', ref: 'CE Ass., 1971, Ville Nouvelle Est', tag: '★ Bilan', text: 'Contrôle du bilan coûts-avantages pour les DUP : l\'utilité publique est refusée si les inconvénients l\'emportent nettement sur les avantages.' },
          { type: 'callout', variant: 'essential', title: 'Décision du juge — modulation dans le temps', text: 'CE Ass., Association AC !, 2004 : le juge peut moduler dans le temps les effets d\'une annulation pour préserver les situations constituées et éviter les vides juridiques.' },
        ]
      }
    ]
  },
  {
    id: 'titre3',
    num: 'III',
    title: 'Responsabilité administrative',
    subtitle: 'Faute et sans faute',
    color: '#4a3a2a',
    accent: '#b8842d',
    icon: '⚖',
    group: 'Titre 3',
    sections: [
      {
        id: 'resp-intro',
        title: 'Introduction',
        blocks: [
          { type: 'callout', variant: 'essential', title: 'TC, Blanco, 8 février 1873', text: 'La responsabilité de l\'État ne peut pas être régie par les principes établis dans le Code civil. Elle a ses règles spéciales.\n\nCompétence du juge administratif. Autonomie du DA.' },
          { type: 'callout', variant: 'definition', title: 'Structure de la responsabilité', text: '3 éléments cumulatifs pour engager la responsabilité :\n1. Un fait générateur (faute ou risque)\n2. Un lien de causalité\n3. Un préjudice réparable (personnel, direct, certain, évaluable)' },
        ]
      },
      {
        id: 'resp-faute',
        title: 'Responsabilité pour faute',
        blocks: [
          { type: 'two-cols', left: { title: 'Faute simple (règle générale)', text: 'Standard de principe. Abandonnée la faute lourde pour la médecine (Époux V., 1992) et le fiscal (Krupa, 2011).' }, right: { title: 'Faute lourde (matières difficiles)', text: 'Reste pour : tutelle/contrôle préfet, police difficile, justice judiciaire (L. 141-1 COJ). Mnémo : CTJ.' } },
          { type: 'juris', ref: 'CE Ass., Époux V., 1992', tag: '★', text: 'Abandon de la faute lourde en matière médicale. La faute simple suffit. Uniformisation avec le régime commun.' },
          { type: 'juris', ref: 'CE Ass., Magiera, 2002', tag: '★', text: 'Faute simple pour le retard excessif de la justice administrative. La durée raisonnable de l\'art. 6 §1 CEDH s\'applique.' },
        ]
      },
      {
        id: 'resp-sans-faute',
        title: 'Responsabilité sans faute',
        blocks: [
          { type: 'callout', variant: 'definition', title: '2 fondements · « RR »', text: 'RISQUE : responsabilité pour risque exceptionnel créé par l\'administration pour le voisinage.\n→ Regnault-Desroziers (1919) · Consorts Lecomte (1949) · Bec frères (1971)\n\nRUPTURE D\'ÉGALITÉ : préjudice spécial et anormal subi par un particulier.\n→ La Fleurette (1938) · Couitéas (1923) · Gavarnie (1963)' },
          { type: 'callout', variant: 'warning', title: 'Conditions du préjudice réparable', text: 'PDCE : Personnel · Direct · Certain · Évaluable en argent.\n\nPour rupture d\'égalité : + Spécial (petit nombre de victimes) + Anormal (gravité particulière).' },
          { type: 'juris', ref: 'CE Ass., La Fleurette, 1938', tag: '★', text: 'Responsabilité sans faute du fait des lois : rupture d\'égalité devant les charges publiques créée par une loi. Conditions : préjudice spécial + anormal + pas d\'intention de faire supporter.' },
        ]
      },
      {
        id: 'resp-agent',
        title: 'Faute personnelle / faute de service',
        blocks: [
          { type: 'callout', variant: 'essential', title: 'TC, Pelletier, 1873 — La distinction fondatrice', text: 'Faute de service : « acte impersonnel, révèle l\'administrateur sujet à erreur. » → JA.\n\nFaute personnelle : « révèle l\'homme avec ses faiblesses, ses passions. » → JJ.\n\nEnjeu : juge compétent + patrimoine sur lequel la victime se paie.' },
          { type: 'callout', variant: 'definition', title: '3 catégories de faute personnelle', text: '1. Faute hors service : entièrement en dehors des fonctions.\n2. Faute à l\'occasion du service : comportement intentionnel malveillant.\n3. Faute non dépourvue de tout lien avec le service : moyen du service mis à disposition (Sadoudi, 1973).' },
          { type: 'juris', ref: 'CE Ass., Laruelle et Delville, 1951', tag: '★', text: 'Laruelle : l\'administration se retourne contre l\'agent (action récursoire).\nDelville : l\'agent se retourne contre l\'administration.\nMnémo : LA-ruelle = L\'Administration qui récupère.' },
        ]
      }
    ]
  },
];

// Export for browser use
if (typeof window !== 'undefined') {
  window.JURIS_DATA = JURIS_DATA;
  window.MNEMO_DATA = MNEMO_DATA;
  window.ARTICLES_DATA = ARTICLES_DATA;
  window.CHAPTERS_DATA = CHAPTERS_DATA;
}
