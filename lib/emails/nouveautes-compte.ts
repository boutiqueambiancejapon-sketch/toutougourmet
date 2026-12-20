import { BREVO_UNSUBSCRIBE_TAG } from './monthly'
import { button, divider, heading, image, label, paragraph, renderEmail, siteUrl, smallPrint, type RenderedEmail } from './layout'

// @cdc e-mails — Annonce du nouveau compte gratuit (demande du propriétaire le 2026-12-20 : « storytelling, comme une
// page de vente », un bouton « Créer un compte » et un bouton vers « Mon compte »). Envoyé aux listes lettre et actus,
// seules adresses qui ont accepté nos e-mails. Toutes les fonctions citées sont en ligne au 20/12/2026.

export const NOUVEAUTES_SUBJECT = 'Qui a nourri le chien ce matin ? Ton compte gratuit le sait'
export const NOUVEAUTES_PREVIEW = 'Le compte gratuit de Toutou a changé : sa ration, son carnet, ses rappels et toute la famille.'

const INSCRIPTION = siteUrl('/compte/inscription?utm_source=brevo&utm_medium=email&utm_campaign=nouveautes-compte')
const COMPTE = siteUrl('/compte?utm_source=brevo&utm_medium=email&utm_campaign=nouveautes-compte')
const ecran = (nom: string, alt: string) => image(siteUrl(`/images/compte/${nom}.webp`), alt, COMPTE, 343)

export function buildNouveautesEmail(unsubscribeUrl = BREVO_UNSUBSCRIBE_TAG): RenderedEmail {
  return renderEmail({
    subject: NOUVEAUTES_SUBJECT,
    preheader: NOUVEAUTES_PREVIEW,
    kicker: 'Nouveau compte gratuit',
    blocks: [
      heading('Ton chien a enfin sa page à lui, et elle est gratuite', 1),
      paragraph(
        'Le vaccin, c’était en mars ou en avril ? Quelqu’un lui a donné à manger ce matin, ou il fait encore les yeux doux pour un deuxième bol ? Et ce sac de croquettes, il tient jusqu’à vendredi ?',
      ),
      paragraph(
        'Chez la plupart des maîtres, ces réponses traînent entre un post-it, trois conversations WhatsApp et la mémoire de celui qui est parti travailler. On a reconstruit le compte gratuit de Toutou Gourmet pour les réunir sur une seule page, celle de ton chien.',
      ),
      button('Créer mon compte gratuit', INSCRIPTION),
      paragraph('Tu as déjà un compte ? Tout est déjà dedans, ouvre-le.', true),
      button('Ouvrir mon compte', COMPTE),
      divider(),
      label('1. Sa page à lui'),
      heading('Sa ration au gramme, son poids et ce qu’il coûte par jour'),
      paragraph(
        'Tu entres son poids et ses croquettes, la page calcule sa ration du jour et le prix de sa gamelle. Une pesée de temps en temps suffit : la courbe te prévient s’il prend ou perd du poids trop vite, bien avant que le collier serre.',
      ),
      ecran('ecran-accueil', 'La page du chien dans le compte Toutou Gourmet'),
      label('2. Le carnet partagé'),
      heading('Le carnet que toute la maison remplit'),
      paragraph(
        'Repas, friandises, balades, soins : chacun coche ce qu’il a fait et l’heure s’affiche. Le chien qui réclame un deuxième dîner en jouant les affamés ne trompera plus personne.',
      ),
      ecran('ecran-carnet', 'Le carnet partagé du chien'),
      label('3. La famille'),
      heading('Plusieurs maîtres, plusieurs adresses, un seul chien'),
      paragraph(
        'Garde alternée, grands-parents qui le prennent le mercredi, dog-sitter pendant les vacances : tu invites chaque personne avec le bon accès, et le planning de la semaine montre qui l’a chez lui. Pour les soirs de pluie, un tirage au sort désigne qui sort le chien. Le résultat ne se discute pas.',
      ),
      ecran('ecran-famille', 'La page famille et maîtres'),
      label('4. Les rappels'),
      heading('Vaccins, vermifuge et anti-puces, sans rien noter'),
      paragraph(
        'Tu entres la date du dernier soin une fois, et on t’envoie un e-mail la veille du suivant. Le carnet de santé reste dans ta poche quand le vétérinaire te demande « et le dernier rappel, c’était quand ? ».',
      ),
      ecran('ecran-rappels', 'Les rappels de soins'),
      label('5. Les petits plus'),
      heading('Et pour le plaisir'),
      paragraph(
        'Sa carte d’identité illustrée, prête à partager en story. Son anniversaire, avec un rappel pour ne plus l’oublier. Ses copains de balade, invités d’un message WhatsApp. Le scanner, qui note un paquet de croquettes d’après son étiquette, et les alertes qui te préviennent quand ses croquettes baissent de prix. Chaque mois, un nouveau guide en PDF t’attend dans ta bibliothèque.',
      ),
      heading('Noël arrive : le secret santa des chiens'),
      paragraph(
        'Tu crées le groupe, chaque maître reçoit en secret le chien à qui il offre un cadeau. Les copains du parc ont jusqu’au 25 pour se préparer.',
      ),
      divider(),
      heading('Gratuit aujourd’hui, gratuit demain'),
      paragraph('Toutes les fonctions de cet e-mail sont gratuites, sans carte bancaire ni application à installer. Tu crées le profil de ton chien et sa ration s’affiche tout de suite.'),
      button('Créer mon compte gratuit', INSCRIPTION),
      button('Ouvrir mon compte', COMPTE),
      paragraph('À bientôt,\nMathias, de Toutou Gourmet'),
      smallPrint(
        'Le compte est gratuit. Les liens vers des boutiques partenaires que tu croiseras dedans peuvent nous rapporter une commission, sans changer ton prix ni nos notes.',
      ),
    ],
    unsubscribeUrl,
    reason: "Tu reçois cet e-mail parce que tu t'es inscrit à la lettre ou aux actus de toutou-gourmet.com.",
  })
}
