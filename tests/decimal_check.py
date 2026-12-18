"""仅依赖 Python 3.9+ 标准库和 Node。以 Decimal 独立重算 5000 组随机原始输入。"""
from decimal import Decimal, ROUND_HALF_UP, getcontext
import json
from pathlib import Path
from random import Random
import subprocess
import sys
getcontext().prec = 60
rand = Random(20261218)
base = Path(__file__).resolve().parents[1]
def q(n):
    return n.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
expected, source = [], []
for i in range(5000):
    u = ["件", "m", "mm"][i % 3]
    qty = rand.randint(1, 500)
    unit = Decimal(rand.randint(0, 3500000)) / 10000
    rate = Decimal(rand.randint(0, 10000)) / 100
    w = Decimal(rand.randint(1, 50000000)) / (1000000 if u == "m" else 1000)
    h = Decimal(rand.randint(1, 50000000)) / (1000000 if u == "m" else 1000)
    size = Decimal(1) if u == "件" else w*h / (1000000 if u == "mm" else 1)
    net = q(size * qty * unit)
    vat = q(net * rate / 100)
    gross = net + vat
    expected.append([int(net*100), int(vat*100), int(gross*100)])
    source.append([str(qty),str(unit),str(w),str(h),u,str(rate)])
node = r"""
const e=require('./engine.js'),fs=require('node:fs');
const rows=JSON.parse(fs.readFileSync(0,'utf8'));
const results=rows.map(([qty,p,w,h,u,r])=>{
  const w0=u==='件'?null:e.parseLength(w,u),h0=u==='件'?null:e.parseLength(h,u);
  const calc=e.calculate(e.parseQty(qty),e.parsePrice(p),w0,h0,e.parseTaxRate(r));
  return [calc.net,calc.tax,calc.total].map(String);
});
process.stdout.write(JSON.stringify(results));
"""
result = subprocess.run(["node","-e",node], cwd=base, input=json.dumps(source).encode(), capture_output=True, check=True)
out = json.loads(result.stdout)
if len(expected) != len(out):
    raise ValueError("Missing result")
for i,(actual,control) in enumerate(zip(out,expected)):
    numbers = list(map(int,actual))
    if numbers != control:
        raise ValueError(f"row {i}, input {source[i]}, actual {numbers}, expected {control}")
print(f"Python {sys.version.split()[0]} Decimal ROUND_HALF_UP | seed 20261218")
print("5000 rows passed | piece 1667, metre 1667, millimetre 1666 | net/tax/gross 15000 exact checks")
