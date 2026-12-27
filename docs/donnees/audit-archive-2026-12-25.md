# Audit de l'archive Casa Tramway récupérée le 25 décembre 2026

## Périmètre

Cet audit porte uniquement sur l'archive communautaire téléchargée le 25 décembre 2026 depuis [CasaTransport-GTFS](https://github.com/SpaghettDev/CasaTransport-GTFS). Elle est liée au flux [Mobility Database mdb-3462](https://mobilitydatabase.org/feeds/gtfs/mdb-3462). Ce n'est pas une vérification des horaires en vigueur auprès de l'exploitant. L'archive n'est pas incluse dans le dépôt ; sa licence et ses conditions de redistribution restent à vérifier.

Empreinte SHA-256 de l'archive analysée : `0fcbfa00416d3f38ab3a48d7ed3b78268f222750c4cbb2676996e678abd2f625`. Une autre archive, même à la même adresse, peut contenir des données différentes.

## Contenu observé

| Fichier | Nombre de lignes de données | Observation |
| --- | ---: | --- |
| `agency.txt` | 2 | Casatramway et Casabusway ; fuseau `Africa/Casablanca` |
| `routes.txt` | 6 | Tramways T1 à T4 et busways BW1 et BW2 |
| `stops.txt` | 154 | Arrêts ou emplacements présents dans le fichier |
| `trips.txt` | 36 | Courses modèles rattachées aux lignes et services |
| `stop_times.txt` | 906 | Passages relatifs aux courses modèles |
| `frequencies.txt` | 231 | Plages de fréquence ; les 36 courses sont concernées |
| `shapes.txt` | 4 333 | Points de tracé, pas nombre de trajets |
| `calendar.txt` | 3 | Services en semaine, samedi et dimanche/jours fériés |
| `calendar_dates.txt` | 204 | 68 ajouts et 136 suppressions de service |
| `feed_info.txt` | 1 | Version `1.0` et plage de validité déclarée |

## Dates : divergence à traiter explicitement

Le calendrier hebdomadaire (`calendar.txt`) et les métadonnées (`feed_info.txt`) indiquent tous deux une période du **31 mai au 30 juin 2026**. Cependant, les exceptions dans `calendar_dates.txt` vont du **1er janvier au 27 décembre 2026**. La présence d'une exception ne prouve pas que le flux soit encore valable en dehors de la période déclarée dans `feed_info.txt`.

Pour illustrer le calcul des services, sans affirmer que ces horaires sont valables :

| Date de service | Calendrier et exceptions bruts | Limite |
| --- | --- | --- |
| 15 juin 2026 | `SVC_WEEKDAY` actif | Dans la période déclarée par le flux |
| 26 décembre 2026 | Aucun service actif | Hors période déclarée |
| 27 décembre 2026 | Exception ajoutant `SVC_SUNDAY_HOLIDAY` | Hors période déclarée malgré cet ajout |
| 20 janvier 2027 | Aucun service actif | Hors période déclarée |

L'application devra présenter séparément la date de validité déclarée et le résultat du calcul des exceptions. Elle ne devra pas présenter les résultats hors validité comme des horaires à utiliser pour voyager. Le groupe doit confirmer quelle version du flux utiliser pour le rendu.

## Contrôles effectués

Sur cette archive précise, aucun identifiant dupliqué n'a été détecté pour `route_id`, `trip_id` ou `stop_id`. Les contrôles de référence suivants n'ont pas trouvé de ligne orpheline : courses vers lignes, passages vers courses, passages vers arrêts et fréquences vers courses.

Ces contrôles sont partiels : ils ne constituent ni une validation complète du format GTFS ni une confirmation de l'exactitude géographique ou opérationnelle des données. En particulier, les 906 passages correspondent à des courses modèles : les plages de fréquence doivent être interprétées avant d'estimer les horaires théoriques.

## Suite

Après relecture du [plan d'import et d'API](../plans/02-import-gtfs.md), vérifier la licence, les colonnes requises, toutes les références restantes, les exceptions, les horaires supérieurs à 24 heures et les éventuels changements de l'archive avant de construire l'importeur. Les données restent des horaires théoriques, sans information en temps réel.
