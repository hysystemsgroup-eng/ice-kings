import { useState, useEffect } from "react";
import {
  Search, Heart, User, ShoppingBag, Truck, ShieldCheck, Users, CreditCard,
  Diamond, Check, Star, X, Plus, Minus, ArrowRight, Instagram, Lock
} from "lucide-react";

const PRODUCTS = [
  { id:1, title:"41mm Iced Out Presidential | White Gold", price:1899, compareAtPrice:3165, badge:"SALE 40%", rating:4.9, reviews:312, category:"PRESIDENTIAL", onSale:true, spec:"VVS1 / 41MM" },
  { id:2, title:"44mm Bust Down Watch | 14K Yellow Gold", price:2070, compareAtPrice:3450, badge:"MADE TO ORDER", rating:4.9, reviews:188, category:"YELLOW GOLD", onSale:true, spec:"VVS1 / 44MM" },
  { id:3, title:"Moissanite Skeleton Watch | Rose Gold", price:2291, compareAtPrice:3819, badge:"IN STOCK", rating:4.8, reviews:142, category:"SKELETON", onSale:true, spec:"VVS1 / 42MM" },
  { id:4, title:"Circle Face Moissanite Watch | White Gold", price:2521, compareAtPrice:4201, badge:"IN STOCK", rating:4.9, reviews:221, category:"CIRCLE FACE", onSale:true, spec:"VVS1 / 40MM" },
  { id:5, title:"Presidential Watch | Blue Dial | White Gold", price:2160, compareAtPrice:3600, badge:"SALE 40%", rating:4.9, reviews:174, category:"PRESIDENTIAL", onSale:true, spec:"VVS1 / 41MM" },
  { id:6, title:"Roman Numeral Presidential | White Gold", price:2160, compareAtPrice:null, badge:"IN STOCK", rating:4.8, reviews:96, category:"WHITE GOLD", onSale:false, spec:"VVS1 / 41MM" },
  { id:7, title:"Men's VVS Moissanite Watch | Two Tone", price:1824, compareAtPrice:3120, badge:"SALE 40%", rating:4.9, reviews:203, category:"YELLOW GOLD", onSale:true, spec:"VVS1 / 42MM" },
  { id:8, title:"Bust Down Skeleton Watch | 14K White Gold", price:1564, compareAtPrice:2607, badge:"SALE 40%", rating:4.7, reviews:88, category:"SKELETON", onSale:true, spec:"VVS1 / 42MM" },
  { id:9, title:"Iced Out Silicone Band Watch | Rose Gold", price:1932, compareAtPrice:null, badge:"MADE TO ORDER", rating:4.8, reviews:65, category:"ROSE GOLD", onSale:false, spec:"VVS1 / 44MM" },
  { id:10, title:"Presidential Watch | Black Dial | White Gold", price:2160, compareAtPrice:3600, badge:"IN STOCK", rating:4.9, reviews:130, category:"WHITE GOLD", onSale:true, spec:"VVS1 / 41MM" },
  { id:11, title:"Circle Face Iced Watch | 14K White Gold", price:2521, compareAtPrice:null, badge:"IN STOCK", rating:4.8, reviews:77, category:"CIRCLE FACE", onSale:false, spec:"VVS1 / 40MM" },
  { id:12, title:"Skeleton Watch | 42mm | 14K Rose Gold", price:2521, compareAtPrice:4201, badge:"IN STOCK", rating:4.9, reviews:158, category:"ROSE GOLD", onSale:true, spec:"VVS1 / 42MM" },
];

const REVIEWS = [
  { name:"Marcus T.", date:"May 12, 2026", body:"Hits even harder in person. The ice is unreal and it sits heavy on the wrist like a real luxury piece.", productVariant:"41mm Presidential | White Gold" },
  { name:"Andre W.", date:"May 9, 2026", body:"Took it to a jeweler and it passed the diamond tester first try. Nobody can tell. Quality is insane.", productVariant:"Skeleton Watch | Rose Gold" },
  { name:"Devon R.", date:"May 2, 2026", body:"Low key the best watch I own now. Get compliments on it every single day. Worth every dollar.", productVariant:"Circle Face | White Gold" },
  { name:"Jordan P.", date:"Apr 28, 2026", body:"Shipping was fast and the jewelry box is premium. Already planning my next order. Ten out of ten.", productVariant:"Bust Down | Yellow Gold" },
];

