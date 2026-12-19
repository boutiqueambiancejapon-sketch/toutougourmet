'use client'

import type { ArticleSignupTopic } from '@/lib/article-signup'
import type { SignupPlace } from '@/lib/signup-places'
import { PrenomInvite } from './PrenomInvite'

// @cdc CRO compte (mission 127, 19/12/2026) — encart d'article posé après la première section par le plugin
// remarkSignupInvite : champ « Prénom de ton chien » et bouton « Calculer sa ration ». Le texte dépend du
// sujet de l'article ; masqué quand un compte est connecté.

interface TopicCopy {
  place: SignupPlace
  title: string
  text: string
}

const COPY: Record<ArticleSignupTopic, TopicCopy> = {
  kilos: {
    place: 'article-poids',
    title: 'Ton chien a des kilos en trop ?',
    text: 'Donne son prénom, puis son poids : sa ration se recalcule et la courbe te prévient si elle dérape.',
  },
  poids: {
    place: 'article-poids',
    title: 'Suis son poids semaine après semaine',
    text: 'Donne son prénom, puis son poids : sa ration au gramme et sa courbe de poids, gardées au même endroit.',
  },
  croquettes: {
    place: 'article-croquettes',
    title: 'Combien de croquettes pour ton chien ?',
    text: 'Donne son prénom, puis son poids : sa ration au gramme et ses croquettes notées sur 100.',
  },
  aliments: {
    place: 'article-aliments',
    title: 'Quelle ration pour ton chien ?',
    text: 'Son prénom, son poids et son âge suffisent : la ration se calcule et remplit les portions de chaque article.',
  },
}

export function ArticleSignupInvite({ topic }: { topic: ArticleSignupTopic }) {
  const copy = COPY[topic]
  if (!copy) return null
  return <PrenomInvite place={copy.place} title={copy.title} text={copy.text} className="my-8" />
}
