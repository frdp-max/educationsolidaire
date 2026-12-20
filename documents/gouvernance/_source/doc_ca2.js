// PV du Conseil d'Administration n° 2 — modèle à compléter (prévu en janvier 2027).
// Une fois la séance tenue et le PV signé, le modifier directement dans Word.
const DATE = '___/___/2027';
const P = 'Sabri TOUJANI', T = 'Tahar BENHALIMA';
const VOTE = '**Vote :** pour ___ · contre ___ · abstention ___.';

module.exports = {
  code: '29', file: 'PV_CA_n2', kicker: 'Feuille de route v2.0 · articles 6 à 11 et 18 des statuts · règlement intérieur, articles 2 et 7',
  title: 'Procès-verbal du Conseil d\'Administration n° 2',
  meta: 'Modèle à compléter · Feuille de route v2.0, admissions, exercice comptable, budget révisé, palier intermédiaire, règlement intérieur, première AGO',
  blocks: [
    ['box', 'Mode d\'emploi : compléter les zones « ___ », rayer les options non retenues, reporter les votes. Les noms des membres admis ne figurent que sur l\'exemplaire signé, jamais dans le dépôt public. Pour chaque résolution, une seule option est conservée.', 'warm'],
    ['p', `Le ${DATE} à ___h___, les membres du Conseil d'Administration de l'association EDUCATION SOLIDAIRE (UNISSON — Association Éducation Solidaire) se sont réunis ☐ au siège social, 45, rue Henri Barbusse, 92230 Gennevilliers ☐ par visioconférence, sur convocation du Président adressée le ${DATE}, au moins sept jours avant la séance, avec l'ordre du jour ci-dessous.`],
    ['h2', 'Présents'],
    ['table', ['Nom', 'Qualité', 'Émargement'], [[P, 'Président, membre fondateur', ''], [T, 'Trésorier et Secrétaire, membre fondateur', '']], [3200, 3600, 2838]],
    ['p', 'Deux administrateurs sur deux étant présents, le quorum de la moitié des membres (article 7 du règlement intérieur) est atteint. Un membre fondateur en fonction étant présent, le Conseil peut prononcer des admissions. La séance est présidée par Sabri TOUJANI ; Tahar BENHALIMA assure le secrétariat de séance.'],
    ['h2', 'Ordre du jour'],
    ['ol', [
      'Informations : statuts modifiés et déclaration du 16 décembre 2026, assurance, campagnes HelloAsso, état de la collecte',
      'Admission des membres',
      'Adoption de la feuille de route opérationnelle version 2.0',
      'Date de clôture de l\'exercice comptable',
      'Révision du budget de fonctionnement',
      'Palier intermédiaire du premier palier',
      'Ligne téléphonique de l\'association',
      'Projet de règlement intérieur version 1.1',
      'Registre des traitements et barème des frais',
      'Principe et date de la première Assemblée Générale Ordinaire',
      'Questions diverses',
    ]],

    ['h2', '1. Informations du Président et du Trésorier (sans vote)'],
    ['ul', [
      '**Statuts.** L\'Assemblée Générale Extraordinaire du 22 novembre 2026 a modifié les statuts à l\'unanimité ; la modification a été déclarée en ligne le 16 décembre 2026, avec demande de publication au JOAFE. Récépissé : ☐ reçu le ___/___/____ ☐ attendu. Le registre spécial est à jour.',
      '**Assurance.** Le contrat de responsabilité civile et de protection juridique souscrit en application de la résolution 5 du CA n° 1 est présenté : assureur __________________, contrat n° __________, prime annuelle ______ €, échéance ___/___/____. Les sept garanties du cahier des charges (feuille de route, § 6.1) ont été vérifiées : ☐ oui ☐ en partie, à compléter : ______________________.',
      '**Adhésions.** La campagne HelloAsso « Adhésion UNISSON », ouverte le 16 décembre 2026, est valable jusqu\'au 31 décembre 2027, conformément à la résolution 1 du CA n° 1 ; la précédente campagne est close. Les adhérents valident les statuts et les conditions générales avant paiement et attestent de leur majorité. Une campagne valable jusqu\'au 31 décembre 2028 sera ouverte le 1er octobre 2027.',
      '**Collecte du premier palier.** Montant collecté à la date de la séance : ______ € sur 18 000 € (157 € au 19 décembre 2026). Cotisations encaissées : ______ €. Solde bancaire : ______ €.',
      '**Démarches en cours.** Rescrit mécénat déposé le ___/___/____ (réponse attendue sous six mois) ; demande de local adressée à la Ville en novembre 2026 (réponse : ______________).',
    ]],

    ['h2', 'Résolution 1 — Admission des membres'],
    ['p', 'En application de l\'article 6 des statuts et de l\'article 2 du règlement intérieur, le Conseil examine les demandes d\'admission reçues par HelloAsso, le paiement valant demande. Il statue au plus tard trois mois après chaque demande. La liste nominative est annexée au seul exemplaire signé du présent procès-verbal et reportée au registre des membres.'],
    ['table', ['Demandes examinées', 'Nombre'], [
      ['Admises (dont membres majeurs disposant du droit de vote à la date de la séance : ___)', '___'],
      ['Ajournées (pièce ou information manquante, par exemple le second adulte du Pass Famille non désigné)', '___'],
      ['Refusées — cotisation remboursée intégralement, demandeur informé de son droit à réexamen', '___'],
    ], [7600, 2038]],
    ['p', `La qualité de membre prend effet à la date de la présente séance. Le Secrétaire met à jour le registre des membres et le nombre de membres appelés à voter (seuil de vingt-cinq : article 9 des statuts). ${VOTE}`],

    ['h2', 'Résolution 2 — Feuille de route opérationnelle version 2.0'],
    ['p', `Le Conseil adopte la feuille de route opérationnelle version 2.0 du 19 décembre 2026, qui remplace la version 1.0 du 6 septembre 2026. Elle recentre l'action sur le premier secours social financé par le premier palier, redate les phases et intègre les statuts modifiés. Elle sera révisée à chaque Conseil trimestriel. ${VOTE}`],

    ['h2', 'Résolution 3 — Exercice comptable'],
    ['p', 'Les statuts ne fixant pas la date de clôture de l\'exercice, le Conseil décide (une seule option) :'],
    ['ul', [
      '☐ **Option A (recommandée)** : le premier exercice court du 11 juillet 2026 au **31 décembre 2027** ; les exercices suivants correspondent à l\'année civile. Les comptes du premier exercice seront soumis à l\'Assemblée Générale Ordinaire du premier semestre 2028.',
      '☐ **Option B** : le premier exercice est clos le **31 décembre 2026** ; les exercices suivants correspondent à l\'année civile.',
    ]],
    ['p', VOTE],

    ['h2', 'Résolution 4 — Budget de fonctionnement révisé'],
    ['p', 'Le Conseil révise le budget de fonctionnement de la première année voté par la résolution 2 du CA n° 1 (3 930 €), une partie étant devenue sans objet ou couverte par le premier palier. Il prend acte de l\'actualisation du budget du premier palier à 17 870 € (véhicule essence Crit\'Air 1 et son assurance : 11 400 € ; repas et hygiène à 35 € par jour et par famille), l\'objectif de collecte restant fixé à 18 000 €.'],
    ['table', ['Poste', 'Montant', 'Commentaire'], [
      ['Assurance responsabilité civile (contrat souscrit)', '______ €', 'Prime réelle'],
      ['Frais bancaires', '120 €', ''],
      ['Site, hébergement et noms de domaine', '110 €', ''],
      ['Ligne mobile de l\'association (avance)', '180 €', 'Imputée ensuite sur la ligne « liaison » du palier'],
      ['Communication de proximité', '330 €', 'Au service de la collecte'],
      ['Formation à l\'écoute', '150 €', ''],
      ['Fournitures, registres, affranchissements', '200 €', ''],
      ['AGO, rapports, dossiers de subvention', '200 €', ''],
      ['Actions éducatives et sorties', '0 €', 'Reporté après l\'activation de la mise à l\'abri'],
      ['Café et Épicerie (HACCP, kit, ANDES)', '0 €', '650 € gelés jusqu\'à décision du Conseil'],
      ['**Total hors assurance**', '**1 290 €**', ''],
    ], [4200, 1500, 3938]],
    ['p', `Tout excédent est affecté aux réserves impartageables (article 15 bis des statuts). ${VOTE}`],

    ['h2', 'Résolution 5 — Palier intermédiaire'],
    ['p', 'La résolution 2 du CA n° 1 subordonne toute mise à l\'abri à la réunion du premier palier complet (18 000 €), dont 11 400 € pour le véhicule. Afin de ne pas différer indéfiniment la mission prioritaire si le véhicule n\'est pas financé, le Conseil décide (une seule option) :'],
    ['ul', [
      '☐ **Option A** : un **palier intermédiaire de 6 470 €** est créé, correspondant à l\'équipe d\'intervention (1 140 €), à la liaison, la sécurité et l\'assurance (1 330 €) et au Fonds de Premier Secours Social (4 000 €). Une fois ce palier réuni, et sous réserve des autres conditions du protocole (bénévoles formés, conventions hôtelières, relais CCAS), le Conseil pourra activer la mise à l\'abri sans véhicule, les déplacements étant assurés par les transports en commun ou par taxi réglé par l\'association. Tant que le véhicule n\'est pas acquis, une enveloppe de 400 € est réservée au sein du Fonds de Premier Secours Social aux frais de transport des familles et des bénévoles qui les accompagnent ; le Trésorier en suit la consommation, et le Bureau se réunit si elle est épuisée avant la fin des cinq premières mises à l\'abri. Les dons suivants financent le véhicule. Les donateurs en sont informés sur la page de la campagne.',
      '☐ **Option B** : la règle du palier complet est maintenue ; la question sera réexaminée au Conseil du ___/___/2027.',
    ]],
    ['p', VOTE],

    ['h2', 'Résolution 6 — Ligne téléphonique'],
    ['p', `Le Conseil autorise le Trésorier à souscrire une ligne mobile dédiée à l'association (forfait de 15 € par mois au plus, sans engagement), avancée sur le budget de fonctionnement puis imputée sur la ligne « liaison » du premier palier. Le numéro ne sera publié qu'avec un message d'accueil orientant vers le 115, le 17 et le 3919 hors des horaires tenus (document 08), et sans annoncer de permanence qui ne serait pas assurée. ${VOTE}`],

    ['h2', 'Résolution 7 — Règlement intérieur'],
    ['p', `Le Conseil établit le règlement intérieur version 1.1 (document 10), aligné sur les statuts modifiés le 22 novembre 2026 (formule famille ou duo limitée à deux adultes nommément désignés). Conformément à l'article 18 des statuts, il s'applique dès ce jour et sera soumis à l'approbation de la prochaine Assemblée Générale Ordinaire. ${VOTE}`],

    ['h2', 'Résolution 8 — Registre des traitements et barème des frais'],
    ['ul', [
      'Le Conseil valide le registre des traitements de données personnelles (document 05), tenu par le référent données désigné par la résolution 7 du CA n° 1. Les demandes reçues par le formulaire du site sont supprimées automatiquement après six mois.',
      'Le Conseil adopte le barème de remboursement des frais réels et le modèle de note de frais (document 09). Aucun remboursement forfaitaire sans justificatif.',
    ]],
    ['p', VOTE],

    ['h2', 'Résolution 9 — Première Assemblée Générale Ordinaire'],
    ['p', 'Le Conseil décide de réunir la première Assemblée Générale Ordinaire **avant le 1er juillet 2027**, afin que les membres admis depuis au moins un mois puissent voter (article 21 des statuts). Date envisagée : ___/___/2027. Ordre du jour prévisionnel :'],
    ['ul', [
      'rapport moral et rapport d\'étape (collecte, équipe, partenaires) ;',
      'approbation du règlement intérieur ;',
      'information sur le budget du premier palier et le budget de fonctionnement ;',
      'élection d\'administrateurs, si des candidatures sont reçues au moins dix jours avant l\'Assemblée et dans les limites de l\'article 9 des statuts (ancienneté de trois mois pour les élections organisées avant le 1er janvier 2028).',
    ]],
    ['p', `Le Président est mandaté pour convoquer l'Assemblée au moins quinze jours à l'avance, avec l'ordre du jour, à l'aide du kit d'Assemblée Générale (document 26). ${VOTE}`],

    ['h2', 'Questions diverses'],
    ['lines', 3],
    ['p', 'L\'ordre du jour étant épuisé, la séance est levée à ___h___. Prochain Conseil prévu le ___/___/2027.'],
    ['sign', [`Le Président — ${P}`, `Le secrétaire de séance — ${T}`]],
  ],
};
