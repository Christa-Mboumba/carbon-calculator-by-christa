# Collecte et validation des facteurs
Sources officielles : https://base-empreinte.ademe.fr/ ; https://data.ademe.fr/datasets/base-carboner ; https://ghgprotocol.org/standards-guidance .
1. Définir année, entité, frontière organisationnelle et périmètre des activités.
2. Collecter factures, relevés, achats HT, déplacements, déchets, données fournisseurs. Préférer les données physiques ou spécifiques et documenter les estimations.
3. Rechercher un facteur compatible avec chaque poste dans Base Empreinte ; relever identifiant, unité, géographie, millésime/version, périmètre (direct/amont/cycle de vie), source et incertitude. Ne pas mélanger PCI et PCS ni mélanger kgCO2e et tCO2e.
4. Reporter le facteur et les métadonnées dans la calculette. Les hypothèses de la démo ne sont pas des facteurs officiels validés. Contrôler les doubles comptes entre achats, CAPEX, transport et amont énergétique.
5. Contrôler les postes manquants et justifier les exclusions. Exporter JSON et CSV ; conserver les justificatifs hors dépôt public.
6. Calculer et documenter séparément les scénarios. Vérifier les interactions, le carbone des travaux et les hypothèses financières.
## Assistance IA
Exemples : demander une liste de pièces à collecter, des requêtes SQL de contrôle ou une synthèse des écarts. Ne pas transmettre de données confidentielles à un service IA non autorisé. L'IA ne valide ni les facteurs ni la conformité du bilan. Vérifier les résultats par calcul indépendant.
## Limites
Pas de connexion API automatique dans cette version, pas de facteur officiel préchargé ; pas de calcul market-based, de BEGES complet ou de certification. Les données réelles doivent être vérifiées par une personne compétente.
