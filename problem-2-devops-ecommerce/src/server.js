const http = require("node:http");
const { listProducts, calculateCartTotal } = require("./store");

const PORT = Number(process.env.PORT) || 3000;

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>DevOps Shop</title>
<style>
:root{font-family:Arial,sans-serif;color:#172033;background:#f3f5fa}
body{margin:0}.wrap{max-width:900px;margin:48px auto;padding:24px}
header{background:#172033;color:white;padding:28px;border-radius:16px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin-top:24px}
article{background:white;border:1px solid #e3e7ef;padding:20px;border-radius:12px}
.price{font-size:1.25rem;font-weight:bold}.muted{color:#667085}
button{background:#315efb;color:white;border:0;padding:10px 14px;border-radius:8px;cursor:pointer}
button:disabled{background:#98a2b3;cursor:not-allowed}
#status{margin-top:20px;padding:14px;background:white;border-radius:10px}
</style>
</head>
<body><main class="wrap">
<header><h1>DevOps Shop</h1><p>A simple online store used to demonstrate automated CI testing and containerisation.</p></header>
<section><h2>Products</h2><div id="products" class="grid"></div></section>
<section id="status" aria-live="polite">Loading products…</section>
</main>
<script>
async function loadProducts(){
 const response=await fetch('/api/products');
 const products=await response.json();
 document.querySelector('#products').innerHTML=products.map(p=>
  '<article><h3>'+p.name+'</h3><p class="price">₹'+p.price+'</p><p class="muted">Stock: '+p.stock+'</p><button '+(p.stock===0?'disabled':'')+' onclick="add('+p.id+')">Add to cart</button></article>'
 ).join('');
}
async function add(id){
 const response=await fetch('/api/cart/total',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:[{productId:id,quantity:1}]})});
 const result=await response.json();
 document.querySelector('#status').textContent=response.ok?'Cart total: ₹'+result.total:'Unable to add item: '+result.error;
}
loadProducts().catch(()=>document.querySelector('#status').textContent='Could not load products.');
</script></body></html>`;

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return res.end(page);
  }

  if (req.method === "GET" && req.url === "/api/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok" }));
  }

  if (req.method === "GET" && req.url === "/api/products") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(listProducts()));
  }

  if (req.method === "POST" && req.url === "/api/cart/total") {
    let body = "";
    req.on("data", (chunk) => { body += chunk; });
    req.on("end", () => {
      try {
        const data = JSON.parse(body || "{}");
        const total = calculateCartTotal(data.items);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ total }));
      } catch (error) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: error.message }));
      }
    });
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`DevOps Shop running at http://localhost:${PORT}`));
}

module.exports = server;