const FAQS = [
  { q:"Do your moissanite watches pass diamond testers?", a:"Yes. Every stone is hand-set VVS1 grade moissanite that passes standard thermal diamond testers. The brilliance reads as a flawless diamond under close inspection." },
  { q:"What metals are the watches made from?", a:"Cases and bands are crafted from solid stainless steel, finished in 14K white, yellow, or rose gold. The build is heavy, hypoallergenic, and made to last." },
  { q:"How fast is shipping?", a:"In-stock pieces ship within 24 hours across the USA with full tracking. Made-to-order builds ship in 7 to 10 business days while our jewelers ice each piece by hand." },
  { q:"What is your return policy?", a:"Unworn in-stock pieces can be returned within 30 days for a full refund. Custom and made-to-order builds become final sale once production begins." },
  { q:"Do you offer buy now, pay later?", a:"Yes. Split any order into interest-free installments over 12 to 36 months at checkout. No hidden fees, and checking your rate has no impact on your credit." },
];

const FILTERS = ["ALL","ON SALE","PRESIDENTIAL","SKELETON","CIRCLE FACE","WHITE GOLD","YELLOW GOLD","ROSE GOLD"];
const NAV = ["CHAINS","BRACELETS","CUSTOM","GRILLZ","WATCHES","PENDANTS","RINGS","EARRINGS"];

