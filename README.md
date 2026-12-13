# Stylista

[Ouvrir le jeu](https://jeremiedubuis.github.io/stylista/)

Dans quatre ateliers de mode, habille neuf mannequins et relève quinze défis de couture. Deux étoiles débloquent le défi suivant. Le mode libre est accessible depuis **Parcours**. Retrouve tes créations dans **Album** et lance un défilé.

Les données sont enregistrées dans IndexedDB sur cet appareil. Effacer les données du site efface aussi les créations.

## Lancement

Depuis ce dossier, lancer `python3 -m http.server 8000` puis ouvrir http://localhost:8000/. Aucun service distant ni compilation. GitHub Pages utilise la racine de la branche main.

Les illustrations ont été générées pour Stylista. La police Great Vibes est fournie sous licence SIL Open Font License (voir OFL.txt).

Pour tester le parcours complet avec Playwright installé, lancer le serveur sur le port 8000, puis exécuter `node tests/game.cjs`. La variable CHROMIUM permet de choisir le navigateur Chromium local.

## Le vestiaire

« Voir tout » ouvre la galerie de 9 hauts, 15 bas ou 15 ensembles. Le bouton Silhouettes dans la barre d’outils permet de choisir une des cinq morphologies pour chaque mannequin. La silhouette est enregistrée avec la tenue et ne change jamais le score. Pour vérifier les coupes, lancer `node tests/fit.cjs` avec le serveur et Chromium. Les planches sont enregistrées dans `/tmp/fit0.jpg` à `/tmp/fit5.jpg`.

Touche la silhouette ou utilise les flèches du vestiaire. Les onglets Hauts et Bas permettent de choisir chaque pièce, couleur et motif séparément. Tenues applique les choix aux deux pièces. Chaque défi propose une ambiance. Le haut, le bas, les couleurs, les tissus, les accessoires et les chaussures peuvent chacun rapporter une étoile. Trois idées dans le thème suffisent pour la note maximale. Touche les pieds pour choisir entre les classiques et trois modèles personnalisables en huit couleurs. Sept familles d’accessoires peuvent se superposer. Les ateliers changent aux niveaux 4, 7 et 10.

[Ordinateur](previews/desktop.jpg) · [Mobile](previews/phone.jpg)

Dans Accessoires, touche un sac pour le porter à la main. Le sac suit automatiquement la silhouette. Touche ∅ pour le retirer. Pour vérifier le rendu des trois sacs, lance `node tests/poses.cjs` avec le serveur et Chromium.
