# Lab 6 — Tests automatisés avec Jest et GitHub Actions

Le module [calculator.js](src/calculator.js) regroupe les opérations arithmétiques. Chaque test du [fichier de tests](tests/calculator.test.js) compare un résultat à une valeur attendue.

## Reproduire les contrôles

Depuis la racine du projet, avec Node.js et npm installés, lancer les commandes suivantes.

```sh
npm ci
npm test
npm run test:coverage
```

La première commande installe les versions enregistrées dans `package-lock.json`. La deuxième exécute les tests. La troisième mesure aussi la couverture des fichiers de `src/`.

## Lire les résultats

Le [workflow CI](.github/workflows/ci.yml) se déclenche sur un push vers `main` ou une Pull Request ciblant cette branche. Sur Ubuntu avec Node.js 18, le job `build` vérifie la syntaxe. Si cette étape réussit, le job `test` lance Jest et publie deux artefacts, y compris après un échec des assertions.

| Artefact | Fichier local | Utilisation |
| --- | --- | --- |
| `test-report` | `reports/junit.xml` | Repérer le test en échec et son message. |
| `coverage-report` | `coverage/lcov-report/index.html` | Ouvrir le rapport HTML et examiner les lignes exécutées. |

Dans GitHub, ouvrir **Actions → CI**, sélectionner une exécution puis consulter **test → Run Jest with coverage**. Les rapports se téléchargent depuis le résumé de cette exécution.

Jest exige au moins 80 % de couverture des lignes, instructions, fonctions et branches. Une couverture complète indique que le code a été exécuté. Elle ne garantit pas que tous les cas possibles ont été testés.

## Expérience locale

Les deux tests initiaux vérifient `add(2, 3) === 5` et `subtract(10, 4) === 6`. En remplaçant temporairement le résultat de l’addition par zéro, Jest a signalé un échec sur deux, avec 5 attendu et 0 obtenu. La restauration de la formule permet de retrouver deux tests réussis.

## Du test en échec à la correction

| Version | Résultat local | Explication |
| --- | --- | --- |
| `552aa0b` | 2 réussites | Addition et soustraction disponibles. |
| `ed11d20` | 2 réussites, 1 échec | Le nouveau test appelle `multiply(2, 3)` mais la fonction manque. Jest indique `TypeError: multiply is not a function`. |
| Version corrigée | 3 réussites | La fonction `multiply` est définie et exportée. Elle renvoie bien 6. |

Le test vérifie directement le produit attendu. Une assertion `toThrow()` aurait accepté l’exception causée par la fonction manquante et masqué le défaut. Après correction, le rapport JUnit indique trois tests et zéro échec. Les quatre lignes exécutables et les trois fonctions sont couvertes à 100 %. Le module ne contient aucune branche conditionnelle.
