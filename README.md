# Casa en trajet — projet GTFS

Projet pédagogique d'exploration du réseau de Casablanca, à construire en React, TypeScript strict, Vite, React Router et Express.

## Première étape

Cette version contient uniquement les fondations et une page de présentation : l'API, les données GTFS et les fonctionnalités décrites sur la page ne sont pas encore disponibles.

Prérequis : Node.js 22.22 ou supérieur (requis par React Router) et npm. Installer les dépendances figées avec `npm ci`, puis lancer `npm run dev`. Vérifications : `npm test`, `npm run lint` et `npm run build`. Les tests contrôlent le rendu de la page de présentation ; ils ne remplacent pas les futurs tests des données GTFS. Le fichier `package-lock.json` est versionné pour que les membres du groupe utilisent les mêmes versions de dépendances.

## Suite du projet

Le groupe doit relire les plans dans `docs/plans/` avant les fonctionnalités. Il reste notamment l'import du flux communautaire [Mobility Database mdb-3462](https://mobilitydatabase.org/feeds/gtfs/mdb-3462), l'API, la recherche, les favoris, la carte, les fiches et les horaires. L'archive communautaire récupérée le 25 décembre 2026 comporte un calendrier régulier du 31 mai au 30 juin 2026 ; les horaires affichés devront être datés et ne pas être présentés comme du temps réel. La présentation mentionne un autre calendrier se terminant le 27 décembre 2026 : il faut vérifier la version exacte du flux avant de conclure sur sa validité.

Le groupe doit aussi documenter les rôles, les journaux IA individuels et les skills, puis préparer le rapport et la vidéo. La présentation ne remplace pas l'énoncé complet.
