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

Dans Accessoires, sélectionne un sac pour choisir le porté (main, épaule, croisé, pochette, coude ou dos), le côté à l’écran et la position. Ces réglages suivent chaque création dans l’album et au défilé.

La dernière ligne du sélecteur de sac règle la pose de la main. Le porté Main propose une prise par la poignée, une prise pincée ou un poignet plié. Le porté Pochette propose trois inclinaisons. Avec le porté Épaule, la pose naturelle saisit la bandoulière. Les autres portés permettent aussi de poser la main sur la hanche. Sans sac, les bras reprennent la pose originale.

Pour vérifier les poses, lancer `node tests/poses.cjs` avec le même serveur et Chromium que les tests du parcours. Les 18 planches dans `/tmp/poses` (ou le dossier défini par CAPTURES) couvrent les 324 combinaisons de sac, porté, côté, écart et pose. Les mannequins et les vêtements varient entre les cases. Chaque ligne représente une pose. Les trois colonnes de gauche puis les trois de droite montrent les écarts croissants pour chaque côté.
