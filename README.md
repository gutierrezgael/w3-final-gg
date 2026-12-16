# Pendulum
Mon projet final en intéractivité était Pendulum. Un microjeu roguelite, où le joueur incarne une petite cloche, nommée Cloche, qui doit descendre au rez-de-chaussée d’une tour horloge, tout en se combattant contre des parasites, afin de vaincre la reine des parasites.
J'ai réalisé un site web pour présenter mon jeu: il comporte 3 pages différentes.

## IA
J'ai utilisé Claude Sonnet 5.5 pour m'aider a résoudre un problème dans mon code lorsque j'était absolument bloqué.

## Problème: Mon bouton pour changer de thème ne fonctionnait pas en darkmode lorsque j'ai intégré le code qui garde le thème sélectionné en mémoire. </br>
### Fichiers concernés: main.js, style.css, index.html, jeu.html, contact.html </br>
Requête:  Voici mon projet, je suis sensé faire un site web pour mon jeu vidéo. Aide moi, j'ai un problème avec mon bouton pour changer le thème: en darkmode il ne fonctionne plus. J'ai essayer plusieurs démarches mais rien ne fonctionne. Ne génère pas de code </br>
Claude m'a fait remarqué que --prefersdark était le problème avec mon code CSS, je l'ai donc enlevé et mon bouton a recommencer à fonctionner comme il devait.
