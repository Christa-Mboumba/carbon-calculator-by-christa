# Carbon Calculator by Christa

**[▶ Ouvrir l’application interactive en ligne](https://christa-mboumba.github.io/carbon-calculator-by-christa/)**

Application web d’inventaire GES pour entreprises. Projet personnel assisté par IA, données de démonstration fictives.

## Démarrage
Cloner ou télécharger ce dépôt puis ouvrir `index.html` dans un navigateur moderne. Aucun serveur requis. Application publiée sur GitHub Pages.

## Fonctionnalités
- Saisie annuelle, périmètre organisationnel et intensités par ETP et M€ de chiffre d'affaires.
- Scopes 1 et 2 (location-based uniquement), et 15 catégories du scope 3.
- Facteurs modifiables, unité, source, millésime, géographie, justification d'exclusion, contrôle des données manquantes.
- Graphiques et principaux postes, export CSV/JSON, réimport JSON, impression PDF.
- Pipeline Python/SQLite : `python build.py` ou `python build.py inventaire.json` ; export reporting.csv pour Power BI.

## Résultat de démonstration
Scope 1 : 74.784 t ; scope 2 : 13.200 t ; scope 3 : 121.100 t ; total : 209.084 tCO2e. Inventaire partiel : 11 postes calculés sur 21 catégories.

## Scénarios de décarbonation
Le module scenario.js propose une action agrégée par ligne calculée. Renseigner un pourcentage de réduction d’activité, le CAPEX et l'économie annuelle nette d’OPEX. Calcul du résiduel, des tonnes évitées et du retour simple (CAPEX / économies nettes). Le scénario est un instantané indépendant : cliquer sur Actualiser après modification de l’inventaire (réinitialise les actions). Export CSV dédié. Pas d’actualisation financière, de compensation, de changement de facteur ni de carbone incorporé aux travaux. Vérifier les interactions entre actions.

## Méthodologie et limites
Émissions (tCO2e) = quantité × facteur (kgCO2e/unité) / 1000. Les facteurs sont des hypothèses non certifiées ; les valeurs d'achat par euro et CAPEX sont des proxys à remplacer par des données physiques/fournisseurs dès que possible. Définir les frontières, contrôler les doubles comptes, notamment énergie amont, immobilisations, transport et achats. Les facteurs doivent distinguer émissions directes et amont ; la chaleur, les fluides et les facteurs selon pays/millésime sont à documenter. Le scope 2 market-based, les incertitudes quantitatives, les émissions biogéniques et la conformité réglementaire ne sont pas traités dans cette V1. Aucun poste absent n’est compté comme nul ; aucune compensation déduite.

Références : [ADEME Base Empreinte](https://base-empreinte.ademe.fr/), [Base Carbone open data](https://data.ademe.fr/datasets/base-carboner), [GHG Protocol Corporate Standard](https://ghgprotocol.org/corporate-standard), [Scope 3](https://ghgprotocol.org/standards/scope-3-standard).

## IA et validation
IA générative utilisée pour structurer le modèle, écrire le code, documenter les hypothèses et proposer des tests. Calculs déterministes, aucune IA ne choisit un facteur réel. Trois tests unitaires de logique exécutés lors de la génération (conversion, absence de quantité, exclusion). Rendu navigateur, Python et Power BI à tester dans leur environnement. Ne constitue pas un bilan carbone certifié.

## Plan d'action carbone
Voir [PERFORMANCE.md](PERFORMANCE.md) : suivi des actions de réduction, responsables, échéances, dépenses et cibles. Cas fictif indépendant de l'inventaire.
