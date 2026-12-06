# Installation privée — V0.8 (préparation, non déployée)

Option envisagée : Cloudflare Workers Static Assets sur l'offre gratuite, avec Cloudflare Access/Zero Trust Free, accès limité aux deux adresses électroniques autorisées. Aucun domaine personnalisé nécessaire avec workers.dev. Vérifier les conditions et le tarif affichés avant de valider ; ne pas souscrire d'offre payante. Aucune création de compte, aucun déploiement réalisés.

1. Créer manuellement un dépôt GitHub privé indépendant `Pequeno` si souhaité. Ne jamais déposer d'exports de progression, de mots de passe ni de journaux.
2. Préparer uniquement les ressources d'exécution (index.html, manifest.webmanifest, style.css, sw.js, scripts JS référencés par index.html, icons/). Ne pas publier l'intégralité du ZIP, les tests, les traces, la documentation ni .git.
3. Configurer un Worker de test sans contenu personnel ; activer Access sur son URL workers.dev et désactiver les URL de prévisualisation ou les protéger. Configurer une politique Allow limitée aux deux adresses exactes, avec connexion par code à usage unique si disponible. Ne jamais activer une politique Bypass ou Everyone.
4. Tester en navigation privée non authentifiée : toutes les routes et ressources directes (HTML, JS, CSS, manifeste, service worker, images) doivent être refusées ou exiger une connexion. Tester avec une adresse non autorisée, puis avec les deux adresses autorisées. Si la protection n'est pas effective, ne pas publier l'application.
5. Déployer uniquement les ressources statiques vérifiées après ces contrôles ; ouvrir en HTTPS sur iPhone, Safari > Partager > Sur l'écran d'accueil. Si disponible, activer « Ouvrir comme app web ». Attendre le premier chargement, puis vérifier en mode avion : fermer, relancer, pratiquer, enregistrer, fermer et relancer, et enfin exporter.
6. Après une mise à jour, fermer tous les onglets et rouvrir ; vérifier le cache et le numéro de version. Tester une sauvegarde dans deux onglets : le second onglet périmé doit refuser l'écriture. Conserver des exports chiffrés hors de l'appareil.

Limites : Access protège la livraison réseau, pas les copies déjà mises en cache hors ligne. Les deux profils locaux ne sont pas des comptes authentifiés et ne se synchronisent pas entre appareils. Les journaux verrouillés sont chiffrés, mais les autres données locales sont en clair. Les copies anciennes non chiffrées et le stockage supprimé par iOS ne sont pas récupérables via le mot de passe.

Sources officielles :
- https://developers.cloudflare.com/workers/static-assets/
- https://developers.cloudflare.com/workers/configuration/cloudflare-access/
- https://developers.cloudflare.com/workers/configuration/routing/workers-dev/
- https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/
- https://developers.cloudflare.com/cloudflare-one/setup/
- https://support.apple.com/en-ie/guide/iphone/iphea86e5236/27/ios/27
