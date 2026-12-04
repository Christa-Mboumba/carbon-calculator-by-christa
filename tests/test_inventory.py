"""Tests du calcul SQL : python -m unittest discover -s tests -v."""
import json, sqlite3, unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class InventoryTests(unittest.TestCase):
    def setUp(self):
        self.db=sqlite3.connect(":memory:")
        self.addCleanup(self.db.close)
        self.db.executescript((ROOT/"schema.sql").read_text(encoding="utf-8"))
    def test_sample(self):
        doc=json.loads((ROOT/"data/example.json").read_text(encoding="utf-8"))
        keys=["code","label","unit","quantity","factor","status","source","year","geo","note"]
        self.db.executemany("INSERT INTO inventory ("+",".join(keys)+") VALUES ("+",".join("?" for _ in keys)+")",[[r[k] for k in keys] for r in doc["rows"]])
        totals=dict(self.db.execute("SELECT scope,SUM(emissions_t) FROM reporting GROUP BY scope"))
        for scope,expected in {"1":74.784,"2":13.2,"3":121.1}.items():
            self.assertAlmostEqual(totals[scope],expected,places=6)
        self.assertEqual(self.db.execute("SELECT COUNT(emissions_t) FROM reporting").fetchone()[0],11)
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM reporting WHERE emissions_t IS NULL").fetchone()[0],10)
    def test_zero_and_missing(self):
        self.db.executemany("INSERT INTO inventory(code,label,quantity,factor,status) VALUES (?,?,?,?,?)",[("1.1","zero",0,2,"included"),("1.1","missing",None,2,"included"),("1.1","excluded",100,2,"excluded")])
        self.assertEqual([x[0] for x in self.db.execute("SELECT emissions_t FROM reporting ORDER BY id")],[0,None,None])
    def test_negative_rejected(self):
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO inventory(code,label,quantity,factor,status) VALUES ('1.1','negative',-1,2,'included')")
if __name__=="__main__": unittest.main()
