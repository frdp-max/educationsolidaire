// Convocation au Conseil d'Administration n° 2 — à envoyer au moins sept jours avant la séance.
const P = 'Sabri TOUJANI', T = 'Tahar BENHALIMA';

module.exports = {
  code: '30', file: 'Convocation_CA_n2', kicker: 'Article 7 du règlement intérieur · à envoyer au moins 7 jours avant la séance',
  title: 'Convocation au Conseil d\'Administration n° 2',
  meta: 'Modèle à compléter · Conserver une copie et la preuve d\'envoi, à annexer au procès-verbal',
  blocks: [
    ['p', 'Gennevilliers, le ___/___/2027'],
    ['p', `**À :** ${T}, Trésorier et Secrétaire, administrateur fondateur`],
    ['p', '**Objet :** convocation au Conseil d\'Administration n° 2'],
    ['p', 'Cher Tahar,'],
    ['p', 'En application de l\'article 7 du règlement intérieur, j\'ai le plaisir de te convoquer au **Conseil d\'Administration** de l\'association EDUCATION SOLIDAIRE (UNISSON — Association Éducation Solidaire) qui se tiendra :'],
    ['table', null, [
      ['**Date et heure**', 'le ___/___/2027 à ___h___'],
      ['**Lieu**', '☐ au siège social, 45, rue Henri Barbusse, 92230 Gennevilliers ☐ par visioconférence : lien ______________________'],
    ], [2400, 7238]],
    ['h2', 'Ordre du jour'],
    ['ol', [
      'Informations : statuts et déclaration, assurance, campagnes HelloAsso, collecte',
      'Admission des membres (demandes reçues par HelloAsso)',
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
    ['h2', 'Documents joints'],
    ['ul', [
      'Feuille de route opérationnelle version 2.0 du 19 décembre 2026',
      'Règlement intérieur version 1.1 (document 10)',
      'Registre des traitements (document 05) et barème des frais (document 09)',
      'Projet de procès-verbal (document 29)',
    ]],
    ['p', 'Le relevé des demandes d\'adhésion et le contrat d\'assurance seront présentés en séance. Si la date ne te convient pas, merci de me le faire savoir rapidement afin d\'en fixer une autre. Bien amicalement,'],
    ['sign', [`${P}, Président`]],
    ['break'],
    ['box', [
      '**Texte du courriel d\'envoi** (joindre la présente convocation en PDF et les documents listés) :',
      '**Objet :** Convocation — Conseil d\'Administration n° 2 du ___/___/2027',
      'Bonjour Tahar, tu trouveras ci-joint la convocation au Conseil d\'Administration n° 2 de l\'association, qui se tiendra le ___/___/2027 à ___h___ (lieu : ______), ainsi que les documents préparatoires. Merci de me confirmer ta présence. Bien amicalement, Sabri TOUJANI, Président — UNISSON, Association Éducation Solidaire.',
    ], 'note'],
  ],
};
