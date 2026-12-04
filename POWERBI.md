# Power BI — mode opératoire
Lancer python build.py, puis importer reporting.csv dans Power BI Desktop (UTF-8). Nommer la table Reporting, typer emissions_t en nombre décimal, scope et status en texte. Filtrer status = included pour les visuels de calcul. Mesures DAX :

```dax
Emissions tCO2e = SUM(Reporting[emissions_t])
Scope 1 = CALCULATE([Emissions tCO2e], Reporting[scope] = "1")
Scope 2 = CALCULATE([Emissions tCO2e], Reporting[scope] = "2")
Scope 3 = CALCULATE([Emissions tCO2e], Reporting[scope] = "3")
Postes manquants = CALCULATE(COUNTROWS(Reporting), Reporting[status] = "missing")
```
Créer cartes par scope, barres par poste, tableau qualité/source, filtres année/entreprise. Connexion alternative : DSN ODBC SQLite 64 bits, Odbc.Query("dsn=CarbonCalculator", "SELECT * FROM reporting"). Aucun PBIX natif créé ou testé dans cette version.
