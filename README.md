# Stylista

[Ouvrir le jeu](https://jeremiedubuis.github.io/stylista/)

Dans cet atelier parisien, habille neuf mannequins et relève douze défis de couture. Deux étoiles débloquent le défi suivant. Le mode libre est accessible depuis **Défis**. Retrouve tes créations dans **Album** et lance un défilé.

Les données sont enregistrées dans IndexedDB sur cet appareil. Effacer les données du site efface aussi les créations.

## Lancement

Depuis ce dossier, lancer `python3 -m http.server 8000` puis ouvrir http://localhost:8000/. Aucun service distant ni compilation. GitHub Pages utilise la racine de la branche main.

Les illustrations ont été générées pour Stylista. La police Great Vibes est fournie sous licence SIL Open Font License (voir OFL.txt).

Pour tester le parcours complet avec Playwright installé, lancer le serveur sur le port 8000, puis exécuter `node tests/game.cjs`. La variable CHROMIUM permet de choisir le navigateur Chromium local.
