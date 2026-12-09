# Carbon Lab by Christa — inventaire GES & décarbonation

**[Ouvrir l'application interactive](https://christa-mboumba.github.io/carbon-calculator-by-christa/)** · [Version historique](https://christa-mboumba.github.io/carbon-calculator-by-christa/legacy.html)

Outil de comptabilité carbone des organisations et de pilotage de la décarbonation développé par **Christa Mboumba Kondo**. Application autonome en français, responsive, sans serveur ni dépendance externe à l'exécution. Projet indépendant, non affilié à l'ADEME et non certifié. Aucun résultat ne constitue un BEGES réglementaire complet.

**Sources des facteurs :** [Guide sectoriel ADEME, énergie, p. 37](https://bilans-ges.ademe.fr/docutheque/Guide-Sectoriel-Agriculture-et-Agroalimentaire.ext#page=37) et [carburants, p. 40](https://bilans-ges.ademe.fr/docutheque/Guide-Sectoriel-Agriculture-et-Agroalimentaire.ext#page=40), coefficients historiques ; actualisation via la [Base Empreinte](https://base-empreinte.ademe.fr/). Données d'activité du cas de référence fictives, remplaçables par des données réelles documentées.

## Parcours en six étapes

| Étape | Fonctionnalités |
|---|---|
| 1. Synthèse | Total comptabilisé, scopes, principaux postes, couverture, intensités par m², ETP et M€ de CA |
| 2. Périmètre | Année, consolidation, frontières organisationnelles, effectif, surface, référence et objectif |
| 3. Collecte | 22 postes de collecte, filtre thématique, multi-lignes par poste, site, données mesurées/estimées/fournisseur, justificatifs et exclusions motivées |
| 4. Facteurs et qualité | 8 coefficients historiques sourcés, millésime et géographie, contrôle de cohérence catalogue, contrôle des données manquantes et incertitudes |
| 5. Réduction | Scénario par ligne, CAPEX, économies nettes OPEX, responsable, échéance, réduction simulée, retour simple |
| 6. Rapport | Synthèse imprimable, détail des lignes, export CSV et JSON, réimport JSON, saisies conservées localement |

## Cas de démonstration reproductible

Patrimoine tertiaire fictif : 3 bâtiments, 12 500 m², 120 ETP. Année de reporting illustrative : 2022. Les données d'activité, justificatifs, exclusions et incertitudes sont fictifs. Les coefficients sont des **exemples historiques**, pas des facteurs actuels validés pour cette organisation.

| Activité | Quantité | Scope 1 | Scope 2 | Scope 3 (amont / pertes) |
|---|---:|---:|---:|---:|
| Gaz naturel | 180 000 kWh PCI | 36,180 t | — | 6,876 t |
| Électricité | 240 000 kWh | — | 8,112 t | 4,368 t |
| B7 | 12 000 L | 29,880 t | — | 7,320 t |
| **Sous-total calculé** | | **66,060 t** | **8,112 t** | **18,564 t** |

**92,736 tCO₂e comptabilisées sur 6 lignes**, 12/22 postes examinés (8 exclusions illustratives, 10 postes non résolus). Il ne s'agit pas de l'empreinte complète. Aucun chiffre n'est issu d'un employeur réel. Le millésime des coefficients B7 n'est pas renseigné dans le guide : la qualité signale ce point.

## Méthodologie et traçabilité

- Émissions en tCO₂e = quantité × facteur (kgCO₂e/unité) / 1 000. Quantités et facteurs non négatifs ; zéro n'est significatif que renseigné explicitement. Les lignes manquantes ou exclues ne sont pas assimilées à zéro.
- Organisation et contrôles : catégories scope 3 du GHG Protocol (1 à 15, codées ici 3.1 à 3.15), sous-postes de scopes 1 et 2 inspirés de la nomenclature française. Ce n'est pas une reproduction des catégories réglementaires BEGES v5. La ligne biomasse/sols est réservée à l'examen ; le modèle ne quantifie ni suppressions ni CO₂ biogénique séparément.
- Données d'activité : privilégier factures, relevés, masses, distances et données fournisseurs. Les ratios monétaires peuvent être utilisés si documentés, avec leurs limites. L'unité du facteur doit correspondre à la donnée.
- Énergie : dissocier combustion/production et amont/pertes pour ne pas additionner un facteur de cycle de vie entier aux mêmes composantes. Gaz naturel en kWh PCI : si la facture est en PCS, documenter la conversion. Le guide cité illustre PCS / 1,11, qui ne constitue pas un ratio universel.
- Catalogue : huit coefficients publiés à titre d'exemple dans le **Guide sectoriel de réalisation d'un bilan des émissions de GES pour la filière agricole et agroalimentaire**, tableaux 3 (p. 37) et 5 (p. 40). Identifiants locaux (pas des IDs Base Empreinte), valeurs historiques reproduites, source et périmètre enregistrés. Pour un bilan réel, obtenir les facteurs pertinents, datés et autorisés de la [Base Empreinte](https://base-empreinte.ademe.fr/) ou d'une autre source justifiée. Aucune extraction massive de la base ni réutilisation de données sous licence ecoinvent. Le catalogue ne prétend pas être exhaustif.
- Couverture : une catégorie n'est examinée que si toutes ses lignes sont valides ou exclues avec justification ; une catégorie absente reste non résolue. La qualité documentaire vérifie les champs, les incohérences d'identifiant catalogue et le millésime. La validation humaine et l'analyse de significativité sont indispensables.
- Incertitude indicative : par ligne, U = E × √(u_activité² + u_facteur²) / 100 ; hypothèse d'indépendance au sein de la ligne. Somme arithmétique des marges par ligne (agrégation prudente, sans estimation de covariance). Les valeurs de démonstration ne proviennent pas de l'ADEME. Si une incertitude est absente, pas de total d'incertitude. Ce n'est pas un intervalle de confiance statistique.
- Scénario : réduction de quantité à FE constant. Les composants directs/amont d'une même activité doivent évoluer ensemble. Ne saisir les dépenses et économies qu'une fois pour une action physique. Aucune compensation ou émission évitée soustraite au bilan historique. CAPEX et OPEX sont distincts, retour simple non actualisé.
- Scope 2 location-based seulement. Market-based, analyse de significativité réglementaire, suppressions, émissions biogéniques, consolidation de filiales complexes, audit et actualisation des facteurs restent des travaux à mener.

### Références

1. [ADEME — guide sectoriel agriculture et agroalimentaire p. 37](https://bilans-ges.ademe.fr/docutheque/Guide-Sectoriel-Agriculture-et-Agroalimentaire.ext#page=37) et [p. 40](https://bilans-ges.ademe.fr/docutheque/Guide-Sectoriel-Agriculture-et-Agroalimentaire.ext#page=40).
2. [ADEME — Base Empreinte](https://base-empreinte.ademe.fr/).
3. [Ministère de la Transition écologique — méthode BEGES v5 (juillet 2022)](https://www.ecologie.gouv.fr/sites/default/files/documents/methodo_BEGES_decli_07.pdf).
4. [GHG Protocol Corporate Standard](https://ghgprotocol.org/corporate-standard), [Scope 2 Guidance](https://ghgprotocol.org/scope-2-guidance), [Scope 3 Standard](https://ghgprotocol.org/standards/scope-3-standard).
5. [Nos Gestes Climat](https://nosgestesclimat.fr/) : référence de parcours progressif (empreinte individuelle, différente du périmètre de Carbon Lab). Interface et code propres à Carbon Lab.

## Démarrage, architecture et tests

Télécharger le dépôt et ouvrir `index.html` dans un navigateur moderne, ou servir le dossier via `python -m http.server 8000`. Aucun compte ni installation pour utiliser l'interface.

- `carbon-core.js` : moteur pur, contrôles, catalogue historique et scénario.
- `index.html`, `v2.css`, `v2.js` : interface, collecte, exports et rendu.
- `test-carbon.cjs` : 11 tests déterministes (Node.js 18+). Exécuter `node --test test-carbon.cjs`.
- `legacy.html`, `app.js`, `scenario.js`, `kpi.js`, `advanced*.js` : version historique préservée.
- `build.py`, `schema.sql` : pipeline Python/SQLite historique ; `python build.py inventaire-carbone.json` reprend les champs de base V1. Pour le reporting V2 (justificatifs, site, incertitudes), privilégier le CSV V2, importable dans Excel ou Power BI. Aucun rapport Power BI natif ni audit certifié n'est fourni.

L'application conserve les données localement dans le navigateur si le stockage est autorisé. Exporter le JSON pour les sauvegarder et les transférer. Aucun envoi de données d'activité à un serveur. Projet personnel assisté par IA pour le code, la structuration et les tests ; facteurs sourcés, calculs déterministes, validation métier nécessaire.