const CSS = `
:root{--ice:#2b88d8;--ice2:#00a8ff;--sale:#c8102e;--ez:cubic-bezier(.25,1,.5,1);}
.store *{box-sizing:border-box;}
.store{font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#000;background:#fff;-webkit-font-smoothing:antialiased;line-height:1.4;}
.row{display:flex;align-items:center;}
.between{display:flex;align-items:center;justify-content:space-between;}
.center{display:flex;align-items:center;justify-content:center;}
.col{display:flex;flex-direction:column;}
.wrap{flex-wrap:wrap;}
.container{max-width:1400px;margin:0 auto;width:100%;}
.eyebrow{font-size:10px;letter-spacing:.25em;text-transform:uppercase;font-weight:700;}
.micro{font-size:9px;letter-spacing:.3em;text-transform:uppercase;font-weight:700;}
.lbl{font-size:10px;letter-spacing:.2em;text-transform:uppercase;font-weight:700;}
.hero-title{font-size:clamp(3rem,13vw,9.5rem);line-height:.88;letter-spacing:-.04em;font-weight:900;text-transform:uppercase;margin:0;}
.h-sec{font-size:clamp(1.9rem,5vw,3.4rem);line-height:.96;letter-spacing:-.03em;font-weight:900;text-transform:uppercase;margin:0;}
@keyframes fadeUp{from{opacity:0;transform:translateY(26px);}to{opacity:1;transform:translateY(0);}}
@keyframes shimmer{0%{background-position:-200% 0;}100%{background-position:200% 0;}}
.fade-up{animation:fadeUp .7s var(--ez) both;}
.skel{background:linear-gradient(90deg,#ececec 0%,#f6f6f6 50%,#ececec 100%);background-size:200% 100%;animation:shimmer 1.5s linear infinite;}
.noscroll::-webkit-scrollbar{display:none;}
.noscroll{-ms-overflow-style:none;scrollbar-width:none;}
.btn-dark{background:#000;color:#fff;border:none;cursor:pointer;text-transform:uppercase;font-weight:700;transition:background .3s var(--ez),transform .15s var(--ez);}
.btn-dark:hover{background:#262626;}
.btn-dark:active{transform:scale(.98);}
.btn-ice{background:var(--ice);color:#fff;border:none;cursor:pointer;text-transform:uppercase;font-weight:700;transition:background .3s,transform .15s;}
.btn-ice:hover{background:#1f6fb8;}
.btn-ice:active{transform:scale(.98);}
.nav{position:sticky;top:0;z-index:40;background:rgba(255,255,255,.85);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border-bottom:1px solid rgba(0,0,0,.06);}
.logo{font-weight:900;letter-spacing:-.05em;}
.nav-ico{color:#000;cursor:pointer;transition:opacity .2s;}
.nav-ico:hover{opacity:.55;}
.nav-link{font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:#000;cursor:pointer;transition:color .2s;white-space:nowrap;}
.nav-link:hover{color:var(--ice);}
.cart-dot{position:absolute;top:-7px;right:-9px;background:var(--ice);color:#fff;font-size:9px;font-weight:800;min-width:16px;height:16px;padding:0 4px;border-radius:9px;display:flex;align-items:center;justify-content:center;}
.media{position:relative;aspect-ratio:1/1;width:100%;overflow:hidden;background:#f6f6f6;cursor:pointer;}
.layer{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;}
.m-primary{background:radial-gradient(circle at 50% 40%,rgba(80,80,80,.45),transparent 62%),linear-gradient(135deg,#0a0a0a 0%,#111 45%,#1a1a1a 100%);}
.m-hover{background:radial-gradient(circle at 50% 42%,rgba(43,136,216,.35),transparent 60%),linear-gradient(40deg,#050505 0%,#0a1526 55%,#000 100%);opacity:0;transition:opacity .7s var(--ez);}
.card:hover .m-hover{opacity:1;}
.bezel{width:48%;aspect-ratio:1;border-radius:50%;border:1px solid rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 34px rgba(255,255,255,.06),0 0 42px rgba(0,0,0,.45);}
.bezel-ice{border-color:rgba(43,136,216,.4);box-shadow:inset 0 0 34px rgba(43,136,216,.12),0 0 44px rgba(43,136,216,.2);}
.dico{color:#fff;filter:drop-shadow(0 0 8px rgba(255,255,255,.35));}
.dico-ice{color:#cfe6ff;filter:drop-shadow(0 0 10px rgba(43,136,216,.6));}
.badge{position:absolute;top:12px;left:12px;z-index:10;color:#fff;font-size:9px;font-weight:900;letter-spacing:.2em;padding:5px 10px;text-transform:uppercase;}
.b-ice{background:var(--ice);}
.b-sale{background:var(--sale);}
.b-dark{background:rgba(0,0,0,.85);}
.wish{position:absolute;top:12px;right:12px;z-index:10;cursor:pointer;color:rgba(255,255,255,.55);transition:color .3s,transform .2s;}
.wish:hover{color:#fff;transform:scale(1.12);}
.wish.on{color:var(--ice2);}
.quick{position:absolute;left:0;right:0;bottom:0;z-index:20;background:var(--ice);color:#fff;border:none;cursor:pointer;padding:14px 0;font-size:11px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;transform:translateY(100%);transition:transform .5s var(--ez),background .3s;}
.card:hover .quick{transform:translateY(0);}
.quick:hover{background:#1f6fb8;}
.price-now{color:var(--ice2);font-weight:900;font-size:18px;}
.price-was{color:#9ca3af;text-decoration:line-through;font-weight:400;font-size:13px;}
.pill{flex:none;background:transparent;border:1px solid #e5e5e5;color:#4b5563;font-size:10px;font-weight:800;letter-spacing:.15em;text-transform:uppercase;padding:11px 26px;cursor:pointer;white-space:nowrap;transition:all .25s var(--ez);}
.pill:hover{border-color:#000;color:#000;}
.pill.active{background:var(--ice);color:#fff;border-color:transparent;}
.pgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:64px 16px;align-items:start;}
@media(min-width:1024px){.pgrid{grid-template-columns:repeat(4,1fr);}}
.promo{position:relative;aspect-ratio:1/1;overflow:hidden;cursor:pointer;}
.orb{position:absolute;top:-50px;right:-50px;width:200px;height:200px;background:var(--ice);border-radius:50%;filter:blur(80px);opacity:.4;mix-blend-mode:screen;}
.handle{position:absolute;font-size:11px;font-weight:800;letter-spacing:.08em;color:rgba(255,255,255,.16);}
.seo-split{display:grid;grid-template-columns:1fr;}
@media(min-width:768px){.seo-split{grid-template-columns:1fr 1fr;}}
.obsidian{background:radial-gradient(circle at 30% 30%,rgba(43,136,216,.12),transparent 55%),linear-gradient(135deg,#050505,#111);}
.faq{border-bottom:1px solid #eee;}
.faq summary{list-style:none;display:flex;justify-content:space-between;align-items:center;gap:24px;cursor:pointer;padding:24px 0;font-weight:800;text-transform:uppercase;letter-spacing:-.01em;font-size:14px;outline:none;}
.faq summary::-webkit-details-marker{display:none;}
.faq-ico{flex:none;color:#000;transition:transform .3s var(--ez);}
.faq[open] .faq-ico{transform:rotate(45deg);}
.faq-body{padding:0 0 26px;color:#6b7280;font-size:14px;line-height:1.65;max-width:62ch;}
.rev-media{width:120px;height:120px;flex:none;background:radial-gradient(circle at 50% 40%,rgba(70,70,70,.4),transparent 60%),linear-gradient(135deg,#111,#222);display:flex;align-items:center;justify-content:center;}
.nl-wrap{position:relative;width:100%;max-width:420px;}
.nl-input{width:100%;background:transparent;border:none;border-bottom:1px solid #555;color:#fff;padding:16px 120px 16px 0;outline:none;font-size:12px;letter-spacing:.15em;text-transform:uppercase;transition:border-color .3s;}
.nl-input::placeholder{color:#777;}
.nl-input:focus{border-color:#fff;}
.nl-btn{position:absolute;right:0;top:50%;transform:translateY(-50%);background:none;border:none;color:#fff;font-size:11px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;cursor:pointer;}
.nl-error{position:absolute;left:0;bottom:-22px;color:var(--sale);font-size:10px;letter-spacing:.15em;text-transform:uppercase;font-weight:700;opacity:0;transition:opacity .3s;}
.nl-input:focus:invalid:not(:placeholder-shown) ~ .nl-error{opacity:1;}
.flink{color:#9ca3af;font-size:12px;cursor:pointer;transition:color .2s;display:block;padding:6px 0;}
.flink:hover{color:#fff;}
.fcol-h{color:#fff;font-size:11px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;margin-bottom:8px;}
.fgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:36px;}
@media(min-width:768px){.fgrid{grid-template-columns:repeat(4,1fr);}}
.pay{font-size:10px;font-weight:700;letter-spacing:.1em;color:#9ca3af;border:1px solid #222;padding:5px 10px;}
.backdrop{position:fixed;inset:0;background:rgba(0,0,0,.6);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);z-index:50;opacity:0;pointer-events:none;transition:opacity .5s var(--ez);}
.backdrop.open{opacity:1;pointer-events:auto;}
.drawer{position:fixed;top:0;bottom:0;right:0;width:100%;max-width:450px;background:#fff;z-index:51;display:flex;flex-direction:column;box-shadow:-20px 0 60px rgba(0,0,0,.25);transform:translateX(100%);transition:transform .7s var(--ez);}
.drawer.open{transform:translateX(0);}
.qbtn{width:30px;height:30px;border:1px solid #ddd;background:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s;color:#000;}
.qbtn:hover{border-color:#000;background:#000;color:#fff;}
.cart-thumb{width:84px;height:84px;flex:none;background:radial-gradient(circle at 50% 40%,rgba(70,70,70,.4),transparent),linear-gradient(135deg,#111,#222);display:flex;align-items:center;justify-content:center;}
`;

