# Révision ATPL

Appli de révision ATPL(A) et CPL(A), installable sur iPhone et iPad et utilisable hors ligne. Questions en anglais, explications en français.

- **Contenu** : les 13 matières de l'ATPL(A) et un parcours CPL (oral et vol de test). Plusieurs notions existent en deux à quatre formulations.
- **Exercices** : imagés, QCM et calculs. Les exercices imagés et les calculs sont générés à chaque passage.
- **Mémoire** : répétition espacée, sans objectif quotidien.
- **Examen blanc** chronométré, au rythme du vrai examen.

Les questions sont originales et n'ont pas été relues par un instructeur. En cas de doute, le programme officiel, la réglementation en vigueur et le manuel de vol font foi.

## Lancer l'appli

```
npm start
```

Puis ouvrir http://localhost:8080. Il n'y a ni dépendance ni étape de compilation.

## Organisation

| Dossier | Contenu |
| --- | --- |
| `www/` | L'appli complète, à héberger telle quelle |
| `www/js/s*.js` | Une matière par fichier : questions, exercices, leçons et dessins (format décrit dans `core.js`) |
| `www/js/q*.js`, `www/js/cpl.js` | Questions des premières matières et du CPL |
| `www/js/lecons-*.js` | Leçon détaillée de chaque exercice (format décrit dans `core.js`) |
| `www/js/schemas.js`, `www/js/illustrations.js` | Schémas des leçons |
| `www/js/generators.js` | Exercices imagés et calculs ATPL |
| `www/js/figs.js` | Dessins des instruments, cartes et symboles |
| `www/js/app.js` | Séances, répétition espacée, progrès, examen |
| `tests/` | Vérifications du contenu |

## Modifier le contenu

1. Ajouter une ligne dans le fichier de la matière. La première réponse est la bonne, l'appli les mélange. Une fraction s'écrit `[[numérateur|dénominateur]]`.
2. Ne jamais changer l'identifiant d'une question existante : la progression y est attachée.
3. Lancer `npm run sw`, qui met à jour la version hors ligne, puis `npm test`.

## Installer sur iPhone ou iPad

Ouvrir https://lucas0904.github.io/R-visions-atpl/ dans Safari, puis Partager et « Sur l'écran d'accueil ».

La progression est enregistrée sur l'appareil. L'onglet Progrès permet de l'exporter et de l'importer.

## App Store

`www/` peut servir de dossier web à un projet [Capacitor](https://capacitorjs.com/) sans réécrire l'appli. Il faudrait un Mac avec Xcode et un compte développeur Apple.
