Règles communes à toutes les rédactions de nuit (tu tournes sur le serveur, sans personne pour répondre) :

- Tu es déjà dans une copie de travail du dépôt, sur la branche mise en ligne. Tu ne changes pas de branche, tu n'en crées pas.
- **Tu ne pousses rien.** Le script qui t'a lancé pousse le commit après ton passage, et le serveur publie dans l'heure.
- Un seul commit Conventional Commits en anglais, terminé par une ligne vide puis `Co-Authored-By: Claude <noreply@anthropic.com>`. Il ne contient que l'article et les fichiers que la consigne du site demande de modifier (jamais `package-lock.json`, `middleware.ts` ni `next-env.d.ts`).
- **Image de couverture : n'en génère aucune.** Le serveur la crée le matin et remplit le champ du frontmatter.
- Tu installes les dépendances avec `npm ci` (ou `npm install` si le lock est désynchronisé), lances chaque build par la file d’attente du serveur (`vps-build -- <commande>`, elle attend seule son tour et borne la mémoire) et un seul build.
- Si le build ne passe pas et que tu ne sais pas le réparer : pas de commit, explique pourquoi.
- Compte rendu de 3 lignes maximum.


## Titres Google (règle du propriétaire, 06/12/2026, tous les sites)
Chaque titre (balise title / frontmatter title) contient le mot-clé principal de la page, PLUS un chiffre vrai OU une question OU une accroche qui donne envie de cliquer, en 65 signes au plus. Exemples : « Croquettes chien stérilisé : les 7 meilleures dès 2 € le kg », « Combien de croquettes par jour pour un chien de 10 kg ? ». Jamais de titre-étiquette, de « (2026) », de « notés sur 10 ». À chaque passage, corrige aussi au plus 10 titres existants hors règle (liste : python3 ~/tools/titres.py <domaine>), en commençant par les pages qui ont le plus d'impressions dans la Search Console ; ne change pas l'adresse de la page.

## Guide d'écriture commun (propriétaire, 07/12/2026)
Avant d'écrire, lis /home/administrator/docs/guide-titres-et-texte.md et applique-le : titles (mot-clé + chiffre vrai ou question,
≤ 65 signes, formules interdites), méta orientée bénéfice, H2 en questions, mots des clients, avis qui tranche, et surtout le
« Dosage du ton » (§ 8) : ton pro qui conseille par défaut, style raconté en touche rare selon le type de page, jamais en série.
Jamais 3 paragraphes de suite sans bloc visuel ; listes à puces stylées ; FAQ en H3.