const Stars = ({ size = 12 }) => (
  <span className="row" style={{ gap: "2px" }}>
    {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} size={size} fill="currentColor" strokeWidth={0} style={{ color: "#2b88d8" }} />
    ))}
  </span>
);

function Media({ spec }) {
  return (
    <>
      <div className="layer m-primary">
        <div className="bezel"><Diamond size={34} strokeWidth={1.4} className="dico" /></div>
        <div className="micro" style={{ color: "#888", marginTop: "14px" }}>{spec}</div>
      </div>
      <div className="layer m-hover">
        <div className="bezel bezel-ice"><Diamond size={34} strokeWidth={1.4} className="dico-ice" /></div>
        <div className="micro" style={{ color: "#5a9fd8", marginTop: "14px" }}>{spec}</div>
      </div>
    </>
  );
}

function ProductCard({ p, style, wished, toggleWish, openCart }) {
  const bc = p.badge === "SALE 40%" ? "b-sale" : p.badge === "IN STOCK" ? "b-ice" : "b-dark";
  return (
    <div className="card fade-up" style={style}>
      <div className="media">
        {p.badge && <div className={`badge ${bc}`}>{p.badge}</div>}
        <div className={`wish ${wished ? "on" : ""}`} onClick={(e) => { e.stopPropagation(); toggleWish(p.id); }}>
          <Heart size={18} fill={wished ? "currentColor" : "none"} />
        </div>
        <Media spec={p.spec} />
        <button className="quick" onClick={openCart}>+ Quick Add</button>
      </div>
      <div style={{ paddingTop: "16px" }}>
        <div className="row" style={{ gap: "6px", marginBottom: "8px" }}>
          <Stars size={11} />
          <span style={{ fontSize: "11px", color: "#9ca3af", fontWeight: 600 }}>{p.rating} ({p.reviews})</span>
        </div>
        <h3 style={{ fontSize: "13px", fontWeight: 700, lineHeight: 1.35, margin: "0 0 10px", minHeight: "36px" }}>{p.title}</h3>
        <div className="row" style={{ gap: "10px" }}>
          <span className="price-now">${p.price.toLocaleString()}</span>
          {p.compareAtPrice && <span className="price-was">${p.compareAtPrice.toLocaleString()}</span>}
        </div>
      </div>
    </div>
  );
}

