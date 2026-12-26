# Plan 02 — Importer et exposer le flux GTFS

**Statut : proposition à relire par le groupe avant toute implémentation.**

## Objectif et périmètre

Lire une archive GTFS communautaire de Casa Tramway et exposer ses données depuis une API Express en TypeScript strict. Cette étape ne construit pas encore les écrans de recherche, la carte ni les graphiques. Le téléchargement doit pouvoir être remplacé par une archive fournie localement ; aucune donnée de transport ne doit être inventée.

## Source et limites connues

- Source à vérifier avant import : [Mobility Database mdb-3462](https://mobilitydatabase.org/feeds/gtfs/mdb-3462), avec l'URL de l'archive et sa date de récupération enregistrées dans les métadonnées.
- Une archive communautaire récupérée le 25 décembre 2026 comporte un calendrier régulier allant du 31 mai au 30 juin 2026. La présentation mentionne un flux dont le calendrier s'arrête le 27 décembre 2026 : vérifier la version utilisée et ses exceptions avant toute affirmation sur sa couverture réelle.
- Ces données décrivent des horaires théoriques, pas les passages en temps réel. Une date sans service doit être signalée clairement.

## Contrat de données envisagé

1. Extraire l'archive dans un dossier dédié ignoré par Git. Vérifier le type et la taille du fichier, refuser les chemins sortant du dossier cible et contrôler la présence des fichiers indispensables avant de remplacer les données existantes.
2. Lire les CSV en UTF-8 avec un parseur qui gère les champs entre guillemets, les virgules et les retours à la ligne dans ces champs. Signaler les fichiers ou colonnes obligatoires absents, les doublons d'identifiants et les références invalides avec un message exploitable.
3. Charger `agency`, `routes`, `trips`, `stops` et `stop_times` ; prendre en charge `calendar` et `calendar_dates` comme sources complémentaires de service. Traiter `shapes` et `frequencies` lorsqu'ils existent et signaler leur absence sans fabriquer de valeurs.
4. Construire des index par identifiant, ligne, arrêt et course. Conserver l'ordre numérique de `stop_sequence` et `shape_pt_sequence`. Les heures GTFS peuvent dépasser 24 h et doivent être représentées sans les tronquer à minuit.
5. Évaluer le service pour une date civile explicite : calendrier hebdomadaire dans sa plage de validité, puis ajouts et suppressions de `calendar_dates`. Utiliser le fuseau fourni par l'agence, avec affichage adapté à Casablanca. Ne pas supposer que les limites de `calendar.txt` incluent les exceptions.
6. Pour une course à fréquence, utiliser l'heure de départ du premier arrêt comme origine et calculer les décalages des autres arrêts ; développer les départs dans `[start_time, end_time)` selon `headway_secs`. Distinguer les horaires approximatifs lorsque `exact_times` vaut 0 ou est absent, et ne pas compter en double la course modèle comme départ fixe.

## API proposée

Les noms et formats ci-dessous restent à valider ; les réponses incluront des erreurs explicites et des dates de service.

- `GET /api/status` : source, date de récupération, plage du calendrier, présence éventuelle d'exceptions et état du chargement.
- `GET /api/routes` et `GET /api/routes/:id` : lignes et détail, avec identifiants et couleurs d'origine.
- `GET /api/stops?q=...` et `GET /api/stops/:id` : recherche et détail d'arrêt ; limiter les résultats et encoder les identifiants.
- `GET /api/stops/:id/departures?date=YYYY-MM-DD` : passages théoriques pour la date choisie, destination, ligne, heure et indication de fréquence approximative.
- `GET /api/routes/:id/shapes` : tracés ordonnés et séparés par identifiant de forme ; retourner une liste vide si absents.

Les paramètres invalides donnent une réponse 400, les identifiants inconnus une 404 et les données indisponibles une erreur explicite ; aucune exception interne ni chemin système ne doit être exposé au client.

## Vérifications avant livraison

- Utiliser de petits jeux GTFS synthétiques dédiés aux tests, clairement identifiés comme tels et distincts des données réelles.
- Tester CSV avec guillemets et caractères accentués, clés manquantes, ordre des arrêts et tracés, et remplacement sûr d'un import invalide.
- Tester jours actifs et inactifs, ajouts et suppressions d'exceptions, dates hors plage, heures supérieures à 24 h et passage à la date suivante.
- Tester fréquences exactes et approximatives, borne de fin exclusive, décalage au deuxième arrêt, et absence de doublon avec la course modèle.
- Vérifier les réponses 400/404 et le comportement en l'absence de fichier facultatif. Exécuter les tests, le lint et le build, puis relire le diff avant le commit.

## Points à trancher par le groupe

- Quelle archive exacte et quelle licence d'utilisation retenir pour le rendu ?
- Faut-il inclure une copie de l'archive dans le dépôt ou documenter uniquement sa récupération, selon sa licence ?
- Quel format d'heure privilégier dans l'API pour représenter clairement les départs après minuit et les fréquences approximatives ?
- Qui relit le plan et qui prend en charge le module données/API ?
