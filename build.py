"""Convertir un export JSON navigateur en SQLite et CSV pour Power BI."""
import csv,json,sqlite3,sys,math
from pathlib import Path
root=Path(__file__).resolve().parent
path=Path(sys.argv[1]) if len(sys.argv)>1 else root/'data'/'example.json'
doc=json.loads(path.read_text(encoding='utf-8'))
keys=['code','label','unit','quantity','factor','status','source','year','geo','note']
def num(x):
    if x in (None,''): return None
    n=float(x)
    if not math.isfinite(n) or n<0: raise ValueError('Valeur négative ou invalide')
    return n
with sqlite3.connect(root/'carbon.sqlite') as db:
    db.executescript('DROP VIEW IF EXISTS reporting; DROP TABLE IF EXISTS inventory;'+(root/'schema.sql').read_text(encoding='utf-8'))
    for r in doc['rows']:
        row=[num(r[k]) if k in ('quantity','factor') else r[k] for k in keys]
        db.execute('INSERT INTO inventory ('+','.join(keys)+') VALUES ('+','.join('?' for _ in keys)+')',row)
    cur=db.execute('SELECT * FROM reporting ORDER BY id')
    with (root/'reporting.csv').open('w',encoding='utf-8-sig',newline='') as f:
        w=csv.writer(f);w.writerow(['company','inventory_year','boundary']+[c[0] for c in cur.description]);w.writerows([[doc['meta'].get('company'),doc['meta'].get('year'),doc['meta'].get('boundary'),*r] for r in cur])
    print(db.execute('SELECT scope, SUM(emissions_t) FROM reporting GROUP BY scope').fetchall())
    assert db.execute('PRAGMA integrity_check').fetchone()[0]=='ok'

if __name__ == '__main__':
    from advanced_build import build_advanced
    build_advanced(root/'carbon.sqlite')