function PromoBNPL({ style, openCart }) {
  return (
    <div className="promo fade-up" style={{ ...style, background: "#000", border: "1px solid rgba(255,255,255,.1)" }}>
      <div className="orb" />
      <div style={{ position: "relative", zIndex: 2, height: "100%", padding: "30px", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
        <CreditCard size={22} color="#2b88d8" style={{ marginBottom: "auto" }} />
        <div className="eyebrow" style={{ color: "#2b88d8", marginBottom: "10px" }}>No Hidden Fees</div>
        <div style={{ color: "#fff", fontWeight: 900, fontSize: "clamp(22px,3vw,30px)", lineHeight: 0.95, textTransform: "uppercase", letterSpacing: "-.02em" }}>Buy Now Pay Later</div>
        <div style={{ color: "#9ca3af", fontSize: "11px", marginTop: "10px", letterSpacing: ".04em" }}>Split into 12 to 36 interest-free payments.</div>
        <button onClick={openCart} className="btn-ice" style={{ marginTop: "18px", alignSelf: "flex-start", padding: "10px 22px", fontSize: "10px", letterSpacing: ".18em" }}>Learn More</button>
      </div>
    </div>
  );
}

function PromoCreators({ style }) {
  return (
    <div className="promo fade-up" style={{ ...style, background: "#050505" }}>
      <span className="handle" style={{ top: "16%", left: "11%" }}>@VVS_KARTER</span>
      <span className="handle" style={{ top: "28%", right: "9%" }}>@ICE_MANE</span>
      <span className="handle" style={{ bottom: "26%", left: "13%" }}>@FROST_GOD</span>
      <span className="handle" style={{ bottom: "15%", right: "11%" }}>@DRIP_BANDS</span>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,#000,rgba(0,0,0,.8) 42%,transparent)" }} />
      <div style={{ position: "relative", zIndex: 2, height: "100%", padding: "30px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
        <Instagram size={26} color="#fff" style={{ marginBottom: "14px" }} />
        <div style={{ color: "#fff", fontWeight: 900, fontSize: "clamp(20px,2.6vw,24px)", lineHeight: 1, textTransform: "uppercase", letterSpacing: "-.02em" }}>Worn By Elite Creators</div>
        <div className="lbl" style={{ color: "#2b88d8", marginTop: "12px" }}>1M+ Customers</div>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div>
      <div className="skel" style={{ aspectRatio: "1/1", width: "100%" }} />
      <div className="skel" style={{ height: "11px", width: "42%", marginTop: "16px" }} />
      <div className="skel" style={{ height: "14px", width: "82%", marginTop: "10px" }} />
      <div className="skel" style={{ height: "16px", width: "32%", marginTop: "10px" }} />
    </div>
  );
}

export default function Storefront() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [isLoading, setIsLoading] = useState(true);
  const [wish, setWish] = useState({});
  const [cart, setCart] = useState([
    { id: 1, title: "41mm Iced Out Presidential | White Gold", price: 1899, qty: 1, spec: "VVS1 / 41MM" },
    { id: 3, title: "Moissanite Skeleton Watch | Rose Gold", price: 2291, qty: 1, spec: "VVS1 / 42MM" },
  ]);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isCartOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isCartOpen]);

  const openCart = () => setIsCartOpen(true);
  const toggleWish = (id) => setWish((w) => ({ ...w, [id]: !w[id] }));
  const updateQty = (id, d) => setCart((c) => c.map((it) => it.id === id ? { ...it, qty: Math.max(1, it.qty + d) } : it));
  const removeItem = (id) => setCart((c) => c.filter((it) => it.id !== id));
  const subtotal = cart.reduce((s, it) => s + it.price * it.qty, 0);
  const cartCount = cart.reduce((s, it) => s + it.qty, 0);

  const subscribe = () => {
    if (/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)) setSubscribed(true);
  };

  const filtered = PRODUCTS.filter((p) =>
    activeFilter === "ALL" ? true : activeFilter === "ON SALE" ? p.onSale : p.category === activeFilter
  );

  const seq = [];
  filtered.forEach((p, i) => {
    if (activeFilter === "ALL" && i === 3) seq.push({ type: "bnpl" });
    if (activeFilter === "ALL" && i === 7) seq.push({ type: "creators" });
    seq.push({ type: "product", p });
  });

  return (
    <div className="store">
      <style>{CSS}</style>

      {/* ANNOUNCEMENT */}
      <div style={{ background: "#000", color: "#fff", textAlign: "center", padding: "11px 16px" }}>
        <span style={{ fontSize: "10px", fontWeight: 800, letterSpacing: ".2em", textTransform: "uppercase" }}>
          🔥 40% Off Best Sellers&nbsp;&nbsp;|&nbsp;&nbsp;📦 24 Hour Delivery In USA&nbsp;&nbsp;|&nbsp;&nbsp;🔒 Lifetime Warranty
        </span>
      </div>

      {/* NAV */}
      <nav className="nav">
        <div className="container between" style={{ padding: "16px 24px" }}>
          <div className="row" style={{ gap: "22px", flex: 1 }}>
            <Search className="nav-ico" size={19} />
          </div>
          <div className="center" style={{ flex: 1 }}>
            <span className="logo" style={{ fontSize: "26px" }}>ICE KINGS</span>
          </div>
          <div className="row" style={{ gap: "20px", flex: 1, justifyContent: "flex-end" }}>
            <Heart className="nav-ico" size={19} />
            <User className="nav-ico" size={19} />
            <div style={{ position: "relative" }} className="nav-ico" onClick={openCart}>
              <ShoppingBag size={19} />
              <span className="cart-dot">{cartCount}</span>
            </div>
          </div>
        </div>
        <div className="container" style={{ padding: "0 24px" }}>
          <div className="row noscroll" style={{ gap: "26px", justifyContent: "center", overflowX: "auto", paddingBottom: "12px" }}>
            {NAV.map((n) => <span key={n} className="nav-link">{n}</span>)}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ textAlign: "center", padding: "84px 16px 64px" }}>
        <div className="center" style={{ gap: "10px", marginBottom: "22px" }}>
          <Stars size={14} />
          <span className="eyebrow">Rated 4.9 / 5 by 30,000+ customers</span>
        </div>
        <h1 className="hero-title">Moissanite<br />Watches</h1>
        <p style={{ maxWidth: "620px", margin: "26px auto 0", color: "#737373", fontSize: "12px", letterSpacing: ".18em", textTransform: "uppercase", lineHeight: 1.7 }}>
          Iced out watches for men. Crafted in stainless steel, finished in 14K gold, set with VVS1 moissanite.
        </p>
        <button className="btn-dark" style={{ marginTop: "40px", padding: "20px 56px", fontSize: "11px", letterSpacing: ".2em" }}>Shop The Collection</button>
        <div className="row wrap center" style={{ gap: "40px", marginTop: "60px" }}>
          {[[Truck, "24H USA Delivery"], [ShieldCheck, "Lifetime Warranty"], [Users, "1M+ Customers"], [CreditCard, "Buy Now Pay Later"]].map(([Ic, t]) => (
            <div className="row" style={{ gap: "9px" }} key={t}>
              <Ic size={16} color="#000" strokeWidth={1.6} />
              <span className="lbl" style={{ color: "#737373" }}>{t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CATALOG */}
      <section className="container" style={{ padding: "0 16px" }}>
        <div style={{ textAlign: "center", padding: "44px 0 28px" }}>
          <div className="eyebrow" style={{ color: "#2b88d8", marginBottom: "10px" }}>The Collection</div>
          <h2 className="h-sec">Iced Out Watches</h2>
        </div>
        <div className="row noscroll" style={{ gap: "12px", overflowX: "auto", paddingBottom: "32px" }}>
          {FILTERS.map((f) => (
            <button key={f} className={`pill ${activeFilter === f ? "active" : ""}`} onClick={() => setActiveFilter(f)}>{f}</button>
          ))}
        </div>
        <div className="pgrid">
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
            : seq.map((it, idx) => {
                const style = { animationDelay: `${Math.min(idx, 14) * 50}ms` };
                if (it.type === "bnpl") return <PromoBNPL key="bnpl" style={style} openCart={openCart} />;
                if (it.type === "creators") return <PromoCreators key="creators" style={style} />;
                return <ProductCard key={it.p.id} p={it.p} style={style} wished={!!wish[it.p.id]} toggleWish={toggleWish} openCart={openCart} />;
              })}
        </div>
      </section>

      {/* SEO SPLIT */}
      <section className="seo-split" style={{ marginTop: "56px" }}>
        <div className="obsidian center" style={{ minHeight: "560px" }}>
          <div className="bezel" style={{ width: "180px" }}><Diamond size={58} strokeWidth={1} className="dico" /></div>
        </div>
        <div className="col" style={{ justifyContent: "center", padding: "clamp(40px,6vw,120px)", background: "#fff" }}>
          <div className="eyebrow" style={{ color: "#2b88d8", marginBottom: "18px" }}>Diamond &amp; Watches</div>
          <h2 className="h-sec" style={{ marginBottom: "26px" }}>The Moissanite Standard</h2>
          <p style={{ color: "#737373", fontSize: "14px", lineHeight: 1.7, marginBottom: "30px", maxWidth: "460px" }}>
            Every piece is hand-set with VVS1 grade moissanite that catches light from every angle. Engineered to outshine, built to pass inspection.
          </p>
          <div className="col" style={{ gap: "16px" }}>
            {["Passes standard diamond testers every time", "Solid stainless steel, finished in 14K gold", "Hand-iced by master jewelers in-house", "30-day returns and a lifetime warranty"].map((t) => (
              <div className="row" style={{ gap: "12px" }} key={t}>
                <Check size={18} color="#22c55e" strokeWidth={3} />
                <span style={{ fontSize: "14px", fontWeight: 600 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="container" style={{ padding: "90px 16px" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div className="center" style={{ marginBottom: "14px" }}><Stars size={16} /></div>
          <h2 className="h-sec">30,000+ Reviews From Real Customers</h2>
        </div>
        <div className="col" style={{ maxWidth: "860px", margin: "0 auto" }}>
          {REVIEWS.map((r) => (
            <div key={r.name} className="between" style={{ borderBottom: "1px solid #f0f0f0", padding: "30px 0", gap: "24px", alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                <div style={{ marginBottom: "10px" }}><Stars size={13} /></div>
                <div className="row" style={{ gap: "8px", marginBottom: "8px" }}>
                  <span style={{ fontWeight: 800, fontSize: "14px" }}>{r.name}</span>
                  <span className="row" style={{ gap: "3px", color: "#2b88d8", fontSize: "11px", fontWeight: 700 }}>
                    <Check size={13} strokeWidth={3} /> Verified
                  </span>
                </div>
                <p style={{ fontSize: "14px", color: "#404040", lineHeight: 1.6, margin: "0 0 8px" }}>{r.body}</p>
                <span style={{ fontSize: "11px", color: "#9ca3af" }}>{r.date} · {r.productVariant}</span>
              </div>
              <div className="rev-media"><Diamond size={26} className="dico" /></div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: "#fff", padding: "20px 16px 100px" }}>
        <div style={{ maxWidth: "820px", margin: "0 auto" }}>
          <h2 className="h-sec" style={{ textAlign: "center", marginBottom: "40px" }}>Frequently Asked Questions</h2>
          {FAQS.map((f, i) => (
            <details className="faq" key={i}>
              <summary>
                <span>{f.q}</span>
                <Plus size={20} className="faq-ico" />
              </summary>
              <div className="faq-body">{f.a}</div>
            </details>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#000", color: "#fff", padding: "90px 16px 50px" }}>
        <div className="container">
          <div className="between wrap" style={{ gap: "48px", borderBottom: "1px solid #1f1f1f", paddingBottom: "56px", marginBottom: "40px", alignItems: "flex-start" }}>
            <div style={{ maxWidth: "360px" }}>
              <div className="logo" style={{ fontSize: "28px", marginBottom: "16px" }}>ICE KINGS</div>
              <p style={{ color: "#9ca3af", fontSize: "13px", lineHeight: 1.6, margin: "0 0 26px" }}>
                World-renowned bespoke iced out jewelry. Hand-cut, hand-set, and hand-polished since day one.
              </p>
              <div className="lbl" style={{ color: "#fff", marginBottom: "8px" }}>Get 10% off your first order</div>
              {subscribed ? (
                <div className="row" style={{ gap: "8px", color: "#22c55e", fontSize: "12px", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", paddingTop: "14px" }}>
                  <Check size={16} strokeWidth={3} /> You are in. Check your inbox.
                </div>
              ) : (
                <div className="nl-wrap">
                  <input
                    className="nl-input"
                    type="email"
                    required
                    placeholder="Enter your email"
                    pattern="[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") subscribe(); }}
                  />
                  <button className="nl-btn" onClick={subscribe}>Subscribe</button>
                  <span className="nl-error">Invalid email format</span>
                </div>
              )}
            </div>
            <div className="fgrid" style={{ flex: 1, minWidth: "260px" }}>
              {[
                ["Shop", ["Best Sellers", "Watches", "Chains", "Bracelets", "Rings"]],
                ["Custom", ["Custom Chains", "Custom Pendants", "Custom Rings", "Quote in 30 Min"]],
                ["Policy", ["Shipping", "Returns & Refunds", "Lifetime Warranty", "Privacy"]],
                ["Company", ["About Us", "Reviews", "Contact", "Affiliate Program"]],
              ].map(([h, links]) => (
                <div key={h}>
                  <div className="fcol-h">{h}</div>
                  {links.map((l) => <span key={l} className="flink">{l}</span>)}
                </div>
              ))}
            </div>
          </div>
          <div className="between wrap" style={{ gap: "20px" }}>
            <span style={{ fontSize: "11px", color: "#6b7280" }}>© 2026 Ice Kings. All rights reserved.</span>
            <div className="row wrap" style={{ gap: "8px" }}>
              {["Visa", "Mastercard", "Amex", "Apple Pay", "Afterpay"].map((p) => <span key={p} className="pay">{p}</span>)}
            </div>
          </div>
        </div>
      </footer>

      {/* CART DRAWER */}
      <div className={`backdrop ${isCartOpen ? "open" : ""}`} onClick={() => setIsCartOpen(false)} />
      <aside className={`drawer ${isCartOpen ? "open" : ""}`}>
        <div className="between" style={{ padding: "26px 28px", borderBottom: "1px solid #f0f0f0" }}>
          <div className="row" style={{ gap: "10px" }}>
            <ShoppingBag size={20} />
            <span style={{ fontWeight: 900, fontSize: "22px", letterSpacing: "-.03em" }}>Your Vault</span>
          </div>
          <X size={22} style={{ cursor: "pointer" }} onClick={() => setIsCartOpen(false)} />
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "24px 28px" }}>
          {cart.length === 0 ? (
            <p style={{ color: "#9ca3af", fontSize: "13px" }}>Your vault is empty.</p>
          ) : (
            cart.map((it) => (
              <div key={it.id} className="row" style={{ gap: "16px", paddingBottom: "24px", marginBottom: "24px", borderBottom: "1px solid #f5f5f5", alignItems: "flex-start" }}>
                <div className="cart-thumb"><Diamond size={22} className="dico" /></div>
                <div style={{ flex: 1 }}>
                  <div className="between" style={{ gap: "10px", marginBottom: "4px", alignItems: "flex-start" }}>
                    <span style={{ fontWeight: 700, fontSize: "13px", lineHeight: 1.35 }}>{it.title}</span>
                    <X size={15} style={{ cursor: "pointer", color: "#9ca3af", flex: "none", marginTop: "2px" }} onClick={() => removeItem(it.id)} />
                  </div>
                  <div className="micro" style={{ color: "#9ca3af", marginBottom: "12px" }}>{it.spec}</div>
                  <div className="between">
                    <div className="row">
                      <button className="qbtn" onClick={() => updateQty(it.id, -1)}><Minus size={13} /></button>
                      <span style={{ width: "38px", textAlign: "center", fontSize: "13px", fontWeight: 700 }}>{it.qty}</span>
                      <button className="qbtn" onClick={() => updateQty(it.id, 1)}><Plus size={13} /></button>
                    </div>
                    <span className="price-now" style={{ fontSize: "15px" }}>${(it.price * it.qty).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        <div style={{ padding: "24px 28px", borderTop: "1px solid #f0f0f0", background: "#fafafa" }}>
          <div className="between" style={{ marginBottom: "4px" }}>
            <span style={{ fontSize: "13px", color: "#737373" }}>Subtotal</span>
            <span style={{ fontWeight: 800, fontSize: "16px" }}>${subtotal.toLocaleString()}</span>
          </div>
          <div style={{ fontSize: "11px", color: "#9ca3af", marginBottom: "16px" }}>Shipping and taxes calculated at checkout.</div>
          <button className="btn-dark between" style={{ width: "100%", padding: "18px 22px", fontSize: "11px", letterSpacing: ".18em" }}>
            <span>Secure Checkout</span><ArrowRight size={16} />
          </button>
          <div className="center" style={{ gap: "6px", marginTop: "14px", color: "#9ca3af", fontSize: "10px", letterSpacing: ".1em", textTransform: "uppercase", fontWeight: 600 }}>
            <Lock size={12} /> 256-bit encrypted checkout
          </div>
        </div>
      </aside>
    </div>
  );
}
