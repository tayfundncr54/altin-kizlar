(function(){
"use strict";
var GUN=["Pazar","Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi"];
var GUNK=["Paz","Pzt","Sal","Çar","Per","Cum","Cmt"];
var AY=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
var BASE=new Date(2026,10,2); // 2 Kasım 2026 Pazartesi
function absDate(a){return new Date(BASE.getFullYear(),BASE.getMonth(),BASE.getDate()+a)}
function wd(a){return absDate(a).getDay()}
function dayLabel(a){var d=absDate(a);return GUN[d.getDay()]+" "+d.getDate()+" "+AY[d.getMonth()]}
function unitPrice(p){var z=String(p.size||"").toLocaleLowerCase("tr"),m,v=+p.price||0,pr=function(x){return Math.round(x*100)/100},f=function(x,u){return " ("+pr(x).toLocaleString("tr-TR",{maximumFractionDigits:2})+" ₺/"+u+")"};
 if(m=z.match(/(\d+(?:[.,]\d+)?)\s*(?:litre(?:lik)?|lt|l)(?![a-zçğıöşü])/))return f(v/parseFloat(m[1].replace(",",".")),"lt");
 if(m=z.match(/(\d+(?:[.,]\d+)?)\s*(?:kilogram(?:lık)?|kilo(?:luk)?|kg)(?![a-zçğıöşü])/))return f(v/parseFloat(m[1].replace(",",".")),"kg");
 if(m=z.match(/(\d+(?:[.,]\d+)?)\s*(?:gram(?:lık)?|gr|g)(?![a-zçğıöşü])/))return f(v/(parseFloat(m[1].replace(",","."))/1000),"kg");
 if(m=z.match(/(\d+)\s*(?:'|’)?\s*(?:li|lı|lu|lü)(?![a-zçğıöşü])/)||z.match(/(\d+)\s*(?:adet|tane)/))return f(v/parseInt(m[1],10),"adet");
 return ""}
function unitHtml(p){var u=unitPrice(p);return u?'<span class="unitp">'+u+'</span>':''}
function tl(n){return Math.round(n).toLocaleString("tr-TR")+" ₺"}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function hm(m){m=Math.round(m);return String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0")}
function toMin(s){var p=String(s||"0:0").split(":");return (+p[0])*60+(+p[1]||0)}
function uid(){return Math.random().toString(36).slice(2,9)}
function phoneWa(p){var d=String(p||"").replace(/\D/g,"");if(d.startsWith("0"))d=d.slice(1);if(!d.startsWith("90"))d="90"+d;return d}
var WA_F="asiye aslı ayla aylin aynur aysel aysun ayten ayça ayşe ayşegül ayşen bahar banu behiye belgin berna berrin beyza buket büsra büşra canan cansu cemile cennet ceren damla derya dilara dilek dudu duriye duygu ebru ece elif elvan emel emine esma esra eylem fadime fatma feride fidan figen filiz fulya gamze gizem gonca gül gülay gülizar gülnur gülsüm gülten gülşen hacer hafize halime handan hanife hatice havva hayriye hilal hülya hümeyra ilknur ipek irem işıl jale kader kadriye kamile kevser kezban kübra kıymet lale latife leman leyla makbule mediha medine mehtap melahat melek melike melis merve meryem mine mualla mukaddes müberra müge münevver müzeyyen naciye naime nalan nazan nazlı necla necmiye nermin neslihan nesrin nezahat nigar nihal nilay nilüfer nur nuray nurcan nurgül nurhan nurten pelin perihan pınar rabia rabiye rana reyhan reşide rukiye sabiha safiye sakine saliha seda selin selma sema semiha semra serpil sevcan sevda sevgi sevil sevim sevinç sevtap sibel songül sultan suna sümeyye sündüs tuba tuğba tuğçe tülay türkan yasemin yağmur yeliz yıldız zehra zeliha zerrin zeynep zuhal zübeyde çiğdem özlem ümmü şenay şerife şeyma şule şükran".split(" "),WA_M="adem adnan ahmet ali alper arif atilla aydın ayhan barış batuhan bayram bekir bilal birol burak bülent cafer caner celal cem cemal cengiz cevdet cihan coşkun davut demir doğan durmuş dursun ekrem emre enes engin ercan erdal erdem eren erkan erol ersin ertuğrul esat eyüp fahri faruk fatih ferhat fevzi feyzullah fikret gökhan gürkan güven habib hakan halil hamza harun hasan haydar hayrettin hayri hikmet hilmi hüseyin hüsnü ibrahim ilhan ilyas irfan ismail işık kadir kamil kazım kemal kenan kerem kerim koray kürşat levent mahmut mazlum mehmet melih mesut metin muhammed muhittin murat musa mustafa mücahit mümin naci nail necati necmettin nedim nihat nurettin nuri okan oktay oral orhan orkun osman oğuz oğuzhan ramazan rasim recep reşit rıza sabri sadık sait salih samet selim selçuk sercan serdar serkan sinan süleyman tahir talha taner tarık tayfun tevfik tuncay turan turgut ufuk umut uğur vedat veli volkan yakup yasin yavuz yaşar yunus yusuf yılmaz zafer zekeriya zeki ziya ömer ünal şaban şener şevket şükrü".split(" ");
function nameTitle(nm){var t=String(nm||"").trim().toLocaleLowerCase("tr").split(/\s+/),w=t.slice(0,-1);if(!w.length)w=t;for(var i=0;i<w.length;i++){if(WA_F.indexOf(w[i])>=0)return "hanım";if(WA_M.indexOf(w[i])>=0)return "bey"}var f=w[0]||"";if(/(gül|nur)$/.test(f)&&f.length>4)return "hanım";return "hanım/bey"}
function crewWaMsg(o){return "Merhaba "+String(o.name||"").trim()+" "+nameTitle(o.name)+", size ulaşamadığımız için Jersey sütünüzü adresinize bıraktık"}
function waLink(p,t){return "https://wa.me/"+phoneWa(p)+"?text="+encodeURIComponent(t)}
var NAV_APPS=[["yandexnavi","Yandex Navigasyon"],["yandexmaps","Yandex Haritalar"],["google","Google Haritalar"],["apple","Apple Haritalar"]];
function navApp(){return (S.settings&&S.settings.navApp)||"yandexnavi"}
function dirLink(lat,lng,app){app=app||navApp();
 if(app==="yandexnavi")return "yandexnavi://build_route_on_map?lat_to="+lat+"&lon_to="+lng;
 if(app==="yandexmaps")return "https://yandex.com.tr/maps/?rtext=~"+lat+"%2C"+lng+"&rtt=auto";
 if(app==="apple")return "https://maps.apple.com/?daddr="+lat+","+lng+"&dirflg=d";
 return "https://www.google.com/maps/dir/?api=1&destination="+lat+","+lng}
function custOf(o){return S.customers.filter(function(c){return c.id===o.cid})[0]}
function needsPos(c){return !!(c&&(c.noPos||c.geoApprox==="mahalle"))}
function dirLinkO(o){var c=custOf(o);if(c&&needsPos(c)&&(o.street||c.street)){var q=encodeURIComponent(o.street||c.street),a=navApp();if(a==="google")return "https://www.google.com/maps/dir/?api=1&destination="+q;if(a==="apple")return "https://maps.apple.com/?daddr="+q+"&dirflg=d";return "https://yandex.com.tr/maps/?rtext=~"+q+"&rtt=auto"}return dirLink(o.lat,o.lng)}
function navPick(lat,lng){var a=navApp();return '<div class="navpick"><label>Yol tarifi uygulaması <select class="inp" data-set="navApp">'+NAV_APPS.map(function(x){return '<option value="'+x[0]+'"'+(x[0]===a?' selected':'')+'>'+x[1]+'</option>'}).join("")+'</select></label>'+'</div>'}
function dist(a,b){var R=6371,r=Math.PI/180,dl=(b.lat-a.lat)*r,dn=(b.lng-a.lng)*r;var x=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dn/2)*Math.sin(dn/2);return 2*R*Math.asin(Math.sqrt(x))*1.3}

var PRODUCTS=[
 {id:"milk3",name:"Jersey Sütü",size:"3 litrelik şişe",price:220,stock:"milk",use:3},
 {id:"milk5",name:"Jersey Sütü",size:"5 litrelik şişe",price:360,stock:"milk",use:5},
 {id:"butter",name:"Tereyağı",size:"500 gram",price:350,stock:"butter",use:1},
 {id:"cheese",name:"Kızartmalık Peynir",size:"1 kilogram",price:350,stock:"cheese",use:1},
 {id:"egg15",name:"Yumurta",size:"15'li viyol",price:120,stock:"egg",use:1},
 {id:"egg30",name:"Yumurta",size:"30'lu viyol",price:220,stock:"egg",use:2}
];
var THEMES={
 ciftlik:{name:"Çiftlik Yeşili",bg:"#ffffff",surface:"#ffffff",fg:"#111111",muted:"#6b6b6b",accent:"#0b4d2a",accentFg:"#ffffff",line:"rgba(0,0,0,.12)",tint:"rgba(11,77,42,.07)",err:"#b3412d",hero:"linear-gradient(135deg,#0b4d2a 0%,#14632f 60%,#2f7d3a 100%)",hfg:"#ffffff",hmuted:"#d8e6dc",shadow:"none",band:"#f4f4f4",hacc:"#f1c84b"},
 kaymak:{name:"Kaymak",bg:"#f4f2ed",surface:"#ffffff",fg:"#1d2431",muted:"#5d6573",accent:"#c27a26",accentFg:"#ffffff",line:"rgba(29,36,49,.12)",tint:"rgba(194,122,38,.10)",err:"#b3412d",hero:"radial-gradient(130% 120% at 85% 0%,#2b3547 0%,#1d2431 55%,#161c27 100%)",hfg:"#f6eee0",hmuted:"#c8c2b6",shadow:"0 1px 2px rgba(29,36,49,.06),0 8px 24px rgba(29,36,49,.07)"},
 jersey:{name:"Jersey Sürüsü",art:true,bg:"#241a12",surface:"#33261b",fg:"#f6ecdc",muted:"#cdb99e",accent:"#e3ad44",accentFg:"#241a12",line:"rgba(246,236,220,.16)",hero:"#241a12"},
 altin:{name:"Altın Ahır",bg:"#2a1d14",surface:"#3a2a1e",fg:"#f5ead8",muted:"#c9b49a",accent:"#e0a93b",accentFg:"#2a1d14",line:"rgba(245,234,216,.14)",hero:"radial-gradient(120% 90% at 85% 10%,#6b4a24 0%,#2a1d14 60%)"},
 sabah:{name:"Taze Sabah",bg:"#fbf7ee",surface:"#ffffff",fg:"#2b2620",muted:"#6f6659",accent:"#c48512",accentFg:"#ffffff",line:"rgba(43,38,32,.14)",hero:"radial-gradient(120% 90% at 85% 10%,#f3dfb0 0%,#fbf7ee 60%)"},
 cayir:{name:"Çayır",bg:"#f1f4ec",surface:"#ffffff",fg:"#1f2a1c",muted:"#566451",accent:"#3e7a39",accentFg:"#ffffff",line:"rgba(31,42,28,.14)",hero:"radial-gradient(120% 90% at 85% 10%,#cfe2c2 0%,#f1f4ec 60%)"}
};
/* Jersey sürüsü ve buzağı çizimi (tarayıcıda çizilir, fotoğraf değildir) */
function drawJerseyScene(c){
 var W=c.width,H=c.height,x=c.getContext("2d");var k=W/1600;x.save();x.scale(k,k);W=1600;H=H/k;
 var seed=7;function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
 // gökyüzü
 var g=x.createLinearGradient(0,0,0,H*.62);g.addColorStop(0,"#b9a888");g.addColorStop(.6,"#ddcba6");g.addColorStop(1,"#ead9b4");x.fillStyle=g;x.fillRect(0,0,W,H);
 var sun=x.createRadialGradient(1220,360,10,1220,360,420);sun.addColorStop(0,"rgba(255,240,205,.85)");sun.addColorStop(1,"rgba(255,240,205,0)");x.fillStyle=sun;x.fillRect(0,0,W,H);
 x.save();x.translate(0,-150);
 // uzak tepeler
 function hill(y0,amp,col,ph){x.fillStyle=col;x.beginPath();x.moveTo(0,H);x.lineTo(0,y0);for(var i=0;i<=W;i+=40){x.lineTo(i,y0-Math.sin(i/260+ph)*amp-Math.sin(i/90+ph*2)*amp*.15)}x.lineTo(W,H);x.closePath();x.fill()}
 hill(470,38,"#a7a77c",0.4);hill(520,30,"#959a6c",1.7);
 // ağaçlar
 [[180,470,46],[240,482,34],[1420,478,52],[1490,490,36],[960,505,30]].forEach(function(t){x.fillStyle="#7c835a";x.fillRect(t[0]-4,t[1],8,t[2]*.8);x.beginPath();x.arc(t[0],t[1]-t[2]*.35,t[2]*.75,0,7);x.arc(t[0]-t[2]*.45,t[1]-t[2]*.05,t[2]*.55,0,7);x.arc(t[0]+t[2]*.45,t[1]-t[2]*.05,t[2]*.55,0,7);x.fill()});
 // çayır
 var m=x.createLinearGradient(0,540,0,H);m.addColorStop(0,"#8d965f");m.addColorStop(.5,"#7b8752");m.addColorStop(1,"#66723f");x.fillStyle=m;x.beginPath();x.moveTo(0,H);x.lineTo(0,560);for(var i=0;i<=W;i+=50)x.lineTo(i,555+Math.sin(i/300)*10);x.lineTo(W,H+200);x.lineTo(0,H+200);x.closePath();x.fill();
 // çit
 x.strokeStyle="rgba(92,74,52,.55)";x.lineWidth=3;x.beginPath();x.moveTo(0,575);x.lineTo(W,560);x.moveTo(0,598);x.lineTo(W,583);x.stroke();
 x.fillStyle="rgba(92,74,52,.6)";for(var i=20;i<W;i+=110){var yy=575-i*15/W;x.fillRect(i,yy-14,6,46)}
 // inek
 function cow(px,py,s,o){
  o=o||{};var calf=!!o.calf,col=o.col||"#ad7a48",dark=o.dark||"#5d3f28",L=calf?64:52;
  x.save();x.translate(px,py);x.scale(o.flip?-s:s,s);
  // gölge
  x.fillStyle="rgba(40,35,20,.18)";x.beginPath();x.ellipse(0,2,calf?70:110,calf?9:13,0,0,7);x.fill();
  var bx=calf?60:100,by=calf?29:45,cy=-L-by+8;
  function leg(lx,w,back){var lg=x.createLinearGradient(0,cy,0,0);lg.addColorStop(0,col);lg.addColorStop(.55,col);lg.addColorStop(1,dark);x.fillStyle=lg;x.beginPath();x.moveTo(lx-w/2,cy+10);x.lineTo(lx+w/2,cy+10);x.lineTo(lx+w/2-1,-3);x.lineTo(lx-w/2+1,-3);x.closePath();x.fill();x.fillStyle="#2a1f17";x.fillRect(lx-w/2,-5,w,6)}
  var w=calf?9:13;
  // arka bacaklar (uzak taraf koyu)
  x.globalAlpha=.85;leg(calf?-38:-70,w);leg(calf?38:62,w);x.globalAlpha=1;
  // kuyruk
  x.strokeStyle=col;x.lineWidth=calf?3:4;x.beginPath();x.moveTo(-bx+6,cy-by*.5);x.quadraticCurveTo(-bx-10,cy+10,-bx-4,cy+by+(calf?14:20));x.stroke();x.fillStyle=dark;x.beginPath();x.ellipse(-bx-4,cy+by+(calf?18:26),calf?4:6,calf?7:10,0,0,7);x.fill();
  // gövde
  var bg2=x.createLinearGradient(0,cy-by,0,cy+by);bg2.addColorStop(0,col);bg2.addColorStop(1,shade(col,-18));x.fillStyle=bg2;
  x.beginPath();x.ellipse(0,cy,bx,by,0,0,7);x.fill();
  x.beginPath();x.ellipse(-bx*.7,cy-by*.35,bx*.32,by*.62,0,0,7);x.fill(); // kalça
  x.beginPath();x.ellipse(bx*.62,cy-by*.25,bx*.34,by*.7,0,0,7);x.fill(); // omuz
  if(!calf){x.fillStyle="rgba(212,168,138,.7)";x.beginPath();x.ellipse(-bx*.28,cy+by*.85,20,11,0,0,7);x.fill()}
  // ön bacaklar
  leg(calf?-28:-55,w);leg(calf?30:72,w);
  // boyun + baş
  var g2=!!o.graze,hx=calf?bx+22:bx+34,hy=g2?-16:(calf?cy-by*.55:cy-by*.35),ang=g2?1.3:(calf?.75:.95);
  x.fillStyle=col;x.beginPath();x.moveTo(bx*.45,cy-by*.95);x.quadraticCurveTo(hx-14,hy-(g2?30:22),hx-4,hy-10);x.lineTo(hx+2,hy+14);x.quadraticCurveTo(bx*.95,cy+by*.3,bx*.6,cy+by*.55);x.closePath();x.fill();
  x.save();x.translate(hx,hy);x.rotate(ang);
  var hr=calf?24:30,hh=calf?16:17;
  // kulaklar
  x.fillStyle=shade(col,-10);x.beginPath();x.ellipse(-hr*.55,-hh-2,calf?13:12,calf?6:5,-.5,0,7);x.fill();
  var fg=x.createLinearGradient(-hr,0,hr,0);fg.addColorStop(0,col);fg.addColorStop(.6,dark);x.fillStyle=fg;
  x.beginPath();x.ellipse(0,0,hr,hh,0,0,7);x.fill();
  x.fillStyle="rgba(226,211,184,.85)";x.beginPath();x.ellipse(hr*.8,0,hh*.5,hh*.75,0,0,7);x.fill(); // ağız çevresi açık halka
  x.fillStyle="#3a2a1f";x.beginPath();x.ellipse(hr*.97,0,hh*.26,hh*.42,0,0,7);x.fill(); // burun
  x.fillStyle="#e9dcc4";x.beginPath();x.arc(-hr*.15,-hh*.45,calf?4.5:4,0,7);x.fill();x.fillStyle="#1d140e";x.beginPath();x.arc(-hr*.15,-hh*.45,calf?2.6:2.2,0,7);x.fill(); // göz
  x.restore();x.restore();
 }
 function shade(hex,p){var n=parseInt(hex.slice(1),16),r=(n>>16)+p,gg=(n>>8&255)+p,b=(n&255)+p;function cl(v){return Math.max(0,Math.min(255,v))}return "rgb("+cl(r)+","+cl(gg)+","+cl(b)+")"}
 // sürü (orta plan, biraz puslu)
 x.globalAlpha=.92;
 cow(760,672,.5,{graze:true,col:"#b8895a"});
 cow(230,735,.8,{graze:true,col:"#a8774a"});
 cow(520,700,.66,{col:"#b38451",flip:true});
 cow(1100,705,.7,{graze:true,col:"#9f6e42",flip:true});
 cow(1380,760,.9,{col:"#ad7a48"});
 x.globalAlpha=1;
 var hz=x.createLinearGradient(0,560,0,760);hz.addColorStop(0,"rgba(234,217,180,.28)");hz.addColorStop(1,"rgba(234,217,180,0)");x.fillStyle=hz;x.fillRect(0,560,W,200);
 // çimen
 for(var i=0;i<900;i++){var gx=rnd()*W,gy=780+rnd()*(H+150-780),h=6+rnd()*14;x.strokeStyle="rgba("+(70+rnd()*30|0)+","+(90+rnd()*30|0)+",50,.5)";x.lineWidth=1.5;x.beginPath();x.moveTo(gx,gy);x.lineTo(gx+(rnd()-.5)*6,gy-h);x.stroke()}
 cow(880,1010,1.55,{calf:true,col:"#c49763",dark:"#6a4a30"});
 x.restore();
 // kenar gölgesi
 var v=x.createRadialGradient(W/2,H*.55,H*.3,W/2,H*.55,H*1.05);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,"rgba(30,20,10,.35)");x.fillStyle=v;x.fillRect(0,0,W,H);
 x.restore();
}

/* Müşteri sitesinde tasarımın görselleri inerken bu çizim yerine düz yeşil zemin gösterilir */
var ART=null;function artURL(){if(PUBLIC&&PUBMEDIA&&PUBMEDIA.pending())return "data:image/gif;base64,R0lGODdhAgACAIEAAD5iOgAAAAAAAAAAACwAAAAAAgACAAAIBgABCAQQEAA7";if(ART)return ART;try{var c=document.createElement("canvas");var w=Math.min(1600,Math.max(900,Math.round((window.innerWidth||1200)*1.4)));c.width=w;c.height=Math.round(w*.625);drawJerseyScene(c);ART=c.toDataURL("image/jpeg",.82)}catch(e){ART=""}return ART}
var TEXT_DEF={
 c_eyebrow:"Söğütlü · Sakarya",c_title1:"Altın Kızlar",c_title2:"Jersey Süt Çiftliği",
 c_sub:"Sabah sağımı Jersey sütü, tereyağı, peynir ve yumurta. Çiftlikten kapınıza.",
 c_perk1:"Ücretsiz teslimat",c_perk2:"Saat {saat}'e kadar sipariş, aynı gün kapınızda",
 c_cta:"SİPARİŞ OLUŞTUR",
 c_badge_ring:"JERSEY · SABAH SAĞIMI · SÖĞÜTLÜ",c_badge1:"ÇİFTLİKTEN",c_badge2:"KAPINIZA",
 c_t1:"Sabah sağımı",c_t1s:"Bugün sağılan süt bugün kapınızda",c_t2:"Jersey ırkı",c_t2s:"Kaymağı bol, yoğun ve tok lezzet",c_t3:"Katkısız",c_t3s:"Hiçbir katkı maddesi eklenmez",c_t4:"Ücretsiz teslimat",c_t4s:"Kapınıza kadar, en küçük siparişe bile",
 c_how:"Nasıl çalışır?",c_how1:"Ürünlerinizi seçin",c_how1s:"Süt, tereyağı, peynir, yumurta. Alt sınır yok.",c_how2:"Adresinizi onaylayın",c_how2s:"Kayıtlıysanız adresiniz hazır gelir.",c_how3:"Kapınıza gelsin",c_how3s:"Saat {saat}'e kadar verilen sipariş aynı gün teslim edilir.",
 c_subhead:"Her hafta düşünmeyin",c_subtext:"Abone olun; sütünüz her hafta seçtiğiniz gün kendiliğinden gelsin. İstemediğiniz haftayı tek dokunuşla atlayın.",c_subcta:"Haftalık abone ol",c_account:"Hesabım",c_products:"Ürünlerimiz",c_reviews:"Bizi tercih edenler ne diyor?",
 c_days:"Teslimat günleri",c_days_note:"Teslimat saat 11:00 – 18:00 arasıdır. Sıra size yaklaşınca WhatsApp'tan haber veririz.",
 c_brand1:"Altın Kızlar",c_brand2:"Jersey Süt Çiftliği",
 c_ann1:"Sakarya içi ücretsiz teslimat",c_ann2:"Saat {saat}'e kadar sipariş, aynı gün kapınızda",
 c_nav1:"Ürünler",c_nav2:"Teslimat günleri",c_nav3:"Sık sorulanlar",c_nav4:"İletişim",c_cart:"Sepetim",
 c_prodsub:"Hepsi çiftliğimizden · fiyatlara teslimat dahil",c_addcart:"Sepete ekle",c_soldout:"Tükendi",
 c_faq:"Sık sorulan sorular",c_help:"Yardım",
 c_foot:"Sabah sağılan Jersey sütü ve çiftlik ürünleri, aynı gün kapınızda.",c_foot_h1:"Ürünlerimiz",c_foot_h2:"Yardım",c_foot_h3:"İletişim",c_pay1:"Kapıda nakit",c_pay2:"Havale / EFT",
 c_finish:"Siparişi tamamla",c_thanks:"Siparişiniz alındı, teşekkür ederiz!",
 p_title:"Teslimat",p_start:"Çiftlikten çıktım, başla",p_notify_head:"Araç dururken haber ver",p_route:"Yol tarifi al",p_done:"Teslim edildi",p_later:"Evde yok, sonraya bırak",p_daydone:"Gün tamam!",
 m_notify:"Merhaba {ad}, Altın Kızlar Jersey Süt Çiftliği'nden yazıyoruz. Siparişiniz yaklaşık {dakika} dakika içinde kapınızda olacak. Afiyet olsun!",
 m_winback:"Merhaba {ad} Hanım/Bey, Altın Kızlar Jersey Süt Çiftliği'nden yazıyoruz. Sizi özledik! {kampanya} Siparişiniz için sitemizi ziyaret edebilirsiniz."
};
var TEXT_GROUPS=[
 ["Halka rozet",[["c_badge","Halka rozet"]]],
 ["Logo yanı, duyuru şeridi ve menü",[["c_brand1","Site adı (logo yanı, 1. satır)"],["c_brand2","Site adı (logo yanı, 2. satır)"],["c_ann1","Duyuru şeridi 1. yazı"],["c_ann2","Duyuru şeridi 2. yazı","{saat} = son sipariş saati"],["c_nav1","Menü: Ürünler"],["c_nav2","Menü: Teslimat günleri"],["c_nav3","Menü: Sık sorulanlar"],["c_nav4","Menü: İletişim"],["c_cart","Sepet düğmesi"]]],
 ["Müşteri sitesi · üst kısım",[["c_eyebrow","Küçük üst satır"],["c_title1","Başlık 1. satır"],["c_title2","Başlık 2. satır"],["c_sub","Tanıtım cümlesi",1],["c_perk1","1. rozet"],["c_perk2","2. rozet","{saat} = son sipariş saati"],["c_cta","Büyük sipariş düğmesi"],["c_account","Hesabım düğmesi"]]],
 ["Müşteri sitesi · güven şeridi ve tanıtım",[["c_t1","1. güven başlığı"],["c_t1s","1. güven açıklaması"],["c_t2","2. güven başlığı"],["c_t2s","2. güven açıklaması"],["c_t3","3. güven başlığı"],["c_t3s","3. güven açıklaması"],["c_t4","4. güven başlığı"],["c_t4s","4. güven açıklaması"],["c_how","Nasıl çalışır başlığı"],["c_how1","1. adım"],["c_how1s","1. adım açıklaması"],["c_how2","2. adım"],["c_how2s","2. adım açıklaması"],["c_how3","3. adım"],["c_how3s","3. adım açıklaması","{saat} = son sipariş saati"],["c_subhead","Abonelik başlığı"],["c_subtext","Abonelik açıklaması",1],["c_subcta","Abonelik düğmesi"]]],
 ["Müşteri sitesi · ürünler ve alt kısım",[["c_prodsub","Ürünler başlığı altındaki yazı"],["c_addcart","Sepete ekle düğmesi"],["c_soldout","Tükendi yazısı"],["c_faq","Sık sorulanlar başlığı"],["c_help","Yardım düğmesi"],["c_foot","Alt bilgi tanıtım cümlesi",1],["c_foot_h1","Alt bilgi 1. sütun başlığı"],["c_foot_h2","Alt bilgi 2. sütun başlığı"],["c_foot_h3","Alt bilgi 3. sütun başlığı"],["c_pay1","Ödeme yöntemi 1"],["c_pay2","Ödeme yöntemi 2"]]],
 ["Müşteri sitesi · diğer",[["c_products","Ürünler başlığı"],["c_reviews","Yorumlar başlığı"],["c_days","Teslimat günleri başlığı"],["c_days_note","Teslimat günleri açıklaması",1],["c_finish","Son adımdaki düğme"],["c_thanks","Sipariş alındı mesajı"]]],
 ["Personel ekranı",[["p_title","Ekran başlığı"],["p_start","Yola çıkış düğmesi"],["p_notify_head","Haber verme kutusu başlığı"],["p_route","Yol tarifi düğmesi"],["p_done","Teslim düğmesi"],["p_later","Sonraya bırakma düğmesi"],["p_daydone","Gün sonu başlığı"]]],
 ["WhatsApp mesajları",[["m_notify","Müşteriye \"yaklaşıyoruz\" mesajı",1,"{ad} = müşterinin adı, {dakika} = tahmini süre"],["m_winback","Geri kazanma mesajı",1,"{ad} = müşterinin adı, {kampanya} = açık kampanya"]]]
];
/* Yazı/düzen: S.texts, S.tstyle, S.layout = taslak (yönetici düzenler). S.pubText = yayındaki hali (müşteri ve personel görür). */
var USE_DRAFT=false;
function clone(o){return JSON.parse(JSON.stringify(o||{}))}
function draftText(){return{texts:S.texts||{},tstyle:S.tstyle||{},layout:S.layout||{}}}
function TX(){return USE_DRAFT?draftText():(S.pubText||draftText())}
function normTX(x){var t={};Object.keys(x.texts||{}).forEach(function(k){if(x.texts[k])t[k]=x.texts[k]});var st={};Object.keys(x.tstyle||{}).forEach(function(k){var o=x.tstyle[k]||{},n={};Object.keys(o).forEach(function(q){if(o[q]!==""&&o[q]!=null&&!(q==="size"&&o[q]===100)&&!((q==="dx"||q==="dy")&&!o[q]))n[q]=o[q]});if(Object.keys(n).length)st[k]=n});return JSON.stringify({t:t,s:st,l:(x.layout&&x.layout.hero)||null})}
function textDirty(){return normTX(draftText())!==normTX(S.pubText||{})}
function txOf(k){var src=(k.indexOf("m_")===0)?(S.pubText||draftText()):TX();return src.texts||{}}
function Traw(k,v){var tx=txOf(k),t=(typeof tx[k]==="string"&&tx[k].trim())?tx[k]:TEXT_DEF[k];v=v||{};return String(t).replace(/\{(\w+)\}/g,function(m,n){return v[n]!=null?v[n]:m})}
function T(k,v,bold){var tx=txOf(k),t=(typeof tx[k]==="string"&&tx[k].trim())?tx[k]:TEXT_DEF[k];if(k==="c_subcta"&&t==="Abone ol")t=TEXT_DEF[k];v=v||{};return esc(t).replace(/\{(\w+)\}/g,function(m,n){return v[n]!=null?(bold?'<b>'+esc(v[n])+'</b>':esc(v[n])):m})}
var FONT_LIB={"Poppins":"sans","Nunito Sans":"sans","Montserrat":"sans","Rubik":"sans","Work Sans":"sans","Quicksand":"sans","Source Sans 3":"sans","Bricolage Grotesque":"sans","Lora":"serif","Playfair Display":"serif","Merriweather":"serif","DM Serif Display":"serif","Fraunces":"serif","Yeseva One":"serif","Noto Serif":"serif","Pacifico":"cursive"};
function fontStack(n){var c=FONT_LIB[n];return '"'+n+'", '+(c==="serif"?'Georgia, serif':c==="cursive"?'cursive':'system-ui, -apple-system, "Segoe UI", sans-serif')}
var FLOADED={};function ensureFont(n){if(!n||!FONT_LIB[n]||FLOADED[n])return;FLOADED[n]=1;if(["Bricolage Grotesque","Montserrat","Pacifico","Yeseva One","Nunito Sans","Poppins"].indexOf(n)>=0)return;var l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family="+n.replace(/ /g,"+")+":wght@400;500;600;700;800&display=swap";document.head.appendChild(l)}
var FONTS={"Bricolage Grotesque":'"Bricolage Grotesque", system-ui, sans-serif',"Yeseva One":'"Yeseva One", Georgia, serif',"Playfair Display":'"Playfair Display", Georgia, serif',"Rubik":'"Rubik", system-ui, sans-serif',"Poppins":'"Poppins", system-ui, -apple-system, sans-serif'};

function defaults(){
 var zones=[
  {name:"Söğütlü",days:[1],lat:40.905,lng:30.474},
  {name:"Güneşler",days:[1,4],lat:40.774,lng:30.414},
  {name:"Yağcılar",days:[1,4],lat:40.786,lng:30.405},
  {name:"Tığcılar (Hasırcılar)",days:[1,4],lat:40.779,lng:30.397},
  {name:"Erenler",days:[1,4],lat:40.758,lng:30.423},
  {name:"Karaman",days:[4],lat:40.737,lng:30.328},
  {name:"Camili",days:[4],lat:40.751,lng:30.318},
  {name:"Korucuk",days:[4],lat:40.744,lng:30.302},
  {name:"Yazlık",days:[2,6],lat:40.746,lng:30.372},
  {name:"Serdivan merkez",days:[2,6],lat:40.764,lng:30.358},
  {name:"Beşköprü",days:[6],lat:40.771,lng:30.381},
  {name:"Arifiye merkez",days:[6],lat:40.716,lng:30.364}
 ];
 function z(n){return zones.filter(function(x){return x.name===n})[0]}
 var cust=[
  ["Ayşe Kaya","0532 111 22 31","Güneşler","Gül Sk.","12","4","Zile basmayın, bebek uyuyor",0.0012,-0.0009,true,3],
  ["Hasan Demir","0533 222 33 42","Yağcılar","Çınar Cd.","5","2","",-0.0011,0.0013,true,1],
  ["Fatma Yıldız","0535 333 44 53","Erenler","Lale Sk.","27","8","Mavi kapı, market yanı",0.0016,0.0008,false,7],
  ["Mehmet Arslan","0536 444 55 64","Tığcılar (Hasırcılar)","Pazar Sk.","9","1","",-0.0006,-0.0012,true,4],
  ["Zeynep Şahin","0537 555 66 75","Söğütlü","Okul Sk.","3","1","Kapıya bırakın",0.001,-0.0015,false,7],
  ["Emine Çelik","0538 666 77 86","Güneşler","Menekşe Sk.","44","10","",-0.0018,0.0005,true,2],
  ["Ali Öztürk","0539 777 88 97","Serdivan merkez","Bahar Cd.","18","6","",0.0007,0.0011,true,75],
  ["Hatice Aydın","0541 888 99 08","Arifiye merkez","İstasyon Cd.","2","3","",-0.001,-0.0007,false,120],
  ["Mustafa Koç","0542 999 00 19","Korucuk","Kampüs Cd.","11","7","",0.0009,0.0014,true,9]
 ].map(function(r,i){var zz=z(r[2]);return{id:"c"+i,name:r[0],phone:r[1],zone:r[2],street:r[3],bina:r[4],daire:r[5],note:r[6],lat:zz.lat+r[7],lng:zz.lng+r[8],member:r[9],lastDaysAgo:r[10],sample:true}});
 var S={
  v:3,
  demo:{abs:0,min:570},
  settings:{cutoff:"11:00",depart:"11:00",notifyWin:30,inactiveDays:60,farm:{lat:40.905,lng:30.474},cod:true,havale:true,card:false,iban:"TR00 0000 0000 0000 0000 0000 00 (örnek)"},
  contact:{phone:"0555 000 00 00",wa:"0555 000 00 00",ig:"@altinkizlarjersey",addr:"Söğütlü / Sakarya",addrOn:false},
  products:PRODUCTS.map(function(p){return Object.assign({},p,{photo:""})}),
  stock:{milk:150,butter:12,cheese:8,egg:21},
  low:{milk:20,butter:3,cheese:3,egg:4},
  zones:zones,
  customers:cust,
  orders:[],
  subs:[
   {id:"s1",cid:"c0",day:1,items:{milk5:1},active:true,skip:[]},
   {id:"s2",cid:"c1",day:4,items:{milk3:1,egg30:1},active:true,skip:[]},
   {id:"s3",cid:"c8",day:4,items:{milk5:1,butter:1},active:true,skip:[]}
  ],
  campaigns:[],
  reviews:[
   {id:"r1",name:"Ayşe K.",zone:"Güneşler",emoji:"😍",text:"Sütün kaymağı bambaşka, çocuklar artık market sütü içmiyor.",ok:true},
   {id:"r2",name:"Mehmet A.",zone:"Tığcılar",emoji:"👍",text:"Her pazartesi saatinde geliyor, tereyağı da çok güzel.",ok:true},
   {id:"r3",name:"Emine Ç.",zone:"Güneşler",emoji:"😍",text:"Yumurtaların sarısı turuncu, köy yumurtası tadında.",ok:true},
   {id:"r4",name:"Hasan D.",zone:"Yağcılar",emoji:"🙂",text:"Peynir biraz tuzlu geldi ama genel olarak memnunum.",ok:false}
  ],
  theme:{jersey:true,reverted:true,v2:true,pub:{preset:"ciftlik",accent:"",font:"Poppins",heroImg:"",overlay:45},draft:null,prev:null},
  routes:{},
  crew:{},
  myOrders:[],
  draft:{},
  cart:{}, nextNo:1001
 };
 // Örnek siparişler: Pazartesi (gün 0)
 var mon=[["c0",{milk5:1},"kapida",true],["c1",{milk3:2,egg30:1},"havale",false],["c2",{milk5:1,butter:1,cheese:1},"kapida",false],["c3",{milk3:1,egg15:1},"kapida",false],["c4",{milk5:2,egg30:1},"havale",false],["c5",{butter:2,egg30:1},"kapida",false]];
 mon.forEach(function(m){var c=S.customers.filter(function(x){return x.id===m[0]})[0];var o=addOrder(S,c,m[1],m[2],0,{sub:m[3]});if(m[3])o.subId="s1"});
 // Stok örnek siparişlere göre düşülmüş halde başlasın
 S.stockV2=true;S.dayStock={};
 S.customers.forEach(function(c){if(c.lastDaysAgo<14)c.lastDaysAgo=c.lastDaysAgo});
 return S;
}
function addOrder(S,c,items,pay,abs,opt){
 opt=opt||{};
 var o={id:opt.id||uid(),no:S.nextNo++,cid:c.id||"",name:c.name,phone:c.phone,zone:c.zone,street:c.street,bina:c.bina,blok:c.blok||"",daire:c.daire,tarif:c.tarif||"",note:c.note||"",lat:c.lat,lng:c.lng,items:items,pay:pay,abs:abs,status:"bekliyor",paid:false,notified:false,sub:!!opt.sub,discount:opt.discount||0,gift:opt.gift||"",createdMin:opt.min||540};
 o.total=orderTotal(S,items)-o.discount;
 S.orders.push(o);
 return o;
}
function orderTotal(S,items){var t=0;S.products.forEach(function(p){t+=(items[p.id]||0)*p.price});return t}
/* Stok gün gün: S.stock = her gün için varsayılan, S.dayStock[gün] = o güne özel. Siparişler kendi günlerinin stoğundan düşer. */
/* Süt gün gün (S.dayStock[gün].milk, yoksa varsayılan S.stock.milk). Tereyağı, peynir, yumurta tek havuz: satıldıkça düşer. */
function applyStock(S2,items,sign){S.products.forEach(function(p){var q=items[p.id]||0;if(q&&p.stock!=="milk")S.stock[p.stock]+=sign*q*p.use})}
function stockFor(a){var d=S.dayStock&&S.dayStock[a];return{milk:d&&d.milk!=null?d.milk:S.stock.milk,butter:S.stock.butter,cheese:S.stock.cheese,egg:S.stock.egg}}
function usedOn(a,key){var u=0;S.orders.forEach(function(o){if(o.abs!==a||o.status==="iptal"||o._skip)return;S.products.forEach(function(p){if(p.stock===key&&o.items[p.id])u+=o.items[p.id]*p.use})});return u}
function subOpen(a){return S.subs.filter(function(s){return s.active&&wd(a)===s.day&&s.skip.indexOf(a)<0&&!S.orders.some(function(o){return o.subId===s.id&&o.abs===a&&!o.subCancel})})}
function subReserve(a,key){var r=0;if(key==="milk"){subOpen(a).forEach(function(s){S.products.forEach(function(p){if(p.stock===key&&s.items[p.id])r+=s.items[p.id]*p.use})});return r}
 S.subs.forEach(function(s){if(!s.active)return;var n=null;for(var k=0;k<8;k++){var d=S.demo.abs+k;if(wd(d)===s.day&&(k>0||S.demo.min<cutoffMin())){n=d;break}}if(n==null||s.skip.indexOf(n)>=0||S.orders.some(function(o){return o.subId===s.id&&o.abs===n&&!o.subCancel}))return;S.products.forEach(function(p){if(p.stock===key&&s.items[p.id])r+=s.items[p.id]*p.use})});return r}
var NORES=false;
function remOn(a,key){var base=key==="milk"?stockFor(a).milk-usedOn(a,"milk"):S.stock[key];return NORES?base:base-subReserve(a,key)}
function availNR(p,a){NORES=true;try{return availDay(p,a)}finally{NORES=false}}
function webNeed(items){var n={};S.products.forEach(function(p){var q=(items||{})[p.id]||0;if(q)n[p.stock]=(n[p.stock]||0)+q*p.use});return n}
function editPool(key,a){var id=S.co&&S.co.editWeb;if(!id)return 0;var w=MYWEB.filter(function(x){return x.id===id})[0];if(!w||w.abs!==a||!w.items)return 0;return webNeed(w.items)[key]||0}
function poolLeft(a,key){if(PUBLIC){var pl=PUBPOOL&&PUBPOOL[a];if(!pl||pl[key]==null)return null;return pl[key]-((PUBRESV[a]&&PUBRESV[a][key])||0)+editPool(key,a)}return remOn(a,key)}
function editCredit(p,a){var id=S.co&&S.co.editWeb;if(!id)return 0;var w=MYWEB.filter(function(x){return x.id===id})[0];return w&&w.abs===a&&w.items?(w.items[p.id]||0):0}
function availDay(p,a){if(PREVIEW)return 50;if(PUBLIC){var pq=poolLeft(a,p.stock);if(pq!==null)return Math.max(0,Math.floor(pq/p.use));var m=PUBAVAIL&&PUBAVAIL[a];return (m&&m[p.id]!=null?m[p.id]:0)+editCredit(p,a)}return Math.max(0,Math.floor(remOn(a,p.stock)/p.use))}
function isClosed(a){return !!(S.closed&&S.closed[a]!==undefined)}
function serviceDay(a){return !isClosed(a)&&S.zones.some(function(z){return z.days.indexOf(wd(a))>=0})}
function ctxDay(){
 if(typeof custScreen!=="undefined"&&custScreen==="checkout"&&S.co&&S.co.step===2){var cd=coDelivery(true);if(cd!=null)return cd}
 var c=(typeof acctCustomer==="function")&&S.acct&&acctCustomer();if(c){var nd=nextDelivery(c.zone);if(nd!=null)return nd}
 var kc=S.draft&&S.draft.zone?nextDelivery(S.draft.zone):null;if(kc!=null)return kc;
 for(var k=0;k<14;k++){var a=S.demo.abs+k;if(serviceDay(a)&&(k>0||S.demo.min<cutoffMin()))return a}return S.demo.abs}
function avail(S2,p,a){return availDay(p,a==null?ctxDay():a)}
/* Bir günün stoğu bitince sipariş stoğu olan ilk güne alınır: müşteri sayfasında ürün, önümüzdeki teslimat günlerinden birinde varsa satıştadır */
function ctxZone(){var d=S.draft||{},k=null;if(!d.alt)k=PUBLIC?PB[phDigits(d.phone||(S.acct&&S.acct.phone)||"")]:(knownCust()||acctCustomer());return (k&&k.zone)||d.zone||""}
function ctxDays(){var z=ctxZone(),L=z?nextDeliveries(z,99,CAL_DAYS):[];if(L.length)return L;for(var k=0;k<CAL_DAYS;k++){var a=S.demo.abs+k;if(serviceDay(a)&&(k>0||S.demo.min<cutoffMin()))L.push(a)}return L}
function stockInfo(p){if(SMODE())return{max:99,txt:""};var L=ctxDays(),q=S.cart[p.id]||0,mx=0,first=null;L.forEach(function(a){var v=availDay(p,a);if(v>mx)mx=v;if(first===null&&v>=Math.max(1,q))first=a});
 if(mx<=0)return{max:0,txt:""};if(first===null)return{max:mx,txt:"Son "+mx+" adet"};
 if(first!==L[0])return{max:mx,txt:dayLabel(L[0])+(availDay(p,L[0])>0?" için yetmiyor":" için tükendi")+". İlk uygun gün: "+dayLabel(first)};
 var v0=availDay(p,first);return{max:mx,txt:v0<=lowWarn(p)?(mx>v0?dayLabel(first)+" için son ":"Son ")+v0+" adet":""}}
function SMODE(){return !!(S.co&&S.co.subMode)}
function cartFits(a){if(SMODE())return true;var need=webNeed(S.cart);return Object.keys(need).every(function(k){var L=poolLeft(a,k);if(L===null)return S.products.every(function(p){return p.stock!==k||!(S.cart[p.id])||availDay(p,a)>=S.cart[p.id]});return L>=need[k]})}
function itemsText(S,items){var a=[];S.products.forEach(function(p){var q=items[p.id];if(q)a.push(q+" × "+p.name+" "+p.size.replace(" şişe","").replace(" viyol",""))});return a.join(", ")}
function lowWarn(p){var w=p&&p.warn!=null&&p.warn!==""?+p.warn:3;return isFinite(w)&&w>=0?Math.floor(w):3}
function eggText(h){var f=Math.floor(h/2),r=h%2;return f+" adet 30'lu"+(r?" + 1 adet 15'li":"")}

var BETA=true;
/* Kampanya türleri: indirim = ürün fiyatında indirim, yanina = bunu alana şu indirimli, sepet = belli tutarın üstüne indirim */
var CAMP_T={indirim:"Ürünlerde indirim",yanina:"Bunu alana şu indirimli",sepet:"Sepet tutarına indirim"};
/* Üç ayrı sayfa aynı kodu kullanır, hangisi olduğu adresten anlaşılır: / müşteri, /yonetici/ yönetici, /personel/ dağıtım personeli */
var PAGE=(/^\/(yonetici|personel)(\/|$)/.exec(location.pathname)||[])[1]||"musteri",CREWPAGE=PAGE==="personel";
var DESIGN=PAGE==="musteri"&&location.hash==="#tasarim";
var PREVIEW=PAGE==="musteri"&&location.hash==="#onizleme"||DESIGN;
var PUBLIC=!PREVIEW&&PAGE==="musteri";
var PUBAPP=null;function FA(){return PUBAPP?PUBAPP.auth():firebase.auth()}function FS(){return PUBAPP?PUBAPP.firestore():firebase.firestore()}
var CUSTDOM="@musteri.altinkizlar.app",CUSTPH="",CD=null,CDLINK=false,MYWEBUN=null,CREW_DOMAIN="@personel.altinkizlar.app",ROLE="",AUTHUID="",PUBAVAIL=null,PUBPOOL={},PUBRESV={},PB={},MYWEB=[],PUBREADY=false;
var KEY=PREVIEW?"altin-kizlar-onizleme":PUBLIC?"altin-kizlar-musteri":CREWPAGE?"altin-kizlar-personel":"altin-kizlar-beta";
var S;
try{var raw=localStorage.getItem(KEY);S=raw?JSON.parse(raw):null;if(!S||S.v!==3)S=null}catch(e){S=null}
if(!S)S=defaults();
S.texts=S.texts||{};S.tstyle=S.tstyle||{};S.layout=S.layout||{};
function ensureExtras(){if(!S.closed)S.closed={};
/* Eski kampanyalar (kodlu, hediyeli) ve davet programı kaldırıldı; kayıtta kalanları temizle */
if(!S.campaigns||S.campaigns.some(function(k){return !CAMP_T[k.type]}))S.campaigns=(S.campaigns||[]).filter(function(k){return CAMP_T[k.type]});delete S.settings.ref;delete S.settings.showCoupon;(S.customers||[]).forEach(function(c){if(c.member)delete c.member});if(!S.stockV2){S.orders.forEach(function(o){if(o.status==="iptal")return;S.products.forEach(function(p){var q=o.items[p.id]||0;if(q)S.stock[p.stock]+=q*p.use})});S.stockV2=true}S.dayStock=S.dayStock||{};if(!S.stockV3){S.orders.forEach(function(o){if(o.status!=="iptal")applyStock(S,o.items,-1)});Object.keys(S.dayStock).forEach(function(k){S.dayStock[k]={milk:S.dayStock[k].milk}});S.stockV3=true}if(S.stockV4&&!S.stockV5){Object.keys(S.dayStock||{}).forEach(function(k){var m=S.dayStock[k]&&S.dayStock[k].milk;if(m!=null)S.dayStock[k]={milk:m};else delete S.dayStock[k]});S.stockV5=true}if(!S.faq)S.faq=[{q:"Teslimat ücreti var mı?",a:"Hayır. En küçük siparişe bile teslimat ücretsizdir; fiyatlarımıza dahildir."},{q:"Siparişimi nasıl iptal ederim veya değiştiririm?",a:"Teslimat günü saat {saat}'e kadar Hesabım → Geçmiş siparişlerim bölümünden iptal edebilirsiniz."},{q:"Hangi bölgelere teslimat yapıyorsunuz?",a:"Sayfadaki \"Teslimat günleri\" bölümünde mahallelerimizi ve hangi gün geldiğimizi görebilirsiniz."},{q:"Nasıl ödeme yapabilirim?",a:"Kapıda nakit veya havale/EFT ile ödeyebilirsiniz. Kartla ödeme yakında eklenecek."},{q:"Aboneliğimi nasıl durdururum?",a:"Hesabım → Aboneliğim bölümünden istediğiniz haftayı atlayabilir veya aboneliği durdurabilirsiniz."}];
if(!S.payments)S.payments=[];
if(!S.hvV1){S.orders.forEach(function(o){if(o.pay==="havale"&&o.abs>=0&&!o.hvOk&&!o.unpaid)o.paid=false});var h4=S.orders.filter(function(o){return o.pay==="havale"&&o.abs===0&&o.cid==="c4"})[0];if(h4){h4.paid=true;h4.hvOk=true;h4.hvAt=8*60+40}S.hvV1=true}
if(!S.debtV1){var mk=function(ci,abs,it,why,part){var c=S.customers[ci];if(!c)return;var z0=zoneBy(c.zone);for(var g=0;g<7&&z0&&z0.days.length&&z0.days.indexOf(wd(abs))<0;g++)abs--;var o=addOrder(S,c,it,"kapida",abs,{});o.status="teslim";o.deliveredAt=13*60+ci*7;o.paid=false;o.unpaid=true;o.unpaidReason=why;if(part)o.paidPart=part};
 mk(1,-12,{milk5:1},"Evde yoktu");mk(1,-5,{milk5:1,egg30:1},"Bozuk para yoktu");mk(1,-1,{milk3:2},"Sonra ödeyecek");
 mk(3,-19,{milk3:1,butter:1},"Sonra ödeyecek",200);mk(3,-7,{milk3:1},"Sonra ödeyecek");
 mk(5,-3,{milk5:1,cheese:1},"Havale yapacak");
 S.payments.push({id:uid(),key:(S.customers[3]||{}).id,name:(S.customers[3]||{}).name,amt:200,method:"nakit",abs:-14,min:15*60});S.debtV1=true}
if(!S.mahSeeded&&S.customers.length){S.mahZone=S.mahZone||{};S.mahNames=S.mahNames||{};var vote={};S.customers.forEach(function(c){var mn=c.mahalle||mahOf(c.street);if(!mn||!c.zone)return;var k=mahKey(mn);S.mahNames[k]=S.mahNames[k]||mn;var v=vote[k]=vote[k]||{};v[c.zone]=(v[c.zone]||0)+1});Object.keys(vote).forEach(function(k){if(S.mahZone[k])return;var best="",bn=0;Object.keys(vote[k]).forEach(function(z){if(vote[k][z]>bn){bn=vote[k][z];best=z}});if(best)S.mahZone[k]=best});S.mahSeeded=true}}
ensureExtras();
var PDESC={milk3:["Sabah sağımı Jersey sütü. Yağ ve protein oranı yüksek, kaymağı bol.","Buzdolabında saklayın. Açıldıktan sonra birkaç gün içinde tüketin."],milk5:["Sabah sağımı Jersey sütü, aile boyu şişede.","Buzdolabında saklayın. Açıldıktan sonra birkaç gün içinde tüketin."],butter:["Jersey sütünün kaymağından yayıklanan tereyağı.","Buzdolabında saklayın; uzun süre için dondurabilirsiniz."],cheese:["Kızartmaya ve ızgaraya uygun, eriyince uzayan peynir.","Buzdolabında, kendi suyunda veya kapalı kapta saklayın."],egg15:["Çiftliğimizde yetişen tavuklardan günlük toplanan yumurta.","Serin yerde veya buzdolabında saklayın."],egg30:["Çiftliğimizde yetişen tavuklardan günlük toplanan yumurta, 30'lu viyol.","Serin yerde veya buzdolabında saklayın."]};if(!S.pubText)S.pubText=clone(draftText());
S.co=S.co||{step:1};delete S.wait;
if(S.theme&&!S.theme.reverted){S.theme.jersey=true;S.theme.reverted=true;S.theme.prev=null;S.theme.pub=Object.assign({},S.theme.pub,{preset:"altin",accent:"",overlay:45});S.theme.draft=null}
if(S.theme&&!S.theme.v3){S.theme.v3=true;S.theme.v2=true;S.theme.prev=S.theme.pub;S.theme.pub=Object.assign({},S.theme.pub,{preset:"ciftlik",font:"Poppins",accent:""});S.theme.draft=null}
if(S.theme&&!S.theme.v2){S.theme.v2=true;S.theme.prev=S.theme.pub;S.theme.pub=Object.assign({},S.theme.pub,{preset:"kaymak",font:"Bricolage Grotesque",accent:""});S.theme.draft=null}
S.acct=S.acct||{};S.subDraft=S.subDraft||{};S.infoDraft=S.infoDraft||{};
/* ===== BETA: gerçek saat ve ortak kayıt ===== */
function realAbs(){var n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate());return Math.round((t-new Date(BASE.getFullYear(),BASE.getMonth(),BASE.getDate()))/864e5)}
/* ===== GÖSTERİLEN GÜN: yalnızca bakmak için. S.demo.abs hep gerçek gün kalır; ekran çizilirken geçici değişir, kayıt yazılmaz ===== */
var PVABS=null,PVIN=false;
function pvScope(){return view==="personel"||(view==="yonetici"&&adminTab==="bugun")}
function pvOn(){if(PVABS===S.demo.abs)PVABS=null;return PVABS!=null&&pvScope()}
function pvCur(){return view==="yonetici"&&adminTab==="siparis"?ordSel():(PVABS==null?S.demo.abs:PVABS)}
function pvDay(a){if(!isFinite(a))return;PVABS=a===S.demo.abs?null:a;S.draft.ordDay=a;render()}
function pvWith(fn){if(PVIN||!pvOn())return fn();var t=S.demo.abs,m=S.demo.min,R=S.routes,C=S.crew,O=S.orders,a=PVABS,v=a>t?subVirt(a).filter(function(x){return !O.some(function(o){return o.abs===a&&o.cid===x.cid&&o.sub})}):[];
 PVIN=true;S.demo.abs=a;S.demo.min=a<t?1439:0;S.routes=Object.assign({},R);S.crew=Object.assign({},C);S.orders=O.concat(v);
 try{return fn()}finally{S.demo.abs=t;S.demo.min=m;S.routes=R;S.crew=C;S.orders=O;PVIN=false}}
function pvName(a){var k=a-S.demo.abs;return (k===0?"Bugün · ":k===1?"Yarın · ":k===-1?"Dün · ":"")+dayLabel(a)}
function pvHTML(fn){if(!pvOn())return fn();var h=pvWith(fn).replace(/ \(bugün\)/g,"").replace(/ · saat \d\d:\d\d<\/p>/,"</p>").replace(/Bugün/g,"Bu gün");
 var b='<div class="pvbar"><span>👁 <b>'+esc(pvName(PVABS))+'</b> gösteriliyor. '+(PVABS>S.demo.abs?'Abonelerin o günkü siparişleri de sayıldı.':'')+' Yalnızca bakmak için, burada değişiklik yapılmaz.</span><button class="btn small" data-act="pv-back">Bugüne dön</button></div>';
 return view==="personel"?h.replace(/(<div class="crew wrap[^>]*>)/,"$1"+b):h.replace('<div class="row" style="justify-content:space-between"><h2',b+'<div class="row" style="justify-content:space-between"><h2')}
function pvFill(){var c=document.querySelector(".demo .clock"),d=document.getElementById("demo-day");if(!c||!d)return;var show=view==="personel"||(view==="yonetici"&&(adminTab==="bugun"||adminTab==="siparis"));c.hidden=!show;if(!show)return;
 var cur=pvCur(),t=S.demo.abs,key=t+"|"+cur;if(d.dataset.k!==key){d.dataset.k=key;var h="",lo=Math.min(t-14,cur),hi=Math.max(t+14,cur);for(var a=lo;a<=hi;a++)h+='<option value="'+a+'"'+(a===cur?" selected":"")+'>'+esc(pvName(a))+'</option>';d.innerHTML=h;d.value=cur}
 var b=document.getElementById("pv-today");b.hidden=cur===t;c.classList.toggle("other",cur!==t)}
function realClock(){if(!BETA)return false;var n=new Date(),a=realAbs(),m=n.getHours()*60+n.getMinutes(),ch=S.demo.abs!==a||S.demo.min!==m;S.demo.abs=a;S.demo.min=m;return ch}
function cleanForBeta(x){x.customers=[];x.orders=[];x.subs=[];x.reviews=[];x.payments=[];x.routes={};x.crew={};x.dayStock={};x.myOrders=[];x.cart={};x.draft={};x.acct={};x.nextNo=1001;x.betaV1=true;
 x.stockV2=true;x.stockV3=true;x.hvV1=true;x.debtV1=true;if(x.theme){x.theme.v3=true;x.theme.v2=true;x.theme.reverted=true;x.theme.jersey=true}return x}
if(BETA&&!S.betaV1){var keepT=S.theme;S=cleanForBeta(S);}
realClock();
var LOCAL_KEYS=["demo","draft","cart","co","acct","subDraft","infoDraft","myOrders","cartTracked","savedCart"];
var DB=null,dbReady=false,dbErr="",synced={state:"",c:{},o:{}},saveT=null,saving=false,again=false,pendingRender=false;
function sharedState(){var o={};Object.keys(S).forEach(function(k){if(k==="customers"||k==="orders"||LOCAL_KEYS.indexOf(k)>=0)return;o[k]=S[k]});return o}
var LOGGINGOUT=false;
/* Kayıt durumu: yalnızca gerçek sonuçlara bağlıdır. st: ""|wait|saving|ok|err. dirty: gönderilmemiş değişiklik var. */
var SAVE={st:"",dirty:false,at:0,err:"",local:true,toast:false};
function saveUI(){var el=document.getElementById("dz-save");if(!el)return;var t="",bad=false,d=new Date(SAVE.at||Date.now()),hm=("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2);
 if(SAVE.local===false){t="⚠ Bu tarayıcıda yerel kayıt yapılamıyor";bad=true}
 else if(SAVE.st==="wait")t="Kaydedilmedi · birazdan kaydedilecek…";else if(SAVE.st==="saving")t="Kaydediliyor…";
 else if(SAVE.st==="ok")t="✓ Kaydedildi "+hm;else if(SAVE.st==="err"){t="⚠ Kaydedilemedi ("+(SAVE.err||"hata")+") · tekrar denenecek";bad=true}
 el.textContent=t;el.className="dz-st"+(bad?" bad":"")}
function saveToastDone(ok){if(!SAVE.toast)return;SAVE.toast=false;toast(ok?"Kaydedildi.":"Kaydedilemedi ("+(LASTERR||"hata")+"). Tekrar denenecek.")}
function savedToast(){if(!(BETA&&dbReady)){toast(SAVE.local===false?"Kaydedilemedi: bu tarayıcı yerel kaydı kapatmış.":"Bu cihaza kaydedildi.");return}SAVE.toast=true;toast("Kaydediliyor…")}
function save(){if(LOGGINGOUT)return;try{localStorage.setItem(KEY,JSON.stringify(S));SAVE.local=true}catch(e){SAVE.local=false;SAVE.err=(e&&e.name)||"hata"}if(BETA&&dbReady){SAVE.dirty=true;if(SAVE.st!=="saving")SAVE.st="wait";clearTimeout(saveT);saveT=setTimeout(flush,400)}saveUI()}
function syncNote(t,bad){var el=document.getElementById("sync-note");if(el){el.textContent=t;el.className="syncnote"+(bad?" bad":"")}}
var LASTERR="";
function pool(tasks,n){return new Promise(function(res){var i=0,run=0,errs=0;function next(){if(i>=tasks.length&&!run)return res(errs);while(run<n&&i<tasks.length){(function(t){run++;var pr;try{pr=t()}catch(ex){pr=Promise.reject({code:(ex&&ex.message)||"hata"})}pr.catch(function(e){errs++;LASTERR=(e&&e.code)||"hata";try{console.warn("kayıt hatası",e)}catch(_){}}).then(function(){run--;next()})})(tasks[i++])}}next()})}
function tmo(p,ms){return Promise.race([p,new Promise(function(_,rej){setTimeout(function(){rej({code:"timeout"})},ms)})])}
function fsEnc(x){if(Array.isArray(x))return x.map(function(v){return Array.isArray(v)?{_a:fsEnc(v)}:fsEnc(v)});if(x&&typeof x==="object"){var o={};Object.keys(x).forEach(function(k){if(x[k]!==undefined)o[k]=fsEnc(x[k])});return o}return x}
function fsDec(x){if(Array.isArray(x))return x.map(fsDec);if(x&&typeof x==="object"){var ks=Object.keys(x);if(ks.length===1&&ks[0]==="_a"&&Array.isArray(x._a))return fsDec(x._a);var o={};ks.forEach(function(k){o[k]=fsDec(x[k])});return o}return x}
function wr(path,data){data=fsEnc(data);return tmo(DB.doc(path).set(data),20000).catch(function(e){if(e&&e.code==="unavailable"||e&&e.code==="resource_exhausted")return new Promise(function(r){setTimeout(r,800+Math.random()*800)}).then(function(){return DB.doc(path).set(data)});throw e})}
function wrNew(path,data){return tmo(DB.runTransaction(function(tx){var r=DB.doc(path);return tx.get(r).then(function(d){if(d.exists)return fsDec(d.data());tx.set(r,fsEnc(data));return null})}),20000).catch(function(e){if(e&&e.code==="permission-denied")return wr(path,data).then(function(){return null});throw e})}
/* Aynı abonelik + aynı gün için kopya siparişler: dokunulmamış fazlalıklar gizlenir (buluttan silinmez) */
var DUPX={};
function dedupOrders(){var ids={},all=S.orders.slice(),g={},ch=false;all.forEach(function(o){ids[o.id]=1});Object.keys(DUPX).forEach(function(i){if(synced.o[i]==null||ids[i])delete DUPX[i];else all.push(DUPX[i])});
 all.forEach(function(o){if(o.subId&&!o.subCancel&&o.status!=="iptal"){var k=o.subId+"|"+o.abs;(g[k]=g[k]||[]).push(o)}});var hide={};
 function used(o){return (o.status!=="bekliyor"?4:0)+(o.paid?2:0)+(o.notified?1:0)}
 Object.keys(g).forEach(function(k){var L=g[k];if(L.length<2)return;L.sort(function(a,b){return used(b)-used(a)||(a.id<b.id?-1:1)});L.slice(1).forEach(function(o){if(!used(o)&&synced.o[o.id]!=null)hide[o.id]=1})});
 var keep=all.filter(function(o){return !hide[o.id]});if(keep.length!==S.orders.length||keep.some(function(o){return !ids[o.id]}))ch=true;DUPX={};all.forEach(function(o){if(hide[o.id])DUPX[o.id]=o});if(ch)S.orders.splice.apply(S.orders,[0,S.orders.length].concat(keep));return ch}
function dl(path){return tmo(DB.doc(path).delete(),20000)}
var DELOK=0;
/* Kendi yazdığımızın buluttan geri gelen yankısı: bu arada yapılan yeni değişikliği (ör. Geri al) asla ezmemeli */
var SENT=[];
function canon(x){if(Array.isArray(x))return "["+x.map(canon).join(",")+"]";if(x&&typeof x==="object")return "{"+Object.keys(x).filter(function(k){return x[k]!==undefined}).sort().map(function(k){return JSON.stringify(k)+":"+canon(x[k])}).join(",")+"}";return JSON.stringify(x)}
function sentMark(o){var n=Date.now();SENT=SENT.filter(function(q){return n-q.t<30000}).slice(-9);SENT.push({c:canon(o),t:n})}
function isEcho(c){var n=Date.now();for(var i=SENT.length-1;i>=0;i--)if(SENT[i].c===c&&n-SENT[i].t<30000){SENT.splice(0,i+1);return true}return false}
function flush(){if(!dbReady||PUBLIC)return;if(saving){again=true;return}saving=true;var tasks=[],st=JSON.stringify(sharedState());
 if(st!==synced.state){if(st.length>250000)toast("Uyarı: ayarlar çok büyüdü (fotoğraflar). Bazı değişiklikler kaydedilemeyebilir.");tasks.push(function(){var so=JSON.parse(st);sentMark(so);return wr("app/state",so).then(function(){synced.state=st})})}
 [["customers","c",S.customers],["orders","o",S.orders]].forEach(function(g){var seen={};g[2].forEach(function(x){if(!x||!x.id)return;seen[x.id]=1;var j=JSON.stringify(x);if(g[1]==="o"&&x.subId&&synced.o[x.id]==null){tasks.push(function(){return wrNew("orders/"+x.id,JSON.parse(j)).then(function(ex){if(!ex){synced.o[x.id]=j;return}var ix=S.orders.findIndex(function(q){return q.id===x.id});synced.o[x.id]=JSON.stringify(ex);if(ix>=0)S.orders[ix]=ex;setTimeout(softRender,0)})});return}if(synced[g[1]][x.id]!==j)tasks.push(function(){return wr(g[0]+"/"+x.id,JSON.parse(j)).then(function(){synced[g[1]][x.id]=j})})});
  var gone=Object.keys(synced[g[1]]).filter(function(id){return !seen[id]&&!(g[1]==="o"&&DUPX[id])});if((gone.length>5||(gone.length&&!g[2].length))&&gone.length>DELOK){syncNote("Toplu silme engellendi ("+gone.length+")",true);return}
  gone.forEach(function(id){tasks.push(function(){return dl(g[0]+"/"+id).then(function(){delete synced[g[1]][id]})})})});
 if(ROLE!=="crew"){var pd=JSON.stringify(publicDoc());if(pd!==synced.pub)tasks.push(function(){return wr("public/site",JSON.parse(pd)).then(function(){synced.pub=pd})});phonebookTasks(tasks);custdataTasks(tasks);custinfoTasks(tasks)}webStatusTasks(tasks);
 if(!tasks.length){saving=false;if(!again){SAVE.dirty=false;if(SAVE.st==="wait"||SAVE.st==="saving"){SAVE.st="ok";SAVE.at=Date.now()}saveUI();saveToastDone(true)}return}SAVE.st="saving";saveUI();syncNote("Kaydediliyor… ("+tasks.length+")");
 pool(tasks,6).then(function(errs){saving=false;if(errs){SAVE.st="err";SAVE.err=LASTERR;SAVE.dirty=true;saveUI();saveToastDone(false);if(LASTERR==="permission-denied"){syncNote("Bu hesapla kaydedilemiyor (yetki yok). Değişiklikleriniz sisteme gitmiyor. Çıkış yapıp yönetici hesabınızla girin.",true);setTimeout(flush,15000)}else{syncNote("Bazı kayıtlar gönderilemedi ("+LASTERR+"), tekrar denenecek",true);setTimeout(flush,4000)}}else{syncNote("✓ Kaydedildi");DELOK=0;SAVE.st="ok";SAVE.at=Date.now();SAVE.dirty=!!again;saveUI();saveToastDone(true)}if(again){again=false;flush()}})}
window.addEventListener("beforeunload",function(e){if(PUBLIC||PREVIEW||!BETA||!dbReady)return;if(SAVE.dirty||SAVE.st==="err"||saving||SAVE.local===false){e.preventDefault();e.returnValue="";return ""}});
function saveNowQuiet(){if(PUBLIC||PREVIEW||!BETA||!dbReady||!SAVE.dirty)return;try{clearTimeout(saveT);flush()}catch(e){}}
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")saveNowQuiet()});window.addEventListener("pagehide",saveNowQuiet);
function typing(){var a=document.activeElement;return a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.type!=="checkbox"&&a.type!=="radio"&&a.type!=="file"}
function softRender(){if(typing()){pendingRender=true;return}pendingRender=false;SOFTR=true;try{keepSubView(function(){render()})}finally{SOFTR=false}}
document.addEventListener("focusout",function(){setTimeout(function(){if(pendingRender&&!typing())softRender()},50)});
function applyColl(snap,arr,key){var ch=false;snap.docChanges().forEach(function(c){var d=c.doc,id=d.id;
  if(c.type==="removed"){var i=arr.findIndex(function(x){return x.id===id});if(i>=0){arr.splice(i,1);ch=true}delete synced[key][id];return}
  var body=fsDec(d.data()),j=JSON.stringify(body),cur=arr.findIndex(function(x){return x.id===id});
  if(cur>=0){var lj=JSON.stringify(arr[cur]);if(synced[key][id]!=null&&lj!==synced[key][id]&&lj!==j)return;if(lj!==j){arr[cur]=JSON.parse(j);ch=true}}else{arr.push(JSON.parse(j));ch=true}synced[key][id]=j});return ch}
var AUTHMAIL="",DENIED="";
function reauth(on){var ov=document.getElementById("reauth");if(!on){if(ov)ov.remove();return}if(ov)return;var lf=document.getElementById("lg-form");ov=document.createElement("div");ov.id="reauth";ov.className="reauth";
 ov.innerHTML='<div class="reauth-box"><h2>Oturumunuz kapandı</h2><p>Bu tarayıcıda oturumunuz kapanmış (örneğin aynı tarayıcıda başka bir hesapla giriş yapıldı). <b>Yaptığınız değişiklikler kaybolmadı.</b> '+esc(AUTHMAIL)+' hesabıyla tekrar giriş yapınca kaydedilecek.</p><form id="reauth-form" class="lgform" style="display:grid;gap:10px"><input class="inp" id="ra-mail" type="email" autocomplete="username" value="'+esc(AUTHMAIL)+'" placeholder="E-posta"><input class="inp" id="ra-pass" type="password" autocomplete="current-password" placeholder="Şifre"><button class="btn" type="submit">Giriş yap</button><p class="err" id="ra-msg"></p></form></div>';
 document.body.appendChild(ov);document.getElementById("reauth-form").addEventListener("submit",function(e){e.preventDefault();var m=document.getElementById("ra-msg");m.textContent="Giriş yapılıyor…";FA().signInWithEmailAndPassword(document.getElementById("ra-mail").value.trim(),document.getElementById("ra-pass").value).catch(function(er){m.textContent=/password|credential|user/.test(er.code||"")?"E-posta veya şifre hatalı.":"Giriş yapılamadı ("+(er.code||"hata")+")."})})}
function backupOffer(){if(ROLE!=="owner")return;var B=null;try{B=JSON.parse(localStorage.getItem("altin-kizlar-yedek-bolgeler")||"null")}catch(e){}if(!B||!(B.zones||[]).length||document.getElementById("bk-offer"))return;if(B.done&&(S.zones||[]).length)return;var have=(S.zones||[]).map(function(z){return z.name}).join("|");if(have&&have===B.zones.map(function(z){return z.name}).join("|")){B.done=Date.now();try{localStorage.setItem("altin-kizlar-yedek-bolgeler",JSON.stringify(B))}catch(e){}return}
 var el=document.createElement("div");el.id="bk-offer";el.className="reauth";el.innerHTML='<div class="reauth-box"><h2>Kaydedilmemiş bölgeler bulundu</h2><p>Bu tarayıcıda daha önce çizdiğiniz ama sisteme ulaşmamış <b>'+B.zones.length+' teslimat bölgesi</b> var:</p><ul style="margin:0;padding-left:20px">'+B.zones.map(function(z){return '<li><b>'+esc(z.name)+'</b> · '+(z.days||[]).slice().sort(function(a,b){return((a+6)%7)-((b+6)%7)}).map(function(d){return GUN[d]}).join(", ")+'</li>'}).join("")+'</ul><p>Sisteme aktarılınca şu anki bölge ayarlarının yerine geçer ve müşteri sitesinde hemen görünür.</p><div class="row" style="gap:8px"><button class="btn" id="bk-yes">Sisteme aktar</button><button class="btn ghost" id="bk-no">Şimdi değil</button></div></div>';
 document.body.appendChild(el);document.getElementById("bk-no").onclick=function(){el.remove()};
 document.getElementById("bk-yes").onclick=function(){["zones","zonePoly","ilMah","ilceZone","zoneMan","mahPos","mahPosV"].forEach(function(k){if(B[k]!==undefined)S[k]=JSON.parse(JSON.stringify(B[k]))});S.imV2=true;el.remove();save();render();var tries=0;(function chk(){tries++;DB.doc("app/state").get().then(function(d){var z=d.exists&&(fsDec(d.data()).zones||[]);if(z&&z.length>=B.zones.length){B.done=Date.now();try{localStorage.setItem("altin-kizlar-yedek-bolgeler",JSON.stringify(B))}catch(e){}toast("Bölgeler sisteme kaydedildi ✓")}else if(tries<12)setTimeout(chk,2500);else toast("Bölgeler henüz kaydedilemedi. Sayfayı yenileyince tekrar sorulacak.")}).catch(function(){if(tries<12)setTimeout(chk,2500)})})();toast(B.zones.length+" bölge sisteme aktarıldı. Müşteri sitesi birkaç saniye içinde güncellenir.")}}
function startBeta(){if(!BETA)return;var ov=document.getElementById("beta-load");
 var to=setTimeout(function(){if(!dbReady){syncNote("Kayıtlara ulaşılamıyor. İnternet bağlantınızı kontrol edin.",true);if(ov)ov.querySelector("p").textContent="Kayıtlara ulaşılamıyor. İnternet bağlantınızı kontrol edin; sayfa bağlanınca kendiliğinden açılır."}},10000);
 (function(db){DB=db;var gotState=false,gotC=false,gotO=false;
  if(ROLE!=="crew")db.collection("media").onSnapshot(function(sn){sn.docChanges().forEach(function(c){if(c.type==="removed")delete MEDIA[c.doc.id];else MEDIA[c.doc.id]=(c.doc.data()||{}).d||""});if(dbReady){softRender();applyBg()}},function(){});
  function ready(){if(dbReady||!(gotState&&gotC&&gotO))return;clearTimeout(to);dbReady=true;if(ROLE!=="crew"&&!S.imV2){var imr=imMigrate();if(imr)setTimeout(function(){try{save()}catch(e){}if(imr.moved||imr.names)toast("Mahalle listesi resmi Sakarya listesine geçirildi: "+imr.moved+" mahallenin bölgesi korundu"+(imr.drop?", "+imr.drop+" tanesi eşleşmedi (Mahalleler bölümünden yeniden bağlayın)":"")+".")},1500)}gmLoad();setTimeout(backupOffer,1200);startStaffDoc();if(ROLE!=="crew"){pushStart();startWebInbox();db.collection("live").onSnapshot(function(sn){LIVE={};sn.docs.forEach(function(d){LIVE[d.id]=d.data()});if(TMAP)truckMark();else if(view==="yonetici")softRender()},function(){})}var uu=FA().currentUser;if(uu)AUTHUID=uu.uid;liveSync();if(ov)ov.remove();ensureExtras();realClock();softRender();syncNote("✓ Kayıtlar güncel");flush()}
  db.doc("app/state").onSnapshot(function(d){if(d.metadata.fromCache&&!gotState)return;if(d.metadata.hasPendingWrites)return;
   if(!d.exists){gotState=true;synced.state="";ready();return}var body=fsDec(d.data()),j=JSON.stringify(body);if(j!==synced.state){var loc=JSON.stringify(sharedState());if(dbReady&&isEcho(canon(body))){var same=canon(sharedState())===canon(body);synced.state=same?loc:j;if(!same&&!saving){SAVE.dirty=true;clearTimeout(saveT);saveT=setTimeout(flush,400)}}else if(!dbReady||loc===synced.state||!synced.state){Object.keys(body).forEach(function(k){S[k]=JSON.parse(JSON.stringify(body[k]))});synced.state=j;if(dbReady)softRender()}}gotState=true;ready()},function(e){dbErr=e.code;var ov2=document.getElementById("beta-load");if(e.code==="permission-denied"&&ov2){document.getElementById("lg-msg").textContent="Bu hesabın kayıtlara erişim izni yok. Yöneticiye başvurun.";}syncNote("Ayarlar okunamadı ("+e.code+")",true)});
  db.collection("customers").onSnapshot(function(sn){if(!gotC&&!sn.size&&sn.metadata.fromCache)return;if(!gotC){S.customers=[];synced.c={}}var ch=applyColl(sn,S.customers,"c");gotC=true;if(dbReady&&ch)softRender();ready()},function(e){syncNote("Kişiler okunamadı ("+e.code+")",true)});
  (ROLE==="crew"?db.collection("orders").where("abs",">=",realAbs()-60):db.collection("orders")).onSnapshot(function(sn){if(!gotO&&!sn.size&&sn.metadata.fromCache)return;if(!gotO){S.orders=[];synced.o={}}var ch=applyColl(sn,S.orders,"o");if(dedupOrders())ch=true;gotO=true;if(dbReady&&ch)softRender();ready()},function(e){syncNote("Siparişler okunamadı ("+e.code+")",true)});
 })(FS())}
var FB_CFG={apiKey:"AIzaSyASBD-cZujSOK0giNTf6_V1Hq8hm9Fn5Tk",authDomain:"altin-kizlar.firebaseapp.com",projectId:"altin-kizlar",storageBucket:"altin-kizlar.firebasestorage.app",messagingSenderId:"738723092835",appId:"1:738723092835:web:f00e203d3e4aeaa0dedb56"};
var MEDIA={},BLOBU={};
function mediaBlob(id,d){var c=BLOBU[id];if(c&&c.s===d)return c.u;
 try{var i=d.indexOf(","),mt=(/^data:([^;,]+)/.exec(d)||[])[1]||"image/jpeg",bin=atob(d.slice(i+1)),n=bin.length,a=new Uint8Array(n);for(var k=0;k<n;k++)a[k]=bin.charCodeAt(k);var u=URL.createObjectURL(new Blob([a],{type:mt}));if(c)try{URL.revokeObjectURL(c.u)}catch(e){}BLOBU[id]={s:d,u:u};return u}catch(e){return d}}
function U(x){x=x||"";if(x.indexOf("m:")!==0)return x;var id=x.slice(2),d=MEDIA[id]||"";return d.indexOf("data:")===0?mediaBlob(id,d):d}
function startPreview(){document.body.classList.add("pvmode");var ov=document.getElementById("beta-load");if(ov)ov.remove();custScreen="shop";setView("musteri");
 window.__pvRefresh=function(){var d;try{d=DESIGN?(parent.__dzData&&parent.__dzData()):(parent.__pvData&&parent.__pvData())}catch(e){return}if(!d)return;DZC.sel=d.sel||null;DZC.grid=!!d.cvGrid;DZC.snap=d.cvSnap!==false;DZC.gs=8;
  ["products","zones","zonePoly","mahZone","mahNames","ilMah","ilceZone","contact","faq","reviews","campaigns"].forEach(function(k){if(d[k]!==undefined)S[k]=JSON.parse(JSON.stringify(d[k]))});
  S.settings=Object.assign({},S.settings,d.settings||{});S.theme.pub=JSON.parse(JSON.stringify(d.theme));S.pubText=JSON.parse(JSON.stringify(d.text));Object.keys(d.media||{}).forEach(function(k){MEDIA[k]=d.media[k]});
  document.body.classList.toggle("pv-sel",!!d.pick);var y=window.scrollY;render();applyBg();window.scrollTo(0,y)};
 window.__pvScroll=function(k){var el=document.querySelector('[data-ed="'+k+'"]')||document.querySelector('[data-ed^="'+k+'"]');if(!el)return;el.scrollIntoView({behavior:"smooth",block:"center"});el.classList.add("pv-hl");setTimeout(function(){el.classList.remove("pv-hl")},1500)};
 document.addEventListener("click",function(e){if(!document.body.classList.contains("pv-sel"))return;var el=e.target.closest&&e.target.closest("[data-ed]");if(!el)return;e.preventDefault();e.stopPropagation();try{parent.__pvPick(el.getAttribute("data-ed"))}catch(x){}},true);
 if(DESIGN)dzChild();window.__pvRefresh();try{parent.__pvReady&&parent.__pvReady()}catch(e){}}
var DZC={sel:null,edit:null,drag:null};
var DZ_SEC={serit:"Üst şerit (menü)",duyuru:"Duyuru şeridi",ust:"Üst bölüm",guven:"Özellik şeridi",urunalani:"Ürünler",nasil:"Nasıl çalışır",abone:"Abonelik",yorum:"Yorumlar",bilgi:"Teslimat günleri",sss:"Sık sorulanlar",altbilgi:"Alt bilgi"};
function dzTkOf(el){try{var h=el.closest("[data-tk]");if(h){var k0=h.getAttribute("data-tk");return TEXT_DEF[k0]!=null&&Traw(k0).indexOf("{")<0&&h.children.length<2?k0:null}var tx=(el.textContent||"").trim();if(tx.length<2)return null;var hit=null,n=0;Object.keys(TEXT_DEF).forEach(function(k){var r=Traw(k);if(typeof r==="string"&&r.indexOf("{")<0&&r.trim()===tx){hit=k;n++}});return n===1?hit:null}catch(e){return null}}
function dzLabel(el){if(!el)return "";if(el.hasAttribute("data-ed")){var de=el.getAttribute("data-ed");if(de.indexOf("urun:")===0)return "Ürün kartı";return DZ_SEC[de]||"Bölüm"}
 if(el.classList.contains("pimg"))return "Ürün görseli";if(el.classList.contains("hbadge-wrap"))return "Yuvarlak rozet";if(el.classList.contains("tb-logo")||el.classList.contains("f2-logo"))return "Logo";var hk=el.closest("[data-tk]");if(hk&&hk.classList.contains("hitem"))return tkLabel(hk.getAttribute("data-tk")).replace(/\s*\(.*\)$/,"")||"Yazı";if(el.classList.contains("dz-free"))return el.querySelector("img")?"Eklenen görsel":"Eklenen yazı";var t=el.tagName;
 if(t==="IMG")return "Görsel";if(/^H[1-6]$/.test(t))return "Başlık";if(t==="P")return "Paragraf";if(t==="BUTTON"||t==="A")return el.classList.contains("btn")||t==="BUTTON"?"Düğme":"Bağlantı";if(t==="LI")return "Liste maddesi";if(t==="SPAN"||t==="B"||t==="STRONG"||t==="EM"||t==="SMALL"||t==="LABEL")return "Yazı";if(t==="SECTION"||t==="FOOTER"||t==="NAV"||t==="HEADER")return "Bölüm";if(t==="svg"||t==="SVG")return "Simge";return dzTextual(el)?"Yazı":"Kutu"}
function dzTextual(el){if(!el||el.tagName==="IMG"||el.classList.contains("pimg")||el.closest(".pimg"))return false;if(el.classList.contains("dz-free"))return !el.querySelector("img");var txt=(el.innerText||"").trim();if(!txt)return false;return Array.prototype.every.call(el.children,function(c){return (/^(B|I|U|EM|STRONG|BR|SMALL|SPAN)$/.test(c.tagName)&&c.children.length===0)||c.tagName.toLowerCase()==="svg"})}
function dzHex(c){var m=String(c||"").match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/);if(!m)return "";if(m[4]!==undefined&&+m[4]===0)return "";return "#"+[m[1],m[2],m[3]].map(function(x){return ("0"+(+x).toString(16)).slice(-2)}).join("")}
function dzInfo(el){var cs=getComputedStyle(el),free=el.classList.contains("dz-free")?el.getAttribute("data-free"):null,te=free?el.querySelector(".dz-ft")||el:el,tcs=getComputedStyle(te);
 var ff=(tcs.fontFamily.split(",")[0]||"").replace(/["']/g,"").trim();
 var pc=el.closest('[data-ed^="urun:"]'),pimg=pc&&(el.classList.contains("pimg")||el.tagName==="IMG"||!!el.closest(".pimg")),hero=el.classList.contains("hero-img")||(el.closest('[data-ed="ust"]')&&el.querySelector&&el.querySelector(":scope > .hero-img"));
 var lb=pimg?"Ürün görseli":hero?"Üst kısmın fotoğrafı":dzLabel(el);
 var im0=el.tagName==="IMG"?el:(free?el.querySelector("img"):null);
 var pcard=el.closest('[data-ed^="urun:"]');return {pbox:dzPbox(el),h:Math.round(el.getBoundingClientRect().height),tk:dzTextual(el)&&!free?dzTkOf(el):null,sec:el.hasAttribute("data-ed"),w:Math.round(el.getBoundingClientRect().width),pw:el.parentElement?Math.round(el.parentElement.getBoundingClientRect().width):0,ih:im0?Math.round(im0.getBoundingClientRect().height):0,ir:im0&&im0.naturalHeight?im0.naturalWidth/im0.naturalHeight:0,sig:dzSig(el),prod:pimg?pc.getAttribute("data-ed").slice(5):null,hero:!!hero,key:free?null:dzKey(el),free:free,label:lb,textual:dzTextual(el),text:dzTextual(el)?(free?(el.innerText||""):el.innerText):null,img:el.tagName==="IMG"||!!(free&&el.querySelector("img"))||!!pimg||!!hero,
  cs:{ff:ff,fs:Math.round(parseFloat(tcs.fontSize)),fw:tcs.fontWeight,col:dzHex(tcs.color),al:tcs.textAlign,ls:Math.round(parseFloat(tcs.letterSpacing)||0),lh:Math.round((parseFloat(tcs.lineHeight)/parseFloat(tcs.fontSize)||1.3)*10)/10,bg:dzHex(cs.backgroundColor),pd:Math.round(parseFloat(cs.paddingTop)||0),rad:Math.round(parseFloat(cs.borderTopLeftRadius)||0),op:Math.round(parseFloat(cs.opacity)*100),it:tcs.fontStyle==="italic",up:tcs.textTransform==="uppercase",mt:Math.round(parseFloat(cs.marginTop)||0),mb:Math.round(parseFloat(cs.marginBottom)||0)}}}
function dzBox(id){var b=document.getElementById(id);if(!b){b=document.createElement("div");b.id=id;b.className="dz-box";document.body.appendChild(b)}return b}
function dzPlace(b,el){if(!el){b.style.display="none";return}var r=el.getBoundingClientRect();b.style.display="block";b.style.transform="";b.style.left=(r.left+scrollX)+"px";b.style.top=(r.top+scrollY)+"px";b.style.width=r.width+"px";b.style.height=r.height+"px"}
function dzVis(el){return el&&el.getClientRects().length>0}
function dzSelEl(){if(!DZC.sel)return null;if(DZC.sel.indexOf("cv:")===0)return document.querySelector('.cv-st.cv-'+cvDev()+' .cv-l[data-cv="'+DZC.sel.slice(3)+'"]');if(DZC.sel.indexOf("free:")===0){var L=document.querySelectorAll('.dz-free[data-free="'+DZC.sel.slice(5)+'"]');for(var i=0;i<L.length;i++)if(dzVis(L[i]))return L[i];return L[0]||null}return dzFind(DZC.sel)}
window.__dzRedraw=function(){var el=dzSelEl(),b=dzBox("dz-sel");if(el&&el.classList.contains("cv-l")){cvBox(b,el);return}dzPlace(b,el);b.innerHTML=el?'<span class="dz-tag">'+dzLabel(el)+'</span>'+(el.classList.contains("dz-free")?'<span id="dz-rs"></span>':(dzPbox(el)?'<span class="dz-h dz-he" data-dh="pe" title="Bütün ürün kutularının genişliği"></span><span class="dz-h dz-hs" data-dh="ps" title="Bütün ürün fotoğraflarının boyu"></span>':dzFixed(el)?(el.hasAttribute("data-ed")?'<span class="dz-h dz-hs" data-dh="s" title="Bölümün yüksekliği"></span>':''):'<span class="dz-h dz-hs" data-dh="s" title="Yüksekliği değiştir"></span><span id="dz-mv" title="Sürükleyerek taşıyın">✥</span><span class="dz-h dz-he" data-dh="e" title="Genişliği değiştir"></span>'+(dzTextual(el)?'<span class="dz-h dz-hc" data-dh="c" title="Yazıyı büyüt / küçült"></span>':''))):""};
function dzPbox(el){var c=el&&el.closest&&el.closest('[data-ed^="urun:"]');return !!(c&&(c===el||el.closest(".pimg")))}
function dzNatH(el){var k=["dz-th","dz-thm","dz-hsd","dz-hsm"],had=k.filter(function(c){return el.classList.contains(c)}),mh=el.style.getPropertyValue("min-height");had.forEach(function(c){el.classList.remove(c)});el.style.removeProperty("min-height");var h=el.getBoundingClientRect().height;had.forEach(function(c){el.classList.add(c)});if(mh)el.style.setProperty("min-height",mh,"important");return h}
function dzFixed(el){return !el||el.tagName==="BODY"||el.classList.contains("site")||el.hasAttribute("data-ed")}
function dzHidden(o){return !!(o&&(o.hide||(innerWidth<=700?o.hideM:o.hideD)))}
/* Katman ağacı: sitenin kendi öğeleri (gizlenenler dahil). Yalnızca okur. */
window.__dzTree=function(){var root=document.querySelector(".site"),out=[],dz=(S.theme.pub||{}).dz||{};if(!root)return out;
 function nm(el){var tx=(el.textContent||"").replace(/\s+/g," ").trim();return tx?(tx.length>30?tx.slice(0,29)+"…":tx):""}
 Array.prototype.forEach.call(root.querySelectorAll("[data-ed]"),function(sc){var k=sc.getAttribute("data-ed");if(k.indexOf("urun:")===0||!DZ_SEC[k])return;var so=dz[k+"|"];if(!sc.getClientRects().length&&!dzHidden(so))return;var g={key:dzKey(sc),sig:dzSig(sc),label:DZ_SEC[k],hid:dzHidden(so),items:[]};
  (function walk(el,d){Array.prototype.forEach.call(el.children,function(c){if(g.items.length>=36||d>9)return;if(c.classList.contains("dz-free")||c.closest(".cv-root")||c.tagName.toLowerCase()==="svg"||(c.hasAttribute("data-ed")&&DZ_SEC[c.getAttribute("data-ed")]))return;
   var key=dzKey(c),hid=dzHidden(dz[key]);if(!hid&&!c.getClientRects().length)return;var pr=(c.getAttribute("data-ed")||"").indexOf("urun:")===0,im=c.tagName==="IMG",bt=c.tagName==="BUTTON"||c.tagName==="A";
   if(pr||im||bt||hid||dzTextual(c)||c.classList.contains("hero-img")){if(!pr&&!im&&!nm(c)&&!c.classList.contains("hero-img")&&!hid)return;var h=pr&&c.querySelector("h3,h4,b,strong");g.items.push({key:key,sig:dzSig(c),kind:im||c.classList.contains("hero-img")?"im":bt?"bt":pr?"pr":"tx",label:pr?(nm(h||c)):im?dzLabel(c):c.classList.contains("hero-img")?"Üst kısmın fotoğrafı":(nm(c)||dzLabel(c)),hid:hid});return}
   walk(c,d+1)})})(sc,0);out.push(g)});return out};
window.__dzHover=function(key){dzPlace(dzBox("dz-hov"),key?dzFind(key):null)};
window.__dzTkKeys=function(k){var o=[];Array.prototype.forEach.call(document.querySelectorAll('[data-tk="'+k+'"]'),function(h){o.push(dzKey(h));Array.prototype.forEach.call(h.children,function(c){o.push(dzKey(c))})});return o};
function dzPick(el){if(!el)return;if(el.classList.contains("hitem")&&el.children.length===1&&!DZC.par)el=el.firstElementChild;if(el.classList.contains("cv-l")){cvPick(el);return}var inf=dzInfo(el);DZC.sel=inf.free?"free:"+inf.free:inf.key;window.__dzRedraw();try{parent.__dzSelect(inf)}catch(e){}}
function dzAnchorAt(el,keep){var r=el.getBoundingClientRect(),cx=r.left+Math.min(r.width/2,40),cy=r.top+Math.min(r.height/2,20),root=document.querySelector(".site");
 if(keep==="serit"){var sb=root.querySelector('[data-ed="serit"]').getBoundingClientRect();if(cy<=sb.bottom+10)return "serit"}
 var L=document.elementsFromPoint(cx,cy);for(var i=0;i<L.length;i++){if(el.contains(L[i]))continue;var a=L[i].closest&&L[i].closest("[data-ed]");while(a&&DZ_ANCH.indexOf(a.getAttribute("data-ed"))<0)a=a.parentElement&&a.parentElement.closest("[data-ed]");if(a&&a.getAttribute("data-ed")!=="serit")return a.getAttribute("data-ed")}return "site"}
function dzPlaceOf(el,anchor){var root=document.querySelector(".site"),a=anchor==="site"?root:root.querySelector('[data-ed="'+anchor+'"]');if(!a)a=root;var r=el.getBoundingClientRect(),ar=a.getBoundingClientRect(),mob=innerWidth<=700,pctY=anchor==="ust";
 if(mob||anchor==="ust"||anchor==="serit"&&mob){var y=pctY?+((r.top-ar.top)/ar.height*100).toFixed(2):Math.round(r.top-ar.top);return {a:anchor,m:mob,u:"pct",x:+((r.left-ar.left)/ar.width*100).toFixed(2),y:y,w:+(r.width/ar.width*100).toFixed(2),py:pctY}}
 var cw=Math.min(ar.width,DZ_COL),cl=ar.left+(ar.width-cw)/2;return {a:anchor,m:false,u:"col",x:Math.round(r.left-cl),y:Math.round(r.top-ar.top),w:Math.round(r.width)}}
window.__dzRect=function(id,anchor){var el=dzSelEl();if(!el||el.getAttribute("data-free")!==id)return null;var p=dzPlaceOf(el,anchor);if(anchor==="serit"){var sb=document.querySelector('[data-ed="serit"]').getBoundingClientRect();if(p.y<-10||p.y>sb.height)p.y=8}return p};
window.dzAnchorAt=dzAnchorAt;window.dzSelEl=dzSelEl;
window.__dzNat=function(id){var el=document.querySelector('.dz-free[data-free="'+id+'"] img');return el&&el.naturalWidth?{w:el.naturalWidth,h:el.naturalHeight,rh:Math.round(el.getBoundingClientRect().height)}:null};
window.__dzLegacy=function(ids){var out={};ids.forEach(function(id){var L=document.querySelectorAll('.dz-free[data-free="'+id+'"]'),el=null;for(var i=0;i<L.length;i++)if(L[i].getClientRects().length)el=L[i];if(!el)return;var a=el.parentElement.getAttribute("data-ed")||"site";out[id]=dzPlaceOf(el,a)});return out};
window.__cvMeasure=function(){var site=document.querySelector(".site");if(!site)return null;var sr=site.getBoundingClientRect(),o={w:Math.round(sr.width),items:[],logo:null};
 function rc(e){var r=e.getBoundingClientRect();return{x:Math.round(r.left-sr.left),y:Math.round(r.top-sr.top),w:Math.ceil(r.width),h:Math.ceil(r.height)}}
 ["c_eyebrow","c_title1","c_title2","c_sub"].forEach(function(k){var h=document.querySelector('.hero .hitem[data-tk="'+k+'"]');if(!h)return;var e=h.firstElementChild||h,cs=getComputedStyle(e),r=rc(e),vis=r.w>0&&r.h>0&&cs.display!=="none"&&getComputedStyle(h).display!=="none";
  var fs=parseFloat(cs.fontSize)||16;o.items.push({k:k,vis:vis,text:(e.innerText||"").replace(/\s+$/,""),x:r.x,y:r.y,w:r.w,h:r.h,fs:fs,color:cs.color,fw:parseInt(cs.fontWeight,10)||400,it:cs.fontStyle==="italic",lh:cs.lineHeight==="normal"?1.2:(parseFloat(cs.lineHeight)/fs||1.2),ls:cs.letterSpacing==="normal"?0:(parseFloat(cs.letterSpacing)||0),align:/^(left|center|right)$/.test(cs.textAlign)?cs.textAlign:"left",ff:cs.fontFamily,sh:cs.textShadow==="none"?"":cs.textShadow,op:Math.round((parseFloat(cs.opacity)||1)*100)})});
 var lg=document.querySelector(".tb-logo");if(lg){var r2=rc(lg);o.logo={x:r2.x,y:r2.y,w:r2.w,h:r2.h,vis:r2.w>0&&r2.h>0}}
 return o};
window.__dzScrollY=function(){var r=document.querySelector(".site");return r?Math.round(scrollY-(r.getBoundingClientRect().top+scrollY)):0};
window.__dzParent=function(){var el=dzSelEl();if(!el||!el.parentElement||el.classList.contains("site"))return;var p=el.parentElement;if(p.closest(".site")){DZC.par=1;try{dzPick(p)}finally{DZC.par=0}}};
window.__dzResel=function(sel){DZC.sel=sel;var el=dzSelEl();if(el){DZC.par=1;try{dzPick(el)}finally{DZC.par=0}}};
window.__dzGo=function(sel){DZC.sel=sel;var el=dzSelEl();if(el){DZC.par=1;try{dzPick(el)}finally{DZC.par=0}el.scrollIntoView({block:"center",behavior:"smooth"})}};
function dzEndEdit(){var el=DZC.edit;if(!el)return;DZC.edit=null;el.contentEditable="false";var txt=el.innerText.replace(/\n+$/,"");var cid=el.getAttribute("data-cvedit");if(cid){el.removeAttribute("data-cvedit");try{parent.__cvText(cid,txt)}catch(e){}return}try{parent.__dzText(txt)}catch(e){}}
/* ===== Serbest tuval: stüdyo çerçevesi içinde seçme / taşıma / 8 yönlü boyutlandırma / döndürme / hizalama çizgileri ===== */
function cvGeo(el){var st=el.closest(".cv-st"),sr=st.getBoundingClientRect(),dev=st.getAttribute("data-dev");return{dev:dev,s:(sr.width/CV.REF[dev])||1,cl:sr.left,ct:sr.top,ox:sr.left+scrollX,oy:sr.top+scrollY}}
function cvRead(el){return{x:parseFloat(el.style.left)||0,y:parseFloat(el.style.top)||0,w:parseFloat(el.style.width)||1,h:parseFloat(el.style.height)||1,rot:parseFloat(el.getAttribute("data-rot"))||0}}
function cvWrite(el,v){el.style.left=v.x+"px";el.style.top=v.y+"px";el.style.width=v.w+"px";el.style.height=v.h+"px";el.setAttribute("data-rot",v.rot);el.style.transform=v.rot?"rotate("+v.rot+"deg)":""}
function cvPick(el){DZC.sel="cv:"+el.getAttribute("data-cv");window.__dzRedraw();try{parent.__dzSelect({key:DZC.sel,cv:el.getAttribute("data-cv"),label:el.getAttribute("data-name")||"Katman"})}catch(e){}}
function cvBox(b,el){var g=cvGeo(el),v=cvRead(el),lock=el.classList.contains("cv-lock"),P={nw:[0,0],n:[50,0],ne:[100,0],e:[100,50],se:[100,100],s:[50,100],sw:[0,100],w:[0,50]};
 b.style.display="block";b.style.left=(g.ox+v.x*g.s)+"px";b.style.top=(g.oy+v.y*g.s)+"px";b.style.width=(v.w*g.s)+"px";b.style.height=(v.h*g.s)+"px";b.style.transformOrigin="50% 50%";b.style.transform=v.rot?"rotate("+v.rot+"deg)":"";
 b.innerHTML='<span class="dz-tag">'+(lock?"🔒 ":"")+esc(el.getAttribute("data-name")||"Katman")+'</span>'+(lock?"":Object.keys(P).map(function(k){return '<span class="cv-h" data-h="'+k+'" style="left:'+P[k][0]+'%;top:'+P[k][1]+'%;cursor:'+k+'-resize"></span>'}).join("")+'<span class="cv-rot" title="Döndür"></span>')}
function cvLines(el,dev){var X=[0,CV.REF[dev]/2,CV.REF[dev]],Y=[0],st=el.closest(".cv-st");Array.prototype.forEach.call(st.querySelectorAll(".cv-l"),function(o){if(o===el||o.classList.contains("cv-hid"))return;var v=cvRead(o);X.push(v.x,v.x+v.w/2,v.x+v.w);Y.push(v.y,v.y+v.h/2,v.y+v.h)});return{X:X,Y:Y}}
function cvSnapAxis(pos,size,lines,thr,grid,gs){var best=null,cand=[pos,pos+size/2,pos+size];for(var i=0;i<cand.length;i++)for(var j=0;j<lines.length;j++){var d=lines[j]-cand[i];if(Math.abs(d)<=thr&&(best===null||Math.abs(d)<Math.abs(best.d)))best={d:d,line:lines[j]}}
 if(!best&&grid){var gl=Math.round(pos/gs)*gs,gd=gl-pos;if(Math.abs(gd)<=thr)best={d:gd,line:null}}return best}
function cvGuides(g,xs,ys){var old=document.querySelectorAll(".cv-guide");Array.prototype.forEach.call(old,function(o){o.remove()});if(!g)return;
 var H=Math.max(document.documentElement.scrollHeight,innerHeight),W=document.documentElement.clientWidth;
 (xs||[]).forEach(function(x){var d=document.createElement("div");d.className="cv-guide";d.style.cssText="left:"+(g.ox+x*g.s)+"px;top:0;width:1px;height:"+H+"px";document.body.appendChild(d)});
 (ys||[]).forEach(function(y){var d=document.createElement("div");d.className="cv-guide";d.style.cssText="top:"+(g.oy+y*g.s)+"px;left:0;height:1px;width:"+W+"px";document.body.appendChild(d)})}
function cvResizeMath(v0,hk,dx,dy,ratio){var r=v0.rot*Math.PI/180,c=Math.cos(r),s=Math.sin(r),lx=dx*c+dy*s,ly=-dx*s+dy*c,w=v0.w,h=v0.h,sx=hk.indexOf("e")>=0?1:hk.indexOf("w")>=0?-1:0,sy=hk.indexOf("s")>=0?1:hk.indexOf("n")>=0?-1:0,nw=w+sx*lx,nh=h+sy*ly;
 if(ratio){if(sx&&sy){var k=Math.max(nw/w,nh/h);nw=w*k;nh=h*k}else if(sx){nh=h*(nw/w)}else{nw=w*(nh/h)}}
 nw=Math.max(8,nw);nh=Math.max(8,nh);var ldx=sx*(nw-w)/2,ldy=sy*(nh-h)/2,cx=v0.x+w/2+(ldx*c-ldy*s),cy=v0.y+h/2+(ldx*s+ldy*c);return{x:cx-nw/2,y:cy-nh/2,w:nw,h:nh,rot:v0.rot}}
function cvRound(v){var f=function(n){return Math.round(n*10)/10};return{x:f(v.x),y:f(v.y),w:f(v.w),h:f(v.h),rot:f(v.rot)}}
function cvChild(){
 document.addEventListener("mousedown",function(e){if(e.button!==0||DZC.edit||DZC.drag)return;var T=e.target;if(!T||!T.closest)return;
  var hd=T.closest(".cv-h,.cv-rot"),el=dzSelEl(),mode=null,hk=hd&&hd.getAttribute("data-h");
  if(hd&&el&&el.classList.contains("cv-l"))mode=hd.classList.contains("cv-rot")?"rot":"rs";
  else{var l=T.closest(".cv-l");if(!l||l.classList.contains("cv-hid"))return;if(l!==el){cvPick(l);el=l}if(el.classList.contains("cv-lock"))return;mode="mv"}
  e.preventDefault();var g=cvGeo(el),v0=cvRead(el),id=el.getAttribute("data-cv"),dev=g.dev,sx=e.clientX,sy=e.clientY,moved=false,ln=cvLines(el,dev),lk=false;
  try{var ld=cvLayerData(id);lk=!!(ld&&ld.style.lockRatio)}catch(x){}DZC.drag={el:el};
  function mv(ev){var px=ev.clientX-sx,py=ev.clientY-sy;if(!moved&&Math.abs(px)+Math.abs(py)<3)return;moved=true;var dx=px/g.s,dy=py/g.s,v,gx=[],gy=[];
   if(mode==="mv"){v={x:v0.x+dx,y:v0.y+dy,w:v0.w,h:v0.h,rot:v0.rot};if(ev.shiftKey){if(Math.abs(dx)>Math.abs(dy))v.y=v0.y;else v.x=v0.x}
    if(DZC.snap!==false&&!ev.altKey||DZC.grid&&!ev.altKey){var thr=6/g.s,sxn=DZC.snap!==false?cvSnapAxis(v.x,v.w,ln.X,thr,DZC.grid,DZC.gs):(DZC.grid?cvSnapAxis(v.x,v.w,[],thr,true,DZC.gs):null),syn=DZC.snap!==false?cvSnapAxis(v.y,v.h,ln.Y,thr,DZC.grid,DZC.gs):(DZC.grid?cvSnapAxis(v.y,v.h,[],thr,true,DZC.gs):null);
     if(sxn){v.x+=sxn.d;if(sxn.line!=null)gx.push(sxn.line)}if(syn){v.y+=syn.d;if(syn.line!=null)gy.push(syn.line)}}}
   else if(mode==="rs")v=cvResizeMath(v0,hk,dx,dy,lk||ev.shiftKey);
   else{var cx=g.cl+(v0.x+v0.w/2)*g.s,cy=g.ct+(v0.y+v0.h/2)*g.s,a=Math.atan2(ev.clientY-cy,ev.clientX-cx)*180/Math.PI+90;a=((a+540)%360)-180;if(ev.shiftKey)a=Math.round(a/15)*15;v={x:v0.x,y:v0.y,w:v0.w,h:v0.h,rot:a}}
   cvWrite(el,v);cvGuides(g,gx,gy);window.__dzRedraw()}
  function up(ev){document.removeEventListener("mousemove",mv,true);document.removeEventListener("mouseup",up,true);DZC.drag=null;cvGuides(null);if(!moved)return;
   var fin=cvRound(cvRead(el));try{parent.__cvCommit(id,dev,fin)}catch(x){}
   var sw=function(c){c.stopPropagation();c.preventDefault();document.removeEventListener("click",sw,true)};document.addEventListener("click",sw,true);setTimeout(function(){document.removeEventListener("click",sw,true)},60)}
  document.addEventListener("mousemove",mv,true);document.addEventListener("mouseup",up,true)},true)}
function cvLayerData(id){var c=CV.get(S.theme.pub);return c&&c.layers.filter(function(l){return l.id===id})[0]||null}
window.__cvCheck=function(dev,v){try{var st=document.querySelector('.cv-st.cv-'+dev);if(!st||cvDev()!==dev)return null;var sr=st.getBoundingClientRect(),s=sr.width/CV.REF[dev]||1,a=(v.rot||0)*Math.PI/180,cx=v.x+v.w/2,cy=v.y+v.h/2,ex=(Math.abs(v.w*Math.cos(a))+Math.abs(v.h*Math.sin(a)))/2,ey=(Math.abs(v.w*Math.sin(a))+Math.abs(v.h*Math.cos(a)))/2,L=sr.left+(cx-ex)*s,R=sr.left+(cx+ex)*s,T=sr.top+(cy-ey)*s,B=sr.top+(cy+ey)*s,bar=[];
 var NM={".tb-brand":"logo/site adı",".tb-nav":"menü",".tb-cart":"sepet",".tb-acc":"hesap düğmesi"};Object.keys(NM).forEach(function(q){var b=document.querySelector(".topbar "+q);if(!b)return;var r=b.getBoundingClientRect();if(r.width&&r.height&&L<r.right&&R>r.left&&T<r.bottom&&B>r.top)bar.push(NM[q])});
 return{out:(cx-ex)<0||(cx+ex)>CV.REF[dev],bar:bar,top:window.scrollY===0}}catch(e){return null}};
function cvKey(e,k){if(!DZC.sel||DZC.sel.indexOf("cv:")!==0)return false;var id=DZC.sel.slice(3);
 if(/^arrow/.test(k)){e.preventDefault();var st=e.shiftKey?10:1;try{parent.__cvNudge(id,cvDev(),k==="arrowleft"?-st:k==="arrowright"?st:0,k==="arrowup"?-st:k==="arrowdown"?st:0)}catch(x){}return true}
 if(k==="delete"||k==="backspace"){e.preventDefault();try{parent.__cvDelete(id)}catch(x){}return true}
 if((e.ctrlKey||e.metaKey)&&k==="d"){e.preventDefault();try{parent.__cvDup(id)}catch(x){}return true}return false}
function cvEditStart(t,e){if(!/cv-t-(text|button)/.test(t.className)||t.classList.contains("cv-lock"))return;e.preventDefault();cvPick(t);var ed=t.querySelector(".cv-in")||t;DZC.edit=ed;ed.setAttribute("data-cvedit",t.getAttribute("data-cv"));ed.contentEditable="true";ed.focus();var r=document.createRange();r.selectNodeContents(ed);var sl=getSelection();sl.removeAllRanges();sl.addRange(r)}
function dzChild(){document.body.classList.add("dz-design");cvChild();
 var target=function(e){var t=e.target;if(!t||!t.closest)return null;if(t.id==="dz-rs"||t.id==="dz-mv"||t.classList.contains("dz-h"))return null;var cl=t.closest(".cv-l");if(cl)return cl;var f=t.closest(".dz-free");if(f)return f;if(!t.closest(".site"))return null;if(t.closest("svg"))t=t.closest("svg").parentElement||t;return t};
 document.addEventListener("mousemove",function(e){if(DZC.drag)return;var t=target(e);dzPlace(dzBox("dz-hov"),t&&t!==dzSelEl()?t:null)},true);
 document.addEventListener("mouseleave",function(){dzPlace(dzBox("dz-hov"),null)});
 ["click","submit","change","input"].forEach(function(ev){document.addEventListener(ev,function(e){if(DZC.edit&&DZC.edit.contains(e.target))return;if(ev==="click"){var t=target(e);e.preventDefault();e.stopPropagation();if(DZC.edit)dzEndEdit();if(t)dzPick(t)}else{e.stopPropagation();if(ev==="submit")e.preventDefault()}},true)});
 document.addEventListener("dblclick",function(e){var t=target(e);if(t&&t.classList.contains("cv-l")){cvEditStart(t,e);return}if(!t||!dzTextual(t))return;e.preventDefault();dzPick(t);var ed=t.classList.contains("dz-free")?t.querySelector(".dz-ft"):t;DZC.edit=ed;ed.contentEditable="true";ed.focus();var r=document.createRange();r.selectNodeContents(ed);var sl=getSelection();sl.removeAllRanges();sl.addRange(r)},true);
 document.addEventListener("focusout",function(e){if(DZC.edit&&e.target===DZC.edit)dzEndEdit()},true);
 document.addEventListener("keydown",function(e){if(DZC.edit){if(e.key==="Escape"){e.preventDefault();dzEndEdit()}return}var k=e.key.toLowerCase();
  if((e.ctrlKey||e.metaKey)&&k==="z"){e.preventDefault();try{e.shiftKey?parent.__dzRedo():parent.__dzUndo()}catch(x){}return}if((e.ctrlKey||e.metaKey)&&k==="y"){e.preventDefault();try{parent.__dzRedo()}catch(x){}return}
  if(cvKey(e,k))return;if(DZC.sel&&DZC.sel.indexOf("free:")!==0&&(k==="delete"||k==="backspace")){e.preventDefault();try{parent.__dzHide()}catch(x){}return}if(k==="escape"){e.preventDefault();try{parent.__dzNone()}catch(x){}return}if(DZC.sel&&DZC.sel.indexOf("free:")!==0&&/^arrow/.test(k)){e.preventDefault();var st0=e.shiftKey?10:1;try{parent.__dzOffBy(k==="arrowleft"?-st0:k==="arrowright"?st0:0,k==="arrowup"?-st0:k==="arrowdown"?st0:0)}catch(x){}return}
  if((k==="delete"||k==="backspace")&&DZC.sel&&DZC.sel.indexOf("free:")===0){e.preventDefault();try{parent.__dzDel()}catch(x){}}
  if(DZC.sel&&DZC.sel.indexOf("free:")===0&&/^arrow/.test(k)){e.preventDefault();try{parent.__dzNudge(k==="arrowleft"?-1:k==="arrowright"?1:0,k==="arrowup"?-(e.shiftKey?10:1):k==="arrowdown"?(e.shiftKey?10:1):0)}catch(x){}}},true);
 document.addEventListener("paste",function(e){if(DZC.edit)return;e.preventDefault();try{parent.__dzPaste(e.clipboardData)}catch(x){}},true);
 document.addEventListener("mousedown",function(e){var rs=e.target.id==="dz-rs",el=dzSelEl();if(!el||!el.classList.contains("dz-free"))return;if(!rs&&!el.contains(e.target))return;if(DZC.edit)return;e.preventDefault();
  var a=el.parentElement,ar=a.getBoundingClientRect(),r0=el.getBoundingClientRect(),sx=e.clientX,sy=e.clientY,x0=r0.left-ar.left,y0=r0.top-ar.top,w0=r0.width,keep=a.getAttribute("data-ed")==="serit"?"serit":"";DZC.drag={el:el,rs:rs};
  el.style.left=x0+"px";el.style.top=y0+"px";el.style.width=w0+"px";
  var moved=false;function mv(ev){var dx=ev.clientX-sx,dy=ev.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>2)moved=true;if(rs)el.style.width=Math.max(16,w0+dx)+"px";else{el.style.left=(x0+dx)+"px";el.style.top=(y0+dy)+"px"}window.__dzRedraw()}
  function up(){document.removeEventListener("mousemove",mv,true);document.removeEventListener("mouseup",up,true);DZC.drag=null;if(!moved){el.style.left="";el.style.top="";el.style.width="";window.__dzRedraw();return}var an=rs?(a.getAttribute("data-ed")||"site"):dzAnchorAt(el,keep);try{parent.__dzMove(dzPlaceOf(el,an))}catch(x){}}
  document.addEventListener("mousemove",mv,true);document.addEventListener("mouseup",up,true)},true);
 document.addEventListener("mousedown",function(e){var el=dzSelEl();if(!el||el.classList.contains("dz-free")||el.classList.contains("cv-l")||e.button!==0||DZC.drag||DZC.edit)return;
  var hd=e.target.getAttribute&&e.target.getAttribute("data-dh");if(!hd&&(dzFixed(el)||dzPbox(el)))return;if(!hd&&e.target.id!=="dz-mv"&&!el.contains(e.target))return;e.preventDefault();if(hd||e.target.id==="dz-mv")e.stopPropagation();
  var sx=e.clientX,sy=e.clientY,cs=getComputedStyle(el),r0=el.getBoundingClientRect(),fs0=parseFloat(cs.fontSize)||16,pw=el.parentElement.getBoundingClientRect().width||1,moved=false,res=null;
  var tr=new DOMMatrixReadOnly(cs.transform==="none"?undefined:cs.transform),ox0=tr.m41,oy0=tr.m42,X=[],Y=[];
  if(!hd){var sec=el.closest("[data-ed]")||document.querySelector(".site"),sr=sec.getBoundingClientRect();X.push(sr.left+sr.width/2);var par=el.parentElement.getBoundingClientRect();X.push(par.left,par.right);
   Array.prototype.slice.call(sec.querySelectorAll(".hitem,h1,h2,h3,p,img,button,.perk"),0,60).forEach(function(q){if(q===el||q.contains(el)||el.contains(q))return;var r=q.getBoundingClientRect();if(!r.width||!r.height)return;X.push(r.left);Y.push(r.top,r.top+r.height/2,r.bottom)})}
  var natH=hd==="s"?dzNatH(el):0,sc0=innerWidth<=700?"dz-hsm":"dz-hsd",grid=hd==="pe"||hd==="ps"?el.closest(".pgrid"):null,pim=grid&&(el.closest(".pimg")||el.querySelector(".pimg")),pr0=pim&&pim.getBoundingClientRect(),cr0=grid&&el.closest('[data-ed^="urun:"]').getBoundingClientRect(),site=document.querySelector(".site"),pv=innerWidth<=700?"--s-parm":"--s-par",pvo=site.style.getPropertyValue(pv);
  function mv(ev){var dx=ev.clientX-sx,dy=ev.clientY-sy;if(!moved&&Math.abs(dx)+Math.abs(dy)<4)return;moved=true;DZC.drag={el:el};
   if(hd==="s"){var nh=Math.max(10,Math.round(r0.height+dy)),sm=nh<natH-1;el.classList.toggle(sc0,sm);el.classList.add("dz-th");el.style.setProperty("min-height",nh+"px","important");res=[Math.round(Math.max(nh,el.getBoundingClientRect().height)),sm]}
   else if(hd==="pe"){var gp=parseFloat(getComputedStyle(grid).columnGap)||0,gw=grid.getBoundingClientRect().width;res=Math.max(1,Math.min(innerWidth<=700?3:8,Math.round((gw+gp)/(Math.max(60,cr0.width+dx)+gp))));grid.style.setProperty("grid-template-columns","repeat("+res+",minmax(0,1fr))","important")}
   else if(hd==="ps"){var cur=+(parent.__dzPihGet?parent.__dzPihGet():100)||100;res=Math.max(40,Math.min(200,Math.round(cur*Math.max(.1,(pr0.height+dy)/pr0.height)/5)*5));site.style.setProperty(pv,"calc(var(--pratio-n,1) / "+res/100+")")}
   else if(hd==="e"){res=Math.max(5,Math.min(100,Math.round((r0.width+dx)/pw*1000)/10));el.style.setProperty("width",res+"%","important");el.style.setProperty("max-width","100%","important")}
   else if(hd==="c"){res=Math.max(8,Math.min(160,Math.round(fs0*Math.max(.15,1+(dx*r0.width+dy*r0.height)/(r0.width*r0.width+r0.height*r0.height)))));el.style.setProperty("font-size",res+"px","important")}
   else{if(ev.shiftKey){if(Math.abs(dx)>Math.abs(dy))dy=0;else dx=0}var gx=[],gy=[];if(DZC.snap!==false&&!ev.altKey){var a1=cvSnapAxis(r0.left+dx,r0.width,X,5,false),a2=cvSnapAxis(r0.top+dy,r0.height,Y,5,false);if(a1){dx+=a1.d;gx.push(a1.line)}if(a2){dy+=a2.d;gy.push(a2.line)}}
    res=[Math.round(dx),Math.round(dy)];el.style.setProperty("transform","translate("+(ox0+dx)+"px,"+(oy0+dy)+"px)","important");cvGuides({ox:scrollX,oy:scrollY,s:1},gx,gy)}
   window.__dzRedraw()}
  function up(ev){document.removeEventListener("mousemove",mv,true);document.removeEventListener("mouseup",up,true);cvGuides(null);if(!moved)return;ev.preventDefault();ev.stopPropagation();DZC.drag=null;
   (hd==="s"||hd==="pe"||hd==="ps"?[]:["transform","width","max-width","font-size"]).forEach(function(k){if(k==="transform"&&hd)return;if(k!=="transform"&&!hd)return;el.style.removeProperty(k)});
   if(hd==="s"){el.style.removeProperty("min-height");el.classList.remove(sc0)}if(hd==="pe")grid.style.removeProperty("grid-template-columns");if(hd==="ps"){if(pvo)site.style.setProperty(pv,pvo);else site.style.removeProperty(pv)}
   try{if(hd==="s")parent.__dzHt(res[0],res[1]);else if(hd==="pe")parent.__dzPc(res);else if(hd==="ps")parent.__dzPih(res);else if(hd==="e")parent.__dzWid(res);else if(hd==="c")parent.__dzFs(res);else parent.__dzOffBy(res[0],res[1])}catch(x){}
   var sw=function(c){c.stopPropagation();c.preventDefault();document.removeEventListener("click",sw,true)};document.addEventListener("click",sw,true);setTimeout(function(){document.removeEventListener("click",sw,true)},50)}
  document.addEventListener("mousemove",mv,true);document.addEventListener("mouseup",up,true)},true);
 window.addEventListener("scroll",function(){window.__dzRedraw()});window.addEventListener("resize",function(){window.__dzRedraw()})}
/* Personel oturumu yönetici oturumundan ayrı saklanır. Ayrılmadan önce açılmış personel oturumu bir kez buraya taşınır */
function moveCrew(from,app){var u=from.currentUser,to=app.auth();return new Promise(function(res){var un=to.onAuthStateChanged(function(c){un();res(c)})}).then(function(c){return c?null:to.updateCurrentUser(u)}).catch(function(){}).then(function(){return from.signOut()}).catch(function(){})}
function crewSession(){return Promise.race([new Promise(function(res){var un=PUBAPP.auth().onAuthStateChanged(function(c){un();if(c)return res();var old=firebase.initializeApp(FB_CFG).auth(),un2=old.onAuthStateChanged(function(u){un2();if(u&&crewPhoneOf(u.email))moveCrew(old,PUBAPP).then(res);else res()})})}),new Promise(function(res){setTimeout(res,6000)})]).catch(function(){})}
function startSite(){if(PREVIEW){startPreview();return}var msg=document.getElementById("lg-msg"),form=document.getElementById("lg-form");
 if(!window.firebase){msg.textContent="Bağlantı kurulamadı. İnternetinizi kontrol edip sayfayı yenileyin.";return}
 if(PUBLIC||CREWPAGE)PUBAPP=firebase.initializeApp(FB_CFG,PUBLIC?"pub":"personel");else firebase.initializeApp(FB_CFG);var started=false;
 if(PUBLIC){startPublic();return}
 (CREWPAGE?crewSession():Promise.resolve()).then(function(){FA().onAuthStateChanged(function(u){var lost=!u||u.isAnonymous;
  if(!started&&!CREWPAGE&&u&&crewPhoneOf(u.email)){DENIED="Bu cihazda personel hesabı açıktı. Yönetici e-postanızla giriş yapın.";moveCrew(firebase.auth(),firebase.apps.filter(function(a){return a.name==="personel"})[0]||firebase.initializeApp(FB_CFG,"personel"));return}
  if(started){if(lost){reauth(true)}else if(u.email!==AUTHMAIL){location.reload()}else{reauth(false);setTimeout(function(){try{flush()}catch(e){}},300)}return}
  if(lost){msg.textContent=DENIED||"Devam etmek için giriş yapın.";DENIED="";form.hidden=false;return}started=true;form.hidden=true;AUTHMAIL=u.email;
  ROLE=u.email==="tayfundncr@gmail.com"?"owner":(u.email&&u.email.indexOf(CREW_DOMAIN)>0?"crew":"staff");try{document.getElementById("acct-mail").textContent="Giriş yapılan hesap: "+(u.email||"")+" ·"}catch(e){}crewUI();
  msg.textContent="Kayıtlar yükleniyor…";
  if(ROLE==="staff"){FS().doc("access/staff").get().then(function(d){var L=(d.exists&&d.data().emails)||[];if(L.indexOf(u.email)<0)throw {code:"not-staff"};startBeta()}).catch(function(){started=false;AUTHMAIL="";DENIED="Bu hesabın ("+u.email+") bu sayfaya erişim izni yok.";msg.textContent=DENIED;form.hidden=false;FA().signOut()});return}
  startBeta()})});
 form.addEventListener("submit",function(e){e.preventDefault();msg.textContent="Giriş yapılıyor…";var idv=document.getElementById("lg-mail").value.trim(),em=/@/.test(idv)?idv:CREWPAGE?phDigits(idv)+CREW_DOMAIN:"";if(!em||(!CREWPAGE&&crewPhoneOf(em))){msg.textContent="Burası yönetici girişi. E-posta adresinizi yazın.";return}FA().signInWithEmailAndPassword(em,document.getElementById("lg-pass").value).catch(function(er){msg.textContent=/password|credential|user/.test(er.code||"")?(CREWPAGE?"Telefon numarası veya şifre hatalı.":"E-posta veya şifre hatalı."):"Giriş yapılamadı ("+(er.code||"hata")+")."})});
 var fg=document.getElementById("lg-forgot");if(fg)fg.addEventListener("click",function(){var m=document.getElementById("lg-mail").value.trim();if(!m){msg.textContent="Önce e-posta adresinizi yazın.";return}FA().sendPasswordResetEmail(m).then(function(){msg.textContent="Şifre yenileme bağlantısı e-postanıza gönderildi."},function(){msg.textContent="Gönderilemedi. E-posta adresini kontrol edin."})});
 var lo=document.getElementById("lg-out");if(lo)lo.addEventListener("click",function(){(PUSH.on?tmo(pushOff(),8000).catch(function(){}):Promise.resolve()).then(function(){return FA().signOut()}).then(function(){location.reload()})})}
setInterval(function(){if(!realClock())return;if(view!=="musteri"||custScreen==="shop")softRender();else if(PUBLIC&&custScreen==="checkout"&&S.co&&S.co.step===2&&!WEBBUSY&&coDelivery()!==S.draft.dayShown)softRender()},30000);

var app=document.getElementById("app");
var view="musteri", adminTab="bugun", custScreen="shop", trackId=null, pasteRows=[], reportPeriod="hafta", notifyCooldown=0;

var undoTimer=null;
function hideUndo(){clearInterval(undoTimer);window._undo=null;var b=document.getElementById("undo-bar");if(b)b.hidden=true}
function showUndo(label,snap){var b=document.getElementById("undo-bar");if(!b){b=document.createElement("div");b.id="undo-bar";b.className="undobar";b.setAttribute("role","status");document.body.appendChild(b)}
 var secs=(snap&&snap.secs)||3,left=secs,uact=(snap&&snap.act)||"undo-deliver";clearInterval(undoTimer);window._undo=snap;b.hidden=false;
 var draw=function(){b.innerHTML='<span>'+esc(label)+'</span><button type="button" data-act="'+uact+'">Geri al <b class="num">'+left+'</b></button><i style="animation-duration:'+secs+'s"></i>'};draw();
 undoTimer=setInterval(function(){left--;if(left<=0)hideUndo();else{var n2=b.querySelector("b");if(n2)n2.textContent=left}},1000)}
function crewMapTab(route,cw,cur,et){var f=S.settings.farm,prev=f&&f.lat?f:null,cum=0,cum_r=0,rkk=RTC.ok&&RTC.key===rtcKeyOf(route)?RTC:null,base=cw.started?S.demo.min:toMin(S.settings.depart);
 var LB={milk3:"3 lt süt",milk5:"5 lt süt",butter:"Tereyağı",cheese:"Peynir",egg15:"15'li yumurta",egg30:"30'lu yumurta"};
 var cards=route.map(function(o,i){var km=null;if(prev&&o.lat){cum+=dist(prev,o);km=cum}if(o.lat)prev=o;
  var lgr=rkk&&rkk.legs[o.id];if(lgr){cum=cum_r+lgr.km;cum_r=cum;km=cum}var done=o.status==="teslim",isC=cur&&o.id===cur.id,col=done?"done":(isC?"cur":"");
  var arr=!done&&et[o.id]!=null?hm(base+et[o.id]):"";
  var items=S.products.filter(function(p){return o.items[p.id]}).map(function(p){return '<b>'+o.items[p.id]+'×</b> '+esc(LB[p.id]||p.name)}).join('<i>·</i>');
  var db=debtOf(o.cid||o.phone),bal=db?db.list.filter(function(x){return x.id!==o.id}).reduce(function(x,y){return x+debtLeft(y)},0):0;
  var pay=o.pay==="kapida"?'<span class="rtag cash">💵 '+tl(o.total)+' nakit</span>':(o.paid?'<span class="rtag ok">🏦 Havale ödendi</span>':'<span class="rtag wait">🏦 Havale bekleniyor</span>');
  return '<article class="rcard '+col+(S.draft.rsel===o.id?' sel':'')+'" id="rc-'+o.id+'" data-id="'+o.id+'"><div class="rtop" data-act="rmap-pin" data-id="'+o.id+'"><span class="rpin '+col+'">'+(done?"✓":i+1)+'</span><div class="rwho"><b>'+esc(o.name)+'</b><small>'+esc(o.zone)+' · '+esc(o.street||"")+' · Bina '+esc(o.bina)+(o.daire?' D '+esc(o.daire):'')+'</small></div><div class="reta">'+(done?'<span class="rdone">Teslim edildi</span>':'<b class="num">'+arr+'</b>'+(km!=null?'<small class="num">'+km.toFixed(1).replace(".",",")+' km</small>':''))+'</div></div>'+
   (done?'':'<div class="ritems">'+items+'</div><div class="rtags">'+pay+(bal?'<span class="rtag bad">Bakiye '+tl(bal)+'</span>':'')+(o.note?'<span class="rtag note">'+(o.noteNew?'Yeni not: ':'Not: ')+esc(o.note)+'</span>':'')+'</div>'+
   '<div class="ract"><a class="ra nav" target="_blank" rel="noopener" href="'+crewNavLink(o)+'"><i>➤</i><span>Yol tarifi</span></a><a class="ra" href="tel:'+esc(o.phone.replace(/\s/g,""))+'"><i>📞</i><span>Ara</span></a><a class="ra wa" aria-label="WhatsApp" target="_blank" rel="noopener" href="'+waLink(o.phone,crewWaMsg(o))+'"><i><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></i></a><button type="button" class="ra ok" data-act="rmap-deliver" data-id="'+o.id+'"><i>✓</i><span>Teslim</span></button></div>')+'</article>'}).join("");
 return '<div class="rmapwrap"><div class="rmap"><div id="tmap" class="tmap rtmap"></div><div class="rtools"><button type="button" data-act="rmap-fit" aria-label="Tüm duraklar">⤢<span>Tümü</span></button><button type="button" data-act="rmap-cur" aria-label="Sıradaki durak">◎<span>Sıradaki</span></button></div>'+(rkk?'':RTC.err==="denied"?'<div class="rnote bad">Yol çizgisi için Google Cloud\'da "Directions API" açılmalı. Şimdilik düz çizgi ve tahmini süre.</div>':RTC.err?'<div class="rnote bad">Yol çizgisi alınamadı'+(RTC.st?' ('+RTC.st+')':'')+'. Düz çizgi ve tahmini süre gösteriliyor.</div>':RTC.busy?'<div class="rnote">Yol çizgisi hazırlanıyor…</div>':'')+'</div><div class="rlist">'+cards+'</div></div>'}
function crewGo(id){var o=byId(id);if(!o||o.status==="teslim")return;var r=getRoute(),cur=r.map(byId).filter(function(x){return x&&x.status!=="teslim"})[0];if(!cur||cur.id===id){window.scrollTo(0,0);return false}
 var snap={act:"undo-route",secs:8,route:r.slice(),abs:S.demo.abs};r.splice(r.indexOf(id),1);r.splice(r.indexOf(cur.id),0,id);S.draft.crewEdit="";S.draft.debtPart="";render();window.scrollTo(0,0);showUndo(o.name+" öne alındı · şimdi bu adrese",snap);return true}
function takeSnap(ids,label){var o={};ids.forEach(function(i){var x=byId(i);if(x)o[i]=JSON.parse(JSON.stringify(x))});return{act:"undo-gen",secs:8,orders:o,pay:JSON.parse(JSON.stringify(S.payments)),stock:JSON.parse(JSON.stringify(S.stock)),debtPart:S.draft.debtPart||""}}
function toast(t){var el=document.getElementById("toast");el.textContent=t;el.hidden=false;clearTimeout(toast._t);toast._t=setTimeout(function(){el.hidden=true},2600)}
function zoneBy(n){return S.zones.filter(function(z){return z.name===n})[0]}
function cutoffMin(){return toMin(S.settings.cutoff)}
function nextDelivery(zoneName){var z=zoneBy(zoneName);if(!z||!z.days.length)return null;for(var k=0;k<15;k++){var a=S.demo.abs+k;if(z.days.indexOf(wd(a))>=0&&!isClosed(a)&&(k>0||S.demo.min<cutoffMin()))return a}return null}
/* ---------- Kampanyalar ---------- */
function campAbs(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||"");return m?absOf(new Date(+m[1],+m[2]-1,+m[3])):null}
function campDate(a){var d=absDate(a);return d.getDate()+" "+AY[d.getMonth()]}
function campProd(id){return siteProds().filter(function(p){return p.id===id})[0]||null}
function campProds(k){return k.all?siteProds():siteProds().filter(function(p){return (k.prods||[]).indexOf(p.id)>=0})}
/* Kampanyanın ürünü silinmiş veya gizlenmişse uygulanmaz */
function campOk(k){return k.type==="indirim"?campProds(k).length>0:k.type==="yanina"?!!(campProd(k.buy)&&campProd(k.get)):k.type==="sepet"}
function campOn(k,a){var s=campAbs(k.start),e=campAbs(k.end);return !!k.active&&(s===null||a>=s)&&(e===null||a<=e)&&campOk(k)}
/* Güncellenen siparişte, ilk sipariş verildiği gün geçerli olan kampanya da korunur */
function liveCamps(){var t=S.demo.abs,id=S.co&&S.co.editWeb,w=id?MYWEB.filter(function(x){return x.id===id})[0]:null,a0=w&&w.at?absOf(new Date(w.at)):null;return (S.campaigns||[]).filter(function(k){return campOn(k,t)||(a0!==null&&campOn(k,a0))})}
function campAmt(k){return k.unit==="tutar"?tl(k.value):"%"+k.value}
function campDesc(k){
 if(k.type==="indirim"){var u=k.unit==="tutar"?"adet başına "+tl(k.value)+" indirim":"%"+k.value+" indirim";return k.all?"Tüm ürünlerde "+u:campProds(k).map(prodN).join(", ")+": "+u}
 if(k.type==="yanina"){var b=campProd(k.buy),g=campProd(k.get),n=k.buyQty||1,h=k.value>=100?"hediye":k.value===50?"yarı fiyatına":"%"+k.value+" indirimli";if(!b||!g)return "Seçilen ürün artık sitede yok";return (n>1?n+" adet ":"")+prodN(b)+" alana "+(b===g?"bir adet daha":prodN(g))+" "+h}
 return tl(k.min)+" ve üzeri alışverişe "+campAmt(k)+" indirim"}
function campTitle(k){return k.title||campDesc(k)}
/* Bir ürünün kampanyalı birim fiyatı: birden fazla indirim varsa en yükseği geçerli, üst üste binmez */
function campPrice(p,L){var best={price:p.price,k:null};L.forEach(function(k){if(k.type!=="indirim"||campProds(k).indexOf(p)<0)return;var v=Math.max(0,k.unit==="tutar"?p.price-k.value:Math.round(p.price*(100-k.value)/100));if(v<best.price)best={price:v,k:k}});return best}
/* Sıra: ürün indirimi, sonra "bunu alana şu", en son kalan tutar üzerinden sepet indirimi (yalnızca en kazançlısı) */
function campCalc(items,L){
 var net=0,by={},left={},price={},lines=[],hints=[];
 S.products.forEach(function(p){var q=items[p.id]||0,c=campPrice(p,L);price[p.id]=c.price;left[p.id]=q;net+=q*c.price;if(q&&c.k)by[c.k.id]=(by[c.k.id]||0)+q*(p.price-c.price)});
 L.forEach(function(k){if(by[k.id])lines.push([campTitle(k),by[k.id]])});
 L.filter(function(k){return k.type==="yanina"}).sort(function(a,b){return b.value-a.value}).forEach(function(k){
  var q=items[k.buy]||0,n=k.buyQty||1,same=k.buy===k.get,sets=Math.floor(q/(same?n+1:n)),use=Math.min(sets,left[k.get]||0),v=use*Math.round((price[k.get]||0)*k.value/100);
  if(v){left[k.get]-=use;net-=v;lines.push([campTitle(k),v])}
  if(same?q%(n+1)===n:sets>(items[k.get]||0))hints.push({t:campDesc(k),add:k.get})});
 var val=function(k,x){return k.unit==="tutar"?Math.min(x,k.value):Math.round(x*k.value/100)},T=L.filter(function(k){return k.type==="sepet"}),best=null,bv=0,next=null;
 T.forEach(function(k){if(net>=k.min){var v=val(k,net);if(v>bv){bv=v;best=k}}});
 if(net>0)T.forEach(function(k){if(net<k.min&&val(k,k.min)>bv&&(!next||k.min<next.min))next=k});
 if(best)lines.push([campTitle(best),bv]);
 if(next)hints.push({t:tl(Math.ceil(next.min-net))+" daha ekleyin, "+campAmt(next)+" indirim kazanın"});
 return{lines:lines,hints:hints}}
function campHints(c){return c.hints.map(function(x){return '<div class="camp-hint"><span>🎁 '+esc(x.t)+'</span>'+(x.add?'<button type="button" class="btn small" data-act="inc" data-id="'+esc(x.add)+'">Ekle</button>':'')+'</div>'}).join("")}
function campEnd(k){var e=campAbs(k.end);return e===null?"":e===S.demo.abs?"Bugün son gün":"Son gün: "+campDate(e)}
function campBand(){var L=SMODE()?[]:liveCamps();if(!L.length)return "";return '<div class="wrap s-wide camp-band"><section aria-label="Kampanyalar">'+L.map(function(k){var e=campEnd(k);return '<div class="camp-c"><span class="camp-i" aria-hidden="true">🎁</span><div><b>'+esc(campTitle(k))+'</b>'+(k.title&&k.title!==campDesc(k)?'<span>'+esc(campDesc(k))+'</span>':'')+(e?'<small>'+e+'</small>':'')+'</div></div>'}).join("")+'</section></div>'}
/* Ürün kartındaki fiyat: indirim varsa yeni fiyat ve üstü çizili eski fiyat */
function priceHtml(p,L){var c=campPrice(p,L);return c.k?tl(c.price)+unitHtml(Object.assign({},p,{price:c.price}))+' <s class="oldp">'+tl(p.price)+'</s>':tl(p.price)+unitHtml(p)}

/* ---------- Abonelik siparişlerini oluştur ---------- */
var GENDAY=null,GENAT=0;
function subOid(s,a){var b="sb"+s.id+"d"+a,has=function(i){return S.orders.some(function(o){return o.id===i})};return !has(b)?b:!has(b+"b")?b+"b":uid()}
function genSubs(a){if(BETA&&!dbReady)return;
 /* Gün değişince / açılışta önce buluttaki siparişler gelsin; başka cihaz üretmişse yeniden üretme */
 if(BETA){if(GENDAY!==a){var gw=ROLE==="crew"?12000:4000;GENDAY=a;GENAT=Date.now()+gw;setTimeout(function(){try{softRender()}catch(e){}},gw+100)}if(Date.now()<GENAT)return}
 S.subs.forEach(function(s){
  if(!s.active||wd(a)!==s.day||s.skip.indexOf(a)>=0||isClosed(a)||!orderTotal(S,s.items))return;
  if(S.orders.some(function(o){return o.subId===s.id&&o.abs===a&&!o.subCancel}))return;
  var c=S.customers.filter(function(x){return x.id===s.cid})[0];if(!c)return;
  var ok=S.products.every(function(p){return !(s.items[p.id])||availNR(p,a)>=s.items[p.id]});
  if(!ok)return;
  var o=addOrder(S,c,Object.assign({},s.items),"kapida",a,{sub:true,id:subOid(s,a)});o.subId=s.id;applyStock(S,o.items,-1);
 });
}

/* ---------- Harita ---------- */
var MB={minLat:40.69,maxLat:40.93,minLng:30.27,maxLng:30.51},MW=500,MH=620;
function px(p){return{x:(p.lng-MB.minLng)/(MB.maxLng-MB.minLng)*MW,y:(MB.maxLat-p.lat)/(MB.maxLat-MB.minLat)*MH}}
function unpx(x,y){return{lng:MB.minLng+x/MW*(MB.maxLng-MB.minLng),lat:MB.maxLat-y/MH*(MB.maxLat-MB.minLat)}}
function mapSVG(o){
 o=o||{};var vb=o.box||[0,0,MW,MH];
 var s='<svg viewBox="'+vb.join(" ")+'" xmlns="http://www.w3.org/2000/svg" '+(o.id?'id="'+o.id+'"':"")+' role="img" aria-label="'+esc(o.label||"Harita")+'">';
 s+='<rect x="'+vb[0]+'" y="'+vb[1]+'" width="'+vb[2]+'" height="'+vb[3]+'" fill="#ece5d6"/>';
 for(var i=0;i<=MW;i+=50)s+='<line x1="'+i+'" y1="0" x2="'+i+'" y2="'+MH+'" stroke="#ddd3bf" stroke-width="1"/>';
 for(var j=0;j<=MH;j+=50)s+='<line x1="0" y1="'+j+'" x2="'+MW+'" y2="'+j+'" stroke="#ddd3bf" stroke-width="1"/>';
 // Sakarya Nehri (temsili)
 s+='<path d="M120 640 C160 560 210 520 230 470 C250 420 300 400 330 330 C355 270 330 200 360 140 C380 100 420 60 440 0" fill="none" stroke="#b8cfd8" stroke-width="10" stroke-linecap="round"/>';
 // ana yollar (temsili)
 s+='<path d="M0 470 C120 430 260 420 500 380" fill="none" stroke="#f8f3ea" stroke-width="7"/><path d="M300 640 C310 520 330 420 420 260 C450 200 460 120 470 60" fill="none" stroke="#f8f3ea" stroke-width="6"/>';
 var k=vb[2]/MW,ks=Math.max(k*1.7,0.35);
 S.zones.forEach(function(z){var p=px(z);s+='<text x="'+p.x.toFixed(1)+'" y="'+(p.y-10*ks).toFixed(1)+'" font-size="'+(11*ks).toFixed(1)+'" text-anchor="middle" fill="#8a7d68" font-family="Nunito Sans, sans-serif" font-weight="700">'+esc(z.name.replace(" (Hasırcılar)",""))+'</text>'});
 var f=px(S.settings.farm);
 var fk=Math.min(1,ks);
 s+='<g transform="translate('+f.x.toFixed(2)+' '+f.y.toFixed(2)+') scale('+fk.toFixed(3)+')"><rect x="-11" y="-9" width="22" height="18" rx="3" fill="#3a2a1e"/><path d="M-14 -8 L0 -20 L14 -8 Z" fill="#b9821a"/><text x="0" y="26" font-size="12" text-anchor="middle" fill="#3a2a1e" font-weight="800" font-family="Nunito Sans, sans-serif">Çiftlik</text></g>';
 if(o.route&&o.route.length){
  var pts=[f].concat(o.route.map(function(r){return px(r)}));
  var lw=Math.max(1.2,vb[2]/MW*3);s+='<polyline points="'+pts.map(function(p){return p.x.toFixed(1)+","+p.y.toFixed(1)}).join(" ")+'" fill="none" stroke="#b9821a" stroke-width="'+lw.toFixed(2)+'" stroke-dasharray="'+(lw*2.4).toFixed(1)+' '+(lw*1.7).toFixed(1)+'"/>';
  var rk=Math.min(1,Math.max(.45,vb[2]/MW*1.6));
  o.route.forEach(function(r,i){var p=px(r);var col=r.done?"#2f7d4f":(r.current?"#b0412e":"#3a2a1e");s+='<g transform="translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+') scale('+rk.toFixed(3)+')"><circle r="'+(r.current?14:11)+'" fill="'+col+'" stroke="#fff" stroke-width="2.5"/><text y="4" font-size="12" text-anchor="middle" fill="#fff" font-weight="800" font-family="Nunito Sans, sans-serif">'+(r.done?'✓':(i+1))+'</text></g>'});
 }
 if(o.truck){var tq=px(o.truck),tk=Math.min(1.1,Math.max(.5,vb[2]/MW*1.8));s+='<g transform="translate('+tq.x.toFixed(2)+' '+tq.y.toFixed(2)+') scale('+tk.toFixed(3)+')"><circle r="22" fill="rgba(37,99,235,.2)"/><circle r="14" fill="#1d4ed8" stroke="#fff" stroke-width="3"/><path d="M-7 -3 h8 v7 h-8 z M1 -1 h4 l2 3 v2 h-6 z" fill="#fff"/><circle cx="-4" cy="5" r="1.8" fill="#fff"/><circle cx="4" cy="5" r="1.8" fill="#fff"/></g>'}
 if(o.pin){var q=px(o.pin);s+='<g transform="translate('+q.x.toFixed(2)+' '+q.y.toFixed(2)+') scale('+ks.toFixed(3)+')"><path d="M0 0 l-11 -22 a12.5 12.5 0 1 1 22 0 z" fill="#b0412e" stroke="#fff" stroke-width="2"/><circle cx="0" cy="-27" r="4.5" fill="#fff"/></g>'}
 return s+'</svg>';
}
function fitBox(pts,ratio,noFarm){ratio=ratio||0.85;var P=pts.map(px);if(!noFarm)P.push(px(S.settings.farm));
 var x0=Math.min.apply(null,P.map(function(p){return p.x})),x1=Math.max.apply(null,P.map(function(p){return p.x})),y0=Math.min.apply(null,P.map(function(p){return p.y})),y1=Math.max.apply(null,P.map(function(p){return p.y}));
 var pad=28,w=Math.max(x1-x0+pad*2,140),h=Math.max(y1-y0+pad*2,140*ratio);if(h/w>ratio)w=h/ratio;else h=w*ratio;
 var cx=(x0+x1)/2,cy=(y0+y1)/2;return[Math.max(0,Math.min(MW-w,cx-w/2)),Math.max(0,Math.min(MH-h,cy-h/2)),Math.min(w,MW),Math.min(h,MH)]}
function zoomBox(p,span){var c=px(p),w=span,h=span*MH/MW*0.8;return[Math.max(0,Math.min(MW-w,c.x-w/2)),Math.max(0,Math.min(MH-h,c.y-h/2)),w,h]}

/* ---------- Rota ---------- */
function todayOrders(){return S.orders.filter(function(o){return o.abs===S.demo.abs&&o.status!=="iptal"})}
function posOf(o){var c=custOf(o);if(c&&c.lat&&!c.noPos)return {lat:+c.lat,lng:+c.lng,ok:!c.geoApprox};if(o.lat)return {lat:+o.lat,lng:+o.lng,ok:false};return null}
function bestOrder(list,start){var P=list.filter(function(o){return posOf(o)}),N=list.filter(function(o){return !posOf(o)}),cur=start,out=[],left=P.slice();
 while(left.length){left.sort(function(x,y){return dist(cur,posOf(x))-dist(cur,posOf(y))});var n=left.shift();out.push(n);cur=posOf(n)}
 function len(r){var t=0,c=start;r.forEach(function(o){var q=posOf(o);t+=dist(c,q);c=q});return t}
 var imp=true,guard=0;while(imp&&guard++<60){imp=false;for(var i=0;i<out.length-1;i++)for(var k=i+1;k<out.length;k++){var r2=out.slice(0,i).concat(out.slice(i,k+1).reverse(),out.slice(k+1));if(len(r2)+1e-6<len(out)){out=r2;imp=true}}}
 return out.concat(N)}
function getRoute(){
 var a=S.demo.abs,ids=todayOrders().map(function(o){return o.id});
 var r=S.routes[a];
 if(r){r=r.filter(function(id){return ids.indexOf(id)>=0});ids.forEach(function(id){if(r.indexOf(id)<0)r.push(id)});S.routes[a]=r;return r}
 S.routes[a]=bestOrder(todayOrders(),S.settings.farm).map(function(o){return o.id});return S.routes[a];
}
function reRoute(from){var a=S.demo.abs,r=getRoute().map(byId).filter(Boolean),done=r.filter(function(o){return o.status==="teslim"}),rest=r.filter(function(o){return o.status!=="teslim"});
 var last=done[done.length-1],st=from||(last&&posOf(last))||S.settings.farm;S.routes[a]=done.concat(bestOrder(rest,st)).map(function(o){return o.id})}
function moveStop(id,d){var r=getRoute(),i=r.indexOf(id),j=i+d;if(i<0||j<0||j>=r.length)return;var t=r[i];r[i]=r[j];r[j]=t}
function byId(id){return S.orders.filter(function(o){return o.id===id})[0]}
var RTC={key:"",ok:false,legs:{},paths:{},at:0,busy:false,err:"",st:""};
function rtcKeyOf(route){var f=S.settings.farm;if(!f||!f.lat)return "";var a=[];route.forEach(function(o){var q=posOf(o);if(q)a.push(o.id+":"+q.lat.toFixed(4)+","+q.lng.toFixed(4))});return a.length?S.demo.abs+"|"+f.lat.toFixed(4)+","+f.lng.toFixed(4)+"|"+a.join(";"):""}
function rtcLoad(key){try{var arr=JSON.parse(localStorage.getItem("rtc1")||"[]");for(var i=0;i<arr.length;i++)if(arr[i].key===key)return arr[i]}catch(e){}return null}
function rtcStore(e){try{var arr=JSON.parse(localStorage.getItem("rtc1")||"[]").filter(function(x){return x.key!==e.key&&Date.now()-x.at<864e5});arr.unshift(e);localStorage.setItem("rtc1",JSON.stringify(arr.slice(0,4)))}catch(x){}}
function rtcEnsure(route){if(!GM.ok||!window.google||!google.maps||!google.maps.importLibrary)return;var key=rtcKeyOf(route);if(!key)return;var cw=S.crew[S.demo.abs]||{},fresh=function(at){return !cw.started||Date.now()-at<30*60000};
 if(RTC.key===key&&(RTC.busy||RTC.err||(RTC.ok&&fresh(RTC.at))))return;
 var c=rtcLoad(key);if(c&&fresh(c.at)){RTC={key:key,ok:true,legs:c.legs,paths:c.paths,at:c.at,busy:false,err:""};return}
 RTC={key:key,ok:false,legs:{},paths:{},at:0,busy:true,err:""};var f=S.settings.farm,pts=[];route.forEach(function(o){var q=posOf(o);if(q)pts.push({id:o.id,q:q})});
 var legs={},paths={},chunks=[];for(var i=0;i<pts.length;i+=25)chunks.push(pts.slice(i,i+25));
 var LL=function(q){return {lat:q.lat,lng:q.lng}};
 google.maps.importLibrary("routes").then(function(lib){var svc=new lib.DirectionsService(),origin=LL(f),p=Promise.resolve();
  chunks.forEach(function(ch){p=p.then(function(){var dest=ch[ch.length-1].q,wps=ch.slice(0,-1).map(function(x){return {location:LL(x.q),stopover:true}});
   var req={origin:origin,destination:LL(dest),waypoints:wps,travelMode:"DRIVING",optimizeWaypoints:false,region:"TR",drivingOptions:{departureTime:new Date(Date.now()+60000),trafficModel:"BESTGUESS"}};
   return svc.route(req).catch(function(e){var mm=String((e&&e.message)||"")+" "+String((e&&e.code)||"");if(/DENIED|OVER_|QUERY_LIMIT/.test(mm))throw e;var r2={};for(var k in req)if(k!=="drivingOptions")r2[k]=req[k];return svc.route(r2)}).then(function(res){var r=res.routes[0];r.legs.forEach(function(lg,k){var id=ch[k]&&ch[k].id;if(!id)return;var d=lg.duration_in_traffic||lg.duration;legs[id]={min:Math.max(1,Math.round(d.value/60)),km:Math.round(lg.distance.value/100)/10};var pp=[];lg.steps.forEach(function(st){(st.path||[]).forEach(function(pt){pp.push([pt.lat(),pt.lng()])})});var stp=Math.max(1,Math.ceil(pp.length/140)),out=[];for(var z=0;z<pp.length;z+=stp)out.push([+pp[z][0].toFixed(5),+pp[z][1].toFixed(5)]);if(pp.length)out.push([+pp[pp.length-1][0].toFixed(5),+pp[pp.length-1][1].toFixed(5)]);paths[id]=out});origin=LL(dest)})})});
  return p}).then(function(){if(RTC.key!==key)return;RTC={key:key,ok:true,legs:legs,paths:paths,at:Date.now(),busy:false,err:""};rtcStore({key:key,legs:legs,paths:paths,at:RTC.at});softRender()}).catch(function(e){if(RTC.key!==key)return;var m=String((e&&e.message)||"")+" "+String((e&&e.code)||"")+" "+(e&&e.message?"":String(e));var st=(m.match(/(REQUEST_DENIED|ZERO_RESULTS|NOT_FOUND|MAX_WAYPOINTS_EXCEEDED|OVER_QUERY_LIMIT|OVER_DAILY_LIMIT|INVALID_REQUEST|UNKNOWN_ERROR|MAX_ROUTE_LENGTH_EXCEEDED)/)||[""])[0];RTC={key:key,ok:false,legs:{},paths:{},at:0,busy:false,err:/DENIED|not enabled|not authorized|ApiNotActivated|API.*(disabled|not)/i.test(m)?"denied":"fail",st:st};try{console.warn("rota",m)}catch(x){}softRender()})}
var STOPMIN=5; // her durakta teslim + bina içi + araca dönüş payı (dk)
function etas(){
 // kalan teslimatlar için tahmini varış (dk)
 var route=getRoute().map(byId).filter(Boolean),cw=S.crew[S.demo.abs]||{};
 var curPos=S.settings.farm,t=0,res={};
 var lastDone=null;route.forEach(function(o){if(o.status==="teslim")lastDone=o});
 if(lastDone)curPos=lastDone;
 var rk=RTC.ok&&RTC.key===rtcKeyOf(route)?RTC:null;
 route.forEach(function(o){if(o.status==="teslim")return;var lg=rk&&rk.legs[o.id];t+=(lg?lg.min:dist(curPos,o)/32*60);res[o.id]=Math.max(3,Math.round(t));t+=STOPMIN;curPos=o});
 return res;
}

/* ---------- Görünüm ---------- */
function track(ev){S.stats=S.stats||{};S.stats[ev]=(S.stats[ev]||0)+1}
/* Dağıtım ekranı: telefonda / uygulamada kim girerse girsin sade görünüm; yetkiler yine hesaba göre */
function isPhone(){try{return navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<=600}catch(e){return false}}
function isApp(){try{return matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}catch(e){return false}}
function crewUI(){if(PUBLIC||PREVIEW)return;var on=CREWPAGE,B=document.body;B.classList.toggle("crewonly",on);if(!on)B.classList.remove("accopen");deskFix()}
/* Telefon "masaüstü sitesi" modunda açtıysa sayfa 980 px sanılır ve yazılar küçülür: telefon ölçüsüne geri büyüt, nedenini söyle */
function deskFix(){try{var R=document.documentElement,on=document.body.classList.contains("crewonly")&&isPhone(),ref=innerWidth>innerHeight?Math.max(screen.width,screen.height):Math.min(screen.width,screen.height),z=on?innerWidth/ref:1,bad=z>1.3&&z<4;R.style.zoom=bad?z.toFixed(3):"";var n=document.getElementById("desk-note"),hidd=false;try{if(bad)hidd=localStorage.getItem("ak-desk-x")==="1";else if(on)localStorage.removeItem("ak-desk-x")}catch(e){}if(bad&&!n&&!hidd){n=document.createElement("div");n.id="desk-note";n.innerHTML="<b>Telefonda \"Masaüstü sitesi\" açık.</b> Yazılar bu yüzden küçülüyor. Kapatmak için: "+(isApp()?"Chrome'u açın → ⋮ → Ayarlar → Site ayarları → \"Masaüstü sitesi\" → kapatın, sonra uygulamayı yeniden açın.":"Chrome → ⋮ menü → \"Masaüstü sitesi\" işaretini kaldırın.");var xb=document.createElement("button");xb.type="button";xb.textContent="✕";xb.setAttribute("aria-label","Uyarıyı kapat");xb.onclick=function(){try{localStorage.setItem("ak-desk-x","1")}catch(e){}n.remove()};n.insertBefore(xb,n.firstChild);var a=document.getElementById("app");a.parentNode.insertBefore(n,a)}else if(!bad&&n)n.remove()}catch(e){}}
window.addEventListener("resize",function(){clearTimeout(deskFix.t);deskFix.t=setTimeout(deskFix,200)});
function setView(v){if(v==="musteri"&&view!=="musteri"){track("visit");S.cartTracked=false}view=v;document.querySelectorAll(".views a").forEach(function(a){a.setAttribute("aria-current",a.dataset.view===v?"page":"false")});crewUI();render();window.scrollTo(0,0)}
var rendering=false;
var TABANIM=0;
var COMPOSING=false,RPEND=false;
document.addEventListener("compositionstart",function(){COMPOSING=true},true);
document.addEventListener("compositionend",function(){COMPOSING=false;if(RPEND){RPEND=false;setTimeout(function(){render()},0)}},true);
var DENS={};try{DENS=JSON.parse(localStorage.getItem("dens2")||"{}")}catch(e){}
function setRowH(tr,h){tr.dataset.h="1";tr.style.setProperty("--rh",h+"px");tr.style.height=h+"px"}
function clearRowH(tr){delete tr.dataset.h;tr.style.removeProperty("--rh");tr.style.height=""}
function densSave(){try{localStorage.setItem("dens2",JSON.stringify(DENS))}catch(x){}}
function colKey(th,i){return (th.textContent||"").trim()||("#"+i)}
function freezeCols(tb,k){var ths=[].slice.call(tb.querySelectorAll("thead tr:first-child th")),d=DENS[k]=DENS[k]||{},sv=d.c||{},ws=ths.map(function(th,i){var key=colKey(th,i);return sv[key]||Math.round(th.getBoundingClientRect().width)}),tot=0;d.c={};
 ths.forEach(function(th,i){var w=Math.max(34,ws[i]);d.c[colKey(th,i)]=w;th.style.width=th.style.minWidth=th.style.maxWidth=w+"px";tot+=w});tb.style.tableLayout="fixed";tb.style.width=tot+"px";tb.dataset.fz="1"}
function unfreezeCols(tb){tb.style.tableLayout="";tb.style.width="";delete tb.dataset.fz;tb.querySelectorAll("thead tr:first-child th").forEach(function(th){th.style.width=th.style.minWidth=th.style.maxWidth=""})}
function sumCols(tb){var t=0;tb.querySelectorAll("thead tr:first-child th").forEach(function(th){t+=parseFloat(th.style.width)||th.getBoundingClientRect().width});tb.style.width=Math.round(t)+"px"}
function densApplyAll(tb,k){var d=DENS[k]||{},r=d.r||{};
 if(d.c&&Object.keys(d.c).length)freezeCols(tb,k);
 tb.querySelectorAll("tbody tr").forEach(function(tr){var f=tr.cells[0];if(!f)return;var h=r[(f.textContent||"").trim().slice(0,40)+"|"+(tr.cells[1]?(tr.cells[1].textContent||"").trim().slice(0,30):"")];if(h)setRowH(tr,h)})}
function densTools(){if(PUBLIC||view!=="yonetici")return;document.querySelectorAll(".denstool").forEach(function(e){e.remove()});
 document.querySelectorAll(".tw,.subtw").forEach(function(tw,i){if(tw.parentNode.closest(".tw,.subtw"))return;var tb=tw.querySelector("table.xl,table.t");if(!tb||tb.querySelectorAll("tbody tr").length<2)return;var k=adminTab+":"+i;
  var bar=document.createElement("div");bar.className="denstool";bar.dataset.k=k;
  bar.innerHTML='<button type="button" data-dk="reset">Sütun ve satır ayarlarını sıfırla</button>';bar.hidden=!(DENS[k]&&((DENS[k].c&&Object.keys(DENS[k].c).length)||(DENS[k].r&&Object.keys(DENS[k].r).length)));
  tw.parentNode.insertBefore(bar,tw);tw.dataset.dk=k;tb.classList.add("rzt");
  tb.querySelectorAll("thead tr:first-child th").forEach(function(th){if(th.querySelector(".rzc"))return;var h=document.createElement("span");h.className="rzc";th.appendChild(h)});
  tb.querySelectorAll("tbody tr").forEach(function(tr){var f=tr.cells[0];if(!f||f.querySelector(".rzr")||tr.cells.length<2)return;var h=document.createElement("span");h.className="rzr";f.appendChild(h)});
  densApplyAll(tb,k)})}
(function(){var drag=null;
 function keyOf(el){var tw=el.closest(".tw,.subtw");return tw&&tw.dataset.dk}
 document.addEventListener("pointerdown",function(e){var t=e.target;if(!t||!t.classList)return;
  if(t.classList.contains("rzc")){var th=t.parentNode,k=keyOf(th);if(!k)return;e.preventDefault();var idx=[].indexOf.call(th.parentNode.children,th);var tb0=th.closest("table");if(!tb0.dataset.fz)freezeCols(tb0,k);drag={t:"c",th:th,tb:tb0,k:k,key:colKey(th,idx),x:e.clientX,w:th.getBoundingClientRect().width};try{t.setPointerCapture(e.pointerId)}catch(x){}}
  else if(t.classList.contains("rzr")){var tr=t.closest("tr"),k2=keyOf(tr);if(!k2)return;e.preventDefault();drag={t:"r",tr:tr,k:k2,key:(tr.cells[0].textContent||"").trim().slice(0,40)+"|"+(tr.cells[1]?(tr.cells[1].textContent||"").trim().slice(0,30):""),y:e.clientY,h:tr.getBoundingClientRect().height};try{t.setPointerCapture(e.pointerId)}catch(x){}}});
 document.addEventListener("pointermove",function(e){if(!drag)return;e.preventDefault();
  if(drag.t==="c"){var w=Math.max(34,Math.round(drag.w+e.clientX-drag.x));drag.th.style.width=drag.th.style.minWidth=drag.th.style.maxWidth=w+"px";sumCols(drag.tb);drag.v=w}
  else{var h=Math.max(18,Math.round(drag.h+e.clientY-drag.y));setRowH(drag.tr,h);drag.v=h}},{passive:false});
 function end(){if(!drag)return;if(drag.v!=null){var d=DENS[drag.k]=DENS[drag.k]||{};if(drag.t==="c"){d.c=d.c||{};d.c[drag.key]=drag.v}else{d.r=d.r||{};d.r[drag.key]=drag.v}densSave();var bb=document.querySelector('.denstool[data-k="'+drag.k+'"]');if(bb)bb.hidden=false}drag=null}
 document.addEventListener("click",function(e){var t=e.target;if(t&&t.classList&&(t.classList.contains("rzc")||t.classList.contains("rzr"))){e.stopPropagation();e.preventDefault()}},true);
 document.addEventListener("pointerup",end);document.addEventListener("pointercancel",end);
 document.addEventListener("dblclick",function(e){var t=e.target;if(!t||!t.classList)return;
  if(t.classList.contains("rzc")){var th=t.parentNode,k=keyOf(th),d=DENS[k];if(d)delete d.c;unfreezeCols(th.closest("table"));densSave()}
  else if(t.classList.contains("rzr")){var tr=t.closest("tr"),k2=keyOf(tr),d2=DENS[k2];var key2=(tr.cells[0].textContent||"").trim().slice(0,40)+"|"+(tr.cells[1]?(tr.cells[1].textContent||"").trim().slice(0,30):"");if(d2&&d2.r)delete d2.r[key2];clearRowH(tr);densSave()}});
 document.addEventListener("click",function(e){var t=e.target;if(!t||!t.dataset||t.dataset.dk!=="reset")return;var k=t.closest(".denstool").dataset.k;delete DENS[k];densSave();t.closest(".denstool").hidden=true;var tw=t.closest(".denstool").nextElementSibling;if(tw){tw.querySelectorAll("table").forEach(unfreezeCols);tw.querySelectorAll("tr").forEach(clearRowH)}});
})();
/* Panel kendini yenilerken yarım yazılmış formlar kaybolmasın. Durumu S.draft'ta tutulan (data-*) alanlara dokunmaz. */
var FKEEP={},FSUB="",SOFTR=false,FCES=false;
function fkOwn(e){if(!e.id||/^ce-/.test(e.id)||Object.keys(e.dataset).length||/^(file|button|submit|password)$/.test(e.type||""))return false;return true}
function fkChanged(e){if(e.type==="checkbox"||e.type==="radio")return e.checked!==e.defaultChecked;if(e.tagName==="SELECT"){var d=0;for(var i=0;i<e.options.length;i++)if(e.options[i].defaultSelected)d=i;return e.selectedIndex!==d}return e.value!==e.defaultValue}
function fkGrab(){var out={};[].forEach.call(app.querySelectorAll("form[id]"),function(f){if(f.id===FSUB){delete FKEEP[f.id];return}var v={};[].forEach.call(f.querySelectorAll("input,select,textarea"),function(e){if(fkOwn(e)&&fkChanged(e))v[e.id]=e.type==="checkbox"||e.type==="radio"?!!e.checked:e.value});out[f.id]=v;if(f.id==="cust-add")FKEEP[f.id]=v});
 if(SOFTR){var w={};[].forEach.call(app.querySelectorAll("input[id],select[id],textarea[id]"),function(e){if(!e.closest("form")&&fkOwn(e)&&fkChanged(e))w[e.id]=e.type==="checkbox"||e.type==="radio"?!!e.checked:e.value});out["*"]=w}return out}
function fkPut(out){function put(root,v){Object.keys(v||{}).forEach(function(k){var e=document.getElementById(k);if(!e||!root.contains(e)||!fkOwn(e)||fkChanged(e))return;if(typeof v[k]==="boolean"){e.checked=v[k];return}if(e.tagName==="SELECT"&&![].some.call(e.options,function(o){return o.value===v[k]}))return;e.value=v[k]})}
 [].forEach.call(app.querySelectorAll("form[id]"),function(f){put(f,out[f.id]||FKEEP[f.id])});if(out["*"])put(app,out["*"]);
 var zw=document.getElementById("na-zwrap"),ms=document.getElementById("na-mah");if(zw&&ms){zw.style.display=ms.value==="__z"?"":"none";if((document.getElementById("na-link")||{}).value)naLinkInfo();naSync()}}
function render(){if(COMPOSING){RPEND=true;return}var fk=null;try{fk=fkGrab()}catch(e){}
 var ae=document.activeElement,ok=ae&&(ae.tagName==="INPUT"||ae.tagName==="TEXTAREA")&&!/^(checkbox|radio|range|file|button)$/.test(ae.type||"")&&(ae.id||(ae.dataset&&(ae.dataset.draft||ae.dataset.admsubq))),sel=null;
 if(ok){try{sel=[ae.selectionStart,ae.selectionEnd]}catch(e){}}
 var cev=null;try{var fm0=document.getElementById("ce-pos")&&document.getElementById("ce-pos").closest(".cmpf"),cid0=fm0&&fm0.getAttribute("data-cid");if(cid0){cev={id:cid0,v:{},a:ae&&ae.id&&/^ce-/.test(ae.id)?ae.id:"",s:sel};[].forEach.call(document.querySelectorAll('.cmpf [id^="ce-"]'),function(e){if((e.tagName==="INPUT"||e.tagName==="SELECT"||e.tagName==="TEXTAREA")&&e.id&&!(/^ce-s(q-|day)/.test(e.id)&&(FCES||!fkChanged(e))))cev.v[e.id]=e.value})}}catch(e){}
 renderCore();try{if(fk)fkPut(fk)}catch(e){}try{densTools()}catch(e){}
 try{if(cev&&S.draft.cedit===cev.id&&document.getElementById("ce-pos")&&document.getElementById("ce-pos").closest(".cmpf").getAttribute("data-cid")===cev.id){var ch=false;Object.keys(cev.v).forEach(function(k){var e=document.getElementById(k);if(e&&e.value!==cev.v[k]){e.value=cev.v[k];ch=true;if(k==="ce-zone")ch="z"}});if(ch==="z"||document.getElementById("ce-zone")&&ch)try{ceZoneRefresh()}catch(e){}}}catch(e){}
 if(ok&&!document.body.contains(ae)){var q=ae.id?document.getElementById(ae.id):(ae.dataset.draft?document.querySelector('[data-draft="'+ae.dataset.draft+'"]'):document.querySelector('[data-admsubq="'+ae.dataset.admsubq+'"][data-p="'+ae.dataset.p+'"]'));
  if(q&&q!==ae&&q.tagName===ae.tagName&&q.value===ae.value&&q.parentNode){q.parentNode.replaceChild(ae,q);try{ae.focus({preventScroll:true});if(sel&&sel[0]!=null)ae.setSelectionRange(sel[0],sel[1])}catch(e){}}}}
function renderCore(){try{mwRefresh()}catch(e){}
 if(rendering){setTimeout(render,0);return}
 try{var pr0=pRatio(),pq=pr0.split("/");document.documentElement.style.setProperty("--pratio",pr0);document.documentElement.style.setProperty("--pratio-n",(+pq[0]/+pq[1]).toFixed(4))}catch(e){}
 rendering=true;try{renderNow()}finally{rendering=false}
 if(TABANIM){TABANIM=0;try{var pgn=app.querySelector(".panel");if(pgn){pgn.classList.remove("pg-in");void pgn.offsetWidth;pgn.classList.add("pg-in")}}catch(e){}}
 try{if(view==="musteri"){cvApply();dzApply()}}catch(e){}try{mountMaps()}catch(e){}try{if(BETA)liveSync()}catch(e){}try{pvSync()}catch(e){}try{if(DZ.open)dzKick()}catch(e){}
}
function renderNow(){
 setTimeout(applyBg,0);
 genSubs(S.demo.abs);
 USE_DRAFT=(view==="yonetici");
 var tabsEl=app.querySelector('.panel>.tabs[role="tablist"]'),tabsX=tabsEl?tabsEl.scrollLeft:null;
 if(view==="yonetici"){app.innerHTML=pvHTML(renderAdmin);var tn=app.querySelector('.panel>.tabs[role="tablist"]');if(tn){if(tabsX!=null)tn.scrollLeft=tabsX;var sel=tn.querySelector('[aria-selected="true"]');if(sel){var l=sel.offsetLeft-tn.offsetLeft,r=l+sel.offsetWidth;if(l<tn.scrollLeft)tn.scrollLeft=l-8;else if(r>tn.scrollLeft+tn.clientWidth)tn.scrollLeft=r-tn.clientWidth+8}}}
 else if(view==="personel")app.innerHTML=pvHTML(renderCrew);
 else app.innerHTML=renderSite();
 try{pvFill()}catch(e){}
 save();
}

/* ===== MÜŞTERİ ===== */
function inkDark(c){var m=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(c||"");return !!m&&parseInt(m[1],16)*.3+parseInt(m[2],16)*.59+parseInt(m[3],16)*.11<128}
function themeVars(t){var b=THEMES[t.preset]||THEMES.altin;var acc=t.accent||b.accent,light=/^#f|^#e/i.test(b.bg);
 return "--s-bg:"+b.bg+";--s-surface:"+b.surface+";--s-fg:"+b.fg+";--s-muted:"+b.muted+";--s-accent:"+acc+";--s-accent-fg:"+b.accentFg+";--s-line:"+b.line+";--s-font:"+(FONTS[t.font]||FONTS["Yeseva One"]).replace(/"/g,"'")+
  ";--s-tint:"+(b.tint||(light?"rgba(0,0,0,.05)":"rgba(0,0,0,.2)"))+";--s-err:"+(b.err||(light?"#b3412d":"#ffab96"))+";--s-hfg:"+(b.hfg||b.fg)+";--s-hmuted:"+(b.hmuted||b.muted)+";--s-sub:"+(inkDark(t.cFg||b.fg)?"#ffffff":"var(--s-surface)")+";--s-shadow:"+(b.shadow||"none")+";--s-hacc:"+(b.hacc||acc)+";--s-band:"+(b.band||(light?"color-mix(in srgb,var(--s-fg) 4%,var(--s-bg))":"color-mix(in srgb,#000 18%,var(--s-bg))"))+(t.font==="Poppins"&&!t.fontBody?";--f-body:"+FONTS.Poppins.replace(/"/g,"'")+";--f-display:"+FONTS.Poppins.replace(/"/g,"'"):"")+themeExtra(t)}
var TCOL=[["accent","Vurgu rengi","Düğmeler, fiyat, seçili şeyler"],["cAccentFg","Vurgu üstündeki yazı","Dolu düğmelerin yazı rengi"],["cBg","Sayfa zemini",""],["cSurface","Kutu ve kart zemini","Ürün görseli zemini, açılır pencereler"],["cFg","Ana yazı rengi",""],["cMuted","Soluk yazı rengi","Açıklamalar, küçük yazılar"],["cBand","Ürünler bölümünün zemini",""],["cFoot","Alt bilginin zemini",""],["cFootFg","Alt bilginin yazı rengi",""],["cAnn","Duyuru şeridinin zemini",""],["cAnnFg","Duyuru şeridinin yazısı",""]];
function themeExtra(t){var o="",m={cBg:"--s-bg",cSurface:"--s-surface",cFg:"--s-fg",cMuted:"--s-muted",cAccentFg:"--s-accent-fg",cBand:"--s-band",cFoot:"--s-foot",cFootFg:"--s-footfg",cAnn:"--s-ann",cAnnFg:"--s-annfg"};
 Object.keys(m).forEach(function(k){if(t[k])o+=";"+m[k]+":"+t[k]});
 if(t.font){ensureFont(t.font);if(FONT_LIB[t.font])o+=";--s-font:"+fontStack(t.font).replace(/"/g,"'")+";--f-display:"+fontStack(t.font).replace(/"/g,"'")}
 if(t.fontBody){ensureFont(t.fontBody);o+=";--f-body:"+fontStack(t.fontBody).replace(/"/g,"'")}
 if(t.fontSize&&t.fontSize!==100)o+=";--s-fz:"+(t.fontSize/100);
 if(t.radius!=null&&t.radius!=="")o+=";--s-r:"+t.radius+"px";if(t.bradius!=null&&t.bradius!=="")o+=";--s-br:"+t.bradius+"px";
 if(t.btnStyle==="dolu")o+=";--s-cbg:var(--s-accent);--s-cfg:var(--s-accent-fg);--s-cbd:var(--s-accent)";else if(t.btnStyle==="koyu")o+=";--s-cbg:var(--s-fg);--s-cfg:var(--s-bg);--s-cbd:var(--s-fg)";
 if(t.logoH)o+=";--s-logoh:"+t.logoH+"px";
 function pcg(n){return "repeat("+Math.max(1,Math.min(8,+n))+",minmax(0,1fr))"}function par(v){return "calc(var(--pratio-n,1) / "+(Math.max(40,Math.min(200,+v))/100)+")"}
 if(+t.pcols>0)o+=";--s-pcg:"+pcg(t.pcols);if(+t.pcolsM>0)o+=";--s-pcgm:"+pcg(t.pcolsM);if(t.pih&&+t.pih!==100)o+=";--s-par:"+par(t.pih);if(t.pihM!=null)o+=";--s-parm:"+par(t.pihM||100);
 if(t.fontSizeM!=null)o+=";--s-fzm:"+(t.fontSizeM/100);if(t.radiusM!=null)o+=";--s-rm:"+t.radiusM+"px";if(t.bradiusM!=null)o+=";--s-brm:"+t.bradiusM+"px";if(t.logoHM!=null)o+=";--s-logohm:"+t.logoHM+"px";
 return o}
function bgImg(t){var b=THEMES[t.preset]||THEMES.altin;return U(t.heroImg)||(b.art?artURL():"")}
function imgPos(t,m){var b=THEMES[t.preset]||THEMES.altin;function g(k,d){var v=m&&t[k+"M"]!=null?t[k+"M"]:t[k];return v==null?d:v}return{x:g("posX",50),y:g("posY",(b.art&&!t.heroImg)?70:(!t.heroImg&&!t.hbImg&&!b.art?74:50)),z:g("zoom",100)}}
function imgCss(t){var p=imgPos(t),c='background-position:'+p.x+'% '+p.y+'%;transform:scale('+(p.z/100)+');transform-origin:'+p.x+'% '+p.y+'%';if(t.posXM!=null||t.posYM!=null||t.zoomM!=null){var q=imgPos(t,true);c+=';--bpm:'+q.x+'% '+q.y+'%;--tfm:scale('+(q.z/100)+');--tom:'+q.x+'% '+q.y+'%'}return c}
function heroStyle(t){var b=THEMES[t.preset]||THEMES.altin;return 'background:'+(bgImg(t)?b.bg:b.hero)}
function heroImgDiv(t){var im=bgImg(t);return im?'<div class="hero-img" aria-hidden="true" style="background-image:url('+im+');'+imgCss(t)+'"></div>':''}
function ovGrad(t,ov){var b=THEMES[t.preset]||THEMES.altin,o=(ov==null?45:ov)/100;return 'linear-gradient(180deg,rgba(18,12,7,'+Math.min(.9,o+.1).toFixed(2)+') 0%,rgba(18,12,7,'+(o*.55).toFixed(2)+') 45%,rgba(18,12,7,'+(o*.35).toFixed(2)+') 70%,'+b.bg+' 100%)'}
function heroOverlay(t){if(!bgImg(t))return 'background:transparent';return 'background:'+ovGrad(t,t.overlay)+(t.overlayM!=null?';--ovm:'+ovGrad(t,t.overlayM):'')}
function pageArt(t){var b=THEMES[t.preset]||THEMES.altin,im=bgImg(t);if(!im)return "";var o=t.pageDim==null?88:t.pageDim;return '<div class="site-art" aria-hidden="true" style="background-image:url('+im+');background-position:'+imgPos(t).x+'% '+imgPos(t).y+'%"></div><div class="site-art-ov" aria-hidden="true" style="background:'+b.bg+';opacity:'+(o/100)+'"></div>'}
var HERO_DEF=["c_eyebrow","c_title1","c_title2","c_sub","c_perk1","c_perk2","c_cta","c_account"];
var FONT_OPTS={"Bricolage Grotesque":'"Bricolage Grotesque", system-ui, sans-serif',"Yeseva One":'"Yeseva One", Georgia, serif',"Playfair Display":'"Playfair Display", Georgia, serif',"Lora":'"Lora", Georgia, serif',"Rubik":'"Rubik", system-ui, sans-serif',"Montserrat":'"Montserrat", system-ui, sans-serif',"Nunito Sans":'"Nunito Sans", system-ui, sans-serif',"Pacifico":'"Pacifico", cursive'};
function heroOrder(){var L=TX().layout,o=((L&&L.hero)||HERO_DEF).slice();o=o.filter(function(k){return HERO_DEF.indexOf(k)>=0});HERO_DEF.forEach(function(k){if(o.indexOf(k)<0)o.push(k)});return o}
function tsOf(k){var st=TX().tstyle;return (st&&st[k])||{}}
function tsAttr(k,isFlex){var st=tsOf(k),css=[],cls="";
 if(st.font&&FONT_OPTS[st.font]){css.push("--tf:"+FONT_OPTS[st.font].replace(/"/g,"'"));cls+=" hasfont"}
 if(st.size&&st.size!==100)css.push("--fs:"+(st.size/100));
 if(st.w){css.push("--tw:"+st.w);cls+=" hasw"}
 if(st.it)cls+=" hasi";
 if(st.up)cls+=" hasu";
 if(st.col){css.push("--tc:"+st.col);cls+=" hasc"}
 if(st.op&&st.op<100)css.push("opacity:"+(st.op/100));
 if(st.sh)cls+=" sh"+st.sh;
 if(st.bx)cls+=" bx"+st.bx;
 var al=st.align||"";if(al){css.push("text-align:"+(al==="c"?"center":al==="r"?"right":"left"));if(isFlex)css.push("align-items:"+(al==="c"?"center":al==="r"?"flex-end":"flex-start"))}
 if(st.dx||st.dy)css.push("transform:translate("+(st.dx||0)+"px,"+(st.dy||0)+"px)");
 if(st.sizeM!=null){css.push("--fsm:"+(st.sizeM/100));cls+=" hasfsm"}
 if(st.dxM!=null||st.dyM!=null){css.push("--txm:"+(st.dxM==null?st.dx||0:st.dxM)+"px;--tym:"+(st.dyM==null?st.dy||0:st.dyM)+"px");cls+=" hastm"}
 return {cls:cls,style:css.join(";")}}
function DVM(){try{if(DZ&&DZ.open)return DZ.dev==="tel"}catch(e){}return !PV.pc}
function dset(o,k,v,d){if(DVM())o[k+"M"]=v;else{if(o[k+"M"]==null)o[k+"M"]=o[k]==null?d:o[k];o[k]=v}}
function dget(o,k,d){var v=DVM()&&o[k+"M"]!=null?o[k+"M"]:o[k];return v==null?d:v}
var DEVTK=["overlay","hbVis","fontSize","radius","bradius","logoH","zoom","posX","posY","bgDim","bgBlur","bgX","bgY","bgZoom","pih","pcols"];
function devSetTheme(t,k,v){var pd=imgPos(t),d={overlay:45,hbVis:32,fontSize:100,radius:0,bradius:0,logoH:44,zoom:pd.z,posX:pd.x,posY:pd.y,bgDim:82,bgBlur:0,bgX:50,bgY:50,bgZoom:100,pih:100,pcols:0}[k];dset(t,k,v,d)}
/* ===== Serbest tuval veri şeması (canvasVersion 2) =====
   Adım 1: yalnızca veri. Hiçbir ekran bu veriyi henüz çizmiyor; S.theme.draft.canvas / S.theme.pub.canvas
   yoksa ya da bozuksa site eski themeVars()/themeExtra()/t.free değerleriyle aynen çalışır.
   Masaüstü (1280) ve mobil (390) konumları ASLA ortak formüle bağlanmaz: her öğede ayrı layouts.desktop / layouts.mobile. */
var CV={VER:2,REF:{desktop:1280,mobile:390},TYPES:["logo","text","image","shape","button","block"],MAXL:200,
 num:function(v,d,mn,mx){v=typeof v==="string"&&v!==""?+v:v;if(typeof v!=="number"||!isFinite(v))return d;return Math.min(mx,Math.max(mn,v))},
 str:function(v,n){return typeof v==="string"?v.slice(0,n):""},
 /* tek ekran (desktop|mobile) için konum/boyut/görünüm; her çağrı yeni nesne döner, hiçbir ekranla paylaşılmaz */
 layout:function(o,dev){o=o&&typeof o==="object"?o:{};var N=CV.num,mob=dev==="mobile";
  return{x:N(o.x,0,-5000,5000),y:N(o.y,0,-5000,20000),w:N(o.w,mob?160:240,1,5000),h:N(o.h,mob?48:64,1,5000),rot:N(o.rot,0,-360,360),z:N(o.z,1,0,9999),
   fontSize:N(o.fontSize,mob?16:20,4,300),align:/^(left|center|right)$/.test(o.align)?o.align:"left",visible:o.visible===false?false:true,locked:o.locked===true}},
 style:function(s){s=s&&typeof s==="object"?s:{};var N=CV.num,S_=CV.str;
  return{font:S_(s.font,60),lh:N(s.lh,1.3,.5,4),ls:N(s.ls,0,-10,60),color:S_(s.color,40),bg:S_(s.bg,60),shadow:S_(s.shadow,120),radius:N(s.radius,0,0,999),opacity:N(s.opacity,100,0,100),lockRatio:s.lockRatio===true,fit:/^(cover|contain|fill)$/.test(s.fit)?s.fit:"cover",fw:N(s.fw,400,100,900),it:s.it===true,ul:s.ul===true,bw:N(s.bw,0,0,40),bc:S_(s.bc,40)}},
 content:function(c){c=c&&typeof c==="object"?c:{};var S_=CV.str;
  return{text:S_(c.text,2000),href:S_(c.href,400),ref:S_(c.ref,80),shape:/^(rect|round|pill|circle)$/.test(c.shape)?c.shape:"rect",legacy:S_(c.legacy,40)}},
 /* tek öğe: bozuksa null döner */
 layer:function(l){if(!l||typeof l!=="object")return null;var id=CV.str(l.id,40).replace(/[^\w-]/g,"");if(!id||CV.TYPES.indexOf(l.type)<0)return null;var L=l.layouts&&typeof l.layouts==="object"?l.layouts:{};
  return{id:id,type:l.type,name:CV.str(l.name,60),content:CV.content(l.content),style:CV.style(l.style),layouts:{desktop:CV.layout(L.desktop,"desktop"),mobile:CV.layout(L.mobile,"mobile")}}},
 empty:function(){return{canvasVersion:CV.VER,ref:{desktop:CV.REF.desktop,mobile:CV.REF.mobile},grid:{on:false,size:8},snap:true,layers:[]}},
 /* tüm tuval: asla hata fırlatmaz. {canvas,issues} döner; issues boş değilse bir şeyler düzeltilmiş/atılmış demektir */
 validate:function(c){var issues=[],out=CV.empty();try{
   if(!c||typeof c!=="object"||c.canvasVersion!==CV.VER){return{canvas:out,issues:["Tuval sürümü tanınmadı; boş tuval kullanıldı."]}}
   out.grid={on:!!(c.grid&&c.grid.on),size:CV.num(c.grid&&c.grid.size,8,2,200)};out.snap=c.snap!==false;
   var seen={},arr=Array.isArray(c.layers)?c.layers:[];if(!Array.isArray(c.layers))issues.push("Katman listesi bozuktu.");
   arr.slice(0,CV.MAXL).forEach(function(l,i){var v=null;try{v=CV.layer(l)}catch(e){}
    if(!v){issues.push((i+1)+". katman atıldı.");return}if(v.type==="text"&&v.content&&/^c_(eyebrow|title1|title2|sub)$/.test(v.content.legacy||"")){issues.push((i+1)+". katman (eski yerleşimden çevrilmiş yazı) atıldı.");return}if(seen[v.id]){issues.push((i+1)+". katman kimliği tekrar ediyordu; atıldı.");return}seen[v.id]=1;out.layers.push(v)});
   if(arr.length>CV.MAXL)issues.push("En fazla "+CV.MAXL+" katman tutulur.")
  }catch(e){return{canvas:CV.empty(),issues:["Tuval okunamadı; boş tuval kullanıldı."]}}return{canvas:out,issues:issues}},
 /* sitenin kullanacağı güvenli okuma: canvas yoksa/bozuksa null → çağıran eski görünüme düşer */
 get:function(t){try{if(!t||!t.canvas||t.canvas.canvasVersion!==CV.VER)return null;return CV.validate(t.canvas).canvas}catch(e){return null}},
 /* yazma yalnızca taslağa yapılır; çağıran S.theme.draft'ı (edT()) verir. Doğrulanmış kopya saklanır. */
 set:function(t,c){var r=CV.validate(c);t.canvas=r.canvas;return r},
 /* yeni öğe: masaüstü ve mobil birbirinden bağımsız iki nesne */
 make:function(type,o){o=o||{};var d=CV.layout(o.desktop,"desktop"),m=CV.layout(o.mobile||o.desktop,"mobile");
  return CV.layer({id:o.id||("l"+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36)),type:type,name:o.name||type,content:o.content,style:o.style,layouts:{desktop:d,mobile:m}})},
 /* mevcut sabit logoyu serbest katman olarak aynı boyutta temsil eder; boyutlar tema ayarından (logoH / logoHM) okunur */
 logoLayer:function(t){t=t||{};var hd=CV.num(t.logoH,44,10,400),hm=CV.num(t.logoHM!=null?t.logoHM:t.logoH,44,10,400);
  return CV.make("logo",{id:"logo",name:"Logo",content:{legacy:"site-logo"},style:{lockRatio:true},desktop:{x:24,y:12,w:hd*3,h:hd,z:10},mobile:{x:12,y:8,w:hm*3,h:hm,z:10}})}
};
window.__cv=CV;
function isMob(){return window.innerWidth<=700}
function devBar(){return '<div class="row" style="align-items:center;gap:8px"><b style="font-size:calc(14px*var(--s-fz,1))">Şu an ayarladığınız ekran:</b><div class="seg" role="group"><button type="button" data-act="dev-set" data-v="tel" aria-pressed="'+DVM()+'" class="'+(DVM()?'on':'')+'">📱 Telefon</button><button type="button" data-act="dev-set" data-v="pc" aria-pressed="'+!DVM()+'" class="'+(!DVM()?'on':'')+'">🖥 Bilgisayar</button></div></div><span class="note">Boyut ve yer ayarları telefon ve bilgisayar için ayrı tutulur. Birinde yaptığınız değişiklik diğerini etkilemez.</span>'}
function heroItem(k){
 switch(k){
  case "c_eyebrow":return '<div class="h-eyebrow">'+T(k)+'</div>';
  case "c_title1":case "c_title2":return '<div class="h-title">'+T(k)+'</div>';
  case "c_sub":return '<p class="h-sub">'+T(k)+'</p>';
  case "c_perk1":return '<span class="perk">'+T(k)+'</span>';
  case "c_perk2":return '<span class="perk">'+T(k,{saat:S.settings.cutoff},true)+'</span>';
  case "c_cta":return '<button class="cta" data-act="start-order">'+T(k)+' <span class="cta-arrow" aria-hidden="true">↓</span></button>';
  case "c_account":return '<button class="btn ghost small h-acc" data-act="account">'+T(k)+'</button>';
 }return ""}
function heroBadge(edit){
 var st=tsOf("c_badge"),show=st.show||"pc";if(show==="off"&&!edit)return "";
 var ring=Traw("c_badge_ring").trim(),l1=Traw("c_badge1").trim(),l2=Traw("c_badge2").trim();
 var ff=(st.font&&FONT_OPTS[st.font]?FONT_OPTS[st.font]:'"Nunito Sans", sans-serif').replace(/"/g,"'"),fw=st.w||800,fi=st.it?"italic":"normal";
 var rc=st.rc||"currentColor",fc=st.fc||"",tc=st.tc||"#ffffff",lineOn=st.line!=="0";
 var seg=ring?ring+" · ":"",n=seg?Math.max(1,Math.round(462/(seg.length*10.5))):0,rt=seg?Array(n+1).join(seg):"";
 var cr=st.cr||52;
 var svg='<svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="hbp'+(edit?'e':'')+'" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"/></defs>'+
  (lineOn?'<circle cx="100" cy="100" r="96" fill="none" stroke="'+esc(rc)+'" stroke-opacity=".3"/>':'')+
  '<circle cx="100" cy="100" r="'+cr+'" '+(fc?'fill="'+esc(fc)+'"':'style="fill:var(--s-accent)"')+'/>'+
  (rt?'<text font-size="15" font-weight="'+fw+'" font-style="'+fi+'" fill="'+esc(rc)+'" style="font-family:'+ff+'"><textPath href="#hbp'+(edit?'e':'')+'" textLength="462" lengthAdjust="spacing">'+esc(rt)+'</textPath></text>':'')+
  (l1&&l2?'<text x="100" y="96" text-anchor="middle" font-size="15" font-weight="'+fw+'" font-style="'+fi+'" fill="'+esc(tc)+'" style="font-family:'+ff+'">'+esc(l1)+'</text><text x="100" y="116" text-anchor="middle" font-size="15" font-weight="'+fw+'" font-style="'+fi+'" fill="'+esc(tc)+'" style="font-family:'+ff+'">'+esc(l2)+'</text>':
   (l1||l2?'<text x="100" y="106" text-anchor="middle" font-size="16" font-weight="'+fw+'" font-style="'+fi+'" fill="'+esc(tc)+'" style="font-family:'+ff+'">'+esc(l1||l2)+'</text>':''))+'</svg>';
 var css=["--bs:"+(st.bsize||210)+"px"];if(st.op&&st.op<100)css.push("opacity:"+(st.op/100));if(st.dx||st.dy)css.push("transform:translate("+(st.dx||0)+"px,"+(st.dy||0)+"px)");
 return '<div class="hbadge-wrap hb-'+show+(edit&&S.draft.selTk==="c_badge"?' selected':'')+'"'+(edit?' data-tdrag="c_badge" data-tk="c_badge" title="Dokunun: düzenleyin · Sürükleyin: taşıyın"':'')+' style="'+css.join(";")+'">'+svg+'</div>';
}
function hbActive(t){return !bgImg(t)&&!t.hbOff}
function heroBgPhoto(t){if(!hbActive(t))return null;var own=U(t.hbImg),u=own||artURL();if(!u)return null;var b=THEMES[t.preset]||THEMES.altin,p=imgPos(t),vis=t.hbVis==null?32:t.hbVis;
 return {img:'<div class="hero-img'+(own||t.posY!=null||t.posYM!=null?'':' hart')+'" aria-hidden="true" style="background-image:url('+u+');'+imgCss(t)+'"></div>',ov:'background:'+b.hero+';opacity:'+((100-vis)/100).toFixed(2)+(t.hbVisM!=null?';--opm:'+((100-t.hbVisM)/100).toFixed(2):'')}}
function hbEditor(t,rng){if(bgImg(t))return '';var p=imgPos(t,DVM()),vis=dget(t,"hbVis",32),h='<div style="display:grid;gap:10px;border:1.5px solid var(--line);border-radius:12px;padding:12px"><b>Yeşil bölümdeki fotoğraf</b><span class="note">'+(t.hbOff?'Fotoğraf gizli, yeşil bölüm düz renk görünüyor.':'Şu an '+(t.hbImg?'yüklediğiniz fotoğraf':'çayırdaki inekler ve buzağı görseli')+' kullanılıyor.')+'</span><div class="row"><label class="btn ghost small">'+(t.hbImg?'Fotoğrafı değiştir':'Kendi fotoğrafımı yükle')+'<input type="file" accept="image/*" data-look="hbImg" hidden></label>'+(t.hbImg?'<button class="btn ghost small" data-act="hb-rm">Çayır görseline dön</button>':'')+'<button class="btn ghost small" data-act="hb-toggle">'+(t.hbOff?'Fotoğrafı göster':'Fotoğrafı gizle')+'</button></div>';
 if(t.hbOff)return h+'</div>';
 return h+rng("hbVis","Fotoğrafın görünürlüğü (saydamlık)",5,85,1,vis,"%","Yüksek değer: fotoğraf daha belirgin, yazılar biraz daha zor okunur.")+rng("zoom","Yakınlaştırma",100,300,5,p.z,"%","")+rng("posX","Sola / sağa",0,100,1,p.x,"%","")+rng("posY","Yukarı / aşağı",0,100,1,p.y,"%","")+'<div class="row"><button class="btn ghost small" data-act="hb-reset">Ayarları sıfırla</button></div></div>'}
function heroHTML(t,edit,extra){
 var items=heroOrder().map(function(k){var a=tsAttr(k,true);var hv=cvLegacyHide(t)[k];return '<div class="hitem'+a.cls+(edit&&S.draft.selTk===k?' selected':'')+'" data-tk="'+k+'"'+(hv?' data-cvhide="'+hv+'"':'')+(edit?' data-tdrag="'+k+'" title="Dokunun: düzenleyin · Sürükleyin: taşıyın"':'')+' style="'+a.style+'">'+heroItem(k)+'</div>'}).join("");
 var hb=heroBgPhoto(t);
 return '<header class="hero compact'+(bgImg(t)?' has-img':'')+(edit?' hero-edit':'')+'"'+(extra||'')+' style="'+heroStyle(t)+'">'+(hb?hb.img:heroImgDiv(t))+'<div class="hero-ov" style="'+(hb?hb.ov:heroOverlay(t))+'"></div><div class="hero-in wrap s-wide">'+items+heroBadge(edit)+'</div></header>';
}
function hAttr(k){var a=tsAttr(k,false);return ' class="tk'+a.cls+'" data-tk="'+k+'" style="'+a.style+'"'}
function siteShell(t,inner){return '<div class="site" style="'+themeVars(t)+'">'+inner+'</div>'}
function bgCfg(t,m){var im=U(t.bgImg)||bgImg(t);function g(k,d){var v=m&&t[k+"M"]!=null?t[k+"M"]:t[k];return v==null?d:v}return{im:im,on:t.bgOn!==false&&!!im,site:t.bgSite!==false,admin:t.bgAdmin!==false,crew:t.bgCrew!==false,dim:g("bgDim",82),blur:g("bgBlur",0)||0,x:g("bgX",50),y:g("bgY",50),z:g("bgZoom",100)||100}}
var _mob=isMob();window.addEventListener('resize',function(){var m=isMob();if(m!==_mob){_mob=m;try{applyBg()}catch(e){}}});
function applyBg(){var fx=document.getElementById("bgfix");if(!fx)return;
 var t=view==="yonetici"?(S.theme.draft||S.theme.pub):S.theme.pub,c=bgCfg(t,isMob()),want=c.on&&(view==="yonetici"?c.admin:view==="personel"?c.crew:c.site);
 fx.hidden=!want;document.body.classList.toggle("has-bg",want);document.body.dataset.view=view;if(!want)return;
 var im=document.getElementById("bgimg"),ov=document.getElementById("bgov"),b=THEMES[t.preset]||THEMES.altin;
 if(im.dataset.src!==String(c.im.length)+c.im.slice(-40)){im.style.backgroundImage="url("+c.im+")";im.dataset.src=String(c.im.length)+c.im.slice(-40)}
 im.style.backgroundPosition=c.x+"% "+c.y+"%";im.style.transform="scale("+(c.z/100)+")";im.style.transformOrigin=c.x+"% "+c.y+"%";im.style.filter=c.blur?"blur("+c.blur+"px)":"none";
 ov.style.background=view==="musteri"?b.bg:"var(--bg)";ov.style.opacity=c.dim/100;
}
function topCartInner(){var n=cartCount();return '<span class="tbc-ic"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>'+(n?'<i class="num">'+n+'</i>':'')+'</span><span class="tbc-t">'+(n?tl(cartCalc().total):T("c_cart"))+'</span>'}
function loggedIn(){return !!(S.acct&&S.acct.phone)}
function topBar(){var cart='<button class="tb-cart" id="tb-cart" data-act="cart-open" aria-label="Sepetimi aç">'+topCartInner()+'</button>';
 var acc=(PUBLIC&&!loggedIn())?'<button class="tb-acc tb-login" data-act="login-open" aria-label="Giriş yap"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg><span>Giriş yap</span></button>':'<button class="tb-acc" data-act="account" aria-label="Hesabım"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg><span>Hesabım</span></button>';
 var t0=S.theme.pub||{},sec=t0.secs||{};
 var nav=custScreen==="shop"?'<nav class="tb-nav" aria-label="Sayfa bölümleri"><button data-act="goto" data-id="urunler">'+T("c_nav1")+'</button><button data-act="goto" data-id="teslimat">'+T("c_nav2")+'</button>'+(sec.faq===false?'':'<button data-act="goto" data-id="sss">'+T("c_nav3")+'</button>')+'<button data-act="goto" data-id="iletisim">'+T("c_nav4")+'</button></nav>':'<span class="tb-nav"></span>';
 var lg=(t0.free||[]).some(function(f){return f.logo})?"":U(t0.logo),cvh=cvTopHide(t0),lm=t0.logoMode||"ikisi",brand=(lg&&lm!=="yazi"?'<img class="tb-logo" alt="'+esc(TBr(1))+'" src="'+lg+'"'+(cvh?' data-cvhide="'+cvh+'"':'')+'>':'')+((!lg||lm!=="logo")&&!t0.hideBrand?'<span class="tb-names"><span class="tb-n1">'+TB(1)+'</span><span class="tb-n2">'+TB(2)+'</span></span>':'');
 return (sec.ann===false?'':'<div class="annbar" data-ed="duyuru"><span>'+T("c_ann1",{saat:S.settings.cutoff},true)+'</span><span class="ann-sep" aria-hidden="true">✦</span><span>'+T("c_ann2",{saat:S.settings.cutoff},true)+'</span></div>')+
  '<div class="topbar" data-ed="serit"><div class="wrap s-wide tb-in tb-v3"><button class="tb-brand" data-act="back-shop" data-ed="logo" aria-label="Ana sayfa">'+brand+'</button>'+nav+'<div class="tb-r">'+acc+cart+'</div></div></div>'}
var SEC_ALL=[["trust","Güven şeridi (4 madde)"],["products","Ürünler"],["how","Nasıl çalışır"],["sub","Abonelik bandı"],["info","Yorumlar ve teslimat günleri"],["faq","Sık sorulan sorular"]];
function secOrder(t){var o=(t.secOrder||[]).filter(function(k){return SEC_ALL.some(function(q){return q[0]===k})});SEC_ALL.forEach(function(q){if(o.indexOf(q[0])<0)o.push(q[0])});return o}
function renderSite(){
 var t=S.theme.pub;
 if(custScreen==="account")return siteShell(t,topBar()+(PUBLIC?renderPubAccount():renderAccount()));
 if(custScreen==="login")return siteShell(t,topBar()+renderLogin());
 if(custScreen==="sms")return siteShell(t,topBar()+renderSms());
 if(custScreen==="teyit")return siteShell(t,topBar()+renderTeyit());
 if(custScreen==="checkout")return siteShell(t,renderCheckout());
 var c=S.contact;
 var sec=t.secs||{},P={},ord=secOrder(t);
 var h=topBar()+'<div data-ed="ust">'+heroHTML(t,false)+'</div>';
 P.trust='<div class="trustband" data-ed="guven"><ul class="trust wrap s-wide" aria-label="Neden biz">'+[["sun","c_t1"],["drop","c_t2"],["leaf","c_t3"],["truck","c_t4"]].map(function(q){return '<li><span class="ti">'+ico(q[0])+'</span><span><b>'+T(q[1])+'</b><span>'+T(q[1]+"s")+'</span></span></li>'}).join("")+'</ul></div>';
 P.products='<div class="prodband" data-ed="urunalani"><div class="wrap s-wide"><section class="sec" aria-labelledby="urunler"><div class="sechead ctr" data-ed="urunler"><h2 id="urunler"'+hAttr("c_products")+'>'+T("c_products")+'</h2><span class="muted">'+T("c_prodsub")+'</span></div><div id="c-products" class="pgrid">'+productCards()+'</div></section></div></div>';
 P.how='<div class="wrap s-wide" data-ed="nasil"><section class="sec" aria-labelledby="nasil"><h2 class="ctr-h" id="nasil"'+hAttr("c_how")+'>'+T("c_how")+'</h2><ol class="how">'+[["c_how1","c_how1s"],["c_how2","c_how2s"],["c_how3","c_how3s"]].map(function(q,i){return '<li><span class="hn num">'+(i+1)+'</span><b>'+T(q[0])+'</b><span class="muted">'+T(q[1],{saat:S.settings.cutoff},true)+'</span></li>'}).join("")+'</ol></section></div>';
 var sbi=bgImg(t);P.sub='<div class="wrap s-wide"><section class="subband'+(sbi?' has-img':'')+'" data-ed="abone"'+(sbi?' style="background-image:linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,.55)),url('+sbi+')"':'')+'><div><h2'+hAttr("c_subhead")+'>'+T("c_subhead")+'</h2><p'+hAttr("c_subtext")+'>'+T("c_subtext")+'</p></div><button class="btn" data-act="start-sub">'+T("c_subcta")+'</button></section></div>';
 P.info='<div class="wrap s-wide" id="teslimat" data-ed="bilgi"><div class="info2" data-tab="'+(S.draft.infoTab||"yorum")+'"><div class="info-tabs" role="tablist"><button role="tab" aria-selected="'+((S.draft.infoTab||"yorum")==="yorum")+'" data-act="info-tab" data-id="yorum">'+T("c_reviews")+'</button><button role="tab" aria-selected="'+(S.draft.infoTab==="gun")+'" data-act="info-tab" data-id="gun">'+T("c_days")+'</button></div><div class="p-rev">'+reviewsSection()+'</div><div class="p-days">'+deliveryInfo()+'</div></div></div>';
 P.faq=(S.faq&&S.faq.length)?'<div class="wrap s-wide" data-ed="sss"><section class="sec faq" aria-labelledby="sss"><h2 class="ctr-h" id="sss">'+T("c_faq")+'</h2>'+S.faq.filter(function(f){return f.q}).map(function(f){return '<details><summary>'+esc(f.q)+'</summary><p>'+esc(f.a).replace(/\{saat\}/g,esc(S.settings.cutoff))+'</p></details>'}).join("")+'</section></div>':'';
 h+=(sec.trust!==false?P.trust:"")+(PUBLIC?webEditBar()+pubTrack():"")+(PUBLIC?"":homeTrack())+surplusBanner();
 ord.forEach(function(k){if(k==="trust")return;if(k==="products")h+=campBand();if(sec[k]!==false||k==="products")h+=P[k]||""});
 var fl=U(t.logo);
 h+='<footer class="foot2" id="iletisim" data-ed="altbilgi"><div class="wrap s-wide f2-grid"><div class="f2-brand">'+(fl&&(t.logoMode||"ikisi")!=="yazi"?'<img class="f2-logo" alt="" src="'+fl+'">':'')+'<b>'+TB(1)+'</b><span class="f2-sub">'+TB(2)+'</span><p>'+T("c_foot")+'</p></div>'+
  '<div><h4>'+T("c_foot_h1")+'</h4><ul>'+siteProds().map(function(p){return '<li><button data-act="goto" data-id="urunler">'+esc(p.name)+' · '+esc(p.size)+'</button></li>'}).join("")+'</ul></div>'+
  '<div><h4>'+T("c_foot_h2")+'</h4><ul><li><button data-act="goto" data-id="teslimat">'+T("c_nav2")+'</button></li>'+(sec.faq===false?'':'<li><button data-act="goto" data-id="sss">'+T("c_nav3")+'</button></li>')+'<li><button data-act="account">Hesabım ve siparişlerim</button></li></ul></div>'+
  '<div><h4>'+T("c_foot_h3")+'</h4><ul>'+(c.phone?'<li>Telefon: <b>'+esc(c.phone)+'</b></li>':'')+(c.wa?'<li>WhatsApp: <a target="_blank" rel="noopener" href="'+waLink(c.wa,"Merhaba")+'">'+esc(c.wa)+'</a></li>':'')+(c.ig?'<li>Instagram: <b>'+esc(c.ig)+'</b></li>':'')+(c.addrOn&&c.addr?'<li>'+esc(c.addr)+'</li>':'')+'</ul></div></div>'+
  '<div class="wrap s-wide f2-bottom"><span class="f2-pay"><span>'+T("c_pay1")+'</span><span>'+T("c_pay2")+'</span></span><span>© '+absDate(0).getFullYear()+' '+TB(1)+'</span></div></footer>';
 if(c.wa&&sec.help!==false)h+='<a class="help-fab" target="_blank" rel="noopener" href="'+waLink(c.wa,"Merhaba, sipariş vermekte zorlanıyorum.")+'">'+T("c_help")+'</a>';
 h+='<div class="bar wrap"><div class="bar-in" id="c-bar">'+barInner()+'</div></div>';
 h+='<div id="c-sheet">'+sheetHTML()+'</div>';
 return siteShell(t,h);
}
var ICON={
 drop:'<path d="M12 3c3.5 4.6 6 7.9 6 11a6 6 0 0 1-12 0c0-3.1 2.5-6.4 6-11z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
 leaf:'<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l7-7"/>',
 truck:'<path d="M2 6h11v10H2zM13 9h4l3 3.5V16h-7z"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>'
};
function ico(k){return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+ICON[k]+'</svg>'}
function prodArt(id){
 var A='style="fill:var(--s-accent)"',W='fill="#fffdf7"',L='stroke="#1d2431" stroke-opacity=".55" stroke-width="2"',T='font-family="Nunito Sans,sans-serif" font-weight="800" text-anchor="middle" fill="#fff"';
 var g='';
 if(id==="milk3")g='<rect x="48" y="12" width="24" height="10" rx="3" '+A+'/><path d="M50 22h20l6 12v48a6 6 0 0 1-6 6H50a6 6 0 0 1-6-6V34z" '+W+' '+L+'/><rect x="44" y="46" width="32" height="20" '+A+'/><text x="60" y="61" font-size="13" '+T+'>3 L</text>';
 else if(id==="milk5")g='<rect x="54" y="8" width="22" height="10" rx="3" '+A+'/><path d="M50 18h30l8 14v50a7 7 0 0 1-7 7H45a7 7 0 0 1-7-7V40z" '+W+' '+L+'/><path d="M84 34h6a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6h-5" fill="none" '+L+'/><rect x="38" y="50" width="50" height="22" '+A+'/><text x="63" y="66" font-size="14" '+T+'>5 L</text>';
 else if(id==="butter")g='<path d="M24 46l36-16 36 16-36 16z" fill="#fbe6a6" '+L+'/><path d="M24 46v20l36 16V62z" fill="#f4d47c" '+L+'/><path d="M96 46v20L60 82V62z" fill="#f7dc90" '+L+'/><path d="M24 54l36 16 36-16" fill="none" '+A.replace('fill','stroke')+' stroke-width="7"/>';
 else if(id==="cheese")g='<rect x="22" y="40" width="76" height="38" rx="6" fill="#fffaf0" '+L+'/><path d="M22 52h76" '+L+'/><path d="M44 40v38M66 40v38" stroke="#1d2431" stroke-opacity=".25" stroke-width="2"/><rect x="34" y="22" width="52" height="16" rx="5" fill="#fffaf0" '+L+'/><rect x="22" y="62" width="76" height="8" '+A+'/>';
 else if(id!=="egg15"&&id!=="egg30")g='<path d="M44 20h32v10l8 10v38a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8V40l8-10z" '+W+' '+L+'/><rect x="36" y="46" width="48" height="20" '+A+'/><circle cx="60" cy="56" r="5" fill="#fff"/>';
 else{var n=id==="egg30"?3:2;g='<rect x="16" y="56" width="88" height="24" rx="8" '+A+'/>';for(var i=0;i<n;i++){var cx=n===3?36+i*24:46+i*28;g+='<ellipse cx="'+cx+'" cy="50" rx="11" ry="15" fill="#efd3b0" '+L+'/>'}g+='<text x="60" y="73" font-size="12" '+T+'>'+(id==="egg30"?"30'lu":"15'li")+'</text>'}
 return '<svg viewBox="0 0 120 90" aria-hidden="true">'+g+'</svg>';
}
function TB(n){var k="c_brand"+n,tx=txOf(k);return (typeof tx[k]==="string"&&tx[k].trim())?T(k):T("c_title"+n)}
function TBr(n){var k="c_brand"+n,tx=txOf(k);return (typeof tx[k]==="string"&&tx[k].trim())?Traw(k):Traw("c_title"+n)}
/* ===== Tasarım katmanı: elle yapılan biçimlendirmeler ve serbest öğeler ===== */
function dzKey(el){var parts=[],cur=el;while(cur&&cur.nodeType===1&&!cur.hasAttribute("data-ed")&&!(cur.classList&&cur.classList.contains("site"))){var p=cur.parentElement;if(!p)return null;var kids=Array.prototype.filter.call(p.children,function(c){return !c.classList.contains("dz-free")});parts.unshift(kids.indexOf(cur));cur=p}
 if(!cur||cur.nodeType!==1)return null;return (cur.classList.contains("site")?"site":cur.getAttribute("data-ed"))+"|"+parts.join("/")}
function dzSig(el){return el.tagName+"."+((el.classList&&el.classList[0])||"")}
function dzFind(key,root){root=root||document.querySelector(".site");if(!root||!key)return null;var i=key.indexOf("|"),a=key.slice(0,i),path=key.slice(i+1),el=a==="site"?root:root.querySelector('[data-ed="'+a.replace(/"/g,"")+'"]');if(!el)return null;if(!path)return el;
 var ix=path.split("/");for(var k=0;k<ix.length;k++){var kids=Array.prototype.filter.call(el.children,function(c){return !c.classList.contains("dz-free")});el=kids[+ix[k]];if(!el)return null}return el}
var DZ_CSS={ff:"font-family",fs:"font-size",fw:"font-weight",col:"color",al:"text-align",ls:"letter-spacing",lh:"line-height",bg:"background",pd:"padding",rad:"border-radius",op:"opacity",mt:"margin-top",mb:"margin-bottom"};
function dzStyle(el,o){if(!el||!o)return;Object.keys(DZ_CSS).forEach(function(k){var v=o[k];if(v===undefined||v===""||(k==="fs"&&o.fsm!=null))return;if(k==="ff"){ensureFont(v);v=fontStack(v)}else if(k==="fs"||k==="ls"||k==="pd"||k==="rad"||k==="mt"||k==="mb")v=v+"px";else if(k==="op")v=v/100;el.style.setProperty(DZ_CSS[k],String(v),"important")});
 if(o.it)el.style.setProperty("font-style","italic","important");if(o.ul)el.style.setProperty("text-decoration","underline","important");if(o.up!=null&&o.up!=="")el.style.setProperty("text-transform",o.up?"uppercase":"none","important");
 if(o.bw!=null&&o.bw!=="")el.style.setProperty("border",o.bw+"px solid "+(o.bc||"#000000"),"important");if(o.sh)el.style.setProperty("box-shadow","0 8px 24px rgba(0,0,0,.18)","important");
 ["--dzx","--dzy","--dzxm","--dzym","--dzw","--dzwm"].forEach(function(v){el.style.removeProperty(v)});
 var hx=o.ox!=null||o.oy!=null||o.oxm!=null||o.oym!=null,hw=o.wd>0||o.wdm!=null;
 if(hx){el.style.setProperty("--dzx",(o.ox||0)+"px");el.style.setProperty("--dzy",(o.oy||0)+"px");if(o.oxm!=null||o.oym!=null){el.style.setProperty("--dzxm",(o.oxm==null?o.ox||0:o.oxm)+"px");el.style.setProperty("--dzym",(o.oym==null?o.oy||0:o.oym)+"px")}}
 if(hw){if(o.wd>0)el.style.setProperty("--dzw",o.wd+"%");if(o.wdm!=null)el.style.setProperty("--dzwm",o.wdm>0?o.wdm+"%":"auto")}
 el.classList.toggle("dz-tx",hx);el.classList.toggle("dz-txm",o.oxm!=null||o.oym!=null);el.classList.toggle("dz-tw",hw);el.classList.toggle("dz-twm",o.wdm!=null);
 var hh=o.ht>0||o.htm!=null;if(hh){if(o.ht>0)el.style.setProperty("--dzh",o.ht+"px");if(o.htm!=null)el.style.setProperty("--dzhm",o.htm>0?o.htm+"px":"0px")}el.classList.toggle("dz-th",hh);el.classList.toggle("dz-thm",o.htm!=null);el.classList.toggle("dz-hsd",!!o.hs);el.classList.toggle("dz-hsm",!!(o.hsm!=null?o.hsm:o.hs));
 if(o.fsm!=null){if(o.fs>0){el.style.setProperty("--dzfs",o.fs+"px");el.classList.add("dz-fsd")}if(o.fsm>0){el.style.setProperty("--dzfsm",o.fsm+"px");el.classList.add("dz-fsm")}}
 if(o.hide)el.style.setProperty("display","none","important");el.classList.toggle("dz-hm",!!o.hideM);el.classList.toggle("dz-hd",!!o.hideD);
 if(o.img){var u=U(o.img);if(el.tagName==="IMG")el.src=u;else{var im=el.querySelector("img");if(im)im.src=u;else el.style.setProperty("background-image","url("+u+")","important")}}
 if(o.fit&&el.tagName==="IMG")el.style.setProperty("object-fit",o.fit,"important");
 if(o.text!=null&&o.text!==undefined)el.innerText=o.text}
var DZ_COL=1040,DZ_ANCH=["serit","duyuru","ust","guven","urunalani","nasil","abone","bilgi","sss","altbilgi"];
function dzVarsD(f){var u=f.u;if(u==="col")return {l:"calc((100% - min(100%,"+DZ_COL+"px))/2 + "+(f.x||0)+"px)",t:(f.y||0)+"px",w:(f.w||200)+"px"};if(u==="pct")return {l:(f.x||0)+"%",t:(f.y||0)+"%",w:(f.w||30)+"%"};return {l:(f.x||0)+"%",t:(f.y||0)+"px",w:(f.w||30)+"%"}}
function dzVarsM(f){if(f.xm!=null)return {l:f.xm+"%",t:f.ym+(f.umy==="pct"?"%":"px"),w:f.wm+"%"};if(f.u==="col"){var mx=Math.max(0,Math.min(f.x||0,DZ_COL-(f.w||200)));return {l:"calc((100% - min(100%,"+DZ_COL+"px))/2 + "+(mx/DZ_COL*100).toFixed(3)+"%)",t:(f.y||0)+"px",w:((f.w||200)/DZ_COL*100).toFixed(3)+"%"}}return dzVarsD(f)}
function dzFreeHTML(f,mode){var st=f.st||{};var inner=f.type==="img"?'<img alt="" src="'+U(f.img)+'" style="width:100%;height:auto;display:block">':'<div class="dz-ft">'+esc(f.text||"Yazı").replace(/\n/g,"<br>")+'</div>';
 var d=dzVarsD(f),m=dzVarsM(f),v;if(mode==="m")v="--l:"+m.l+";--t:"+m.t+";--wd:"+m.w;else if(mode==="d")v="--l:"+d.l+";--t:"+d.t+";--wd:"+d.w;else v="--l:"+d.l+";--t:"+d.t+";--wd:"+d.w+";--lm:"+m.l+";--tm:"+m.t+";--wdm:"+m.w;
 var cls=(st.hideM||mode==="d"?' dz-hm':'')+(st.hideD||mode==="m"?' dz-hd':'');
 return '<div class="dz-free'+cls+'" data-free="'+f.id+'" data-dev="'+(mode||"")+'" style="'+v+';z-index:'+(f.z||5)+'">'+inner+'</div>'}
function dzApply(t){var root=document.querySelector(".site");if(!root)return;t=t||S.theme.pub||{};var dz=t.dz||{};
 Object.keys(dz).forEach(function(k){try{var el=dzFind(k,root),o=dz[k];if(el&&o._s&&dzSig(el)!==o._s)return;dzStyle(el,o)}catch(e){}});
 root.querySelectorAll(".dz-free").forEach(function(x){x.remove()});
 (t.free||[]).forEach(function(f){var two=f.xm!=null;(two?[["d",f.a],["m",f.am||f.a]]:[["",f.a]]).forEach(function(q){var a=q[1]==="site"?root:root.querySelector('[data-ed="'+q[1]+'"]');if(!a)a=root;if(getComputedStyle(a).position==="static")a.style.position="relative";var w=document.createElement("div");w.innerHTML=dzFreeHTML(f,q[0]);var el=w.firstChild;a.appendChild(el);if(f.type!=="img")dzStyle(el.querySelector(".dz-ft"),f.st);else dzStyle(el.querySelector("img"),{rad:(f.st||{}).rad,op:(f.st||{}).op,sh:(f.st||{}).sh});if(f.st&&f.st.bg)el.style.background=f.st.bg})});
 if(DESIGN&&window.__dzRedraw)window.__dzRedraw()}
/* ===== Serbest tuval: çizim (müşteri sitesi + stüdyo çerçevesi). Yalnızca okur; hiçbir zaman üst pencereye yazmaz. ===== */
function cvDev(){return innerWidth<=700?"mobile":"desktop"}
function cvSafe(s){return String(s==null?"":s).replace(/[";<>{}\\]/g,"")}
function cvHref(u){u=String(u||"").trim();return /^(#|\/|https?:|tel:|mailto:)/i.test(u)?u:"#"}
function cvLayerHTML(l,dev,t){var L=l.layouts[dev],st=l.style,c=l.content,ty=l.type,txt=ty==="text"||ty==="button";
 var css="left:"+L.x+"px;top:"+L.y+"px;width:"+L.w+"px;height:"+L.h+"px;z-index:"+L.z+";"+(L.rot?"transform:rotate("+L.rot+"deg);":"")+(st.opacity<100?"opacity:"+(st.opacity/100)+";":""),inner="";
 if(txt){css+="font-size:"+L.fontSize+"px;text-align:"+L.align+";line-height:"+st.lh+";"+(st.ls?"letter-spacing:"+st.ls+"px;":"")+(st.color?"color:"+cvSafe(st.color)+";":"")+(st.fw!==400?"font-weight:"+st.fw+";":"")+(st.it?"font-style:italic;":"")+(st.ul?"text-decoration:underline;":"");
  if(st.font){try{ensureFont(st.font)}catch(e){}try{css+="font-family:"+cvSafe(fontStack(st.font)).replace(/"/g,"'")+";"}catch(e){}}}
 if(st.bg)css+="background:"+cvSafe(st.bg)+";";
 if(st.bw>0)css+="border:"+st.bw+"px solid "+(st.bc?cvSafe(st.bc):"currentColor")+";";
 var rad=c.shape==="pill"?"999px":c.shape==="circle"?"50%":c.shape==="round"?st.radius+"px":"0";if(rad!=="0")css+="border-radius:"+rad+";";
 if(ty==="image"||ty==="logo")css+="overflow:hidden;";
 if(st.shadow)css+=(ty==="text"&&!st.bg?"text-shadow:":"box-shadow:")+cvSafe(st.shadow)+";";
 if(ty==="text")inner='<span class="cv-in">'+esc(c.text)+'</span>';
 else if(ty==="button"){var hr=cvHref(c.href);inner='<a class="cv-in" href="'+esc(hr)+'">'+esc(c.text)+'</a>';css+="justify-content:"+(L.align==="left"?"flex-start":L.align==="right"?"flex-end":"center")+";"}
 else if(ty==="image"||ty==="logo"){var src=U(c.ref||(ty==="logo"?(t&&t.logo)||"":""));inner=src?'<img class="cv-in" alt="" src="'+esc(src)+'" style="object-fit:'+(ty==="logo"&&st.fit==="cover"?"contain":st.fit)+'">':'<span class="cv-ph">Görsel yok</span>'}
 return '<div class="cv-l cv-t-'+ty+(L.visible?'':' cv-hid')+(L.locked?' cv-lock':'')+'" data-cv="'+l.id+'" data-name="'+esc(l.name||ty)+'" data-rot="'+L.rot+'" style="'+css+'">'+inner+'</div>'}
function cvApply(t){var root=document.querySelector(".site");if(!root)return;if(DZC.drag)return;var old=root.querySelector(".cv-root");if(old)old.remove();root.classList.remove("has-cv");
 try{t=t||S.theme.pub||{};var c=CV.get(t);if(!c)return;if(!root.querySelector('[data-ed="ust"]'))return;if(!c.layers.length&&!(DESIGN&&DZC.grid))return;
  if(getComputedStyle(root).position==="static")root.style.position="relative";root.classList.add("has-cv");
  var h='<div class="cv-root">';["desktop","mobile"].forEach(function(dev){var arr=c.layers.slice().sort(function(a,b){return a.layouts[dev].z-b.layouts[dev].z});
   h+='<div class="cv-st cv-'+dev+'" data-dev="'+dev+'">'+(DESIGN&&DZC.grid?'<i class="cv-grid" style="background-size:'+DZC.gs+'px '+DZC.gs+'px;height:'+Math.max(root.scrollHeight,600)+'px"></i>':'')+arr.map(function(l){try{return cvLayerHTML(l,dev,t)}catch(e){return ""}}).join("")+'</div>'});
  root.insertAdjacentHTML("beforeend",h+'</div>');cvScale()}catch(e){}}
function cvLegacyHide(t){var o={};try{var c=CV.get(t);if(!c)return o;c.layers.forEach(function(l){var k=l.type==="text"&&l.content&&l.content.legacy;if(!k||HERO_DEF.indexOf(k)<0)return;var v=(o[k]||"");if(l.layouts.desktop.visible&&v.indexOf("d")<0)v+="d ";if(l.layouts.mobile.visible&&v.indexOf("m")<0)v+="m ";o[k]=v})}catch(e){}return o}
function cvTopHide(t){try{var c=CV.get(t);if(!c)return "";var d="";c.layers.forEach(function(l){if(l.type!=="logo")return;if(l.layouts.desktop.visible&&d.indexOf("d")<0)d+="d ";if(l.layouts.mobile.visible&&d.indexOf("m")<0)d+="m "});return d.trim()}catch(e){return ""}}
function cvScale(){var root=document.querySelector(".site"),r=root&&root.querySelector(".cv-root");if(!r)return;var w=root.offsetWidth,s=innerWidth<=700?w/CV.REF.mobile:Math.min(1,w/CV.REF.desktop);if(!isFinite(s)||s<=0)s=1;r.style.setProperty("--cvs",s)}
window.addEventListener("resize",function(){try{cvScale()}catch(e){}});
function siteProds(){return S.products.filter(function(p){return !p.hide})}
function productCards(){
 var KL=SMODE()?[]:liveCamps();
 return siteProds().map(function(p){
  var q=S.cart[p.id]||0,si=stockInfo(p),av=si.max;
  var stockLine=av<=0?'<span class="soldout">'+T("c_soldout")+'</span>':(si.txt?'<span class="stockline">'+si.txt+'</span>':'');
  var ctrl=av<=0&&!q?'':
   (q?'<div class="incart-row"><div class="qty"><button aria-label="Azalt" data-act="dec" data-id="'+p.id+'">'+(q===1?'🗑':'–')+'</button><output class="num" aria-live="polite">'+q+'</output><button class="plus" aria-label="Artır" data-act="inc" data-id="'+p.id+'"'+(q>=av?' disabled style="opacity:.4"':'')+'>+</button></div></div>':'<button class="btn addcart" data-act="inc" data-id="'+p.id+'"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6"/><path d="M12 9v4M10 11h4"/></svg>'+T("c_addcart")+'</button>');
  return '<article class="prod'+(q?' incart':'')+'" data-ed="urun:'+p.id+'"><div class="pimg" role="button" tabindex="0" aria-label="'+esc(p.name+' '+p.size)+' ayrıntıları" data-act="prod-open" data-id="'+p.id+'">'+(p.photo?'<img alt="'+esc(p.name)+'" src="'+U(p.photo)+'">':prodArt(p.id))+(q?'<span class="pbadge num">'+q+' sepette</span>':'')+'</div><div class="pbody"><h3 data-act="prod-open" data-id="'+p.id+'" style="cursor:pointer">'+esc(p.name)+'</h3><div class="muted psize">'+esc(p.size)+'</div>'+(p.desc&&(S.theme.pub||{}).cardDesc?'<p class="pdesc">'+esc(p.desc)+'</p>':'')+''+stockLine+'<div class="price num">'+priceHtml(p,KL)+'</div><div class="meta">'+ctrl+'</div></div></article>';
 }).join("");
}
function sheetHTML(){var sh=S.draft.sheet;if(!sh)return "";var body="";
 if(sh.t==="cart"){var n=cartCount(),c=cartCalc();
  body='<div class="sh-head"><h2>Sepetim</h2><button class="sh-x" data-act="sheet-close" aria-label="Kapat">✕</button></div>'+(n?'<div class="sh-list">'+S.products.filter(function(p){return S.cart[p.id]}).map(function(p){var q=S.cart[p.id];return '<div class="sh-row"><div class="sh-img">'+(p.photo?'<img alt="" src="'+U(p.photo)+'">':prodArt(p.id))+'</div><div style="min-width:0"><b>'+esc(p.name)+'</b><div class="muted" style="font-size:calc(14px*var(--s-fz,1))">'+esc(p.size)+' · '+tl(p.price)+'</div><div class="num" style="font-weight:800">'+tl(p.price*q)+'</div></div><div class="qty"><button aria-label="Azalt" data-act="dec" data-id="'+p.id+'">'+(q===1?'🗑':'–')+'</button><output class="num">'+q+'</output><button class="plus" aria-label="Artır" data-act="inc" data-id="'+p.id+'"'+(q>=stockInfo(p).max?' disabled style="opacity:.4"':'')+'>+</button></div></div>'}).join("")+'</div>'+campHints(c)+
   c.lines.map(function(l){return '<div class="row" style="justify-content:space-between;color:var(--s-accent)"><span>'+esc(l[0])+'</span><b class="num">– '+tl(l[1])+'</b></div>'}).join("")+
   '<div class="row" style="justify-content:space-between"><span>Teslimat</span><b>Ücretsiz</b></div><div class="row" style="justify-content:space-between;font-size:calc(20px*var(--s-fz,1))"><b>Toplam</b><b class="num">'+tl(c.total)+'</b></div>'+
   '<button class="btn big" data-act="checkout">'+(SMODE()?'Devam: bilgilerim →':'Siparişi tamamla →')+'</button><button class="btn ghost small" data-act="cart-clear" style="justify-self:center">Sepeti boşalt</button>':'<div class="sh-empty"><p>Sepetiniz boş.</p><button class="btn" data-act="sheet-close">Ürünlere göz at</button></div>');
 }else if(sh.t==="sur"){var sp=surplusToday(),sel=S.draft.sur||{},dsc=+S.settings.surDisc||0,tot=0;S.products.forEach(function(p){tot+=(sel[p.id]||0)*Math.round(p.price*(100-dsc)/100)});
  body='<div class="sh-head"><h2>Bugün için sipariş</h2><button class="sh-x" data-act="sheet-close" aria-label="Kapat">✕</button></div><p class="muted" style="margin:0">Aracımızdaki fazla ürünler. Bugün kapınıza getiriyoruz.</p><div class="sh-list">'+S.products.filter(function(p){return sp[p.id]}).map(function(p){var q=sel[p.id]||0;return '<div class="sh-row"><div class="sh-img">'+(p.photo?'<img alt="" src="'+U(p.photo)+'">':prodArt(p.id))+'</div><div style="min-width:0"><b>'+esc(p.name)+'</b><div class="muted" style="font-size:calc(14px*var(--s-fz,1))">'+esc(p.size)+' · '+tl(Math.round(p.price*(100-dsc)/100))+'</div><div class="muted" style="font-size:calc(13px*var(--s-fz,1))">Araçta '+sp[p.id]+' adet</div></div><div class="qty"><button aria-label="Azalt" data-act="sur-dec" data-id="'+p.id+'">–</button><output class="num">'+q+'</output><button class="plus" aria-label="Artır" data-act="sur-inc" data-id="'+p.id+'"'+(q>=sp[p.id]?' disabled style="opacity:.4"':'')+'>+</button></div></div>'}).join("")+'</div>'+
   '<div class="row" style="justify-content:space-between;font-size:calc(20px*var(--s-fz,1))"><b>Toplam</b><b class="num">'+tl(tot)+'</b></div><button class="btn big" data-act="sur-checkout"'+(tot?'':' disabled')+'>Devam et →</button>';
 }else if(sh.t==="prod"){var p=S.products.filter(function(x){return x.id===sh.id})[0];if(!p)return "";var q=S.cart[p.id]||0,si=stockInfo(p),av=si.max,ds=PDESC[p.id]||["",""];
  body='<div class="sh-head"><h2>'+esc(p.name)+'</h2><button class="sh-x" data-act="sheet-close" aria-label="Kapat">✕</button></div><div class="pimg sh-big">'+(p.photo?'<img alt="'+esc(p.name)+'" src="'+U(p.photo)+'">':prodArt(p.id))+'</div>'+
   '<div class="row" style="justify-content:space-between;align-items:baseline"><span class="muted">'+esc(p.size)+'</span><b class="price num" style="font-size:calc(26px*var(--s-fz,1))">'+priceHtml(p,SMODE()?[]:liveCamps())+'</b></div>'+
   ((p.desc||ds[0])?'<p style="margin:0">'+esc(p.desc||ds[0])+'</p>':'')+
   '<dl class="pinfo"><div><dt>Saklama</dt><dd>'+esc(p.store||ds[1])+'</dd></div><div><dt>Teslimat</dt><dd>Ücretsiz · saat '+esc(S.settings.cutoff)+'\'e kadar verilen sipariş aynı gün</dd></div><div><dt>Stok</dt><dd'+(si.txt?' class="lowstk"':'')+'>'+(av>0?(si.txt||'Var'):'Tükendi')+'</dd></div></dl>'+
   (av<=0&&!q?'<button class="btn big" disabled>'+T("c_soldout")+'</button>':'<div class="row" style="gap:12px"><div class="qty"><button aria-label="Azalt" data-act="dec" data-id="'+p.id+'">–</button><output class="num">'+q+'</output><button class="plus" aria-label="Artır" data-act="inc" data-id="'+p.id+'"'+(q>=av?' disabled style="opacity:.4"':'')+'>+</button></div>'+(q?'<button class="btn" style="flex:1" data-act="cart-open">Sepete git ('+cartCount()+')</button>':'<button class="btn" style="flex:1" data-act="inc" data-id="'+p.id+'">'+T("c_addcart")+'</button>')+'</div>');
 }
 return '<div class="sh-bg" data-act="sheet-close"></div><div class="sheet" role="dialog" aria-modal="true">'+body+'</div>';
}
function cartCount(){var n=0;for(var k in S.cart)n+=S.cart[k];return n}
function phDigits(v){var d=String(v||"").replace(/\D/g,"");if(d.indexOf("90")===0&&d.length>10)d=d.slice(2);if(d.charAt(0)==="0")d=d.slice(1);return d.slice(0,10)}
function fmtPhone(v){var d=phDigits(v);return [d.slice(0,3),d.slice(3,6),d.slice(6,8),d.slice(8,10)].filter(Boolean).join(" ")}
function phValid(v){var d=phDigits(v);return d.length===10&&d.charAt(0)==="5"}
function phBox(id,val,extra){return '<div class="ps-inp"><span class="ps-cc" aria-hidden="true">+90</span><input class="inp" id="'+id+'" inputmode="numeric" autocomplete="tel-national" maxlength="24" '+(extra||'')+' value="'+esc(fmtPhone(val))+'" placeholder="5xx xxx xx xx" aria-label="Cep telefonu, başında 0 olmadan"></div>'}
function asciiUp(t){return String(t||"").toLocaleUpperCase("tr").replace(/Ç/g,"C").replace(/Ğ/g,"G").replace(/İ/g,"I").replace(/Ö/g,"O").replace(/Ş/g,"S").replace(/Ü/g,"U").replace(/[^A-Z0-9]/g,"")}
/* Kampanyalar aboneliğe ve "aynı gün fırsatı"na uygulanmaz; fırsatın kendi indirimi vardır */
function cartCalc(){
 var sub=orderTotal(S,S.cart),sur=!!(S.co&&S.co.surplus),r={lines:[],hints:[]};
 if(sur){if(+S.settings.surDisc>0)r.lines.push(["Aynı gün fırsatı (%"+S.settings.surDisc+")",Math.round(sub*S.settings.surDisc/100)])}
 else if(!SMODE())r=campCalc(S.cart,liveCamps());
 var disc=Math.min(sub,r.lines.reduce(function(a,l){return a+l[1]},0));
 return{sub:sub,disc:disc,total:sub-disc,lines:r.lines,hints:r.hints,camp:sur?"":r.lines.map(function(l){return l[0]}).join(" + ").slice(0,160)};
}
function barInner(){var n=cartCount(),c=cartCalc();if(!n)return "";
 return '<button class="cartbtn" data-act="cart-open" aria-label="Sepetimi göster"><span class="cic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg><i class="num">'+n+'</i></span><span><span class="muted" style="font-size:calc(13px*var(--s-fz,1));display:block">Sepetim · '+n+' ürün'+(c.disc?' · indirim '+tl(c.disc):'')+'</span><span class="tot num">'+tl(c.total)+'</span></span></button><button class="btn" data-act="checkout">Devam et →</button>';
}
/* ===== ADIM ADIM SİPARİŞ: 1 Ürünler → 2 Teslimat adresi → 3 Ödeme ===== */
function pbAddr(kc){return [kc.mahalle?kc.mahalle+" Mah.":"",kc.st||""].filter(Boolean).join(", ")}
function knownCust(){var d=S.draft;if(String(d.phone||"").replace(/\D/g,"").length<10)return null;if(PUBLIC)return pbGet(phDigits(d.phone));return S.customers.filter(function(x){return phoneWa(x.phone)===phoneWa(d.phone)})[0]||null}
function effAddr(){var d=S.draft,kc=knownCust();
 if(kc&&!d.alt)return{name:kc.name,zone:kc.zone,street:kc.street,bina:kc.bina,blok:kc.blok||"",daire:kc.daire,tarif:kc.tarif||"",lat:kc.lat,lng:kc.lng,note:d.note||""};
 return{name:kc?kc.name:(d.name||""),zone:d.zone||"",street:d.street||"",bina:binaFull(d),blok:String(d.blok||"").trim(),daire:d.daire||"",tarif:d.tarif||"",lat:d.lat,lng:d.lng,note:d.note||""};
}
function dayPill(zone){var z=zoneBy(zone);if(!z)return "";var nd=nextDelivery(zone);if(custScreen==="checkout"&&nd!==null){var f=cartCount()&&!SMODE()?nextDeliveries(zone,99,CAL_DAYS).filter(cartFits)[0]:nd,why=f!=null&&f!==nd?' Sepetinizdeki ürünler '+dayLabel(nd)+' için yeterli stokta yok.':'';if(why)nd=f;return '<div class="delivery-pill">En yakın teslimat: <b>'+dayLabel(nd)+'</b>'+(nd===S.demo.abs?' (bugün)':'')+'.'+why+' Bir sonraki adımda başka bir gün seçebilirsiniz.</div>'}
 return '<div class="delivery-pill">'+(nd===null?'Bu mahalleye şu an teslimat yapılmıyor.':'Teslimat: <b>'+dayLabel(nd)+'</b>'+(nd===S.demo.abs?' (bugün)':'')+', 11:00 – 18:00 arası')+'</div>'}
function addrFields(d){
 var z=d.zone?zoneBy(d.zone):null,pin=d.lat?{lat:+d.lat,lng:+d.lng}:null;
 return mahPickHtml(d)+
 (z?dayPill(d.zone):'')+
 '<div style="display:grid;gap:8px"><b style="font-size:calc(14px*var(--s-fz,1))">Evinizin yeri</b><span class="muted" style="font-size:calc(13px*var(--s-fz,1))">'+(GM.ok||window.L?'Haritada evinizin üstüne dokunun. Mahalle ve sokak kendiliğinden yazılır; siz sadece kapı, blok ve daire numaranızı yazın.':'Haritada binanızın üstüne dokunun. Personelimiz kapınızı bu işaretle bulur.')+'</span>'+
 '<div class="row" style="gap:8px"><button type="button" class="btn ghost small" data-act="geo">📍 Konumumu kullan</button>'+(GM.ok||window.L?'<button type="button" class="btn ghost small" data-act="addr-find">🔎 Adresimi tekrar ara</button>':'')+'</div><b id="addr-find-msg" style="font-size:calc(14px*var(--s-fz,1));color:var(--s-accent)">'+esc(d.findMsg||"")+'</b>'+(d.revSug?'<div class="row" id="rev-sug" style="gap:8px;align-items:center"><span style="font-size:calc(13px*var(--s-fz,1))">Haritaya göre sokağınız: <b>'+esc(d.revSug)+'</b></span><button type="button" class="btn ghost small" data-act="rev-use">Bunu yaz</button></div>':'')+
 (GM.ok||window.L?'<div id="lpick" class="lpick"></div>':'<div class="mapbox" data-act="pick">'+mapSVG({id:"pick-map",pin:pin,box:z?zoomBox(z,150):null,small:!!z,label:"Konum seçme haritası"})+'</div>')+
 '<span class="muted" id="pin-ok" style="font-size:calc(13px*var(--s-fz,1))"'+(pin?'':' hidden')+'>İşaret kondu ✓ Gerekirse tekrar dokunarak veya iğneyi sürükleyerek düzeltin.</span></div>'+
 '<label class="f" style="position:relative">Sokak / cadde <span class="h">Haritada işaretleyince kendiliğinden yazılır</span>'+'<input class="inp" id="f-street" data-draft="street" autocomplete="off" value="'+esc(d.street)+'"><div id="ac-list" class="aclist" hidden></div></label>'+
 '<div class="grid2" style="grid-template-columns:repeat(2,minmax(0,1fr))"><label class="f">Kapı no<input class="inp" id="f-bina" inputmode="numeric" data-draft="bina" value="'+esc(d.bina)+'"></label><label class="f">Daire no<input class="inp" id="f-daire" inputmode="numeric" data-draft="daire" value="'+esc(d.daire)+'"></label></div>'+'<label class="f">Site / blok adı <span class="h">Sitede veya apartman kompleksinde oturuyorsanız adını yazın (ör. Güneş Sitesi B Blok). Yoksa "Yok" yazın.</span><input class="inp" id="f-blok" data-draft="blok" autocomplete="off" placeholder="ör. Güneş Sitesi B Blok" value="'+esc(d.blok||"")+'"></label>'+
 '<label class="f">Adres tarifi <span class="h">İsteğe bağlı. Örnek: mavi kapı, market yanı</span><input class="inp" id="f-tarif" data-draft="tarif" value="'+esc(d.tarif)+'"></label>';
}
function renderCheckout(){
 var st=(S.co&&S.co.step)||1,c=cartCalc();
 var h='<div class="wrap s-col sec" style="padding-top:24px">';
 h+='<button class="btn ghost small" data-act="co-back" style="justify-self:start">'+(st===1?'← Ürünlere dön':'← Teslimat adresine dön')+'</button>';
 h+='<div class="steps"><div class="on">1 · Ürünler ✓</div><div class="on">2 · '+(SMODE()?'Bilgileriniz':'Teslimat')+'</div><div class="'+(st===2?'on':'')+'">3 · '+(SMODE()?'Gün ve onay':'Ödeme')+'</div></div>';
 h+='<div class="card" style="gap:6px"><div class="row" style="justify-content:space-between"><b>'+(S.co&&S.co.subMode?"Haftalık sepetiniz":"Sepetiniz")+'</b><button class="btn ghost small" data-act="back-shop">Değiştir</button></div><div class="muted">'+(cartCount()?esc(itemsText(S,S.cart)):'Sepetiniz boş')+'</div>'+(cartCount()?'<div class="row" style="justify-content:space-between;font-size:calc(18px*var(--s-fz,1))"><span>Toplam</span><b class="num">'+tl(c.total)+'</b></div>':'')+'</div>';
 h+=st===2?payStep():addrStep();
 return h+'</div>';
}
function addrStep(){
 var d=S.draft,kc=knownCust(),h='<h2>'+(SMODE()?(kc&&!d.alt?'Bilgilerinizi teyit edin':'Bilgileriniz'):'Teslimat adresi')+'</h2><form class="card" id="addr-form" novalidate>';
 var phOk=phValid(d.phone);
 h+='<div class="phonestep'+(phOk?' done':'')+'"><div class="ps-head"><span class="ps-n" aria-hidden="true">'+(phOk?'✓':'1')+'</span><div><b>'+(phOk?'Telefon numaranız':'Önce telefon numaranızı yazın')+'</b><span>'+(phOk?(kc?'':'Aşağıdaki bilgileri doldurun.'):'Daha önce sipariş verdiyseniz adresiniz kendiliğinden gelir.')+'</span></div></div><label class="sr" for="f-phone">Telefon numaranız</label>'+phBox("f-phone",d.phone,'data-draft="phone"')+''+(phOk?'':'<span class="ps-hint">Başında 0 olmadan yazın · örnek: <b>532 222 11 22</b></span>')+'</div>';
 if(kc&&!d.alt&&kc.masked){
  h+='<div style="display:grid;gap:10px;border:2px solid var(--s-accent);border-radius:14px;padding:14px"><b style="font-size:calc(18px*var(--s-fz,1))">'+(SMODE()?'Bilgileriniz doğru mu?':'Kayıtlı adresiniz')+'</b><div style="font-size:calc(17px*var(--s-fz,1));line-height:1.5"><b>'+esc(kc.name)+'</b><br>'+esc(pbAddr(kc))+'</div><button type="button" class="btn ghost" data-act="co-alt">Adresim değişti</button></div>';
 }else if(kc&&!d.alt){
  var pin={lat:kc.lat,lng:kc.lng},z=zoneBy(kc.zone);
  h+='<div style="display:grid;gap:10px;border:2px solid var(--s-accent);border-radius:14px;padding:14px">'+
   '<b style="font-size:calc(18px*var(--s-fz,1))">'+(SMODE()?'Bilgilerinizi teyit edin: abonelik bu adrese gelecek':'Siparişiniz kayıtlı adresinize gelecek')+'</b>'+
   '<div style="font-size:calc(17px*var(--s-fz,1));line-height:1.5"><b>'+esc(kc.name)+'</b><br>'+esc(kc.zone)+', '+esc(kc.street)+'<br>Bina '+esc(kc.bina)+(kc.blok?' · '+esc(kc.blok):'')+' · Daire '+esc(kc.daire)+(kc.tarif?'<br><span class="muted">'+esc(kc.tarif)+'</span>':'')+'</div>'+
   (kc.lat?'<div class="mapbox">'+mapSVG({pin:pin,box:z?zoomBox(z,150):null,small:true,label:"Kayıtlı konumunuz"})+'</div>':'<div class="err">Kayıtlı konumunuz yok. Lütfen "Bu sipariş için farklı adres" deyip haritadan işaretleyin.</div>')+
   dayPill(kc.zone)+
   '<button type="button" class="btn ghost" data-act="co-alt">Bu sipariş için farklı bir adrese gönder</button></div>';
 }else if(kc&&d.alt){
  h+='<div class="delivery-pill">Merhaba '+esc(kc.name.split(" ")[0])+'. Bu sipariş farklı bir adrese gidecek. Kayıtlı adresiniz değişmez.</div>'+addrFields(d)+
   '<label class="switch" style="font-weight:600"><input type="checkbox" data-draft="saveAlt"'+(d.saveAlt?' checked':'')+'> Bu adresi kayıtlı adresim yap (taşındıysanız)</label>'+
   '<button type="button" class="btn ghost small" data-act="co-alt" style="justify-self:start">← Kayıtlı adresime gönder</button>';
 }else{
  h+='<label class="f">Adınız soyadınız<input class="inp" id="f-name" autocomplete="name" data-draft="name" value="'+esc(d.name)+'"></label>'+addrFields(d)+
   '<p class="muted" style="margin:0;font-size:calc(13px*var(--s-fz,1))">Bilgileriniz kaydedilir; bir sonraki siparişinizde tekrar yazmanız gerekmez.</p>';
 }
 h+='<label class="f">Teslimat notu <span class="h">İsteğe bağlı. Örnek: zile basmayın</span><input class="inp" id="f-note" data-draft="note" value="'+esc(d.note)+'"></label>';
 h+='<div id="form-err" class="err" role="alert"></div><button class="btn big" type="submit">'+(SMODE()?'Devam: günü seç →':'Devam et: Ödeme →')+'</button></form>';
 return h;
}
function payStep(){
 var d=S.draft,kc=knownCust(),a=effAddr(),nd=coDayCheck(),z=zoneBy(a.zone),zdays=z?sortDays(z.days):[];
 var SM=!!(S.co&&S.co.subMode),pays='';
 if(S.settings.cod)pays+='<label><input type="radio" name="pay" value="kapida" data-draft="pay" data-rerender="form"'+(d.pay!=="havale"?' checked':'')+'> Kapıda nakit</label>';
 if(S.settings.havale)pays+='<label><input type="radio" name="pay" value="havale" data-draft="pay" data-rerender="form"'+(d.pay==="havale"||!S.settings.cod?' checked':'')+'> Havale / EFT</label>';
 pays+='<label style="opacity:.5"><input type="radio" name="pay" disabled> Kartla öde <span class="muted" style="font-weight:400">· yakında</span></label>';
 var h='<div class="card" style="gap:6px"><div class="row" style="justify-content:space-between"><b>Teslimat</b><button class="btn ghost small" data-act="co-back">Değiştir</button></div><div>'+(kc&&kc.masked&&!d.alt?esc(kc.name)+' · '+esc(pbAddr(kc)):esc(a.name)+' · '+esc(a.zone)+', '+esc(a.street)+' Bina '+esc(a.bina)+(a.blok?' '+esc(a.blok):'')+' D '+esc(a.daire))+'</div><div class="muted">'+(nd===null?'':dayLabel(nd)+', 11:00 – 18:00')+(a.note?' · Not: '+esc(a.note):'')+'</div></div>';
 if(S.co&&S.co.surplus)h+='<h2>Teslimat</h2><div class="card"><div class="wsel"><span class="wsel-l">Aynı gün fırsatı</span><b>Bugün, '+dayLabel(S.demo.abs)+'</b><span class="muted">Aracımız yolda; siparişiniz bugün kapınızda.</span></div></div>';
 else h+='<h2>'+(SM?'Hangi gün gelsin?':'Teslimat günü')+'</h2>'+dayNotice()+(SM?subDayPick(a.zone,nd):deliveryCalendar(a.zone,nd))+(SM&&nd!=null?'':'');
 h+='<h2>Ödeme</h2><form class="card" id="pay-form" novalidate>';
 if(cartCount()){
  h+='<div class="pay" role="radiogroup" aria-label="Ödeme yöntemi">'+pays+'</div>';
  if(d.pay==="havale"||!S.settings.cod)h+='<div class="muted" style="font-size:calc(14px*var(--s-fz,1))">'+(PUBLIC?'Havaleyi şu hesaba, açıklamaya adınızı soyadınızı yazarak yapın:':'Sipariş numaranız bir sonraki ekranda çıkacak. Havaleyi şu hesaba, açıklamaya sipariş numarasını yazarak yapın:')+'<br>IBAN: <b style="color:var(--s-fg)">'+esc(S.settings.iban)+'</b></div>';
  if(!(S.co&&S.co.surplus)&&!PUBLIC)h+='<label class="switch" style="font-weight:700;border:1.5px solid var(--s-line);border-radius:12px;padding:12px"><input type="checkbox" data-draft="sub" data-rerender="form"'+(d.sub?' checked':'')+'> <span>Her hafta '+(nd===null?'':'<b>'+GUN[wd(nd)]+'</b> günü ')+'aynısı gelsin (abone ol)</span></label>';
  if(d.sub)h+='<span class="muted" style="font-size:calc(13px*var(--s-fz,1));margin-top:-6px">Abonelik günü, yukarıda seçtiğiniz teslimat günüdür. Sonra "Hesabım → Aboneliğim"den değiştirebilirsiniz.</span>';
  
 }
 h+='<div id="c-summary">'+summaryInner()+'</div><div id="form-err" class="err" role="alert"></div><button class="btn big" type="submit">'+(SM?'Haftalık abone ol':T("c_finish"))+'</button></form>';
 return h;
}
function subDayPick(zone,sel){var z=zoneBy(zone),days=z?sortDays(z.days):[];if(!days.length)return '<div class="card"><div class="err">Bu mahalleye şu an teslimat günü tanımlı değil.</div></div>';
 return '<div style="display:grid;gap:8px">'+days.map(function(x){var n=nextOnDay(x);if(n===null)return "";var on=sel===n;return '<label class="subday'+(on?' on':'')+'"><input type="radio" name="subday" data-act="cal-pick" data-v="'+n+'"'+(on?' checked':'')+'><span><b>Her '+GUN[x]+'</b><span class="muted" style="display:block;font-size:calc(13px*var(--s-fz,1))">İlk teslimat: '+dayLabel(n)+(n===S.demo.abs?' (bugün)':'')+'</span></span></label>'}).join("")+'</div>'}
function nextOnDay(day){for(var k=0;k<15;k++){var a=S.demo.abs+k;if(wd(a)===day&&(k>0||S.demo.min<cutoffMin()))return a}return null}
function dayChoices(zoneName,cur,name,attrs){
 var z=zoneBy(zoneName),days=z?sortDays(z.days):[];
 if(!days.length)return '<div class="err">Bu mahalleye şu an teslimat günü tanımlı değil.</div>';
 return '<div style="display:grid;gap:8px"><b style="font-size:calc(15px*var(--s-fz,1))">Hangi gün gelsin?</b><span class="muted" style="font-size:calc(13px*var(--s-fz,1))">'+esc(zoneName)+' için teslimat günlerimiz: '+days.map(function(x){return GUN[x]}).join(", ")+'</span>'+
  days.map(function(x){var first=nextOnDay(x);return '<label class="subday'+(cur===x?' on':'')+'"><input type="radio" name="'+name+'" value="'+x+'" '+attrs+(cur===x?' checked':'')+'><span><b>Her '+GUN[x]+'</b><span class="muted" style="display:block;font-size:calc(13px*var(--s-fz,1))">'+(first===null?'':'İlk teslimat: '+dayLabel(first)+(first===S.demo.abs?' (bugün)':''))+'</span></span></label>'}).join("")+'</div>';
}
var CAL_DAYS=PUBLIC?28:63,AYK=["Oca","Şub","Mar","Nis","May","Haz","Tem","Ağu","Eyl","Eki","Kas","Ara"];
function absOf(dt){return Math.round((new Date(dt.getFullYear(),dt.getMonth(),dt.getDate())-BASE)/864e5)}
function deliveryCalendar(zone,sel){
 var all=nextDeliveries(zone,99,CAL_DAYS);if(!all.length)return '<div class="card"><div class="err">Bu mahalleye teslimat günü tanımlı değil.</div></div>';
 var ok=cartCount()?all.filter(cartFits):all,full=all.filter(function(x){return ok.indexOf(x)<0});
 if(!ok.length)return '<div class="card"><div class="err">Sepetinizdeki ürünler önümüzdeki günlerde yeterli stokta yok. Miktarı azaltmayı deneyin.</div></div>';
 var today=absDate(S.demo.abs),off=S.draft.calM||0,m=new Date(today.getFullYear(),today.getMonth()+off,1),last=absDate(ok[ok.length-1]);
 var maxOff=(last.getFullYear()-today.getFullYear())*12+last.getMonth()-today.getMonth();
 var first=(m.getDay()+6)%7,start=new Date(m.getFullYear(),m.getMonth(),1-first),cells="";
 for(var i=0;i<42;i++){var dt=new Date(start.getFullYear(),start.getMonth(),start.getDate()+i),a=absOf(dt),inM=dt.getMonth()===m.getMonth(),av=ok.indexOf(a)>=0,isT=a===S.demo.abs,isS=a===sel;
  var cls="cd"+(inM?"":" out")+(av?" av":"")+(full.indexOf(a)>=0?" full":"")+(isT?" today":"")+(isS?" sel":"");
  cells+=av?'<button type="button" class="'+cls+'" data-act="cal-pick" data-v="'+a+'" aria-pressed="'+isS+'" aria-label="'+dayLabel(a)+(isS?', seçili':'')+'"><span>'+dt.getDate()+'</span></button>':full.indexOf(a)>=0?'<button type="button" class="'+cls+'" data-act="cal-pick" data-v="'+a+'" aria-label="'+dayLabel(a)+', stok yetmiyor; seçerseniz sonraki uygun güne alınır"><span>'+dt.getDate()+'</span></button>':'<span class="'+cls+'" aria-hidden="true"><span>'+dt.getDate()+'</span></span>';
  if(i===34&&new Date(start.getFullYear(),start.getMonth(),start.getDate()+35).getMonth()!==m.getMonth())break;}
 var sd=absDate(sel);
 return '<div class="card wcal"><div class="wsel"><span class="wsel-l">Seçilen teslimat günü</span><b>'+dayLabel(sel)+'</b><span class="muted">'+(sel===S.demo.abs?'Bugün · ':'')+'11:00 – 18:00 arası</span></div>'+
  '<div class="whead"><b>'+AY[m.getMonth()]+' '+m.getFullYear()+'</b><span class="wnav"><button type="button" data-act="cal-nav" data-v="-1" aria-label="Önceki ay"'+(off<=0?' disabled':'')+'>▲</button><button type="button" data-act="cal-nav" data-v="1" aria-label="Sonraki ay"'+(off>=maxOff?' disabled':'')+'>▼</button></span></div>'+
  '<div class="wgrid" role="grid">'+["Pt","Sa","Ça","Pe","Cu","Ct","Pa"].map(function(x){return '<span class="wd">'+x+'</span>'}).join("")+cells+'</div>'+
  '<div class="wleg"><span><i class="lg av"></i> Teslimat yapılan gün</span><span><i class="lg tdy"></i> Bugün</span><span><i class="lg sl"></i> Seçili</span>'+(full.length?'<span><i class="lg fl"></i> Stok yetmiyor</span>':'')+'</div></div>';
}
function nextDeliveries(zone,n,hz){var z=zoneBy(zone),out=[];if(!z||!z.days.length)return out;for(var k=0;k<(hz||28)&&out.length<n;k++){var a=S.demo.abs+k;if(z.days.indexOf(wd(a))>=0&&!isClosed(a)&&(k>0||S.demo.min<cutoffMin()))out.push(a)}return out}
function coDelivery(noStock){if(S.co&&S.co.surplus)return S.demo.abs;var d=S.draft,a=effAddr(),list=nextDeliveries(a.zone,40,CAL_DAYS);if(!noStock&&cartCount()){var fl=list.filter(cartFits);if(fl.length)list=fl}if(!list.length)return null;
 /* İstenen gün uygun değilse ondan sonraki ilk uygun gün; sonrası yoksa en yakın uygun gün */
 if(d.delAbs!=null&&d.delAbs!==""){var w=+d.delAbs,nx=list.filter(function(a){return a>=w})[0];if(nx!=null)return nx}return list[0]}
/* Müşteriye gösterilen gün sessizce değişmez: saat geçer, stok biter ya da gün kapanırsa yeni gün nedeniyle birlikte yazılır */
function dayReset(keep){var d=S.draft;d.dayShown=keep==null||keep===""?null:+keep;d.dayMoved=null;d.dayWhy=""}
function dayWhy(old,zone){var t=S.demo.abs,z=zoneBy(zone);if(old<t)return dayLabel(old)+" teslimat günü geçti.";if(old===t&&S.demo.min>=cutoffMin())return "Bugün için son sipariş saati ("+S.settings.cutoff+") geçti.";if(isClosed(old))return dayLabel(old)+" günü teslimat yapılmıyor.";if(z&&z.days.indexOf(wd(old))<0)return "Seçtiğiniz adrese "+GUN[wd(old)]+" günü teslimat yapılmıyor.";return "Sepetinizdeki ürünler "+dayLabel(old)+" için yeterli stokta yok."}
function coDayCheck(){var d=S.draft,nd=coDelivery(),old=d.dayShown;if(WEBBUSY||nd===null||!cartCount()||(S.co&&S.co.surplus))return nd;
 /* İlk açılışta en yakın günün stoğu yetmiyorsa neden ileri bir gün geldiği de yazılır */
 if(old==null&&!SMODE()){var n0=nextDeliveries(effAddr().zone,1,CAL_DAYS)[0];if(n0!=null&&n0<nd){old=n0;d.dayShown=n0}}
 if(old!=null&&old!==nd){var zn=effAddr().zone;if(SMODE()){var same=nextDeliveries(zn,40,CAL_DAYS).filter(function(a){return wd(a)===wd(old)})[0];if(same!=null)nd=same}d.dayWhy=dayWhy(old,zn);d.dayMoved=old;d.delAbs=nd}
 d.dayShown=nd;return nd}
function dayNotice(){var d=S.draft;return d.dayMoved==null||d.dayShown==null?"":'<div class="err" id="day-moved" role="alert">'+esc(d.dayWhy)+' '+(SMODE()?'İlk teslimat':'Teslimat')+' gününüz <b>'+dayLabel(d.dayShown)+'</b> oldu. Uygunsa onaylayın, değilse başka bir gün seçin.</div>'}
function relDay(a){var k=a-S.demo.abs;return k===0?"Bugün":k===1?"Yarın":(k<7?"Bu hafta":"Gelecek hafta")}
function validateAddr(){var e0=validateAddr0();if(S.co&&S.co.surplus){var a0=effAddr();if(a0.zone&&!todayZones().some(function(z){return z.name===a0.zone}))e0.push("Bu fırsat sadece bugün dağıtım yaptığımız mahallelerde geçerli.");var sp=surplusToday();S.products.forEach(function(p){if((S.cart[p.id]||0)>(sp[p.id]||0))e0.push(p.name+" "+p.size+": aracımızda "+(sp[p.id]||0)+" adet kaldı.")})}return e0}
function validateAddr0(){
 var d=S.draft,kc=knownCust(),err=[];if(PUBLIC&&phValid(d.phone)&&PB[phDigits(d.phone)]===undefined)err.push("Telefon numaranız kontrol ediliyor, birkaç saniye sonra tekrar deneyin.");
 if(!phValid(d.phone))err.push("Cep telefonu numaranızı 5 ile başlayarak 10 hane yazın (örnek: 532 222 11 22).");
 if(kc&&!d.alt){if(!kc.lat&&!kc.masked)err.push("Kayıtlı konumunuz yok, farklı adres seçip haritadan işaretleyin.")}
 else{
  if(!kc&&String(d.name||"").replace(/[^A-Za-zÇĞİÖŞÜçğıöşü]/g,"").length<2)err.push("Adınızı ve soyadınızı yazın (en az 2 harf).");
  if(!d.ilce)err.push("İlçenizi seçin.");else if(!d.mah)err.push("Mahallenizi seçin.");else if(d.mah==="__yok"||!d.zone&&imConfigured())err.push("Seçtiğiniz mahalleye şu an teslimat yapmıyoruz.");else if(!d.zone)err.push("Haritada evinizin yerine dokunun.");
  if(!String(d.bina||"").trim())err.push("Kapı numarası gerekli.");
  if(!String(d.daire||"").trim())err.push("Daire numarası gerekli.");
  if(!String(d.blok||"").trim())err.push("Site veya blok adını yazın (yoksa \"Yok\" yazın).");
  if(!d.lat)err.push("Haritada evinizin yerine dokunun.");
 }
 var a=effAddr();if(a.zone&&nextDelivery(a.zone)===null)err.push("Bu mahalleye şu an teslimat yapılmıyor.");
 return err;
}
var SHOWNTOT=null;
function summaryInner(){var c=cartCalc();if(!cartCount())return '';SHOWNTOT=c.total;
 return '<div style="display:grid;gap:4px"><div class="row" style="justify-content:space-between"><span>'+esc(itemsText(S,S.cart))+'</span></div>'+c.lines.map(function(l){return '<div class="row" style="justify-content:space-between;color:var(--s-accent)"><span>'+esc(l[0])+'</span><b class="num">– '+tl(l[1])+'</b></div>'}).join("")+'<div class="row" style="justify-content:space-between"><span>Teslimat</span><b>Ücretsiz</b></div><div class="row" style="justify-content:space-between;font-size:calc(20px*var(--s-fz,1))"><b>Toplam</b><b class="num">'+tl(c.total)+'</b></div></div>'}
function reviewsSection(){
 var all=S.reviews.filter(function(r){return r.ok}),d=S.draft,ok=d.allRev?all:all.slice(0,3);
 return '<section class="sec" aria-labelledby="yorum"><h2 id="yorum"'+hAttr("c_reviews")+'>'+T("c_reviews")+'</h2>'+ok.map(function(r){return '<div class="review"><div class="row"><span class="em" aria-hidden="true">'+esc(r.emoji)+'</span><b>'+esc(r.name)+'</b><span class="muted">'+(r.zone?'· '+esc(r.zone):'')+'</span></div><div style="overflow-wrap:anywhere">'+esc(r.text)+'</div></div>'}).join("")+
 (all.length>3?'<button class="btn ghost small" data-act="all-rev" style="justify-self:start">'+(d.allRev?'Daha az göster':'Tüm yorumlar ('+all.length+')')+'</button>':'')+
 (!d.showRF?'<button class="btn ghost" data-act="show-rf" style="justify-self:start">Siz de yorum yazın</button>':'<form class="card" id="review-form"><b>Siz de yorum bırakın</b><div class="emojis" role="group" aria-label="Puanınız">'+REV_EMO.map(function(e){return '<button type="button" data-act="emoji" data-e="'+e+'" aria-pressed="'+(d.remoji===e)+'">'+e+'</button>'}).join("")+'</div><label class="f">Adınız <span class="h">İsteğe bağlı</span><input class="inp" id="r-name" autocomplete="name" maxlength="60" data-draft="rname" value="'+esc(d.rname==null?revName():d.rname)+'"></label><label class="f">Yorumunuz<textarea class="inp" id="r-text" maxlength="'+REV_MAX+'" data-draft="rtext">'+esc(d.rtext)+'</textarea></label><div id="rev-err" class="err" role="alert"></div><button class="btn" type="submit">Yorumu gönder</button></form>')+'</section>';
}
function deliveryInfo(){
 var rows=S.zones.filter(function(z){return z.days.length}).map(function(z){var G=zoneMahNames(z.name),all=[];G.forEach(function(g){g[1].forEach(function(m){all.push(G.length>1?m+" ("+g[0]+")":m)})});
  var mh=all.length?'<div class="dmah">'+esc(all.slice(0,10).join(", "))+(all.length>10?'<details><summary>+'+(all.length-10)+' mahalle daha</summary>'+esc(all.slice(10).join(", "))+'</details>':'')+'</div>':'';
  return '<tr><td><b>'+esc(z.name)+'</b>'+mh+'</td><td>'+z.days.slice().sort(function(a,b){return((a+6)%7)-((b+6)%7)}).map(function(x){return GUN[x]}).join(", ")+'</td></tr>'}).join("");
 return '<section class="sec" aria-labelledby="tg"><h2 id="tg"'+hAttr("c_days")+'>'+T("c_days")+'</h2><table class="dtable">'+rows+'</table><p'+hAttr("c_days_note").replace('class="tk','class="muted tk')+'>'+T("c_days_note")+'</p></section>';
}
function acctCustomer(){var ph=S.acct.phone;if(!ph)return null;return S.customers.filter(function(x){return phoneWa(x.phone)===phoneWa(ph)})[0]||null}
function nextSubAbs(s){for(var k=0;k<9;k++){var a=S.demo.abs+k;if(wd(a)===s.day&&(k>0||S.demo.min<cutoffMin()))return a}return S.demo.abs+7}
function sortDays(d){return d.slice().sort(function(a,b){return((a+6)%7)-((b+6)%7)})}
function renderAccount(){
 var c=acctCustomer();
 var TITLE={menu:"Hesabım",siparis:"Geçmiş siparişlerim",abonelik:"Aboneliğim",bilgi:"Bilgilerim"},tab=TITLE[S.acct.tab]?S.acct.tab:"menu";
 var back=(tab==="menu"||!c)?'<button class="btn ghost small" data-act="back-shop" style="justify-self:start">← Alışverişe dön</button>':'<button class="btn ghost small" data-act="acc-tab" data-id="menu" style="justify-self:start">← Hesabım</button>';
 var h='<div class="wrap s-col sec" style="padding-top:28px">'+back+'<h2>'+(c?TITLE[tab]:"Hesabım")+'</h2>';
 if(!c){
  h+='<form class="card" id="acc-login"><label class="f" for="al-phone">Cep telefonu numaranız</label>'+phBox("al-phone",S.acct.tried||"")+'<span class="ps-hint">Başında 0 olmadan yazın · örnek: <b>532 222 11 22</b></span><button class="btn" type="submit">Giriş yap</button><span class="muted" style="font-size:calc(13px*var(--s-fz,1))">Gerçek sürümde telefonunuza gelen kısa bir kodla giriş yaparsınız. Ön izlemede örnek abone: 532 111 22 31</span></form>';
  if(S.acct.tried)h+='<div class="delivery-pill">Bu numarayla bir kayıt bulunamadı. İlk siparişinizi verdiğinizde hesabınız kendiliğinden açılır.</div>';
  return h+'</div>';
 }
 if(tab==="menu"){
  var subs=S.subs.filter(function(x){return x.cid===c.id}),act=subs.filter(function(x){return x.active})[0];
  var nOrd=S.orders.filter(function(o){return o.cid===c.id}).length,open=S.orders.filter(function(o){return o.cid===c.id&&o.status==="bekliyor"}).length;
  var item=function(id,title,desc,flag){return '<button class="acc-item" data-act="acc-tab" data-id="'+id+'"><span><b>'+title+(flag?' <span class="acc-flag">kaydedilmedi</span>':'')+'</b><span class="muted">'+desc+'</span></span><span aria-hidden="true">›</span></button>'};
  h+='<p style="margin:0">Merhaba <b>'+esc(c.name)+'</b>, ne yapmak istersiniz?</p><div style="display:grid;gap:10px">'+
   item("siparis","Geçmiş siparişlerim",(function(){var past=S.orders.filter(function(o){return o.cid===c.id&&o.status!=="bekliyor"}).length;return (past?past+" teslim edilmiş / iptal sipariş":"Henüz teslim edilmiş sipariş yok")+(open?" · bekleyen siparişiniz ana sayfada":"")})(),false)+
   item("abonelik","Aboneliğim",act?"Her "+GUN[act.day]+": "+esc(itemsText(S,act.items)):(subs.length?"Aboneliğiniz durduruldu":"Henüz aboneliğiniz yok"),subs.some(subDirty))+
   item("bilgi","Bilgilerim","Ad, adres, bina/daire no, konum ve teslimat notu",infoDirty(c))+
   '</div><button class="btn ghost small" data-act="acc-logout" style="justify-self:start">Çıkış yap</button>';
  return h+'</div>';
 }
 if(tab==="abonelik")h+=accSubs(c);else if(tab==="bilgi")h+=accInfo(c);else h+=accOrders(c);
 return h+'</div>';
}
function custTrackBox(o){
 var mode=S.settings.custTrack||"all";if(mode==="off"||o.abs!==S.demo.abs||o.status!=="bekliyor")return "";
 var cw=S.crew[S.demo.abs]||{};
 if(!cw.started)return '<div class="card"><b>Dağıtım aracı</b><div class="muted">Aracımız henüz çiftlikten çıkmadı. Çıkınca konumunu buradan canlı takip edebilirsiniz.</div></div>';
 var route=getRoute().map(byId).filter(function(x){return x&&x.status!=="iptal"&&x.status!=="teslim"}),ahead=route.indexOf(o),cp=crewPos(),et=etas()[o.id];
 if(mode==="near"&&ahead>2)return '<div class="card"><b>Dağıtım aracı yolda</b><div class="muted">Sizden önce <b>'+ahead+'</b> teslimat var. Sıranız yaklaşınca aracın konumu burada görünecek.</div></div>';
 if(!cp)return "";
 var home={lat:o.lat,lng:o.lng};
 return '<div class="card"><div class="row" style="justify-content:space-between"><b style="font-size:calc(18px*var(--s-fz,1))">Dağıtım aracı nerede?</b><span class="livechip"><span class="dot live"></span> Canlı</span></div>'+
  '<div class="delivery-pill">'+(ahead<=0?'<b>Sıradaki teslimat sizsiniz!</b>':'Sizden önce <b>'+ahead+'</b> teslimat var.')+(et?' Tahmini varış: yaklaşık <b>'+et+' dakika</b>.':'')+'</div>'+
  '<div class="mapbox">'+mapSVG({truck:cp,pin:home,box:fitBox([cp,home],0.8,true),small:true,label:"Dağıtım aracının konumu ve eviniz"})+'</div>'+
  '<p class="muted" style="margin:0;font-size:calc(13px*var(--s-fz,1))">Mavi nokta dağıtım aracımız, kırmızı işaret sizin adresiniz. Konum birkaç saniyede bir güncellenir; gizliliğiniz için başka adresler gösterilmez.</p></div>';
}
function noteEditor(o){
 if(o.status!=="bekliyor")return "";
 var open=S.draft.noteOpen===o.id,quick=["Zile basmayın, bebek uyuyor","Kapıya bırakın","Gelince beni arayın","Kapıcıya / komşuya bırakın"];
 var cur=o.note?'<div class="delivery-pill" style="border-color:var(--s-line)">Teslimat notunuz: <b>'+esc(o.note)+'</b>'+(o.noteAt!=null?' <span class="muted" style="font-size:calc(13px*var(--s-fz,1))">('+hm(o.noteAt)+'\'de güncellendi)</span>':'')+'</div>':'';
 if(!open)return cur+'<button class="btn ghost" data-act="note-open" data-id="'+o.id+'" style="justify-self:start">'+(o.note?'Teslimat notunu değiştir':'Dağıtıcıya not bırak')+'</button>';
 var d=S.draft.noteText!=null?S.draft.noteText:(o.note||"");
 return '<div class="card" style="gap:10px;border:1.5px solid var(--s-line)"><b>Dağıtıcıya not</b><span class="muted" style="font-size:calc(14px*var(--s-fz,1))">Not sadece bu sipariş için geçerli ve dağıtıcının ekranına hemen düşer.</span>'+
  '<div style="display:grid;gap:6px">'+quick.map(function(q){return '<button class="quicknote'+(d===q?' on':'')+'" data-act="note-quick" data-v="'+esc(q)+'">'+esc(q)+'</button>'}).join("")+'</div>'+
  '<label class="f">Ya da kendiniz yazın<input class="inp" id="note-in" data-draft="noteText" value="'+esc(d)+'" placeholder="Örnek: Arka kapıdan gelin"></label>'+
  '<div class="row"><button class="btn" data-act="note-save" data-id="'+o.id+'">Notu kaydet</button>'+(o.note?'<button class="btn ghost small" data-act="note-clear" data-id="'+o.id+'">Notu sil</button>':'')+'<button class="btn ghost small" data-act="note-cancel">Vazgeç</button></div></div>';
}
var REV_EMO=["😍","👍","🙂","😐","👎"],REV_MAX=600;
var LATE_R=["Cenaze / acil durum","Hastane / kaza","Evde olamayacağım","Diğer"];
function surplusToday(){var a=S.demo.abs,add={},sub={},out={};S.orders.forEach(function(o){if(o.abs!==a)return;var m=null;if(o.lateCancel&&o.status==="iptal")m=add;else if(o.fromSurplus&&o.status!=="iptal")m=sub;if(m)Object.keys(o.items).forEach(function(k){m[k]=(m[k]||0)+o.items[k]})});Object.keys(add).forEach(function(k){var n=add[k]-(sub[k]||0);if(n>0)out[k]=n});return out}
function surplusN(){var s2=surplusToday(),n=0;for(var k in s2)n+=s2[k];return n}
function todayZones(){return S.zones.filter(function(z){return z.days.indexOf(wd(S.demo.abs))>=0})}
function surOpen(){return S.settings.surOn!==false&&surplusN()>0&&S.demo.min<17*60&&todayZones().length>0}
function lateCancel(o,reason){if(!o||o.status!=="bekliyor")return;o.status="iptal";o.lateCancel=true;o.lateReason=reason;o.lateAt=S.demo.min;o.crewSeen=false;applyStock(S,o.items,1)}
function surplusBanner(){if(PUBLIC||!surOpen())return "";var sp=surplusToday(),dsc=+S.settings.surDisc||0;
 return '<div class="wrap s-col" style="padding-block:12px 4px"><section class="sec surban"><div class="row" style="justify-content:space-between;align-items:center"><div><span class="sb-eyebrow">Sadece bugün</span><h2 style="font-size:calc(22px*var(--s-fz,1))">Aracımızda fazladan ürün var</h2></div>'+(dsc?'<span class="sb-badge">%'+dsc+' indirim</span>':'')+'</div>'+
  '<ul class="olines">'+S.products.filter(function(p){return sp[p.id]}).map(function(p){return '<li><span><b class="num">'+sp[p.id]+' adet</b> '+esc(p.name)+' <span class="muted">'+esc(p.size)+'</span></span><span class="num">'+(dsc?'<s class="muted">'+tl(p.price)+'</s> ':'')+tl(Math.round(p.price*(100-dsc)/100))+'</span></li>'}).join("")+'</ul>'+
  '<p class="muted" style="margin:0;font-size:calc(14px*var(--s-fz,1))">Bugün kapınıza getiriyoruz. Sadece bugün dağıtım yaptığımız mahallelerde: '+esc(todayZones().map(function(z){return z.name.replace(" (Hasırcılar)","")}).join(", "))+'.</p><button class="btn" data-act="sur-open">Bugün için sipariş ver</button></section></div>'}
function emergencyBox(o){
 if(S.draft.emOpen!==o.id)return '<button class="btn ghost" data-act="em-open" data-id="'+o.id+'" style="justify-self:start">Acil bir durum mu var? Teslimatı iptal et</button>';
 var r=S.draft.emReason||"";
 return '<div class="embox"><b style="font-size:calc(18px*var(--s-fz,1))">Geçmiş olsun. Ne yapmamızı istersiniz?</b>'+
  '<button class="btn ghost" data-act="em-door" data-id="'+o.id+'">Evde olmayacağım, kapıya veya komşuya bırakın</button>'+
  '<div style="display:grid;gap:8px;border-top:1px solid var(--s-line);padding-top:10px"><b>Siparişi iptal etmek istiyorum</b><span class="muted" style="font-size:calc(14px*var(--s-fz,1))">Sebebi:</span><div class="tchips">'+LATE_R.map(function(x){return '<button class="tchip'+(r===x?' on':'')+'" data-act="em-reason" data-v="'+esc(x)+'">'+esc(x)+'</button>'}).join("")+'</div>'+
  '<span class="muted" style="font-size:calc(13px*var(--s-fz,1))">'+(o.pay==="havale"&&o.paid?'Havale ile ödediğiniz '+tl(o.total)+' iade edilir veya bir sonraki siparişinize aktarılır; sizi arayacağız.':o.pay==="havale"?'Havaleyi henüz yapmadıysanız yapmayın. Yaptıysanız iade edilir veya sonraki siparişinize aktarılır.':'Kapıda ödeme seçtiğiniz için hiçbir ücret alınmaz.')+'</span>'+
  '<button class="btn" data-act="em-cancel" data-id="'+o.id+'"'+(r?'':' disabled')+'>Bugünkü siparişi iptal et</button></div><button class="btn ghost small" data-act="em-close" style="justify-self:start">Vazgeç</button></div>'}
function pendingOf(c){return S.orders.filter(function(o){return o.cid===c.id&&o.status==="bekliyor"}).sort(function(a,b){return a.abs-b.abs||a.no-b.no})}
function homeTrack(){
 var c=acctCustomer();if(!c)return "";
 var up=pendingOf(c),jo=byId(S.draft.justOrdered),h="";
 if(jo&&jo.cid===c.id)h+='<div class="okbox" style="margin-bottom:12px"><div class="okic" aria-hidden="true">✓</div><h2>'+T("c_thanks")+'</h2><p>Sipariş No <b class="num">'+jo.no+'</b> · '+dayLabel(jo.abs)+(jo.abs===S.demo.abs?' (bugün)':'')+', 11:00 – 18:00</p>'+(jo.sub?'<p class="muted" style="margin:0">Aboneliğiniz başladı: her '+GUN[wd(jo.abs)]+'.</p>':'')+'<p class="muted" style="margin:0;font-size:calc(14px*var(--s-fz,1))">Siparişiniz teslim edilene kadar burada görünecek.</p><button class="btn ghost small" data-act="ok-dismiss">Tamam</button></div>';
 if(!up.length)return h?'<div class="wrap s-col" style="padding-block:16px 4px">'+h+'</div>':reorderCard(c);
 var o=byId(S.draft.homeOrd);if(!o||up.indexOf(o)<0)o=up[0];
 var today=o.abs===S.demo.abs,canC=canCustCancel(o);
 var head='<div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="font-size:calc(24px*var(--s-fz,1))">'+(today?'Siparişiniz bugün geliyor':'Bekleyen siparişiniz')+'</h2><span class="muted" style="font-size:calc(14px*var(--s-fz,1))">Merhaba '+esc(c.name.split(" ")[0])+'</span></div>'+
  '<div class="muted" style="font-size:calc(14px*var(--s-fz,1))">Sipariş No <b class="num" style="color:var(--s-fg)">'+o.no+'</b>'+(o.sub?' · abonelik':'')+' · '+dayLabel(o.abs)+(today?' (bugün)':'')+', 11:00 – 18:00</div>';
 var body=today?custTrackBox(o):'<div class="delivery-pill">Teslimat günü: <b>'+dayLabel(o.abs)+'</b>. O gün aracımızı buradan canlı takip edebilirsiniz.</div>';
 if(today&&!body)body='<div class="delivery-pill">Aracımız yolda, siparişiniz bugün kapınızda.</div>';
 var items='<ul class="olines">'+S.products.filter(function(p){return o.items[p.id]}).map(function(p){return '<li><span><b class="num">'+o.items[p.id]+' adet</b> '+esc(p.name)+' <span class="muted">'+esc(p.size)+'</span></span><span class="num">'+tl(p.price*o.items[p.id])+'</span></li>'}).join("")+'</ul>'+
  (o.discount?'<div class="row" style="justify-content:space-between;color:var(--s-accent)"><span>İndirim</span><b class="num">– '+tl(o.discount)+'</b></div>':'')+
  '<div class="row" style="justify-content:space-between"><span>'+(o.pay==="havale"?"Havale / EFT":"Kapıda nakit")+'</span><b class="num" style="font-size:calc(20px*var(--s-fz,1))">'+tl(o.total)+'</b></div>'+
  (o.pay==="havale"?(o.paid?'<div style="font-size:calc(14px*var(--s-fz,1));font-weight:700;color:var(--ok)">✓ Havaleniz ulaştı, ödemeniz alındı.</div>':'<div class="muted" style="font-size:calc(13px*var(--s-fz,1))">IBAN: <b style="color:var(--s-fg)">'+esc(S.settings.iban)+'</b> · açıklamaya <b style="color:var(--s-fg)">'+o.no+'</b> yazın. Ödemeniz bize ulaşınca burada "ödemeniz alındı" yazacak.</div>'):'');
 var actions;
 if(canC&&S.draft.editOrd===o.id)actions=orderEditor(o);
 else if(canC)actions='<div class="row"><button class="btn" data-act="ord-edit" data-id="'+o.id+'">Siparişi değiştir</button><button class="btn ghost" data-act="cust-cancel" data-id="'+o.id+'">İptal et</button></div><p class="muted" style="margin:0;font-size:calc(13px*var(--s-fz,1))">'+(today?'Bugün':'Teslimat günü')+' saat '+esc(S.settings.cutoff)+'\'e kadar ürün çıkarıp ekleyebilir ya da iptal edebilirsiniz.</p>';
 else if(o.sub&&o.status==="bekliyor")actions='<p class="muted" style="margin:0;font-size:calc(13px*var(--s-fz,1))">Bu bir abonelik siparişi. Değiştirmek veya atlamak için Hesabım → Aboneliğim.</p>';
 else actions='<p class="muted" style="margin:0;font-size:calc(13px*var(--s-fz,1))">Son değişiklik saati geçti; siparişiniz hazırlanıyor.</p>'+(today?emergencyBox(o):'');
 if(o.sub&&canC&&S.draft.editOrd!==o.id)actions='<p class="muted" style="margin:0;font-size:calc(13px*var(--s-fz,1))">Bu bir abonelik siparişi. Bu haftayı atlamak veya ürünleri değiştirmek için Hesabım → Aboneliğim.</p>';
 var others=up.length>1?'<div class="tchips" style="gap:6px"><span class="muted" style="font-size:calc(13px*var(--s-fz,1));width:100%">Diğer bekleyen siparişleriniz:</span>'+up.map(function(x){return '<button class="tchip'+(x.id===o.id?' on':'')+'" data-act="home-ord" data-id="'+x.id+'">No '+x.no+' · '+dayLabel(x.abs)+'</button>'}).join("")+'</div>':'';
 return '<div class="wrap s-col" style="padding-block:16px 4px">'+h+'<section class="sec hometrack" aria-label="Bekleyen siparişiniz">'+head+body+items+actions+noteEditor(o)+others+'</section></div>';
}
function rateBox(o){if(o.status!=="teslim")return "";if(o.rated)return '<div class="delivery-pill">Değerlendirmeniz için teşekkür ederiz '+esc(o.rated)+'</div>';
 var d=S.draft;return '<div class="card"><b>Siparişinizi nasıl buldunuz?</b><div class="emojis" role="group" aria-label="Puanınız">'+REV_EMO.map(function(e){return '<button type="button" data-act="rate-e" data-v="'+e+'" aria-pressed="'+(d.rateE===e)+'">'+e+'</button>'}).join("")+'</div>'+(d.rateE?'<label class="f">İsterseniz birkaç kelime yazın<textarea class="inp" rows="2" data-draft="rateT">'+esc(d.rateT||"")+'</textarea></label><button class="btn" data-act="rate-send" data-id="'+o.id+'">Gönder</button>':'')+'</div>'}
function reorderCard(c){var past=S.orders.filter(function(o){return o.cid===c.id&&o.status==="teslim"}).sort(function(a,b){return b.abs-a.abs||b.no-a.no});if(!past.length)return "";var o=past[0];
 return '<div class="wrap s-col" style="padding-block:16px 4px"><section class="sec reord"><div><span class="muted" style="font-size:calc(13px*var(--s-fz,1))">Merhaba '+esc(c.name)+', geçen siparişiniz</span><b style="display:block">'+esc(itemsShort(o.items))+'</b><span class="num" style="font-weight:800">'+tl(orderTotal(S,o.items))+'</span></div><button class="btn" data-act="reorder" data-id="'+o.id+'">Tekrar sipariş ver</button></section></div>'}
function orderDone(c){var o=byId(S.draft.justOrdered);if(!o||o.cid!==c.id)return "";
 return '<div class="okbox"><div class="okic" aria-hidden="true">✓</div><h2>'+T("c_thanks")+'</h2><p>Sipariş No <b class="num">'+o.no+'</b> · '+dayLabel(o.abs)+(o.abs===S.demo.abs?' (bugün)':'')+', 11:00 – 18:00</p>'+(o.sub?'<p class="muted" style="margin:0">Aboneliğiniz başladı: her '+GUN[wd(o.abs)]+'.</p>':'')+'<button class="btn big homebtn" data-act="back-shop">← Ana sayfaya dön</button></div>'}
function accOrders(c){
 var pend=pendingOf(c),pn=pend.length?'<div class="delivery-pill">'+pend.length+' bekleyen siparişiniz var; ana sayfanın en üstünde görünüyor. <button class="btn ghost small" data-act="track-open" data-id="'+pend[0].id+'">Ana sayfaya git</button></div>':'';
 var mine=S.orders.filter(function(o){return o.cid===c.id&&o.status!=="bekliyor"}).sort(function(a,b){return b.abs-a.abs||b.no-a.no});
 if(!mine.length)return pn+'<div class="delivery-pill">Henüz teslim edilmiş siparişiniz yok.</div>';
 var o=byId(trackId);if(!o||o.cid!==c.id||mine.indexOf(o)<0)o=mine[0];
 var et=etas()[o.id],step=o.status==="teslim"?3:(o.notified||(o.abs===S.demo.abs&&S.demo.min>=toMin(S.settings.depart))?2:1);
 var h=pn+'<h3 style="font-size:calc(20px*var(--s-fz,1))">Sipariş No '+o.no+(o.sub?' <span class="muted" style="font-size:calc(14px*var(--s-fz,1));font-weight:600">· abonelik</span>':'')+'</h3>';
 if(o.status==="iptal")h+='<div class="delivery-pill">Bu sipariş iptal edildi.</div>';
 else{
  h+='<div class="steps"><div class="'+(step>=1?'on':'')+'">Alındı</div><div class="'+(step>=2?'on':'')+'">Yolda</div><div class="'+(step>=3?'on':'')+'">Teslim edildi</div></div>';
  h+='<div class="delivery-pill">'+(o.status==="teslim"?'Siparişiniz teslim edildi. Afiyet olsun!':(o.notified&&et?'Siparişiniz yaklaşık <b>'+et+' dakika</b> içinde teslim edilecek.':'Teslimat günü: <b>'+dayLabel(o.abs)+'</b>, 11:00 – 18:00 arası'))+'</div>';
 }
 h+=custTrackBox(o)+noteEditor(o)+rateBox(o);
 h+='<div class="card"><div>'+esc(itemsText(S,o.items))+'</div><div class="row" style="justify-content:space-between"><span>Ödeme</span><b>'+(o.pay==="havale"?"Havale / EFT":"Kapıda nakit")+'</b></div><div class="row" style="justify-content:space-between;font-size:calc(20px*var(--s-fz,1))"><b>Toplam</b><b class="num">'+tl(o.total)+'</b></div>'+
  (o.pay==="havale"?'<div class="muted" style="font-size:calc(14px*var(--s-fz,1))">IBAN: <b style="color:var(--s-fg)">'+esc(S.settings.iban)+'</b><br>Açıklamaya sipariş numaranızı ('+o.no+') yazın.</div>':'')+'</div>';
 var canCancel=canCustCancel(o);
 if(canCancel&&S.draft.editOrd===o.id)h+=orderEditor(o);
 else{h+='<div class="row">'+(canCancel?'<button class="btn" data-act="ord-edit" data-id="'+o.id+'">Siparişi değiştir</button><button class="btn ghost" data-act="cust-cancel" data-id="'+o.id+'">Siparişi iptal et</button>':'')+'<button class="btn'+(canCancel?' ghost':'')+'" data-act="reorder" data-id="'+o.id+'">Aynısını tekrar sipariş et</button></div>';
 if(canCancel)h+='<p class="muted" style="margin:0;font-size:calc(14px*var(--s-fz,1))">Teslimat günü saat '+esc(S.settings.cutoff)+'\'e kadar ürün çıkarıp ekleyebilir ya da iptal edebilirsiniz.</p>';}
 if(o.editedAt!=null&&o.status==="bekliyor")h+='<p class="muted" style="margin:0;font-size:calc(13px*var(--s-fz,1))">Bu sipariş '+hm(o.editedAt)+'\'de değiştirildi.</p>';
 if(o.sub&&o.status==="bekliyor")h+='<p class="muted" style="margin:0;font-size:calc(14px*var(--s-fz,1))">Bu bir abonelik siparişi. Değiştirmek veya atlamak için <button class="btn ghost small" data-act="acc-tab" data-id="abonelik">Aboneliğim</button> bölümüne gidin.</p>';
 if(!S.subs.some(function(x){return x.cid===c.id})&&o.status!=="iptal")h+='<div class="card"><b>Her hafta otomatik gelsin mi?</b><div class="muted" style="font-size:calc(14px*var(--s-fz,1))">Bu siparişteki ürünler her hafta seçtiğiniz gün kendiliğinden gelsin.</div>'+(S.draft.sfOrder===o.id?dayChoices(c.zone,S.draft.sfDay==null||S.draft.sfDay===""?null:+S.draft.sfDay,"sfday",'data-draft="sfDay" data-rerender="form"')+'<button class="btn" data-act="sub-from-order" data-id="'+o.id+'"'+(S.draft.sfDay==null||S.draft.sfDay===""?' disabled':'')+'>Aboneliği başlat</button><button class="btn ghost small" data-act="sub-from-cancel" style="justify-self:start">Vazgeç</button>':'<button class="btn ghost" data-act="sub-from-open" data-id="'+o.id+'">Abone ol</button>')+'</div>';
 if(mine.length>1)h+='<div class="card"><b>Tüm siparişlerim</b>'+mine.map(function(x){return '<button class="btn ghost small" data-act="track" data-id="'+x.id+'" style="justify-content:space-between'+(x.id===o.id?';border-color:var(--s-accent)':'')+'"><span>No '+x.no+' · '+dayLabel(x.abs)+'</span><span class="num">'+(x.status==="iptal"?"İptal":tl(x.total))+'</span></button>'}).join("")+'</div>';
 return h;
}
/* --- Abonelik: değişiklikler önce taslakta durur, "Kaydet" ile uygulanır --- */
function subView(s){return S.subDraft[s.id]||s}
function subDraftOf(s){if(!S.subDraft[s.id])S.subDraft[s.id]={day:s.day,items:Object.assign({},s.items),skip:s.skip.slice(),active:s.active};return S.subDraft[s.id]}
function subDirty(s){var d=S.subDraft[s.id];if(!d)return false;return JSON.stringify({a:d.day,b:d.items,c:sortDays(d.skip),e:d.active})!==JSON.stringify({a:s.day,b:s.items,c:sortDays(s.skip),e:s.active})}
function subChanges(s){
 var d=S.subDraft[s.id],out=[];if(!d)return out;
 if(d.day!==s.day)out.push("Teslimat günü: "+GUN[s.day]+" → <b>"+GUN[d.day]+"</b>");
 if(JSON.stringify(d.items)!==JSON.stringify(s.items))out.push("Ürünler: <b>"+(esc(itemsText(S,d.items))||"hiç ürün yok")+"</b>");
 var na=nextSubAbs(d),was=s.skip.indexOf(na)>=0,now=d.skip.indexOf(na)>=0;
 if(was!==now)out.push(now?"<b>"+dayLabel(na)+"</b> teslimatı atlanacak":"<b>"+dayLabel(na)+"</b> teslimatı geri alınacak");
 if(d.active!==s.active)out.push(d.active?"Abonelik <b>yeniden başlayacak</b>":"Abonelik <b>durdurulacak</b>");
 return out;
}
function accSubs(c){
 var subs=S.subs.filter(function(x){return x.cid===c.id});
 if(!subs.length)return '<div class="delivery-pill">Henüz aboneliğiniz yok. Sipariş verirken "Her hafta aynı gün tekrar gelsin" kutusunu işaretleyerek abone olabilirsiniz.</div>';
 return subs.map(custSubCard).join("");
}
function custSubCard(s){
 var v=subView(s),c=S.customers.filter(function(x){return x.id===s.cid})[0]||{},z=zoneBy(c.zone),days=z?sortDays(z.days):[v.day];
 if(days.indexOf(v.day)<0)days.push(v.day);
 var na=nextSubAbs(v),sk=v.skip.indexOf(na)>=0,tot=orderTotal(S,v.items),dirty=subDirty(s),ch=subChanges(s);
 var rows=S.products.map(function(p){var q=v.items[p.id]||0;return '<div class="row" style="justify-content:space-between;border-top:1px solid var(--s-line);padding-top:8px"><div style="min-width:0"><b>'+esc(p.name)+'</b> <span class="muted">· '+esc(p.size)+'</span><div class="muted num" style="font-size:calc(14px*var(--s-fz,1))">'+tl(p.price)+'</div></div><div class="qty"><button type="button" aria-label="Azalt" data-act="sub-dec" data-id="'+s.id+'" data-p="'+p.id+'">–</button><output class="num">'+q+'</output><button type="button" class="plus" aria-label="Artır" data-act="sub-inc" data-id="'+s.id+'" data-p="'+p.id+'">+</button></div></div>'}).join("");
 var curState=!s.active?'Aboneliğiniz <b>durduruldu</b>.':(s.skip.indexOf(nextSubAbs(s))>=0?'<b>'+dayLabel(nextSubAbs(s))+'</b> teslimatı atlanacak.':'Sıradaki teslimat: <b>'+dayLabel(nextSubAbs(s))+'</b>');
 return '<div class="card">'+
  '<div class="delivery-pill">'+curState+'<br><span style="font-weight:400">Kayıtlı aboneliğiniz: her '+GUN[s.day]+', '+esc(itemsText(S,s.items)||"ürün yok")+'</span></div>'+
  dayChoices(c.zone,v.day,"sd-"+s.id,'data-subday="'+s.id+'"')+
  '<div style="display:grid;gap:8px"><b>Her hafta gelecek ürünler</b>'+rows+'</div>'+
  '<div class="row" style="justify-content:space-between;font-size:calc(18px*var(--s-fz,1))"><b>Haftalık tutar</b><b class="num">'+tl(tot)+'</b></div>'+
  (!tot?'<div class="err">En az bir ürün seçin.</div>':'')+
  '<div class="row">'+(v.active?'<button class="btn ghost small" aria-pressed="'+sk+'" data-act="skip-week" data-id="'+s.id+'">'+(sk?'✓ '+dayLabel(na)+' atlanacak · geri al':dayLabel(na)+' teslimatını atla')+'</button><button class="btn ghost small" data-act="sub-pause" data-id="'+s.id+'">Aboneliği durdur</button>':'<button class="btn ghost small" data-act="sub-pause" data-id="'+s.id+'">Aboneliği yeniden başlat</button>')+'</div>'+
  (dirty?'<div style="border:2px solid var(--s-accent);border-radius:12px;padding:12px;display:grid;gap:8px"><b>Kaydedilmemiş değişiklikler</b><ul style="margin:0;padding-left:20px">'+ch.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul><button class="btn big" data-act="sub-save" data-id="'+s.id+'"'+(tot?'':' disabled')+'>Değişiklikleri kaydet</button><button class="btn ghost small" data-act="sub-discard" data-id="'+s.id+'">Vazgeç</button></div>':'<button class="btn" disabled>Kaydedilecek değişiklik yok</button>')+
  '<p class="muted" style="margin:0;font-size:calc(13px*var(--s-fz,1))">"Kaydet"e basmadan hiçbir değişiklik geçerli olmaz. Teslimat günü saat '+esc(S.settings.cutoff)+'\'e kadar kaydedilen değişiklik o haftaya da uygulanır.</p></div>';
}
/* --- Bilgilerim --- */
var INFO_KEYS=["name","zone","street","bina","blok","daire","tarif","note","lat","lng"];
function infoView(c){return S.infoDraft[c.id]||c}
function infoDraftOf(c){if(!S.infoDraft[c.id]){var d={};INFO_KEYS.forEach(function(k){d[k]=c[k]==null?"":c[k]});S.infoDraft[c.id]=d}return S.infoDraft[c.id]}
function infoDirty(c){var d=S.infoDraft[c.id];if(!d)return false;return INFO_KEYS.some(function(k){return String(d[k]==null?"":d[k])!==String(c[k]==null?"":c[k])})}
function accInfo(c){
 var v=infoView(c),z=zoneBy(v.zone),dirty=infoDirty(c),pin=v.lat?{lat:+v.lat,lng:+v.lng}:null;
 var subs=S.subs.filter(function(x){return x.cid===c.id&&x.active});
 var warn="";
 if(z&&v.zone!==c.zone){warn='<div class="delivery-pill">'+esc(v.zone)+' için teslimat günleri: <b>'+(sortDays(z.days).map(function(d){return GUN[d]}).join(", ")||"şu an yok")+'</b>'+subs.filter(function(s){return z.days.indexOf(s.day)<0}).map(function(s){return '<br>Aboneliğinizin günü ('+GUN[s.day]+') bu mahallede yok. Lütfen yeni gününüzü seçin:'}).join("")+'</div>';
  if(subs.some(function(s){return z.days.indexOf(s.day)<0})){var curD=(v.subDay===""||v.subDay==null)?null:+v.subDay;warn+=dayChoices(v.zone,curD,"infoday",'data-info="subDay"')}}
 return '<form class="card" id="info-form" novalidate>'+
 '<label class="f">Telefon numaranız<input class="inp" value="'+esc(c.phone)+'" readonly aria-readonly="true" style="opacity:.7"><span class="h">Numaranızı değiştirmek için bize WhatsApp\'tan yazın.</span></label>'+
 '<label class="f">Adınız soyadınız<input class="inp" data-info="name" value="'+esc(v.name)+'"></label>'+
 '<label class="f">Mahalle<select class="inp" data-info="zone">'+S.zones.map(function(z2){return '<option'+(v.zone===z2.name?' selected':'')+'>'+esc(z2.name)+'</option>'}).join("")+'</select></label>'+warn+
 '<label class="f">Sokak / cadde<input class="inp" data-info="street" value="'+esc(v.street)+'"></label>'+
 '<div class="grid2"><label class="f">Bina no<input class="inp" inputmode="numeric" data-info="bina" value="'+esc(v.bina)+'"></label><label class="f">Daire no<input class="inp" inputmode="numeric" data-info="daire" value="'+esc(v.daire)+'"></label></div><label class="f">Site / blok adı <span class="h">Yoksa "Yok" yazın</span><input class="inp" data-info="blok" placeholder="ör. Güneş Sitesi B Blok" value="'+esc(v.blok)+'"></label>'+
 '<div style="display:grid;gap:8px"><b style="font-size:calc(14px*var(--s-fz,1))">Evinizin yeri</b><span class="muted" style="font-size:calc(13px*var(--s-fz,1))">Taşındıysanız haritada yeni binanızın üstüne dokunun.</span><div class="mapbox" data-act="pick" data-map="acc-map" data-target="info">'+mapSVG({id:"acc-map",pin:pin,box:z?zoomBox(z,150):null,small:!!z,label:"Konum seçme haritası"})+'</div></div>'+
 '<label class="f">Adres tarifi<input class="inp" data-info="tarif" value="'+esc(v.tarif)+'"></label>'+
 '<label class="f">Teslimat notu <span class="h">Örnek: zile basmayın. Her siparişinizde personelimiz görür.</span><input class="inp" data-info="note" value="'+esc(v.note)+'"></label>'+
 
 '<div id="info-err" class="err" role="alert"></div>'+
 '<button class="btn big" type="submit" id="info-save"'+(dirty?'':' disabled')+'>'+(dirty?'Bilgilerimi kaydet':'Kaydedilecek değişiklik yok')+'</button><button class="btn ghost small" type="button" data-act="info-discard" id="info-discard"'+(dirty?'':' hidden')+'>Vazgeç</button>'+
 '<p class="muted" style="margin:0;font-size:calc(13px*var(--s-fz,1))">Kaydettiğinizde yeni adresiniz, henüz yola çıkmamış siparişlerinize ve aboneliğinize de uygulanır.</p></form>';
}
function saveInfo(c){
 var d=S.infoDraft[c.id],err=[];if(!d)return;
 if(String(d.name||"").replace(/[^A-Za-zÇĞİÖŞÜçğıöşü]/g,"").length<2)err.push("Adınızı ve soyadınızı yazın (en az 2 harf).");
 if(!String(d.bina).trim())err.push("Bina numarası gerekli.");
 if(!String(d.daire).trim())err.push("Daire numarası gerekli.");
 if(!String(d.blok||"").trim())err.push("Site veya blok adı gerekli (yoksa \"Yok\" yazın).");
 if(!d.lat)err.push("Haritada evinizin yerine dokunun.");
 var nz=zoneBy(d.zone);if(nz&&d.zone!==c.zone&&S.subs.some(function(s){return s.cid===c.id&&s.active&&nz.days.indexOf(s.day)<0})&&(d.subDay===""||d.subDay==null||nz.days.indexOf(+d.subDay)<0))err.push("Aboneliğiniz için yeni teslimat gününü seçin.");
 if(err.length){document.getElementById("info-err").textContent=err.join(" ");return}
 var zoneChanged=d.zone!==c.zone;
 INFO_KEYS.forEach(function(k){c[k]=(k==="lat"||k==="lng")?+d[k]:d[k]});
 delete S.infoDraft[c.id];
 // Henüz kesinleşmemiş siparişlere yeni adresi uygula
 var moved=0;
 S.orders.forEach(function(o){if(o.cid!==c.id||o.status!=="bekliyor")return;if(o.abs<S.demo.abs||(o.abs===S.demo.abs&&S.demo.min>=cutoffMin()))return;
  ["name","zone","street","bina","blok","daire","tarif","note","lat","lng"].forEach(function(k){o[k]=c[k]});moved++;
  if(zoneChanged&&!o.sub){var z=zoneBy(c.zone);if(z&&z.days.indexOf(wd(o.abs))<0){var nd=nextDelivery(c.zone);if(nd!==null)o.abs=nd}}});
 var msg="Bilgileriniz kaydedildi.";
 if(zoneChanged){var z=zoneBy(c.zone);S.subs.forEach(function(s){if(s.cid!==c.id||!z||!z.days.length||z.days.indexOf(s.day)>=0)return;s.day=(d.subDay!==""&&d.subDay!=null&&z.days.indexOf(+d.subDay)>=0)?+d.subDay:sortDays(z.days)[0];delete S.subDraft[s.id];syncSubOrder(s);msg+=" Aboneliğiniz her "+GUN[s.day]+" olarak güncellendi."})}
 if(moved)msg+=" "+moved+" siparişinize yeni adres uygulandı.";
 render();toast(msg);
}
function syncSubOrder(s){
 // Henüz teslim edilmemiş, kesinleşmemiş bu haftaki abonelik siparişini güncelle
 S.orders.forEach(function(o){
  if(o.subId!==s.id||o.status!=="bekliyor")return;
  var locked=o.abs<S.demo.abs||(o.abs===S.demo.abs&&S.demo.min>=cutoffMin());if(locked)return;
  if(!s.active||s.skip.indexOf(o.abs)>=0||wd(o.abs)!==s.day||!orderTotal(S,s.items)){o.status="iptal";o.subCancel=true;applyStock(S,o.items,1);return}
  if(o.dayEdit)return; /* o güne özel düzenlenmiş */
  o._skip=true;applyStock(S,o.items,1);
  var ok=S.products.every(function(p){return !(s.items[p.id])||availNR(p,o.abs)>=s.items[p.id]});
  delete o._skip;
  if(ok){o.items=Object.assign({},s.items);o.total=orderTotal(S,o.items)}
  applyStock(S,o.items,-1);
 });
}

/* ===== YÖNETİCİ ===== */
function admDayOptions(zone,cur){var z=zoneBy(zone),days=z?sortDays(z.days):[];if(cur!=null&&days.indexOf(cur)<0)days.push(cur);if(!days.length)return '<option value="">Teslimat günü yok</option>';return days.map(function(d){return '<option value="'+d+'"'+(d===cur?' selected':'')+'>Her '+GUN[d]+(z&&z.days.indexOf(d)<0?' (mahallede yok)':'')+'</option>'}).join("")}
function admDaySelect(zone,cur,attrs){return '<select class="inp" style="min-height:36px;padding:4px 8px" '+attrs+'>'+admDayOptions(zone,cur)+'</select>'}
var TABS=[["bugun","Günlük özet"],["siparis","Siparişler"],["stok","Stok"],["urun","Ürünler"],["mahalle","Mahalleler"],["musteri","Müşteriler"],["abone","Abonelikler"],["kampanya","Kampanyalar"],["rapor","Raporlar"],["ziyaret","Ziyaretçiler"],["yorum","Yorumlar"],["iletisim","İletişim"],["gorunum","Site düzenleyici"],["yazilar","Yazı yerleşimi (gelişmiş)"],["ayar","Ayarlar"],["alacak","Alacaklar"]];
var GROUPS=[["Günlük özet",["bugun"]],["Siparişler",["siparis","abone"]],["Alacaklar",["alacak"]],["Ürün ve stok",["stok","urun"]],["Kişiler",["musteri","yorum"]],["Satış ve rapor",["rapor","kampanya","ziyaret"]],["Site görünümü",["gorunum","yazilar"]],["Teslimat ve ayarlar",["mahalle","ayar"]]];
var lastSub={};
function tabName(id){return (TABS.filter(function(t){return t[0]===id})[0]||["",id])[1]}
var PSHORT={milk3:"3 lt süt",milk5:"5 lt süt",butter:"Tereyağı 500 gr",cheese:"Peynir 1 kg",egg15:"Yumurta 15'li",egg30:"Yumurta 30'lu"},PUNIT={milk3:"şişe",milk5:"şişe",butter:"paket",cheese:"paket",egg15:"viyol",egg30:"viyol"};
function pShort(p){return PSHORT[p.id]||(p.name+" "+p.size)}
function qcell(v){return v?'<td class="n">'+v+'</td>':'<td class="n z">–</td>'}
function sumItems(list){var q={};list.forEach(function(o){for(var k in o.items)q[k]=(q[k]||0)+o.items[k]});return q}
function renderAdmin(){
 var pendR=S.reviews.filter(function(r){return!r.ok}).length;
 var h='<div class="panel wrap"><div class="ph"><div><span class="eyebrow">Altın Kızlar Jersey</span><h1>Yönetici paneli</h1><p>'+dayLabel(S.demo.abs)+' · saat '+hm(S.demo.min)+'</p></div>'+(BETA?'':'<span class="chip c-info">Örnek verilerle</span>')+'</div>';
 var dots={yorum:pendR,alacak:debtors().length+hvWaiting().filter(function(o){return o.status==="teslim"}).length},g=GROUPS.filter(function(x){return x[1].indexOf(adminTab)>=0})[0]||GROUPS[0];lastSub[g[0]]=adminTab;
 h+='<div class="tabs gtabs" role="tablist">'+GROUPS.map(function(x){var n=x[1].reduce(function(a,id){return a+(dots[id]||0)},0);return '<button role="tab" aria-selected="'+(x===g)+'" data-act="tab" data-id="'+(lastSub[x[0]]||x[1][0])+'">'+x[0]+(n?'<span class="dot">'+n+'</span>':'')+'</button>'}).join("")+'</div>';
 if(g[1].length>1)h+='<div class="subtabs" role="tablist">'+g[1].map(function(id){return '<button role="tab" aria-selected="'+(adminTab===id)+'" data-act="tab" data-id="'+id+'">'+tabName(id)+(dots[id]?'<span class="dot">'+dots[id]+'</span>':'')+'</button>'}).join("")+'</div>';
 var f={bugun:aToday,siparis:aOrders,stok:aStock,urun:aProducts,mahalle:aZones,musteri:aCustomers,abone:aSubs,kampanya:aCamp,rapor:aReport,ziyaret:aVisitors,yorum:aReviews,iletisim:aContact,gorunum:aLook,yazilar:aTexts,ayar:aSettings,alacak:aDebts}[adminTab];
 return h+f()+'</div>';
}
function prepLine(list){
 var q={};list.forEach(function(o){for(var k in o.items)q[k]=(q[k]||0)+o.items[k]});
 var liters=(q.milk3||0)*3+(q.milk5||0)*5,parts=[];
 if(q.milk5||q.milk3)parts.push('<b>'+(q.milk5||0)+'</b> × 5 lt, <b>'+(q.milk3||0)+'</b> × 3 lt süt ('+liters+' lt)');
 if(q.butter)parts.push('<b>'+q.butter+'</b> tereyağı');
 if(q.cheese)parts.push('<b>'+q.cheese+'</b> peynir');
 if(q.egg30||q.egg15)parts.push('<b>'+(q.egg30||0)+'</b> × 30\'lu, <b>'+(q.egg15||0)+'</b> × 15\'li yumurta');
 S.products.forEach(function(p){if(!PSHORT[p.id]&&q[p.id])parts.push('<b>'+q[p.id]+'</b> × '+esc(p.name+' '+p.size))});
 return parts.length?parts.join(' · '):'Bugün için sipariş yok.';
}
function lowAlerts(){var a=[],d=S.demo.abs,r={milk:remOn(d,"milk"),butter:remOn(d,"butter"),cheese:remOn(d,"cheese"),egg:remOn(d,"egg")};
 if(r.milk<S.low.milk)a.push("Süt "+r.milk+" litre kaldı");
 if(r.butter<=S.low.butter)a.push("Tereyağı "+r.butter+" adet kaldı");
 if(r.cheese<=S.low.cheese)a.push("Peynir "+r.cheese+" adet kaldı");
 if(r.egg<=S.low.egg)a.push("Yumurta "+eggText(Math.max(0,r.egg))+" kaldı");
 S.products.forEach(function(p){if(!PSHORT[p.id]){var rr=remOn(d,p.stock);if(rr<=(S.low.other==null?2:S.low.other))a.push(p.name+" "+p.size+" "+Math.max(0,rr)+" adet kaldı")}});
 return a;
}
function statusChip(o){if(o.status==="iptal")return '<span class="chip c-bad">İptal</span>';if(o.status==="teslim")return '<span class="chip c-ok">Teslim edildi</span>';if(o.notified)return '<span class="chip c-info">Haber verildi</span>';return '<span class="chip c-mute">Bekliyor</span>'}
function itemsList(o){var a=[];S.products.forEach(function(p){var q=o.items[p.id];if(q)a.push(q+" × "+pShort(p))});return a.length?a.join("<br>"):'<span class="note">–</span>'}
/* ----- Yönetici: Siparişler sayfasında düzenle / sil. id "v..." = aboneliğin o günkü, henüz açılmamış siparişi ----- */
var AOE={id:"",a:null,items:null,pay:""};
function aoeClose(){AOE={id:"",a:null,items:null,pay:""};S.draft.aoeNote=""}
function aoSub(id){return id.charAt(0)==="v"?S.subs.filter(function(x){return "v"+x.id===id})[0]:null}
function aoFind(id,a){var o=byId(id);if(o)return o;return subVirt(a).filter(function(x){return x.id===id})[0]||null}
function aoeOpen(id,a){var o=aoFind(id,a);if(!o||o.status!=="bekliyor"){toast("Bu sipariş artık düzenlenemiyor.");return}AOE={id:id,a:a,items:Object.assign({},normItems(o.items)),pay:o.pay};S.draft.aoeNote=o.note||""}
function aoeTotal(o,it){var t=orderTotal(S,it);return Math.max(0,t-(o.discount?scaledDisc(o,t):0))}
function aoeBox(o){var P=S.products.filter(function(p){return !p.hide||o.items[p.id]}),any=orderTotal(S,AOE.items)>0,paid=o.pay==="havale"&&o.paid;
 return '<div class="aoe"><b>'+esc(o.name)+' · '+dayLabel(o.abs)+'</b><div class="aoeg">'+P.map(function(p){var q=AOE.items[p.id]||0;return '<div class="aoep'+(q?' on':'')+'"><span>'+esc(pShort(p))+' <small class="note">'+tl(p.price)+'</small></span><span class="aoeq"><button type="button" data-act="ao-dec" data-id="'+p.id+'" aria-label="'+esc(pShort(p))+' azalt"'+(q?'':' disabled')+'>–</button><output class="num">'+q+'</output><button type="button" data-act="ao-inc" data-id="'+p.id+'" aria-label="'+esc(pShort(p))+' artır">+</button></span></div>'}).join("")+'</div>'+
  '<div class="aoef"><div class="f"><span>Ödeme</span>'+(paid?'<b>Havale · ödendi</b>':'<div class="row" style="gap:6px"><button type="button" class="btn small'+(AOE.pay==="kapida"?'':' ghost')+'" data-act="ao-pay" data-id="kapida">Kapıda</button><button type="button" class="btn small'+(AOE.pay==="havale"?'':' ghost')+'" data-act="ao-pay" data-id="havale">Havale</button></div>')+'</div><label class="f">Not<input class="inp" data-draft="aoeNote" value="'+esc(S.draft.aoeNote||"")+'" placeholder="Örn. kapıya bırakın" autocomplete="off"></label></div>'+
  (o.sub?'<p class="note" style="margin:0">Yalnızca '+dayLabel(o.abs)+' için geçerli olur. Her haftaki ürünleri veya günü değiştirmek için <button type="button" class="linkb" data-act="sub-edit" data-id="'+esc(o.cid)+'"><b>aboneliğini açın</b></button>.</p>':'')+
  '<div id="aoe-err" class="err" role="alert"></div><div class="row" style="gap:8px"><button type="button" class="btn small" data-act="ao-save"'+(any?'':' disabled')+'>Kaydet · '+tl(aoeTotal(o,AOE.items))+'</button><button type="button" class="btn ghost small" data-act="ao-close">Vazgeç</button>'+(any?'':'<span class="note">Bütün ürünleri çıkardınız. Siparişi kaldırmak için Sil\'e basın.</span>')+'</div></div>'}
function aoeSave(){var id=AOE.id,a=AOE.a,o=byId(id),sb=aoSub(id),ni=normItems(AOE.items||{}),note=String(S.draft.aoeNote||"").trim(),bad=[];if(!Object.keys(ni).length)return false;
 if(sb&&!o){if(!aoFind(id,a)){toast("Bu günün siparişi az önce değişti. Listeyi kontrol edin.");aoeClose();return true}}
 else if(!o||o.status!=="bekliyor"){toast("Bu sipariş az önce teslim edilmiş veya iptal edilmiş.");aoeClose();return true}
 var old=o?o.items:sb.items;
 var chk=function(){if(a<S.demo.abs)return [];return S.products.filter(function(p){return (ni[p.id]||0)>(old[p.id]||0)&&availDay(p,a)<ni[p.id]}).map(function(p){return pShort(p)+": en fazla "+availDay(p,a)})};
 if(o){o._skip=true;applyStock(S,old,1);bad=chk();applyStock(S,old,-1);delete o._skip}else{sb.skip.push(a);try{bad=chk()}finally{sb.skip.pop()}}
 if(bad.length){var e=document.getElementById("aoe-err");if(e)e.textContent=bad.join(" · ")+" (stok yetmiyor).";return false}
 if(!o){var c=S.customers.filter(function(x){return x.id===sb.cid})[0];if(!c)return true;o=addOrder(S,c,ni,AOE.pay||"kapida",a,{sub:true,id:subOid(sb,a)});o.subId=sb.id;applyStock(S,ni,-1)}
 else{if(o.pay==="havale"&&o.paid){if(o.paidAmt==null)o.paidAmt=o.total}else o.pay=AOE.pay||o.pay;
  var t=orderTotal(S,ni);o.discount=scaledDisc(o,t);applyStock(S,old,1);applyStock(S,ni,-1);o.items=ni;o.total=t-o.discount;if(a===S.demo.abs)o.changedNew=true}
 if(o.sub)o.dayEdit=true;if((o.note||"")!==note){o.note=note;o.noteAt=S.demo.min;o.noteNew=!!note}
 o.editedAt=S.demo.min;aoeClose();toast(o.name+" güncellendi. Yeni toplam: "+tl(o.total));return true}
function subSkipSet(sb,a,on){var i=sb.skip.indexOf(a);if(on&&i<0)sb.skip.push(a);if(!on&&i>=0)sb.skip.splice(i,1);delete S.subDraft[sb.id];sb.webAt=Date.now();if(sb.web&&DB)DB.doc("weborders/"+sb.web).update({skip:sb.skip.slice(),chAt:sb.webAt}).catch(function(){})}
function aoDel(id,a){var o=byId(id),sb=aoSub(id),v=!o&&sb?aoFind(id,a):null;if(!o&&!v){toast("Bu sipariş az önce değişti. Listeyi kontrol edin.");return}
 var nm=(o||v).name,isS=(o||v).sub;if(!confirm(nm+" · "+dayLabel(a)+" siparişi silinsin mi?"+(isS?"\n\nYalnızca bu gün silinir, aboneliği devam eder.":"")+"\n\nSayfanın altındaki \"Silinen ve iptal edilenler\" bölümünden geri alabilirsiniz."))return;
 if(v)subSkipSet(sb,a,true);else{if(o.status!=="bekliyor"){toast("Bu sipariş artık silinemez.");return}ordDrop(o)}
 if(AOE.id===id)aoeClose();toast(nm+" · "+dayLabel(a)+" siparişi silindi.")}
function subOfO(o){return o&&o.subId?S.subs.filter(function(x){return x.id===o.subId})[0]:null}
function ordDrop(o){cancelOrder(o,"admin");if(o.status!=="iptal")return;o.admDel=true;var sb=subOfO(o);if(sb&&o.abs>=S.demo.abs)subSkipSet(sb,o.abs,true)}
function aoBack(id,a){var o=byId(id),sb=aoSub(id);if(o){if(o.status!=="iptal"||!o.admDel)return;if(o.subId&&S.orders.some(function(x){return x!==o&&x.subId===o.subId&&x.abs===o.abs&&x.status!=="iptal"})){toast("Bu kişinin o gün için başka bir siparişi var.");return}
  var sbo=subOfO(o);if(sbo&&sbo.skip.indexOf(o.abs)>=0)subSkipSet(sbo,o.abs,false);o.status="bekliyor";delete o.admDel;delete o.lateCancel;delete o.lateReason;delete o.lateAt;applyStock(S,o.items,-1);if(o.web){o.webSt="";if(DB)DB.doc("weborders/"+o.web).update({status:"alindi"}).catch(function(){})}toast(o.name+" siparişi geri alındı.")}
 else if(sb){subSkipSet(sb,a,false);toast("Aboneliğin "+dayLabel(a)+" siparişi geri alındı.")}}
function aoGone(sel){var L=S.orders.filter(function(o){return o.abs===sel&&o.status==="iptal"&&!o.subCancel}).map(function(o){return{id:o.id,name:o.name,it:o.items,t:o.total,why:o.admDel?"Siz sildiniz":(o.lateReason||"İptal edildi"),back:!!o.admDel}});
 S.subs.forEach(function(sb){if(!sb.active||sb.day!==wd(sel)||sb.skip.indexOf(sel)<0||S.orders.some(function(o){return o.subId===sb.id&&o.abs===sel&&!o.subCancel}))return;var c=S.customers.filter(function(x){return x.id===sb.cid})[0];if(c)L.push({id:"v"+sb.id,name:c.name,it:sb.items,t:orderTotal(S,sb.items),why:"Abone · bu hafta yok",back:sel>=S.demo.abs})});
 if(!L.length)return "";return '<details class="aogone"'+(S.draft.aoGone?' open':'')+'><summary data-act="ao-gone">Silinen ve iptal edilenler ('+L.length+')</summary>'+L.map(function(x){return '<div class="aogr"><span><b>'+esc(x.name)+'</b> <span class="note">'+itemsList({items:x.it}).replace(/<br>/g,", ")+' · '+tl(x.t)+' · '+esc(x.why)+'</span></span>'+(x.back?'<button class="btn ghost small" data-act="ao-back" data-id="'+x.id+'" data-a="'+sel+'">↩ Geri al</button>':'')+'</div>'}).join("")+'</details>'}
function orderRows(list,actions){
 if(!list.length)return '<p class="note">Bu gün için sipariş yok.</p>';
 var live=list.filter(function(o){return o.status!=="iptal"}),q=sumItems(live),tot=live.reduce(function(a,o){return a+o.total},0),sm=[];
 S.products.forEach(function(p){if(q[p.id])sm.push(q[p.id]+" × "+esc(pShort(p)))});
 return '<div class="tw"><table class="xl ordt"><thead><tr><th>Ad soyad</th><th>Adres</th><th>Ürünler</th><th class="n">Tutar</th><th>Durum</th>'+(actions?'<th></th>':'')+'</tr></thead><tbody>'+list.map(function(o){
  var adr=(o.street?esc(o.street):"")+(o.bina?' No '+esc(o.bina):'')+(o.blok?' '+esc(o.blok):'')+(o.daire?' D '+esc(o.daire):'');
  return '<tr'+(o.status==="iptal"?' class="off"':'')+'><td><button type="button" class="linkb" data-act="cust-open" data-id="'+esc(o.cid||"")+'" data-ph="'+esc(o.phone||"")+'" title="Kişi bilgilerini aç"><b>'+esc(o.name)+'</b></button>'+(o.sub?' <span class="chip c-info">Abone</span>':'')+'<div class="note num">'+esc(o.phone)+'</div></td><td><b>'+esc(o.zone)+'</b><div class="note">'+adr+'</div>'+(o.note?'<span class="chip c-warn">'+esc(o.note)+(!o.virt&&o.status==="bekliyor"?' <button type="button" class="linkb" data-act="ord-note-clear" data-id="'+o.id+'" title="Bu siparişteki notu sil" style="text-decoration:none;color:inherit">✕</button>':'')+'</span>':'')+'</td><td>'+itemsList(o)+'</td><td class="n"><b>'+tl(o.total)+'</b>'+(o.discount?'<div class="note">'+tl(o.discount)+' indirim'+(o.camp?'<br>'+esc(o.camp):'')+'</div>':'')+'<div class="note">'+(o.pay==="havale"?(o.paid?"Havale · ödendi":"Havale · bekleniyor"):"Kapıda")+'</div>'+(o.extraCash?'<div class="note" style="color:var(--ok)">+'+tl(o.extraCash)+' fark nakit alındı</div>':(xDiff(o)?'<div class="note" style="color:var(--bad)">Fark '+tl(xDiff(o))+' nakit alınacak</div>':''))+'</td><td>'+(o.virt?'<span class="chip c-info">Abone · o gün otomatik eklenir</span>':statusChip(o))+crewEditChip(o)+(o.lateCancel?'<div class="note">'+esc(o.lateReason||"")+'</div>':'')+'</td>'+(actions?'<td>'+(o.status==="bekliyor"?'<div class="oact"><button class="btn ghost small" data-act="ao-edit" data-id="'+o.id+'" data-a="'+o.abs+'" aria-expanded="'+(AOE.id===o.id&&AOE.a===o.abs)+'">✏️ Düzenle</button><button class="btn danger small" data-act="ao-del" data-id="'+o.id+'" data-a="'+o.abs+'">Sil</button></div>':'')+'</td>':'')+'</tr>'+(actions&&o.status==="bekliyor"&&AOE.id===o.id&&AOE.a===o.abs?'<tr class="aoer"><td colspan="6">'+aoeBox(o)+'</td></tr>':'')}).join("")+'</tbody></table></div><p class="note" style="margin:8px 0 0"><b>'+live.length+' sipariş</b> · '+(sm.length?sm.join(" · ")+" · ":"")+'<b>'+tl(tot)+'</b></p>';
}
function custLink(name,cid,ph){return '<button type="button" class="linkb" data-act="cust-open" data-id="'+esc(cid||"")+'" data-ph="'+esc(ph||"")+'" title="Kişi bilgilerini aç"><b>'+esc(name)+'</b></button>'}
function itemsShort(items){var L={milk3:"3 lt süt",milk5:"5 lt süt",butter:"tereyağı",cheese:"peynir",egg15:"15'li yumurta",egg30:"30'lu yumurta"},a=[];S.products.forEach(function(p){var q=items[p.id];if(q)a.push((L[p.id]||p.name)+": "+q)});return a.join(" · ")}
var LIVE={},LW={id:null,last:null,sent:0,err:"",wl:null};
function liveFresh(){var best=null;Object.keys(LIVE).forEach(function(k){var v=LIVE[k];if(v&&v.at&&Date.now()-v.at<15*60000&&(!best||v.at>best.at))best=v});return best}
function crewPos(){var v=liveFresh();if(!v)return null;var r=getRoute().map(byId).filter(function(o){return o&&o.status!=="teslim"&&o.status!=="iptal"});return {lat:v.lat,lng:v.lng,at:v.at,target:r[0]?r[0].id:null,live:true}}
function agoTxt(t){var m=Math.round((Date.now()-t)/60000);return m<1?"az önce":m+" dk önce"}
function liveStart(){if(LW.id!=null||!navigator.geolocation||!DB||!AUTHUID)return;
 try{if(navigator.wakeLock)navigator.wakeLock.request("screen").then(function(w){LW.wl=w},function(){})}catch(e){}
 LW.id=navigator.geolocation.watchPosition(function(p){var c=p.coords,now=Date.now(),pt={lat:+c.latitude.toFixed(6),lng:+c.longitude.toFixed(6)};LW.err="";
  var moved=LW.last?dist(LW.last,pt)*1000/1.3:999;if(now-LW.sent<20000&&moved<40)return;LW.last=pt;LW.sent=now;
  var u=FA().currentUser;DB.doc("public/vehicle").set({lat:pt.lat,lng:pt.lng,at:now,abs:S.demo.abs}).catch(function(){});DB.doc("live/"+AUTHUID).set({lat:pt.lat,lng:pt.lng,acc:Math.round(c.accuracy||0),at:now,who:(u&&u.email?(crewPhoneOf(u.email)?"0"+fmtPhone(crewPhoneOf(u.email)):"Yönetici"):"")}).catch(function(){});
  var el=document.getElementById("live-note");if(el)el.textContent="Konumunuz paylaşılıyor ✓ son gönderim "+hm2(now)},
 function(e){LW.err=e&&e.code===1?"izin":"yok";var el=document.getElementById("live-note");if(el)el.textContent=LW.err==="izin"?"Konum izni verilmedi. Telefonun ayarlarından bu siteye konum izni verin.":"Konum alınamıyor; telefonun konumu (GPS) açık mı?"},{enableHighAccuracy:true,maximumAge:15000,timeout:30000})}
function liveStop(){if(LW.id!=null){try{navigator.geolocation.clearWatch(LW.id)}catch(e){}LW.id=null}if(LW.wl){try{LW.wl.release()}catch(e){}LW.wl=null}if(DB&&AUTHUID){DB.doc("live/"+AUTHUID).delete().catch(function(){});DB.doc("public/vehicle").delete().catch(function(){})}}
function hm2(t){var d=new Date(t);return ("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)}
function liveSync(){var cw=S.crew[S.demo.abs]||{},on=view==="personel"&&cw.started&&todayOrders().some(function(o){return o.status!=="teslim"});if(on)liveStart();else if(LW.id!=null)liveStop()}
document.addEventListener("input",function(){if(document.body.classList.contains("pv-on"))pvKick()});document.addEventListener("change",function(){if(document.body.classList.contains("pv-on"))pvKick()});
document.addEventListener("focusout",function(e){if(e.target&&e.target.id==="f-street")setTimeout(acHide,250)});
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible"&&LW.id!=null){LW.sent=0}});
function trackBox(route){
 var cw=S.crew[S.demo.abs]||{},done=route.filter(function(o){return o.status==="teslim"}),cur=route.filter(function(o){return o.status!=="teslim"})[0],et=etas();
 var p=route.length?Math.round(done.length/route.length*100):0,status;
 if(!cw.started)status='<span class="dot"></span> Personel henüz yola çıkmadı.'+(prepItems(route).length?' Araca yüklenen: <b>'+prepItems(route).filter(function(x){return (cw.loaded||{})[x.id]}).length+' / '+prepItems(route).length+'</b> kalem.':'');
 else if(cur){var lv=liveFresh();status='<span class="dot live"></span> Yolda · şu an <b>'+esc(cur.name)+'</b> adresine gidiyor ('+esc(cur.zone)+')'+(et[cur.id]?' · yaklaşık <b>'+et[cur.id]+' dk</b>':'')+'<span class="note" style="display:block">'+(lv?'Araç konumu: '+agoTxt(lv.at)+' güncellendi ('+esc(lv.who||"")+')':'Aracın konumu henüz gelmedi (dağıtıcının telefonunda Personel ekranı açık olmalı).')+'</span>'}
 else status='<span class="dot ok"></span> Dağıtım bitti'+(done.length&&done[done.length-1].deliveredAt?' · son teslimat '+hm(done[done.length-1].deliveredAt):'')+'.';
 var cp=crewPos();
 var mp=(GM.ok||window.L)?'<div id="tmap" class="tmap"></div>':mapSVG({route:route.map(function(o){return{lat:o.lat,lng:o.lng,done:o.status==="teslim",current:cw.started&&cur&&o.id===cur.id}}),truck:cp,box:fitBox(route,1.05),label:"Dağıtım haritası"});
 var rows=route.map(function(o,i){var isCur=cw.started&&cur&&o.id===cur.id,cls=o.status==="teslim"?"done":(isCur?"cur":"");
  var right=o.status==="teslim"?(o.unpaid&&!o.paid?'<span class="chip c-bad">Ödeme alınamadı</span>':'<span class="chip c-ok">✓ '+(o.deliveredAt?hm(o.deliveredAt):'teslim')+'</span>'):(isCur?'<span class="chip c-bad">Şu an gidiliyor</span>':(cw.started&&et[o.id]?'<span class="note num">~'+et[o.id]+' dk</span>':''));
  var mv=o.status==="teslim"?'':'<div class="row" style="gap:6px"><button class="btn ghost small" data-act="rt-mv" data-id="'+o.id+'" data-v="-1">▲ Sırada yukarı al</button><button class="btn ghost small" data-act="rt-mv" data-id="'+o.id+'" data-v="1">▼ Aşağı al</button></div>';
  return '<details class="trow-d"><summary class="trow '+cls+'"><span class="tn num">'+(o.status==="teslim"?'✓':i+1)+(posOf(o)?'':' <span title="Konumu yok">📍?</span>')+'</span><span class="tw2"><b>'+esc(o.name)+'</b> <span class="note">· '+esc(o.zone)+'</span><span class="note" style="display:block">'+esc(itemsShort(o.items))+(o.editedAt!=null?' <span class="chip c-info">'+hm(o.editedAt)+'\'de değiştirildi</span>':'')+crewEditChip(o)+'</span>'+(o.note&&o.status!=="teslim"?'<span class="chip '+(o.noteNew?'c-bad':'c-warn')+'">'+(o.noteNew?'Yeni not: ':'Not: ')+esc(o.note)+'</span>':'')+'</span>'+right+'</summary>'+
   '<div class="od">'+mv+crewEditNote(o)+'<div>'+esc(o.street)+' · Bina '+esc(o.bina)+(o.blok?' · '+esc(o.blok):'')+' · Daire '+esc(o.daire)+'</div><div class="num">'+esc(o.phone)+'</div><div><button type="button" class="btn ghost small" data-act="cust-open" data-id="'+esc(o.cid||"")+'" data-ph="'+esc(o.phone||"")+'">👤 Kişi bilgilerini aç</button></div><div>'+(o.pay==="havale"?'Havale':'Kapıda nakit')+' · <b class="num">'+tl(o.total)+'</b>'+(o.pay==="kapida"&&o.paid?' · ödeme alındı':'')+(o.sub?' · abone':'')+'</div>'+(o.note?'<div><span class="chip c-warn">'+esc(o.note)+'</span></div>':'')+'</div></details>'}).join("");
 return '<div class="box"><div class="row" style="justify-content:space-between"><h2>Bugünün siparişleri ve dağıtım</h2><span class="row"><span class="note">'+(cw.startedAt?'Çıkış: '+hm(cw.startedAt):'')+'</span><button class="btn ghost small" data-act="tab" data-id="siparis">Düzenle / yeni sipariş</button></span></div>'+
  '<div class="tstatus">'+status+'</div><div class="row" style="gap:8px"><button class="btn small" data-act="rt-calc">↻ Sırayı en kısa yola göre yeniden diz</button><span class="note">Sıra çiftlikten (yola çıkıldıysa son teslim edilen yerden) başlayıp en kısa yolu izleyecek şekilde dizilir. ▲▼ ile elle de değiştirebilirsiniz.</span></div><div class="pbar" role="progressbar" aria-valuenow="'+p+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+p+'%"></i></div><div class="note num">'+done.length+' / '+route.length+' teslim edildi · %'+p+'</div>'+
  '<div class="cols2" style="gap:14px"><div class="crewmap">'+mp+'</div><div class="tlist">'+rows+'</div></div>'+
  '<p class="note" style="margin:0"><span class="mleg" style="background:#2f7d4f"></span> teslim edildi &nbsp; <span class="mleg" style="background:#1d4ed8"></span> dağıtım aracı &nbsp; <span class="mleg" style="background:#b0412e"></span> şu an gidilen &nbsp; <span class="mleg" style="background:#3a2a1e"></span> sırada. Personel "Teslim edildi"ye bastıkça burası kendiliğinden güncellenir. Ayrıntı için isme dokunun.</p></div>';
}
function lateBox(){var a=S.demo.abs,lates=S.orders.filter(function(o){return o.abs===a&&o.lateCancel}),sp=surplusToday(),n=surplusN();if(!lates.length&&!n)return "";
 var h='<div class="box" style="border:1.5px solid var(--warn)"><h2>Son dakika iptalleri ve araçtaki fazla ürün</h2>';
 if(lates.length)h+='<div class="tw"><table class="xl"><thead><tr><th>Saat</th><th>Ad soyad</th><th>Mahalle</th><th>Sebep</th>'+S.products.map(function(p){return '<th class="n">'+esc(pShort(p))+'</th>'}).join("")+'<th class="n">Tutar</th><th>Ödeme</th></tr></thead><tbody>'+lates.map(function(o){return '<tr><td class="num">'+hm(o.lateAt)+'</td><td><b>'+esc(o.name)+'</b></td><td>'+esc(o.zone)+'</td><td>'+esc(o.lateReason||"")+'</td>'+S.products.map(function(p){return qcell(o.items[p.id]||0)}).join("")+'<td class="n">'+tl(o.total)+'</td><td>'+(o.pay==="havale"&&o.paid?'<b style="color:var(--bad)">Havale geldi: iade edin veya sonraki siparişe aktarın</b>':o.pay==="havale"?'Havale, para gelmemişti':'Kapıda, ücret alınmadı')+'</td></tr>'}).join("")+'</tbody></table></div>';
 if(!n)return h+'<p class="note" style="margin:0">Fazla ürünlerin hepsi başka birine verildi.</p></div>';
 h+='<div style="border-top:1px solid var(--line);padding-top:10px;display:grid;gap:10px"><b>Araçta kalan fazla ürün</b>'+
  '<div class="row" style="gap:16px"><label class="switch"><input type="checkbox" data-set="surOn"'+(S.settings.surOn!==false?' checked':'')+'> Sitede "Sadece bugün" fırsatı olarak satışa aç</label><label class="f" style="max-width:150px">İndirim (%)<input class="inp num" type="number" min="0" max="80" data-set="surDisc" value="'+(+S.settings.surDisc||0)+'"></label></div>'+
  '<span class="note">Siteye giren herkes ana sayfada görür; sipariş verirse adres personelin listesine bugün eklenir. İsterseniz aşağıdan bugün dağıtım yaptığınız mahallelerdeki birine siz de yazabilirsiniz.</span></div>';
 var sel=S.draft.surAdm||{},msgItems=S.products.filter(function(p){return sp[p.id]}).map(function(p){return sp[p.id]+" "+(PUNIT[p.id]||"adet")+" "+pShort(p).toLocaleLowerCase("tr")}).join(", ");
 h+='<div style="display:grid;gap:8px"><div class="tw"><table class="xl"><thead><tr><th>Ürün</th><th>Birim</th><th class="n">Araçta fazla</th><th class="n">Birine eklenecek</th></tr></thead><tbody>'+S.products.filter(function(p){return sp[p.id]}).map(function(p){var q=sel[p.id]||0;return '<tr><td><b>'+esc(pShort(p))+'</b></td><td>'+(PUNIT[p.id]||"adet")+'</td><td class="n">'+sp[p.id]+'</td><td class="n"><span class="row" style="justify-content:flex-end;flex-wrap:nowrap;gap:6px"><button class="btn ghost small" style="min-height:28px;padding:0 10px" data-act="sur-adm-dec" data-id="'+p.id+'">–</button><b class="num" style="min-width:18px;text-align:center">'+q+'</b><button class="btn ghost small" style="min-height:28px;padding:0 10px" data-act="sur-adm-inc" data-id="'+p.id+'">+</button></span></td></tr>'}).join("")+'</tbody></table></div><b style="font-size:calc(14px*var(--s-fz,1))">Bugün dağıtım yapılan mahallelerde siparişi olmayanlar</b>';
 var zs=todayZones().map(function(z){return z.name}),busy={};S.orders.forEach(function(o){if(o.abs===a)busy[o.cid]=1});
 var cand=S.customers.filter(function(c){return zs.indexOf(c.zone)>=0&&!busy[c.id]}).slice(0,8);
 h+=(cand.length?cand.map(function(c){var msg="Merhaba "+c.name.split(" ")[0]+", Altın Kızlar Jersey Süt Çiftliği'nden yazıyoruz. Bugün aracımızda fazladan "+msgItems+" var. İsterseniz bugün kapınıza getirebiliriz"+(+S.settings.surDisc?" (%"+S.settings.surDisc+" indirimli)":"")+". Bu mesaja EVET yazmanız yeterli.";return '<div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding-top:8px"><span><b>'+esc(c.name)+'</b> · '+esc(c.zone)+'</span><span class="row"><a class="btn wa small" target="_blank" rel="noopener" href="'+waLink(c.phone,msg)+'">Haber ver</a><button class="btn small" data-act="sur-add" data-id="'+c.id+'"'+(Object.keys(sel).length?'':' disabled')+'>Seçilenleri ekle</button></span></div>'}).join(""):'<p class="note" style="margin:0">Bugünkü mahallelerde siparişi olmayan kayıtlı kimse yok.</p>')+'</div>';
 return h+'</div>'}
function stockRows(){var a=S.demo.abs,e=Math.max(0,S.stock.egg),rows=[["Süt","litre",remOn(a,"milk"),S.low.milk,1],["Tereyağı 500 gr","paket",S.stock.butter,S.low.butter,0],["Peynir 1 kg","paket",S.stock.cheese,S.low.cheese,0],["Yumurta","30'lu koli",e,S.low.egg,0,eggText]];
 return '<div class="tw"><table class="xl"><thead><tr><th>Ürün</th><th>Birim</th><th class="n">Kalan stok</th><th class="n">Uyarı sınırı</th><th>Durum</th></tr></thead><tbody>'+rows.map(function(r){var v=r[2],st=v<=0?'<span class="chip c-bad">Tükendi</span>':((r[4]?v<r[3]:v<=r[3])?'<span class="chip c-warn">Az kaldı</span>':'<span class="chip c-ok">Yeterli</span>');return '<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td><td class="n">'+(v<0?'<b style="color:var(--bad)">'+v+'</b>':(r[5]?r[5](v):v))+'</td><td class="n">'+(r[5]?r[5](r[3]):r[3])+'</td><td>'+st+'</td></tr>'}).join("")+'</tbody></table></div><p class="note" style="margin:0">Süt bugünün stoğundan, siparişler düşüldükten sonra kalan miktardır. Yumurta 30\'lu koli olarak yazılır (iki 15\'li = bir 30\'lu).</p>'}
function prepTable(list){var P=S.products,all=list.filter(function(o){return o.status!=="iptal"}),dn=all.filter(function(o){return o.status==="teslim"}),qa=sumItems(all),qd=sumItems(dn);
 var gross=0,net=all.reduce(function(x,o){return x+o.total},0);
 var row=function(p){var t=qa[p.id]||0,d=qd[p.id]||0,am=t*p.price;gross+=am;return '<tr><td><b>'+esc(pShort(p))+'</b></td><td>'+(PUNIT[p.id]||"adet")+'</td><td class="n">'+tl(p.price)+'</td>'+qcell(t)+qcell(d)+qcell(t-d)+'<td class="n">'+(am?tl(am):'–')+'</td></tr>'};
 var milk=P.filter(function(p){return p.stock==="milk"}),rest=P.filter(function(p){return p.stock!=="milk"});
 var lt=function(q){return (q.milk3||0)*3+(q.milk5||0)*5};
 var body=milk.map(row).join("")+'<tr class="sub"><td>Süt toplamı</td><td>litre</td><td></td>'+qcell(lt(qa))+qcell(lt(qd))+qcell(lt(qa)-lt(qd))+'<td></td></tr>'+rest.map(row).join("");
 return '<div class="tw"><table class="xl"><thead><tr><th>Ürün</th><th>Birim</th><th class="n">Birim fiyat</th><th class="n">Sipariş</th><th class="n">Teslim edildi</th><th class="n">Teslim edilecek</th><th class="n">Tutar</th></tr></thead><tbody>'+body+'</tbody><tfoot><tr><td colspan="6">Ürün toplamı</td><td class="n">'+tl(gross)+'</td></tr>'+(gross-net?'<tr class="lite"><td colspan="6">İndirimler</td><td class="n">−'+tl(gross-net)+'</td></tr>':'')+'<tr><td colspan="6">Günlük ciro</td><td class="n">'+tl(net)+'</td></tr></tfoot></table></div>'}
function fdate(a){var d=absDate(a);return ('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+d.getFullYear()}
function debtLeft(o){return Math.max(0,o.total-(o.paidPart||0))}
function openDebts(){return S.orders.filter(function(o){return o.unpaid&&!o.paid})}
function debtors(){var m={};openDebts().forEach(function(o){var k=o.cid||o.phone,d=m[k]=m[k]||{key:k,name:o.name,phone:o.phone,zone:o.zone,list:[],bal:0,first:1e9,last:-1e9};d.list.push(o);d.bal+=debtLeft(o);d.first=Math.min(d.first,o.abs);d.last=Math.max(d.last,o.abs)});return Object.keys(m).map(function(k){var d=m[k];d.list.sort(function(a,b){return a.abs-b.abs||a.no-b.no});return d}).sort(function(a,b){return b.bal-a.bal})}
function debtOf(key){return debtors().filter(function(d){return d.key===key})[0]}
function payDebt(key,amt,method){var d=debtOf(key);if(!d||!(amt>0))return 0;var left=Math.min(amt,d.bal),used=left;d.list.forEach(function(o){if(left<=0)return;var r=debtLeft(o);if(left>=r){o.paidPart=o.total;o.paid=true;o.paidLater=S.demo.min;o.paidAbs=S.demo.abs;left-=r}else{o.paidPart=(o.paidPart||0)+left;left=0}});
 S.payments.push({id:uid(),key:key,name:d.name,amt:used,method:method||"nakit",abs:S.demo.abs,min:S.demo.min});return used}
function debtMsg(d){return "Merhaba "+d.name.split(" ")[0]+", Altın Kızlar Jersey Süt Çiftliği'nden yazıyoruz. "+d.list.map(function(o){return fdate(o.abs)}).join(", ")+" tarihli siparişlerinizden toplam "+tl(d.bal)+" ödemeniz bulunuyor. Bir sonraki teslimatta ödeyebilir ya da havale yapabilirsiniz. IBAN: "+S.settings.iban+" Teşekkür ederiz."}
function hvWaiting(){return S.orders.filter(function(o){return o.pay==="havale"&&!o.paid&&!o.unpaid&&o.status!=="iptal"}).sort(function(a,b){return a.abs-b.abs||a.no-b.no})}
function hvBox(){var all=hvWaiting(),T=S.demo.abs,hq=(S.draft.hvsearch||"").trim().toLocaleLowerCase("tr"),hd=hq.replace(/\D/g,"");
 var W=all.filter(function(o){return !hq||o.name.toLocaleLowerCase("tr").indexOf(hq)>=0||String(o.no).indexOf(hq)>=0||(hd.length>=3&&o.phone.replace(/\D/g,"").indexOf(hd)>=0)});
 var h='<div class="box"><div class="row" style="justify-content:space-between"><h2>Havale bekleyenler</h2>'+(all.length?'<label class="dsearch"><span aria-hidden="true">🔍</span><input class="inp" id="hv-search" type="search" placeholder="Havaledeki isim, telefon veya sipariş no" value="'+esc(S.draft.hvsearch||"")+'" autocomplete="off"></label>':'')+'</div><p class="sub">Bankanıza havale gelince gönderenin adını buraya yazın, kişiyi bulup "Geldi" deyin. Bu işaretleme sadece sizin panelinizde var. Teslim edildiği halde para gelmezse "Gelmedi, borca yaz" ile borçlulara geçer.</p>';
 if(!all.length)return h+'<p class="note" style="margin:0">Bekleyen havale yok.</p></div>';
 if(!W.length)return h+'<p class="note" style="margin:0">"'+esc(S.draft.hvsearch)+'" ile eşleşen havale bulunamadı. Gönderen farklı bir isim yazmış olabilir; telefonla veya tutarla kontrol edin.</p></div>';
 return h+'<div class="tw"><table class="xl"><thead><tr><th></th><th>Ad soyad</th><th>Telefon</th><th class="n">Sipariş no</th><th>Teslimat tarihi</th><th>Durum</th><th class="n">Tutar</th></tr></thead><tbody>'+W.map(function(o){var st=o.status==="teslim"?'<span class="chip c-warn">Teslim edildi, para gelmedi</span>':(o.abs===T?'<span class="chip c-info">Bugün teslim edilecek</span>':'<span class="chip c-mute">Teslimat bekliyor</span>');return '<tr><td><span class="row" style="flex-wrap:nowrap;gap:6px"><button class="btn small" data-act="hv-ok" data-id="'+o.id+'">Geldi</button>'+(o.status==="teslim"?'<button class="btn ghost small" data-act="hv-debt" data-id="'+o.id+'">Gelmedi, borca yaz</button>':'')+'</span></td><td><span style="white-space:nowrap">'+custLink(o.name,o.cid,o.phone)+'</span>'+(o.crewHv?'<div class="note">Kapıda ödemeyip havale diyen</div>':'')+'</td><td style="white-space:nowrap" class="num">'+esc(o.phone)+'</td><td class="n">'+o.no+'</td><td style="white-space:nowrap">'+fdate(o.abs)+' '+GUNK[wd(o.abs)]+'</td><td>'+st+'</td><td class="n"><b>'+tl(o.total)+'</b></td></tr>'}).join("")+'</tbody><tfoot><tr><td colspan="6">Toplam · '+W.length+' havale</td><td class="n">'+tl(W.reduce(function(a,o){return a+o.total},0))+'</td></tr></tfoot></table></div></div>'}
function aDebts(){var D=debtors(),tot=D.reduce(function(a,d){return a+d.bal},0),T=S.demo.abs,old=D.length?Math.max.apply(null,D.map(function(d){return T-d.first})):0;
 var monthPaid=S.payments.filter(function(p){return p.abs>T-30}).reduce(function(a,p){return a+p.amt},0);
 var h='<div class="kpis"><div class="kpi'+(tot?' bad':'')+'"><div class="k">Toplam alacak</div><div class="v num">'+tl(tot)+'</div></div><div class="kpi"><div class="k">Borcu olan kişi</div><div class="v num">'+D.length+'</div></div><div class="kpi"><div class="k">Havale bekleniyor</div><div class="v num">'+tl(hvWaiting().reduce(function(a,o){return a+o.total},0))+'</div></div><div class="kpi"><div class="k">En eski borç</div><div class="v num">'+(D.length?old+' gün':'–')+'</div></div><div class="kpi"><div class="k">Son 30 günde tahsil edilen</div><div class="v num">'+tl(monthPaid)+'</div></div></div>';
 h+=hvBox();
 if(!D.length)h+='<div class="box"><h2>Alacak yok</h2><p class="sub">Herkes ödemesini yapmış. Personel bir teslimatta "Ödeme alınamadı" dediğinde o kişi burada görünür.</p></div>';
 else{
  var dq=(S.draft.dsearch||"").trim().toLocaleLowerCase("tr"),DF=D.filter(function(d){return !dq||(d.name+" "+d.phone+" "+d.zone).toLocaleLowerCase("tr").indexOf(dq)>=0||d.phone.replace(/\D/g,"").indexOf(dq.replace(/\D/g,"")||"#")>=0});
  var rows=DF.map(function(d){return{n:d.name,z:d.zone,ph:d.phone,s:d.list.length,f:fdate(d.first),_f:d.first,l:fdate(d.last),_l:d.last,g:T-d.first,b:d.bal,act:d.key}});
  h+='<div class="box"><div class="row" style="justify-content:space-between"><h2>Borcu olanlar</h2><label class="dsearch"><span aria-hidden="true">🔍</span><input class="inp" id="d-search" type="search" placeholder="İsim, telefon veya mahalle ara" value="'+esc(S.draft.dsearch||"")+'" autocomplete="off"></label></div><p class="sub">Bakiyesi en yüksek olan en üstte. Ayrıntıyı görmek ve ödeme almak için "Aç"a dokunun.</p>'+(DF.length?xl("alacak",[{k:"act",l:"",x:1,f:function(v){return '<button class="btn small'+(S.draft.debtSel===v?'':' ghost')+'" data-act="debt-open" data-id="'+esc(v)+'">'+(S.draft.debtSel===v?'Açık':'Aç')+'</button>'}},{k:"n",l:"Ad soyad",f:function(v,r){return '<span style="white-space:nowrap">'+custLink(v,r&&/^c/.test(r.act||"")?r.act:"",r&&r.ph)+'</span>'}},{k:"z",l:"Mahalle"},{k:"ph",l:"Telefon",f:function(v){return '<span style="white-space:nowrap">'+esc(v)+'</span>'}},{k:"s",l:"Ödenmeyen sipariş",n:1},{k:"f",l:"İlk borç tarihi",sk:"_f"},{k:"l",l:"Son borç tarihi",sk:"_l"},{k:"g",l:"Kaç gündür",n:1,f:function(v){return v+' gün'}},{k:"b",l:"Bakiye",n:1,f:tl,bar:D[0].bal}],rows,{n:DF.length+" kişi",s:DF.reduce(function(a,d){return a+d.list.length},0),b:DF.reduce(function(a,d){return a+d.bal},0)}):'<p class="note" style="margin:0">"'+esc(S.draft.dsearch)+'" ile eşleşen borçlu bulunamadı.</p>')+'</div>';
  var d=S.draft.debtSel&&debtOf(S.draft.debtSel);
  if(d){var q={},paidT=0;d.list.forEach(function(o){for(var k in o.items)q[k]=(q[k]||0)+o.items[k];paidT+=o.paidPart||0});var P=S.products.filter(function(p){return q[p.id]});
   h+='<div class="box debtbox" id="debt-detail"><div class="row" style="justify-content:space-between"><div><h2>'+custLink(d.name,/^c/.test(d.key||"")?d.key:"",d.phone)+'</h2><div class="note">'+esc(d.zone)+' · <span class="num">'+esc(d.phone)+'</span></div></div><div class="debtbal"><span>Birikmiş bakiye</span><b class="num">'+tl(d.bal)+'</b></div></div>'+
    '<div class="tw"><table class="xl"><thead><tr><th>Sipariş tarihi</th><th>Gün</th><th class="n">No</th>'+P.map(function(p){return '<th class="n">'+esc(pShort(p))+'</th>'}).join("")+'<th class="n">Tutar</th><th class="n">Ödenen</th><th class="n">Kalan</th><th>Sebep</th></tr></thead><tbody>'+
    d.list.map(function(o){return '<tr><td>'+fdate(o.abs)+'</td><td>'+GUN[wd(o.abs)]+'</td><td class="n">'+o.no+'</td>'+P.map(function(p){return qcell(o.items[p.id]||0)}).join("")+'<td class="n">'+tl(o.total)+'</td><td class="n'+(o.paidPart?'':' z')+'">'+(o.paidPart?tl(o.paidPart):'–')+'</td><td class="n"><b>'+tl(debtLeft(o))+'</b></td><td>'+esc(o.unpaidReason||"")+'</td></tr>'}).join("")+
    '</tbody><tfoot><tr><td colspan="3">Toplam · '+d.list.length+' sipariş</td>'+P.map(function(p){return qcell(q[p.id]||0)}).join("")+'<td class="n">'+tl(d.list.reduce(function(a,o){return a+o.total},0))+'</td><td class="n">'+(paidT?tl(paidT):'–')+'</td><td class="n">'+tl(d.bal)+'</td><td></td></tr></tfoot></table></div>'+
    '<div class="paybox"><b>Ödeme al</b><div class="row" style="gap:10px;align-items:end"><label class="f" style="max-width:180px">Alınan tutar (₺)<input class="inp num" type="number" min="1" max="'+d.bal+'" id="dp-amt" value="'+d.bal+'"></label><label class="f" style="max-width:180px">Nasıl ödendi<select class="inp" id="dp-m"><option value="nakit">Nakit</option><option value="havale">Havale / EFT</option></select></label><button class="btn" data-act="debt-pay" data-id="'+esc(d.key)+'">Ödemeyi kaydet</button></div><span class="note">Kısmi ödemede tutar en eski siparişten başlayarak düşülür. Tamamı ödenen siparişler listeden kalkar.</span></div>'+
    '<div class="row"><a class="btn wa small" target="_blank" rel="noopener" href="'+waLink(d.phone,debtMsg(d))+'">WhatsApp\'tan hatırlat</a><button class="btn ghost small" data-act="debt-close">Kapat</button></div></div>';}
 }
 var pays=S.payments.slice().sort(function(a,b){return b.abs-a.abs||b.min-a.min});
 if(pays.length)h+='<div class="box"><h2>Tahsilat geçmişi</h2><p class="sub">Sonradan alınan borç ödemeleri.</p>'+xl("tahsil",[{k:"t",l:"Tarih",sk:"_t"},{k:"s",l:"Saat"},{k:"n",l:"Ad soyad"},{k:"m",l:"Ödeme şekli"},{k:"a",l:"Tutar",n:1,f:tl}],pays.map(function(p){return{t:fdate(p.abs),_t:p.abs*2000+p.min,s:hm(p.min),n:p.name,m:p.method==="havale"?"Havale / EFT":"Nakit",a:p.amt}}),{t:"Toplam",a:pays.reduce(function(x,p){return x+p.amt},0)})+'</div>';
 return h}
function aToday(){
 var list=todayOrders(),live=list.filter(function(o){return o.status!=="iptal"});
 var cash=live.filter(function(o){return o.pay==="kapida"}),got=cash.filter(function(o){return o.paid}).reduce(function(x,o){return x+o.total},0);
 var done=live.filter(function(o){return o.status==="teslim"}).length,ciro=live.reduce(function(x,o){return x+o.total},0);
 var al=lowAlerts(),open=S.demo.min<cutoffMin();
 var unT=live.filter(function(o){return o.unpaid&&!o.paid}).reduce(function(x,o){return x+o.total},0),canc=S.orders.filter(function(o){return o.abs===S.demo.abs&&o.status==="iptal"}).length;
 var h='<div class="row" style="justify-content:space-between"><h2 style="font-size:calc(22px*var(--s-fz,1))">Günlük özet</h2><span class="chip '+(open?'c-info':'c-mute')+'">'+(open?'Siparişler '+esc(S.settings.cutoff)+'\'de kapanır':'Bugünün siparişleri kapandı')+'</span></div>';
 h+='<div class="kpis"><div class="kpi"><div class="k">Sipariş</div><div class="v num">'+live.length+'</div></div><div class="kpi"><div class="k">Teslim edildi</div><div class="v num">'+done+' / '+live.length+'</div></div><div class="kpi"><div class="k">Günlük ciro</div><div class="v num">'+tl(ciro)+'</div></div><div class="kpi"><div class="k">Toplanan nakit</div><div class="v num">'+tl(got)+'</div></div>'+(unT?'<div class="kpi bad"><div class="k">Tahsil edilemedi</div><div class="v num">'+tl(unT)+'</div></div>':'')+(canc?'<div class="kpi"><div class="k">İptal</div><div class="v num">'+canc+'</div></div>':'')+'</div>';
 var warn=[];
 if(al.length)warn.push('Stok azaldı: '+al.map(function(x){return esc(x.split(" ")[0])}).join(", ")+' <button class="btn small ghost" data-act="tab" data-id="stok">Stoğa git</button>');
 if(warn.length)h+='<div class="alert c-warn" style="display:grid;gap:6px">'+warn.map(function(w){return '<div>'+w+'</div>'}).join("")+'</div>';
 var nxd=S.orders.filter(function(o){return o.abs>=S.demo.abs&&o.status==="bekliyor"&&!o.virt}).map(function(o){return o.abs}).sort(function(x,y){return x-y})[0];
 if(nxd!=null)h+='<div class="routinbar"><span>🚚 <b>'+dayLabel(nxd)+(nxd===S.demo.abs?' (bugün)':'')+'</b> için '+S.orders.filter(function(o){return o.abs===nxd&&o.status==="bekliyor"&&!o.virt}).length+' teslimat hazır'+(S.orders.some(function(o){return o.virt&&o.abs===nxd})?' <span class="note">(abonelerin siparişleri o gün gelince eklenir)</span>':'')+'</span><button class="btn small routinbtn" data-act="routin-dl" data-id="'+nxd+'">⬇ Routin dosyasını indir</button></div>';
 h+=lateBox();
 h+='<div class="box"><h2>Hazırlık ve satış tablosu</h2>'+prepTable(list)+'</div><div class="box"><div class="row" style="justify-content:space-between"><h2>Stok durumu</h2><button class="btn ghost small" data-act="tab" data-id="stok">Düzenle</button></div>'+stockRows()+'</div>';
 var HW=hvWaiting().filter(function(o){return o.abs<=S.demo.abs});if(HW.length)h+='<div class="alert c-info row" style="justify-content:space-between"><span><b>'+HW.length+' havale</b> onay bekliyor ('+tl(HW.reduce(function(a,o){return a+o.total},0))+'). Bankanıza geldiyse işaretleyin.</span><button class="btn small" data-act="tab" data-id="alacak">Havalelere bak</button></div>';
 var DD=debtors();if(DD.length)h+='<div class="alert c-bad row" style="justify-content:space-between"><span><b>Toplam alacak: '+tl(DD.reduce(function(a,d){return a+d.bal},0))+'</b> · '+DD.length+' kişinin ödenmemiş siparişi var.</span><button class="btn small" data-act="tab" data-id="alacak">Alacaklara git</button></div>';
 if(!list.length)return h+'<div class="box"><h2>Bugün teslimat yok</h2><p class="sub">Bugün için sipariş bulunmuyor.</p></div>';
 var route=getRoute().map(byId).filter(function(o){return o&&o.status!=="iptal"});
 h+=trackBox(route);
 return h;
}
function subVirt(a){if(isClosed(a))return [];var out=[];subOpen(a).forEach(function(sb){var c=S.customers.filter(function(x){return x.id===sb.cid})[0];if(!c||!orderTotal(S,sb.items))return;out.push({id:"v"+sb.id,virt:1,no:1e9,cid:c.id,name:c.name,phone:c.phone,zone:c.zone,street:c.street,bina:c.bina,blok:c.blok||"",daire:c.daire,note:c.note||"",items:sb.items,pay:"kapida",abs:a,status:"bekliyor",paid:false,sub:true,total:orderTotal(S,sb.items)})});return out}
function ordCount(a){return S.orders.filter(function(o){return o.abs===a&&o.status!=="iptal"}).length+subVirt(a).length}
function ordSel(){var d=S.draft.ordDay;if(d!=null&&isFinite(d))return +d;var t=S.demo.abs;if(ordCount(t))return t;var up=S.orders.filter(function(o){return o.abs>t&&o.status!=="iptal"}).map(function(o){return o.abs}).sort(function(x,y){return x-y});return up.length?up[0]:t}
function aOrders(){
 var cs=S.customers.slice().sort(function(a,b){return a.name.localeCompare(b.name,"tr")});
 var fh='<div class="box"><h2>Müşteri adına sipariş gir</h2><p class="sub">Telefonla veya WhatsApp\'tan sipariş veren müşteriler için. Sipariş aynı listeye ve aynı rotaya girer.</p>'+
 '<form id="adm-order" class="aoform"><div class="aorow"><label class="f">Müşteri<select class="inp" id="ao-c">'+cs.map(function(c){return '<option value="'+c.id+'">'+esc(c.name)+' · '+esc(c.zone)+'</option>'}).join("")+'</select></label><label class="f">Ödeme<select class="inp" id="ao-pay"><option value="kapida">Kapıda nakit</option><option value="havale">Havale / EFT</option></select></label></div>'+
 '<div class="aoprods">'+S.products.map(function(p){var av=avail(S,p);return '<label class="aop'+(av<=0?' off':'')+'"><span class="aon">'+esc(p.name)+'</span><span class="aos">'+esc(p.size)+' · Stok <b class="num">'+av+'</b></span><input class="inp num" type="number" min="0" max="'+av+'" value="0" id="ao-'+p.id+'"'+(av<=0?' disabled':'')+'></label>'}).join("")+'</div><div class="aofoot"><button class="btn" type="submit">Siparişi kaydet</button></div></form></div>';
 var sel=ordSel(),t0=S.demo.abs,chips=[],seen={};
 for(var k=0;k<45&&chips.length<8;k++){var a=t0+k;if(ordCount(a)||(k>0&&serviceDay(a))||k===0){if(!seen[a]){seen[a]=1;chips.push(a)}}}
 if(!seen[sel])chips.push(sel);chips.sort(function(x,y){return x-y});
 var h='<div class="box ordhead"><div class="row" style="gap:8px;align-items:end;flex-wrap:wrap"><label class="f" style="margin:0">Gün seçin<input class="inp" type="date" id="ord-date" value="'+isoOf(sel)+'"></label><button class="btn ghost small" data-act="ord-day" data-id="-1">‹ Önceki gün</button><button class="btn ghost small" data-act="ord-day" data-id="1">Sonraki gün ›</button><button class="btn ghost small" data-act="ord-day" data-id="today">Bugün</button></div>'+
  '<div class="stabs" role="tablist" style="margin-top:10px">'+chips.map(function(x){var dt=absDate(x),n=ordCount(x);return '<button role="tab" class="stab'+(x===sel?' on':'')+'" aria-selected="'+(x===sel)+'" data-act="ord-day" data-id="'+x+'"><b>'+(x===t0?'Bugün':GUNK[wd(x)])+'</b><small class="num">'+dt.getDate()+' '+AYK[dt.getMonth()]+' · '+n+'</small></button>'}).join("")+'</div></div>';
 var list=S.orders.filter(function(o){return o.abs===sel}).sort(function(a,b){return a.no-b.no}).concat(subVirt(sel)),nb=list.filter(function(o){return o.status==="bekliyor"&&!o.virt}).length;
 h+='<div class="box"><div class="row" style="justify-content:space-between"><h2>'+dayLabel(sel)+(sel===t0?' · bugün':'')+(isClosed(sel)?' · <span class="chip c-warn">Kapalı gün</span>':'')+'</h2>'+(nb?'<button class="btn small routinbtn" data-act="routin-dl" data-id="'+sel+'">⬇ Routin dosyası ('+nb+' durak)</button>':'')+'</div>'+orderRows(list.filter(function(o){return o.status!=="iptal"}),true)+aoGone(sel)+'</div>';
 h+=S.draft.aoOpen?fh.replace('<div class="box">','<div class="box"><div class="row" style="justify-content:flex-end"><button class="btn ghost small" data-act="ao-toggle">Kapat</button></div>',1):'<div class="box"><div class="row" style="justify-content:space-between"><div><b>Müşteri adına sipariş gir</b><div class="note">Telefonla veya WhatsApp\'tan gelen siparişler için</div></div><button class="btn ghost" data-act="ao-toggle">＋ Sipariş gir</button></div></div>';
 return h;
}
function stockDays(){var out=[];for(var k=0;k<21&&out.length<12;k++){var a=S.demo.abs+k;if(serviceDay(a))out.push(a)}return out}
function poolTable(){var rows=[["Tereyağı 500 gr","butter",function(v){return v+" adet"}],["Kızartmalık peynir 1 kg","cheese",function(v){return v+" adet"}],["Yumurta","egg",function(v){return eggText(Math.max(0,v))}]];
 S.products.filter(isCustomProd).forEach(function(p){rows.push([p.name+" "+p.size,p.stock,function(v){return v+" adet"}])});
 var any=rows.some(function(r){return subReserve(S.demo.abs,r[1])>0});
 return '<div class="tw" style="margin-top:12px"><table class="xl"><thead><tr><th>Ürün</th><th class="n">Girdiğiniz stok</th><th class="n">Abonelere ayrılan</th><th class="n">Müşteri sitesinde kalan</th></tr></thead><tbody>'+rows.map(function(r){var st=Math.max(0,S.stock[r[1]]||0),rv=subReserve(S.demo.abs,r[1]),rm=st-rv;return '<tr><td><b>'+esc(r[0])+'</b></td><td class="n">'+r[2](st)+'</td><td class="n">'+(rv?r[2](rv):'–')+'</td><td class="n" style="font-weight:800;color:'+(rm<=0?'var(--bad)':'var(--ok)')+'">'+(rm<0?'Eksik '+r[2](-rm):r[2](rm))+'</td></tr>'}).join("")+'</tbody></table></div>'+(any?'<p class="note" style="margin:6px 0 0">Haftalık aboneler öncelikli olduğu için, onlara ayrılan miktar müşteri sitesindeki stoktan düşülür. Müşteri sitesinde "Son X adet" görünmesinin nedeni genellikle budur.</p>':'')}
function aStock(){
 var sel=S.draft.stockDay==null?"def":S.draft.stockDay,days=stockDays();if(sel!=="def"&&days.indexOf(+sel)<0)sel="def";
 var isDef=sel==="def",a=isDef?null:+sel,own=!isDef&&S.dayStock[a]&&S.dayStock[a].milk!=null,mv=isDef?S.stock.milk:stockFor(a).milk,e=S.stock.egg;
 var zn=function(x){return S.zones.filter(function(z){return z.days.indexOf(wd(x))>=0}).map(function(z){return z.name.replace(" (Hasırcılar)","")}).join(", ")};
 var h='<div class="box"><h2>Süt stoğu</h2><p class="sub" style="margin:0">Süt her gün tazelendiği için gün gün tutulur. <b>Varsayılan</b>a yazdığınız miktar, ayrıca girmediğiniz bütün teslimat günlerinde kullanılır. Farklı olacak bir gün varsa üstten o günü seçip yazın.</p>'+
  '<div class="stabs" role="tablist"><button role="tab" class="stab'+(isDef?' on':'')+'" aria-selected="'+isDef+'" data-act="stock-day" data-id="def"><b>Varsayılan</b><small>Her gün</small></button>'+
  days.map(function(x){var on=sel==x,cust=S.dayStock[x]&&S.dayStock[x].milk!=null,dt=absDate(x);return '<button role="tab" class="stab'+(on?' on':'')+'" aria-selected="'+on+'" data-act="stock-day" data-id="'+x+'"><b>'+(x===S.demo.abs?'Bugün':GUNK[wd(x)])+'</b><small class="num">'+dt.getDate()+' '+AYK[dt.getMonth()]+'</small>'+(cust?'<i class="cdot" title="Bu güne özel"></i>':'')+'</button>'}).join("")+'</div>';
 if(isDef){h+='<label class="f" style="max-width:320px">Her gün için süt (litre)<input class="inp num" type="number" min="0" data-stock="milk" value="'+mv+'"></label>';
  h+='<div class="tw"><table class="xl"><thead><tr><th>Gün</th><th class="n">Stok</th><th class="n">Abonelere ayrılan</th><th class="n">Siparişlerde</th><th class="n">Müşteriye kalan</th></tr></thead><tbody>'+days.map(function(x){var st=stockFor(x).milk,us=usedOn(x,"milk"),rv=subReserve(x,"milk"),rm=st-us-rv;return '<tr><td><b>'+dayLabel(x)+'</b></td><td class="n">'+st+' lt</td><td class="n">'+rv+' lt</td><td class="n">'+us+' lt</td><td class="n" style="font-weight:800;color:'+(rm<=0?'var(--bad)':'var(--ok)')+'">'+(rm<0?'Eksik '+(-rm):rm)+' lt'+(rm<=0?' · sitede Tükendi':'')+'</td></tr>'}).join("")+'</tbody></table></div><p class="note" style="margin:0">Haftalık aboneler öncelikli olduğu için, onlara ayrılan süt müşteri sitesindeki stoktan düşülür.</p>';}
 else{var u=usedOn(a,"milk"),rs=subReserve(a,"milk"),rem=mv-u-rs;
  h+='<div class="row" style="justify-content:space-between"><div><b style="font-size:calc(17px*var(--s-fz,1))">'+dayLabel(a)+(a===S.demo.abs?' · bugün':'')+'</b><div class="note">Teslimat: '+esc(zn(a))+'</div></div>'+(own?'<span class="chip c-info">Bu güne özel</span>':'<span class="chip c-mute">Varsayılan kullanılıyor</span>')+'</div>'+
   '<label class="f" style="max-width:320px">Bu gün için süt (litre)<input class="inp num" type="number" min="0" data-stock="milk" value="'+mv+'"></label>'+
   '<div class="milkbar" style="grid-template-columns:repeat(4,1fr);max-width:640px"><div><span>Stok</span><b class="num">'+mv+' lt</b></div><div><span>Abonelere ayrılan</span><b class="num">'+rs+' lt</b></div><div><span>Siparişlerde</span><b class="num">'+u+' lt</b></div><div><span>Müşteriye kalan</span><b class="num" style="color:'+(rem<0?'var(--bad)':rem===0?'var(--warn)':'var(--ok)')+'">'+(rem<0?'Eksik '+(-rem):rem)+' lt</b></div></div>'+(rem<=0?'<div class="alert c-warn">Bu gün için müşteri sitesinde süt <b>Tükendi</b> görünür: stoğun tamamı abonelere ve verilmiş siparişlere ayrıldı.</div>':'')+
   '<div class="row">'+(own?'<button class="btn ghost small" data-act="stock-reset" data-id="'+a+'">Varsayılana döndür</button>':'')+'<button class="btn ghost small" data-act="stock-copy" data-id="'+a+'">Sonraki '+GUN[wd(a)]+' günlerine de uygula</button></div>';}
 h+='</div>';
 h+='<div class="box"><h2>Tereyağı, peynir ve yumurta</h2><p class="sub">Bu ürünlerin stoğu tek bir yerde tutulur ve hangi gün için sipariş verilirse verilsin <b>satıldıkça düşer</b>. Siz güncellemezseniz sıfıra iner ve sitede "Tükendi" görünür. Yeni ürün hazırladığınızda buraya elinizdeki toplam miktarı yazın.</p>'+
  '<div class="grid2"><label class="f">Tereyağı 500 gr (adet) <span class="h">Şu an: '+S.stock.butter+' adet</span><input class="inp num" type="number" min="0" data-stock="butter" value="'+S.stock.butter+'"></label>'+
  '<label class="f">Kızartmalık peynir 1 kg (adet) <span class="h">Şu an: '+S.stock.cheese+' adet</span><input class="inp num" type="number" min="0" data-stock="cheese" value="'+S.stock.cheese+'"></label>'+
  '<label class="f">Yumurta (30\'lu adet) <span class="h">Şu an: '+eggText(Math.max(0,e))+'. İki 15\'li satılınca bir 30\'lu düşer.</span><input class="inp num" type="number" min="0" data-stock="egg30" value="'+Math.floor(Math.max(0,e)/2)+'"></label></div>'+
  '<label class="switch"><input type="checkbox" data-stock="eggHalf"'+(e%2?' checked':'')+'> Ayrıca 1 adet 15\'li var</label>'+poolTable()+'</div>';
 var oth=S.products.filter(isCustomProd);if(oth.length)h+='<div class="box"><h2>Diğer ürünlerin stoğu</h2><p class="sub">Yeni eklediğiniz ürünler. Satıldıkça düşer; sıfıra inince sitede "Tükendi" görünür.</p><div class="aoprods">'+oth.map(function(p){return '<label class="aop"><span class="aon">'+esc(p.name)+'</span><span class="aos">'+esc(p.size)+'</span><input class="inp num" type="number" min="0" data-ostock="'+esc(p.id)+'" value="'+Math.max(0,S.stock[p.stock]||0)+'"></label>'}).join("")+'</div></div>';
 return h+'<div class="box"><h2>Azalma uyarısı</h2><p class="sub">Stok bu sayıların altına inince panelin üstünde uyarı çıkar.</p><div class="grid2"><label class="f">Süt (litre)<input class="inp num" type="number" data-low="milk" value="'+S.low.milk+'"></label><label class="f">Tereyağı (adet)<input class="inp num" type="number" data-low="butter" value="'+S.low.butter+'"></label><label class="f">Peynir (adet)<input class="inp num" type="number" data-low="cheese" value="'+S.low.cheese+'"></label><label class="f">Yumurta (yarım 30\'lu sayısı)<input class="inp num" type="number" data-low="egg" value="'+S.low.egg+'"></label></div></div>';
}
function newProdBox(){var n=S.draft.newProd;
 if(!n)return '<div class="box addprod"><div class="row" style="justify-content:space-between"><div><h2>Yeni ürün</h2><p class="sub" style="margin:2px 0 0">Satışa yeni bir ürün ekleyin. Sitede, siparişlerde ve stokta kendiliğinden görünür.</p></div><button class="btn" data-act="np-open">＋ Yeni ürün ekle</button></div></div>';
 return '<div class="box addprod cmpf"><h2>Yeni ürün ekle</h2><div class="aorow"><label class="f">Ürün adı<input class="inp" id="np-name" placeholder="ör. Süzme yoğurt" value="'+esc(n.name||"")+'" autocomplete="off"></label><label class="f">Boyut / miktar<input class="inp" id="np-size" placeholder="ör. 1 kilogram" value="'+esc(n.size||"")+'" autocomplete="off"></label></div><div class="aorow"><label class="f">Fiyat (₺)<input class="inp num" id="np-price" type="number" min="0" value="'+esc(n.price||"")+'"></label><label class="f">Elinizdeki stok (adet)<input class="inp num" id="np-stock" type="number" min="0" value="'+esc(n.stock||"")+'"></label></div><label class="f">Açıklama <span class="h">İsteğe bağlı. Müşteri ürüne dokununca görür</span><textarea class="inp" id="np-desc" rows="2">'+esc(n.desc||"")+'</textarea></label><p class="err" id="np-err"></p><div class="row" style="gap:8px"><button class="btn" data-act="np-save">Ürünü ekle</button><button class="btn ghost" data-act="np-cancel">Vazgeç</button></div><p class="note">Fotoğrafı ürün eklendikten sonra aşağıdaki kartından yükleyebilirsiniz.</p></div>'}
function isCustomProd(p){return !PSHORT[p.id]}
function aProducts(){
 return newProdBox()+'<div class="box cmpf"><h2>Ürünler ve fiyatlar</h2><p class="sub">Fiyat değişikliği hemen sitede görünür.</p>'+S.products.map(function(p,i){return '<div class="paste-row"><div class="photo" style="width:120px;height:auto;aspect-ratio:var(--pratio,1/1);background:var(--sunk);border-color:var(--line);color:var(--muted)">'+(p.photo?'<img alt="" src="'+U(p.photo)+'">':'Fotoğraf yok')+'</div><div style="display:grid;gap:10px;min-width:0"><div class="grid2"><label class="f">Ürün adı<input class="inp" data-prod="'+i+'" data-k="name" value="'+esc(p.name)+'"></label><label class="f">Boyut<input class="inp" data-prod="'+i+'" data-k="size" value="'+esc(p.size)+'"></label></div><div class="grid2"><label class="f">Açıklama <span class="h">Müşteri ürüne dokununca görür</span><textarea class="inp" rows="2" data-prod="'+i+'" data-k="desc">'+esc(p.desc||(PDESC[p.id]||[""])[0])+'</textarea></label><label class="f">Saklama koşulları <span class="h">Müşteri ürüne dokununca görür</span><textarea class="inp" rows="2" data-prod="'+i+'" data-k="store">'+esc(p.store||(PDESC[p.id]||["",""])[1])+'</textarea></label></div><div class="row"><label class="f" style="max-width:160px">Fiyat (₺)<input class="inp num" type="number" min="0" data-prod="'+i+'" data-k="price" value="'+p.price+'"></label><label class="f" style="max-width:230px">"Son X adet" uyarı sınırı <span class="h">Müşteri sitesinde kalan bu sayıya veya altına inince uyarı çıkar. 0 yazarsanız hiç çıkmaz</span><input class="inp num" type="number" min="0" data-prod="'+i+'" data-k="warn" value="'+lowWarn(p)+'"></label><label class="btn ghost small" style="align-self:end">Fotoğraf değiştir<input type="file" accept="image/*" data-photo="'+i+'" hidden></label>'+(p.photo?'<button class="btn ghost small" style="align-self:end" data-act="edit-photo" data-id="'+i+'">✂ Yerleşimi düzenle</button><button class="btn ghost small" style="align-self:end" data-act="rm-photo" data-id="'+i+'">Kaldır</button>':'')+(isCustomProd(p)?'<button class="btn ghost small zs-del" style="align-self:end" data-act="prod-del" data-id="'+esc(p.id)+'">Ürünü sil</button>':'')+'</div></div></div>'}).join("")+'</div>';
}
function ZS(){var z=S.draft.zs;if(!z||typeof z!=="object")z=S.draft.zs={mode:"idle",poly:[],days:[],name:"",showMah:true};if(!zoneBy(z.sel||"")&&(z.mode==="sel"||z.mode==="edit"||z.mode==="redraw"))z.mode="idle";return z}
function zsMahIn(P){var out=[];if(!P||P.length<3)return out;var MPs=S.mahPos||{};ILCELER().forEach(function(il){sak()[il].forEach(function(m){var q=MPs[imKey(il,m)];if(q&&q.length===2&&pip(q,P))out.push({il:il,m:m,z:zoneOfIM(il,m)})})});return out}
function zsMahHtml(L,self,rm){if(!L.length)return '<span class="note">'+(mpReady()?'Bu alanın içinde mahalle merkezi yok.':'Mahalle konumları hazırlanıyor…')+'</span>';var G={};L.forEach(function(x){(G[x.il]=G[x.il]||[]).push(x)});
 return Object.keys(G).map(function(il){return '<div class="zs-il"><b>'+esc(il)+'</b> <small>('+G[il].length+')</small><div>'+G[il].map(function(x){var other=x.z&&x.z!==self;var k=imKey(x.il,x.m),man=self&&S.zoneMan&&S.zoneMan[self]&&(S.zoneMan[self].add||[]).indexOf(k)>=0;return '<span class="zs-m'+(other?' other':'')+(man?' man':'')+'"'+(other?' title="Şu an '+esc(x.z)+' bölgesinde; kaydedince buraya geçer"':man?' title="Elle eklendi"':'')+'>'+esc(x.m)+(other?' ↔':'')+(rm?'<button type="button" class="zs-x" data-act="zs-mrem" data-id="'+esc(k)+'" aria-label="'+esc(x.m)+' mahallesini bu bölgeden çıkar">×</button>':'')+'</span>'}).join("")+'</div></div>'}).join("")}
function zsAddRes(){var z=ZS(),q=rtNorm(z.addq||"");if(!q)return '';var R=[];ILCELER().forEach(function(il){sak()[il].forEach(function(m){var k=rtNorm(m);if(k.indexOf(q)>=0)R.push({il:il,m:m,st:k.indexOf(q)===0?0:1})})});R.sort(function(a,b){return a.st-b.st||a.m.localeCompare(b.m,'tr')});
 return R.slice(0,5).map(function(x){var cz=zoneOfIM(x.il,x.m);return '<button type="button" class="mahbtn" data-act="zs-madd" data-id="'+esc(imKey(x.il,x.m))+'">'+esc(x.m)+' <span>'+esc(x.il)+(cz?' · şu an '+esc(cz):'')+'</span></button>'}).join('')+(R.length?'':'<span class="mahmore">Bulunamadı.</span>')}
function mpReady(){var n=0,z=0,MPs=S.mahPos||{};ILCELER().forEach(function(il){sak()[il].forEach(function(m){var v=MPs[imKey(il,m)];if(v!==undefined)n++;if(v===0)z++})});return n>=673&&(S.mahPosV===2||!z)}
function zsDays(sel,attr){var order=[1,2,3,4,5,6,0];return '<div class="zs-days">'+order.map(function(d){var on=sel.indexOf(d)>=0;return '<button type="button" class="zs-day'+(on?' on':'')+'" data-act="'+attr+'" data-id="'+d+'" aria-pressed="'+on+'">'+GUNK[d]+'</button>'}).join("")+'</div>'}
function zsPanel(){var z=ZS(),h="",prog='<div class="brushnote" id="mp-prog"'+(MP.run?'':' hidden')+'>⏳ Mahallelerin haritadaki yerleri hazırlanıyor: <b>'+MP.i+' / '+MP.n+'</b></div>';
 if(z.mode==="draw"||z.mode==="redraw"){var n=(z.poly||[]).length;
  return '<div class="zs-step"><b>'+(z.mode==="redraw"?esc(z.sel)+' sınırını yeniden çizin':'Yeni bölgeyi çizin')+'</b><ol class="zs-howto"><li>Haritada bölgenin köşelerine sırayla tıklayın.</li><li>Şekli kapatmak için <b>ilk noktaya</b> (büyük beyaz nokta) tıklayın ya da son noktaya çift tıklayın.</li></ol><p class="note" id="zs-cnt">'+(n?n+' köşe konuldu':'Henüz köşe yok')+'</p><div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn small" data-act="zs-close"'+(n<3?' disabled':'')+'>Şekli kapat</button><button class="btn ghost small" data-act="zs-undo"'+(n?'':' disabled')+'>Son köşeyi geri al</button><button class="btn ghost small" data-act="zs-cancel">Vazgeç</button></div></div>'+prog}
 if(z.mode==="new"){var L=zsMahIn(z.poly),cs=polyInside(z.poly).length;
  return '<div class="zs-step"><b>Yeni bölge</b><p class="note">Köşeleri sürükleyerek sınırı düzeltebilirsiniz.</p><label class="f">Bölgenin adı<input class="inp" id="zs-name" placeholder="ör. Söğütlü merkez" value="'+esc(z.name||"")+'" autocomplete="off"></label><div class="f"><span>Teslimat günleri</span>'+zsDays(z.days||[],"zs-nday")+'</div><div class="f"><span>İçinde kalan mahalleler <b>'+L.length+'</b>'+(cs?' · '+cs+' kişi':'')+'</span><div class="zs-list">'+zsMahHtml(L,"")+'</div></div><p class="err" id="zs-err"></p><div class="row zs-act" style="gap:8px"><button class="btn" data-act="zs-save">Bölgeyi kaydet</button><button class="btn ghost" data-act="zs-cancel">Vazgeç</button></div></div>'+prog}
 if((z.mode==="sel"||z.mode==="edit")&&zoneBy(z.sel)){var Z=zoneBy(z.sel),P=z.mode==="edit"?z.poly:(S.zonePoly||{})[Z.name],L2=P?zsMahIn(P):[],cur=[];ILCELER().forEach(function(il){sak()[il].forEach(function(m){if(zoneOfIM(il,m)===Z.name)cur.push({il:il,m:m,z:Z.name})})});
  return '<div class="zs-step"><div class="row" style="justify-content:space-between;align-items:center"><b style="display:flex;align-items:center;gap:8px"><i class="zdot" style="background:'+zColor(Z.name)+'"></i>Bölge</b><button class="btn ghost small" data-act="zs-back">← Bütün bölgeler</button></div><label class="f">Adı<input class="inp" id="zs-rename" value="'+esc(Z.name)+'" autocomplete="off"></label><div class="f"><span>Teslimat günleri <small class="note">(dokununca hemen kaydedilir)</small></span>'+zsDays(Z.days,"zs-sday")+'</div>'+
   (z.mode==="edit"?'<div class="brushnote">Haritadaki köşeleri sürükleyin. Köşe eklemek için kenarın ortasındaki küçük noktayı çekin.</div><div class="f"><span>Yeni sınırın içindeki mahalleler <b>'+L2.length+'</b></span><div class="zs-list">'+zsMahHtml(L2,Z.name)+'</div></div><div class="row zs-act" style="gap:8px"><button class="btn" data-act="zs-edit-save">Yeni sınırı kaydet</button><button class="btn ghost" data-act="zs-edit-cancel">Vazgeç</button></div>':
   '<div class="f"><span>Bağlı mahalleler <b>'+cur.length+'</b> <small class="note">(× ile çıkarabilirsiniz)</small></span><div class="zs-list">'+zsMahHtml(cur,Z.name,1)+'</div></div><div class="f"><span>Eksik mahalle ekle</span><input class="inp" id="zs-addq" type="search" autocomplete="off" placeholder="Mahalle adı yazın, ör. Korucuk" value="'+esc(z.addq||"")+'"><div class="mahres" id="zs-addres">'+zsAddRes()+'</div></div><div class="row" style="gap:8px;flex-wrap:wrap">'+(P?'<button class="btn ghost small" data-act="zs-edit">✏️ Sınırı düzenle</button>':'')+'<button class="btn ghost small" data-act="zs-redraw">'+(P?'Yeniden çiz':'✏️ Sınırını haritada çiz')+'</button><button class="btn ghost small zs-del" data-act="zs-del">Bölgeyi sil</button></div>')+'</div>'+prog}
 z.mode="idle";
 h='<button class="btn zs-new" data-act="zs-new">＋ Yeni bölge çiz</button>';
 h+=S.zones.length?'<div class="zs-zones">'+S.zones.map(function(Z){var n=0;ILCELER().forEach(function(il){sak()[il].forEach(function(m){if(zoneOfIM(il,m)===Z.name)n++})});return '<button class="zs-zone" data-act="zs-pick" data-id="'+esc(Z.name)+'" style="--zc:'+zColor(Z.name)+'"><i></i><span><b>'+esc(Z.name)+'</b><small>'+(Z.days.length?sortDays(Z.days).map(function(d){return GUNK[d]}).join(", "):'<em>gün seçilmedi</em>')+' · '+n+' mahalle'+((S.zonePoly||{})[Z.name]?'':' · <em>sınır çizilmedi</em>')+'</small></span></button>'}).join("")+'</div>':'<p class="note">Henüz bölge yok. “Yeni bölge çiz” ile haritada ilk bölgenizi çizin.</p>';
 h+='<label class="switch" style="margin-top:4px"><input type="checkbox" data-act="zs-mah"'+(z.showMah?' checked':'')+'> Mahalleleri haritada göster</label>';
 return h+prog}
function aZones(){ZS();if(GM.ok&&!MP.run&&!mpReady())setTimeout(function(){mpRun(function(){var t=0;Object.keys(S.zonePoly||{}).forEach(function(z){if(zoneBy(z))t+=zoneMahSync(z)});save();zsRefresh()})},300);
 return '<div class="box zstudio"><h2>Teslimat bölgeleri</h2><p class="sub">Haritada bölgenizin sınırını çizin, adını ve teslimat günlerini seçin. İçinde kalan mahalleler o bölgeye kendiliğinden bağlanır ve sitedeki “Teslimat günleri” kutusunda yazar. Haritadaki bir bölgeye tıklayarak onu açabilirsiniz.</p><p class="note" style="margin:-4px 0 10px">Mahalle noktaları gerçek merkezde görünmüyorsa: <button type="button" class="linkb" data-act="mp-redo">Mahalle merkezlerini yeniden hesapla</button></p><div class="zs-grid"><div class="zs-mapw"><div id="zsmap">'+(GM.ok?'':'<p class="note" style="padding:20px">Harita yükleniyor…</p>')+'</div></div><div class="zs-side" id="zs-side">'+zsPanel()+'</div></div></div>'+mahBoard()+
 closedBox();
}
function zsSide(){var el=document.getElementById("zs-side");if(el){var a=document.activeElement,keep=a&&a.id&&el.contains(a)?a.id:"",v=keep&&a.value,ss=keep&&a.selectionStart;el.innerHTML=zsPanel();if(keep){var n=document.getElementById(keep);if(n){n.focus();try{n.setSelectionRange(ss,ss)}catch(e){}}}}}
function zsRefresh(){if(GH.zs)GH.zs.sig="";zsSide();var el=document.getElementById("zsmap");if(el&&GM.ok)mountZS(el)}
function zsCenter(P){var a=0,b=0;P.forEach(function(q){a+=q[0];b+=q[1]});return {lat:+(a/P.length).toFixed(5),lng:+(b/P.length).toFixed(5)}}
function zsApplyPoly(name,P){S.zonePoly=S.zonePoly||{};S.zonePoly[name]=P.map(function(q){return [+q[0].toFixed(6),+q[1].toFixed(6)]});var mv=0;
 polyInside(P).forEach(function(c){if(c.zone!==name){c.zone=name;mv++;S.orders.forEach(function(o){if(o.cid===c.id&&o.status==="bekliyor")o.zone=name})}});
 var Z=zoneBy(name);if(Z){var cc=zsCenter(P);Z.lat=cc.lat;Z.lng=cc.lng}
 var n=zoneMahSync(name);save();if(!mpReady())mpRun(function(){var n2=zoneMahSync(name);save();zsRefresh();toast(name+": "+n2+" mahalle bağlandı.")});return {mv:mv,n:n}}
function isoOf(a){var d=absDate(a);return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function closedBox(){var T=S.demo.abs,cl=S.closed||{},list=Object.keys(cl).map(Number).filter(function(a){return a>=T}).sort(function(x,y){return x-y});
 return '<div class="box"><h2>Tatil / kapalı gün</h2><p class="sub">Bayram gibi günlerde bir günü kapatın: o güne müşteri sitesinden sipariş alınmaz, haftalık abonelik siparişi oluşmaz ve gün teslimat seçeneklerinde görünmez. Önceden verilmiş siparişler silinmez, aşağıda uyarı çıkar.</p>'+
 '<div class="clrow"><label class="f">Kapatılacak gün<input class="inp" type="date" min="'+isoOf(T)+'" data-draft="clDate" value="'+esc(S.draft.clDate||"")+'"></label><label class="f">Neden <span class="h">İsteğe bağlı</span><input class="inp" data-draft="clNote" placeholder="ör. Kurban Bayramı" value="'+esc(S.draft.clNote||"")+'"></label><button class="btn" data-act="cl-add">Günü kapat</button></div>'+
 (list.length?'<div class="cllist">'+list.map(function(a){var n=S.orders.filter(function(o){return o.abs===a&&o.status==="bekliyor"&&!o.subCancel}).length,ns=S.subs.filter(function(x){return x.active&&x.day===wd(a)}).length;return '<div class="clitem"><div><b>'+esc(dayLabel(a))+'</b> <span class="note">'+esc(cl[a]||"Kapalı")+'</span>'+(n?' <span class="chip c-warn">⚠ Bu güne '+n+' bekleyen sipariş var, taşımanız gerekir</span>':'')+(ns?' <span class="note">· '+ns+' abonenin siparişi bu hafta oluşmaz</span>':'')+'</div><button class="btn ghost small" data-act="cl-del" data-id="'+a+'">Günü yeniden aç</button></div>'}).join("")+'</div>':'<p class="note" style="margin:8px 0 0">Şu an kapalı gün yok.</p>')+'</div>'}
function custPropagate(c){var n=0;S.orders.forEach(function(o){if(o.cid!==c.id||o.status!=="bekliyor")return;if(o.abs<S.demo.abs)return;var ch=false;["name","phone","zone","street","bina","blok","daire","tarif","lat","lng"].forEach(function(k){if(c[k]!==undefined&&o[k]!==c[k]){o[k]=c[k];ch=true}});if(ch)n++;var z=zoneBy(c.zone);if(!o.sub&&z&&z.days.indexOf(wd(o.abs))<0){var nd=nextDelivery(c.zone);if(nd!==null)o.abs=nd}});try{S.subs.forEach(function(x){if(x.cid===c.id){var z2=zoneBy(c.zone);if(z2&&z2.days.indexOf(x.day)<0){var nd2=nextDelivery(c.zone);if(nd2!==null)x.day=wd(nd2)}}});genSubs(S.demo.abs)}catch(e){}return n}
function zoneRename(a,b){var Z=zoneBy(a);if(!Z)return;Z.name=b;S.customers.forEach(function(c){if(c.zone===a)c.zone=b});S.orders.forEach(function(o){if(o.zone===a)o.zone=b});
 Object.keys(S.ilMah||{}).forEach(function(k){if(S.ilMah[k]===a)S.ilMah[k]=b});Object.keys(S.ilceZone||{}).forEach(function(k){if(S.ilceZone[k]===a)S.ilceZone[k]=b});
 if(S.zonePoly&&S.zonePoly[a]){S.zonePoly[b]=S.zonePoly[a];delete S.zonePoly[a]}if(S.zoneMan&&S.zoneMan[a]){S.zoneMan[b]=S.zoneMan[a];delete S.zoneMan[a]}if(S.draft.brush===a)S.draft.brush=b}
function mountZS(el){var h=gHost("zs",el,{zoom:10});var z=ZS();
 if(h.fresh){h.dr=[];h.rb=null;
  h.map.addListener("click",function(e){var z=ZS();if(z.mode!=="draw"&&z.mode!=="redraw")return;z.poly=(z.poly||[]).concat([[e.latLng.lat(),e.latLng.lng()]]);zsDraw();zsSide()});
  h.map.addListener("dblclick",function(e){var z=ZS();if((z.mode==="draw"||z.mode==="redraw")&&(z.poly||[]).length>=3){zsCloseShape()}});
  h.map.addListener("mousemove",function(e){var z=ZS();if((z.mode!=="draw"&&z.mode!=="redraw")||!(z.poly||[]).length){if(h.rb)h.rb.setMap(null);return}var l=z.poly[z.poly.length-1],f=z.poly[0];var path=[{lat:l[0],lng:l[1]},{lat:e.latLng.lat(),lng:e.latLng.lng()}];if(z.poly.length>=2)path.push({lat:f[0],lng:f[1]});
   if(!h.rb)h.rb=new google.maps.Polyline({map:h.map,clickable:false,strokeColor:"#d93025",strokeOpacity:0,icons:[{icon:{path:"M 0,-1 0,1",strokeOpacity:.9,scale:2},offset:"0",repeat:"10px"}]});h.rb.setMap(h.map);h.rb.setPath(path)});
  var P0=[];Object.keys(S.zonePoly||{}).forEach(function(k){if(zoneBy(k))P0=P0.concat(S.zonePoly[k])});if(P0.length){var bb=new google.maps.LatLngBounds();P0.forEach(function(q){bb.extend({lat:q[0],lng:q[1]})});h.map.fitBounds(bb,30)}}
 h.map.setOptions({disableDoubleClickZoom:z.mode==="draw"||z.mode==="redraw",draggableCursor:(z.mode==="draw"||z.mode==="redraw")?"crosshair":null});
 var sig=[JSON.stringify(S.zonePoly||{}),z.mode,z.sel||"",z.showMah?1:0,Object.keys(S.ilMah||{}).length,Object.keys(S.mahPos||{}).length,S.zones.map(function(x){return x.name}).join("|"),JSON.stringify(Object.values(S.ilMah||{}).join(",").length)].join("#");
 if(sig!==h.sig){h.sig=sig;gClear(h);
  Object.keys(S.zonePoly||{}).forEach(function(k){if(!zoneBy(k))return;if(z.mode==="edit"&&k===z.sel)return;var sel=k===z.sel,dim=(z.mode==="draw"||z.mode==="redraw"||z.mode==="new"||z.mode==="edit")&&!sel;
   var pg=new google.maps.Polygon({paths:S.zonePoly[k].map(function(q){return {lat:q[0],lng:q[1]}}),map:h.map,strokeColor:zColor(k),strokeWeight:sel?4:2,fillColor:zColor(k),fillOpacity:dim?.06:sel?.28:.18,clickable:!(z.mode==="draw"||z.mode==="redraw"),zIndex:sel?2:1});
   pg.addListener("click",function(){var zz=ZS();if(zz.mode==="idle"||zz.mode==="sel"){zz.mode="sel";zz.sel=k;zsRefresh()}});h.ov.push(pg);
   var cc=zsCenter(S.zonePoly[k]);h.ov.push(new google.maps.Marker({position:cc,map:h.map,clickable:false,zIndex:5,label:{text:k,color:"#202124",fontSize:"13px",fontWeight:"700",className:"zs-lbl"},icon:{path:google.maps.SymbolPath.CIRCLE,scale:0}}))});
  if(z.showMah){var MPs=S.mahPos||{};ILCELER().forEach(function(il){sak()[il].forEach(function(m){var q=MPs[imKey(il,m)];if(!q||q.length!==2)return;var zn=zoneOfIM(il,m);h.ov.push(gDot(h.map,q[0],q[1],zn?zColor(zn):"#9aa0a6",zn?4:3,m+" ("+il+")"+(zn?" · "+zn:" · bölgesiz"),zn?.95:.7))})})}}
 zsDraw()}
function zsDraw(){var h=GH.zs;if(!h)return;gClear(h,"dr");var z=ZS(),P=z.poly||[];
 if(z.mode==="draw"||z.mode==="redraw"){if(!P.length){if(h.rb)h.rb.setMap(null);return}var path=P.map(function(q){return {lat:q[0],lng:q[1]}});
  h.dr.push(new google.maps.Polyline({path:path,map:h.map,strokeColor:"#d93025",strokeWeight:3,clickable:false,zIndex:8}));
  path.forEach(function(q,i){var mk=gDot(h.map,q.lat,q.lng,i===0?"#ffffff":"#d93025",i===0?9:5,i===0?"Şekli kapatmak için tıklayın":"",1);mk.setZIndex(i===0?20:9);if(i===0){mk.setOptions({icon:{path:google.maps.SymbolPath.CIRCLE,scale:9,fillColor:"#ffffff",fillOpacity:1,strokeColor:"#d93025",strokeWeight:3},cursor:"pointer"});mk.addListener("click",function(){if(ZS().poly.length>=3)zsCloseShape()})}h.dr.push(mk)});return}
 if(h.rb)h.rb.setMap(null);
 if((z.mode==="new"||z.mode==="edit")&&P.length>=3){var col=z.mode==="edit"?zColor(z.sel):"#d93025";var pg=new google.maps.Polygon({paths:P.map(function(q){return {lat:q[0],lng:q[1]}}),map:h.map,editable:true,strokeColor:col,strokeWeight:3,fillColor:col,fillOpacity:.2,zIndex:9});
  var upd=function(){var pa=pg.getPath(),A=[];for(var i=0;i<pa.getLength();i++){var x=pa.getAt(i);A.push([x.lat(),x.lng()])}ZS().poly=A;clearTimeout(h.ut);h.ut=setTimeout(zsSide,150)};
  var pa=pg.getPath();["set_at","insert_at","remove_at"].forEach(function(ev){pa.addListener(ev,upd)});h.dr.push(pg)}}
function zsCloseShape(){var z=ZS();if((z.poly||[]).length<3)return;if(z.mode==="redraw"){z.mode="edit"}else{z.mode="new";z.name=z.name||"";z.days=z.days||[]}zsRefresh()}
function custBlock(c){return (!S.draft.cleanForce&&S.subs.some(function(x){return x.cid===c.id&&x.active}))?"aktif aboneliği var":S.orders.some(function(o){return o.cid===c.id&&o.status==="bekliyor"})?"bekleyen siparişi var":""}
function custDelete(ids,force){var rm=S.customers.filter(function(c){return ids.indexOf(c.id)>=0&&(force||!custBlock(c))});if(!rm.length)return 0;
 if(force)S.orders=S.orders.filter(function(o){return !(o.status==="bekliyor"&&rm.some(function(c){return c.id===o.cid}))});
 S.custTrash=(S.custTrash||[]).concat(rm.map(function(c){return Object.assign({},c,{delAt:Date.now()})})).slice(-120);DELOK=rm.length;
 S.subs=S.subs.filter(function(x){return rm.every(function(c){return c.id!==x.cid})});S.customers=S.customers.filter(function(c){return rm.indexOf(c)<0});
 rm.forEach(function(c){var p10=phDigits(c.phone);if(p10.length===10&&DB){DB.doc("phonebook/"+p10).delete().catch(function(){});if(synced.p)delete synced.p[p10]}});
 save();return rm.length}
function cleanBox(){var days=+S.draft.cleanDays||180,sel=S.draft.cleanSel=S.draft.cleanSel||{},tr=S.custTrash||[];
 var L=S.customers.filter(function(c){return (c.lastDaysAgo==null||isNaN(c.lastDaysAgo)?0:c.lastDaysAgo)>=days}).sort(function(a,b){return (b.lastDaysAgo||0)-(a.lastDaysAgo||0)}),ok=L.filter(function(c){return !custBlock(c)}),n=ok.filter(function(c){return sel[c.id]}).length;
 var h='<div class="box"><h2>🧹 Eski müşterileri temizle</h2><p class="sub">Uzun süredir sipariş vermeyenleri seçip toplu silebilirsiniz. Silinenler listeden çıkar; yanlışlıkla silerseniz "Geri getir" ile kurtarabilirsiniz. Aktif aboneliği veya bekleyen siparişi olanlar silinemez.</p>'+
  '<div class="row" style="gap:10px"><label class="f" style="max-width:320px">Şu kadar süredir sipariş vermeyenler<select class="inp" data-draft="cleanDays" data-rerender="admin">'+[[90,"90 gün (3 ay)"],[180,"180 gün (6 ay)"],[365,"365 gün (1 yıl)"],[540,"540 gün (1,5 yıl)"],[-1,"Hepsi (tüm müşteriler)"]].map(function(x){return '<option value="'+x[0]+'"'+(x[0]===days?' selected':'')+'>'+x[1]+'</option>'}).join("")+'</select></label>'+'<label class="switch" style="align-self:end"><input type="checkbox" data-act="clean-force"'+(S.draft.cleanForce?' checked':'')+'> Aboneliği olanları da sil (abonelikleri de silinir)</label>'+(tr.length?'<button class="btn ghost small" data-act="clean-undo" style="align-self:end">↩ Silinenleri geri getir ('+tr.length+')</button>':'')+'</div>';
 if(!L.length)return h+'<p class="note" style="margin:0">Bu sürede sipariş vermeyen müşteri yok.</p></div>';
 h+='<div class="row" style="gap:8px"><b>'+L.length+' kişi bulundu</b>'+(L.length-ok.length?'<span class="note">('+(L.length-ok.length)+' kişi silinemez: abonelik veya bekleyen sipariş)</span>':'')+'<button class="btn ghost small" data-act="clean-all">Hepsini seç</button><button class="btn ghost small" data-act="clean-none">Seçimi kaldır</button><button class="btn small" data-act="clean-del"'+(n?'':' disabled')+' style="background:var(--bad,#b0412e);color:#fff">Seçilenleri sil ('+n+')</button></div>'+
  '<div class="tw"><table class="t"><tbody>'+L.map(function(c){var b=custBlock(c),no=S.orders.filter(function(o){return o.cid===c.id}).length;return '<tr><td><b>'+esc(c.name)+'</b><br><span class="note">'+esc(c.zone)+' · '+esc(c.phone)+'</span></td><td>'+(c.lastDaysAgo==null||isNaN(c.lastDaysAgo)?'sipariş kaydı yok':c.lastDaysAgo>=9999?'kayıt yok':c.lastDaysAgo+' gün önce')+'<br><span class="note">'+no+' sipariş</span></td><td>'+(b?'<span class="chip c-warn">'+b+'</span>':'<button class="btn '+(sel[c.id]?'':'ghost ')+'small" data-act="clean-tog" data-id="'+c.id+'">'+(sel[c.id]?'✓ Seçili':'Seç')+'</button>')+'</td></tr>'}).join("")+'</tbody></table></div></div>';
 return h}
function aCustomers(){
 var lim=S.settings.inactiveDays,q=(S.draft.csearch||"").toLocaleLowerCase("tr");
 var CF=S.draft.cfilter||"all",lastOf=function(c){return c.lastDaysAgo==null||isNaN(c.lastDaysAgo)?0:c.lastDaysAgo};
 var CFN={all:S.customers.length,sub:S.customers.filter(function(c){return custSubDay(c)!=null}).length,nosub:0,pos:S.customers.filter(function(c){return needsPos(c)}).length,old:S.customers.filter(function(c){return lastOf(c)>=lim}).length};CFN.nosub=CFN.all-CFN.sub;
 var CDL=S.customers.map(custSubDay).filter(function(d){return d!=null}),CD=dayPick(S.draft.cday,CDL);
 var cs=S.customers.filter(function(c){if(q&&(c.name+c.phone+c.zone+(c.mahalle||"")+(c.street||"")).toLocaleLowerCase("tr").indexOf(q)<0)return false;if(CF==="sub"){var sd=custSubDay(c);return sd!=null&&(CD===""||String(sd<0?-1:sd)===CD)}if(CF==="nosub")return custSubDay(c)==null;if(CF==="pos")return needsPos(c);if(CF==="old")return lastOf(c)>=lim;return true});
 var ina=S.customers.filter(function(c){return c.lastDaysAgo>=lim&&custSubDay(c)==null});
 var wb=liveCamps()[0];
 var h='',winH='';
 if(ina.length)winH+='<div class="box"><h2>💬 Uzun süredir sipariş vermeyenler</h2><p class="sub">'+lim+' günden uzun süredir sipariş vermeyen müşteriler (aboneler hariç). "Geri kazan" WhatsApp\'ı hazır mesajla açar; göndermeden önce değiştirebilirsiniz.</p>'+ina.map(function(c){var msg=Traw("m_winback",{ad:c.name.split(" ")[0],kampanya:wb?campTitle(wb)+".":""}).replace(/ {2,}/g," ");return '<div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding-top:10px"><div><b>'+esc(c.name)+'</b> · '+esc(c.zone)+' <span class="chip c-warn">'+(c.lastDaysAgo>=9999?'hiç teslimat kaydı yok':c.lastDaysAgo+' gündür yok')+'</span></div><div class="row"><a class="btn wa small" target="_blank" rel="noopener" href="'+waLink(c.phone,msg)+'">Geri kazan</a><button class="btn ghost small" data-act="archive" data-id="'+c.id+'">Listeden sil</button></div></div>'}).join("")+'</div>';
 var curTool=S.draft.ctool==="__none"?"":(S.draft.ctool||(rtImp?"rt":pasteRows.length?"paste":""));
 var chipB=function(k,l){return '<button class="btn small'+(CF===k?'':' ghost')+'" data-act="cfilter" data-id="'+k+'">'+l+' <b>'+CFN[k]+'</b></button>'};
 var toolB=function(k,l,n){var on=curTool===k;return '<button class="btn small'+(on?'':' ghost')+'" data-act="ctool" data-id="'+k+'">'+l+(n?' <b>'+n+'</b>':'')+'</button>'};
 var tOpen=!!(S.draft.toolsOpen||curTool);
 var topH='<div class="row" style="justify-content:space-between;gap:10px"><h2 style="margin:0">Kişiler</h2></div>'+
  '<div class="row" style="gap:6px;margin:10px 0 4px">'+chipB("all","Hepsi")+chipB("sub","Aboneler")+chipB("nosub","Abone olmayanlar")+chipB("pos","Konumu eksik")+chipB("old","Uzun süredir yok")+'</div>'+
  (CF==="sub"?dayChips("cday",CD,CDL):"")+
  '<div class="toolrow"><button class="btn ghost small" data-act="ctools" aria-expanded="'+tOpen+'">🧰 Araçlar '+(tOpen?"▴":"▾")+'</button>'+(tOpen?toolB("cmp","🎯 Abone konumları")+toolB("pos","📍 Konumlar",CFN.pos)+toolB("rt","📥 Routin\'den aktar")+toolB("paste","📋 WhatsApp konumları")+toolB("clean","🧹 Temizle")+toolB("win","💬 Geri kazan",ina.length)+(S.customers.length<5||curTool==="mig"?toolB("mig","🗂 Eski sistemden aktar"):""):"")+'</div>';
 h+='<div class="box">'+topH+(curTool?'</div>\u0001<div class="box">':'')+'<div class="row" style="margin:0 0 8px"><input class="inp" style="width:min(100%,340px)" placeholder="🔍 İsim, telefon, mahalle ara" data-draft="csearch" data-rerender="admin" value="'+esc(S.draft.csearch)+'" aria-label="Kişi ara"></div><div class="tw"><table class="t"><thead><tr><th>Ad</th><th>Telefon</th><th>Adres</th><th>Konum</th><th>Son sipariş</th><th></th></tr></thead><tbody>'+groupRows(cs,function(c){return{day:custSubDay(c),age:c.lastDaysAgo,color:""}},function(c){return '<tr><td><b>'+esc(c.name)+'</b>'+(c.noPos?' <span class="chip c-warn">Konum ilk teslimatta kaydedilecek</span>':'')+(custSubDay(c)!=null?' <span class="chip c-ok">Abone</span>':'')+(c.note?'<br><span class="note">'+esc(c.note)+'</span>':'')+'</td><td class="num">'+esc(c.phone)+'</td><td>'+esc(c.zone)+'<br><span class="note">'+esc(c.street)+' No '+esc(c.bina)+(c.blok?' '+esc(c.blok):'')+' D '+esc(c.daire)+'</span></td><td><button class="btn ghost small" style="white-space:nowrap" data-act="pin-open" data-id="'+c.id+'">📍 '+(c.noPos?'Konum ekle':c.geoApprox==="mahalle"?'Yaklaşık · düzelt':'Konumu gör')+'</button></td><td>'+(c.lastDaysAgo>=9999?'<span class="note">kayıt yok</span>':c.lastDaysAgo===0?'Bugün':c.lastDaysAgo+' gün önce')+'</td><td><div class="row" style="gap:4px;flex-wrap:nowrap"><button class="btn ghost small" data-act="cust-edit" data-id="'+c.id+'">✏️ Düzenle</button><button class="btn ghost small" data-act="rm-cust" data-id="'+c.id+'">Sil</button></div></td></tr>'},6)+'</tbody></table></div>'+(cs.length?'':'<p class="note" style="margin:12px 0 0">Bu görünümde kişi yok.</p>')+'<p class="note" style="margin:8px 0 0">'+cs.length+' kişi gösteriliyor.</p></div>';
  var tl=curTool,panels={cmp:cmpBox(),pos:posBox(),rt:rtBox(),clean:cleanBox(),win:winH,mig:migBox()};
  
 var pasteH='<div class="box"><h2>📋 WhatsApp konumlarını toplu yapıştır</h2><p class="sub">Routin\'de her müşteri için "Bu durağı paylaş" ile kendi WhatsApp\'ınıza gönderin. Sonra mesajların hepsini kopyalayıp aşağıya yapıştırın. Tarih, saat gibi fazlalıklar kendiliğinden ayıklanır.</p><textarea class="inp num" id="paste-in" placeholder="[29.10.2026 01:54] Tayfun: https://maps.google.com/?q=40.86382293,30.28800778&#10;[29.10.2026 01:55] Tayfun: https://maps.google.com/?q=40.78012,30.40211"></textarea><div class="row"><button class="btn" data-act="paste-parse">Konumları ayıkla</button></div>';
 if(pasteRows.length){
  pasteH+='<p class="note" style="margin:0"><b>'+pasteRows.length+' konum bulundu.</b> Her satıra müşteri bilgilerini yazın. Mahalle en yakın bölgeye göre önerildi.</p>'+pasteRows.map(function(r,i){return '<div class="paste-row"><div class="mapsm">'+mapSVG({pin:r,box:zoomBox(r,90),small:true,label:"Konum "+(i+1)})+'<div class="note" style="padding:4px 6px">'+(i+1)+'. konum</div></div><div class="grid2"><label class="f">Ad soyad<input class="inp" data-paste="'+i+'" data-k="name" value="'+esc(r.name)+'"></label><label class="f">Telefon<input class="inp" inputmode="tel" data-paste="'+i+'" data-k="phone" value="'+esc(r.phone)+'"></label><label class="f">Mahalle<select class="inp" data-paste="'+i+'" data-k="zone">'+S.zones.map(function(z){return '<option'+(z.name===r.zone?' selected':'')+'>'+esc(z.name)+'</option>'}).join("")+'</select></label><label class="f">Sokak<input class="inp" data-paste="'+i+'" data-k="street" value="'+esc(r.street)+'"></label><label class="f">Bina no<input class="inp" data-paste="'+i+'" data-k="bina" value="'+esc(r.bina)+'"></label><label class="f">Daire no<input class="inp" data-paste="'+i+'" data-k="daire" value="'+esc(r.daire)+'"></label></div></div>'}).join("")+'<div class="row"><button class="btn" data-act="paste-save">Müşterileri kaydet</button><span class="note">Adı boş satırlar kaydedilmez, sonra devam edebilirsiniz.</span></div>';
 }
 pasteH+='</div>';panels.paste=pasteH;
 if(tl)h=h.replace("\u0001",function(){return '<div id="tool-panel"><div class="toolhead"><span class="note">Açık araç</span><button class="btn ghost small" data-act="ctool" data-id="'+tl+'">✕ Aracı kapat</button></div>'+(panels[tl]||'<div class="box"><p class="note" style="margin:0">'+(tl==="win"?"Uzun süredir sipariş vermeyen kimse yok.":"Bu araçta şu an yapılacak bir şey yok.")+'</p></div>')+'</div>'});
 return naBox()+changedBox()+custEditBox()+h;
}
function naBox(){var top='<div class="box nabar"><div><b>Yeni kişi mi geldi?</b><span class="note"> WhatsApp\'tan adını, adresini ve konumunu gönderenleri buradan ekleyin.</span></div><button class="btn" data-act="na-open">➕ Kişi ekle</button></div>';if(!S.draft.naOpen)return top;
 var ML=[];delivIlce().forEach(function(il){delivMah(il).forEach(function(m){var z=zoneOfIM(il,m);if(z)ML.push({v:il+"|"+m,t:m+" ("+il+") · "+z})})});ML.sort(function(a,b){return a.t.localeCompare(b.t,"tr")});
 return '<div class="box cmpf" id="na-box" style="border:1.5px solid var(--brand)"><div class="row" style="justify-content:space-between"><h2>Kişi ekle</h2><button class="btn ghost small" data-act="na-close">Kapat</button></div>'+
 '<form id="cust-add" style="display:grid;gap:8px" autocomplete="off">'+
 '<label class="f">Konum bağlantısı <span class="h">WhatsApp\'ta kişinin gönderdiği konuma dokunun, açılan Google Haritalar bağlantısını kopyalayıp buraya yapıştırın. Koordinat da yapıştırabilirsiniz (40.77, 30.40).</span><input class="inp" id="na-link" placeholder="https://maps.google.com/maps?q=40.7712,30.4011"><span id="na-ll" class="note"></span></label>'+
 '<div class="gf"><label class="f c4">Enlem<input class="inp num" id="na-lat" inputmode="decimal" placeholder="40.771200"></label><label class="f c4">Boylam<input class="inp num" id="na-lng" inputmode="decimal" placeholder="30.401100"></label><div class="c4 row" style="gap:6px"><button type="button" class="btn ghost small" data-act="na-gps">📍 Bulunduğum yer</button><button type="button" class="btn ghost small" data-act="na-clr">Konumu sil</button></div></div>'+
 '<div id="na-map" role="application" aria-label="Kişinin konumu"></div><span class="note" id="na-msg">Haritada evin üstüne dokunun. İğneyi sürükleyerek yerini düzeltebilirsiniz; enlem ve boylam kendiliğinden değişir.</span>'+
 '<div class="gf"><label class="f c4">Ad soyad<input class="inp" id="na-name" required></label><label class="f c4">Telefon<input class="inp" id="na-phone" inputmode="tel" placeholder="532 111 22 33" required></label>'+
 '<label class="f c4">Mahalle<select class="inp" id="na-mah"><option value="">Seçin</option>'+ML.map(function(m){return '<option value="'+esc(m.v)+'">'+esc(m.t)+'</option>'}).join("")+'<option value="__z">Listede yok, bölge seçeceğim</option></select></label>'+
 '<label class="f c4" id="na-zwrap" style="display:none">Bölge<select class="inp" id="na-zone">'+S.zones.map(function(z){return '<option>'+esc(z.name)+'</option>'}).join("")+'</select></label>'+
 '<label class="f c6">Sokak / cadde<input class="inp" id="na-street"></label><label class="f c2">Bina no<input class="inp" id="na-bina"></label><label class="f c2">Daire no<input class="inp" id="na-daire"></label><label class="f c8">Site / blok adı <span class="h">İsteğe bağlı</span><input class="inp" id="na-blok" placeholder="ör. Güneş Sitesi B Blok"></label>'+
 '<label class="f c6">Adres tarifi <span class="h">İsteğe bağlı</span><input class="inp" id="na-tarif" placeholder="Mavi kapı, market yanı"></label><label class="f c6">Not <span class="h">İsteğe bağlı, dağıtıcı görür</span><input class="inp" id="na-note" placeholder="Zile basmayın"></label></div>'+
 '<div class="row"><button class="btn" type="submit">Kişiyi kaydet</button><span id="na-err" class="err" role="alert" style="color:var(--bad)"></span></div></form></div>'}
var NA={lm:null,mk:null,tok:0,zone:"",mah:"",street:""};
function naEl(k){return document.getElementById("na-"+k)}
function naReset(){NA.tok++;NA.zone=NA.mah=NA.street="";NA.view=null}
function naNum(v){v=String(v||"").trim().replace(/[°\s]/g,"");if(/^\d{1,2},\d+$/.test(v))v=v.replace(",",".");return /^\d{1,2}(\.\d+)?$/.test(v)?+v:NaN}
/* Türkiye sınırları dışı ya da eksik değer konum sayılmaz */
function naPos(){var a=naEl("lat"),b=naEl("lng");if(!a||!b)return null;var la=naNum(a.value),lo=naNum(b.value);return la>=35.5&&la<=42.5&&lo>=25.5&&lo<=45?{lat:la,lng:lo}:null}
function naPair(t){var m=/^\s*(\d{1,2}\.\d+)\s*[,; ]\s*(\d{1,2}\.\d+)\s*$/.exec(String(t||""));return m?{lat:+m[1],lng:+m[2]}:posFromText(t)}
function naMsg(t,bad){var e=naEl("msg");if(e){e.textContent=t;e.style.color=bad?"var(--warn)":""}}
function naMark(p,center){if(!naEl("map"))return;var h=GH.na;if(GM.ok&&h&&h.map){if(!p){if(NA.gk)NA.gk.setMap(null);NA.gk=null;return}var ll={lat:p.lat,lng:p.lng};if(NA.gk)NA.gk.setPosition(ll);else{NA.gk=new google.maps.Marker({position:ll,map:h.map,draggable:true});NA.gk.addListener("dragend",function(e){naSet({lat:e.latLng.lat(),lng:e.latLng.lng()},"map")})}if(center){h.map.setCenter(ll);if((h.map.getZoom()||0)<17)h.map.setZoom(18)}return}
 if(!NA.lm)return;if(!p){if(NA.mk)NA.mk.remove();NA.mk=null;return}if(NA.mk)NA.mk.setLatLng([p.lat,p.lng]);else{NA.mk=L.marker([p.lat,p.lng],{draggable:true}).addTo(NA.lm);NA.mk.on("dragend",function(){var q=NA.mk.getLatLng();naSet({lat:q.lat,lng:q.lng},"map")})}if(center)NA.lm.setView([p.lat,p.lng],Math.max(17,NA.lm.getZoom()))}
/* konum tek yerden değişir: harita, kutular ve adres birlikte güncellenir */
function naSet(p,src){if(src!=="box"){naEl("lat").value=p.lat.toFixed(6);naEl("lng").value=p.lng.toFixed(6)}naMark(p,src!=="map");naAddr(p)}
function naAddr(p){var tok=++NA.tok,ms=naEl("mah"),z=zoneFromPoint(p.lat,p.lng);
 if(z&&ms&&(!ms.value||(ms.value===NA.mah&&(ms.value!=="__z"||naEl("zone").value===NA.zone)))){ms.value=NA.mah="__z";naEl("zwrap").style.display="";naEl("zone").value=NA.zone=z}
 naMsg("Konum işaretlendi ✓ Adres aranıyor…");
 revCands(p.lat,p.lng).then(function(r){if(tok!==NA.tok||!naEl("map"))return;var got=[],m2=naEl("mah"),st=naEl("street");if(r){var m=mahMatch(r.ilces,r.mahs),v=m&&m.m?m.il+"|"+m.m:"";
   if(v&&(!m2.value||m2.value===NA.mah)&&[].some.call(m2.options,function(o){return o.value===v})){m2.value=NA.mah=v;naEl("zwrap").style.display="none";got.push("mahalle")}
   var rd=String(r.road||"").trim();if(rd&&(!st.value.trim()||st.value===NA.street)){st.value=NA.street=rd;got.push("sokak")}}
  naMsg("Konum işaretlendi ✓ "+(got.length?(got.length===2?"Mahalle ve sokak":got[0]==="sokak"?"Sokak":"Mahalle")+" haritadan yazıldı, kontrol edin.":"Mahalle ve sokağı kendiniz kontrol edin."))},function(){if(tok===NA.tok)naMsg("Konum işaretlendi ✓ Adres bulunamadı, kendiniz yazın.")})}
function naBoxInput(t){var two=naPair(t.value);if(two&&two!=="short"){naSet(two,"link");return}NA.tok++;var p=naPos();if(p)naSetSoon(p);else{naMark(null);var a=naEl("lat").value.trim(),b=naEl("lng").value.trim();if(a&&b)naMsg("Enlem ve boylam geçerli değil. Örnek: 40.771200 ve 30.401100",true);else naMsg("Enlem ve boylamı birlikte yazın ya da haritaya dokunun.")}}
function naSetSoon(p){clearTimeout(NA.t);naMark(p,true);NA.t=setTimeout(function(){if(naEl("map"))naSet(p,"box")},600)}
function naStart(){var v=(naEl("mah")||{}).value||"",il=v.split("|")[0],m=v.split("|")[1],q=v&&v!=="__z"&&S.mahPos&&S.mahPos[imKey(il,m)];if(q&&q[0])return{lat:+q[0],lng:+q[1],z:15};var zn=v==="__z"?naEl("zone").value:v?zoneOfIM(il,m):"",z=zn&&zoneBy(zn);return z&&z.lat?{lat:+z.lat,lng:+z.lng,z:14}:null}
function mountNA(){var el=naEl("map");if(NA.lm){try{NA.view={c:NA.lm.getCenter(),z:NA.lm.getZoom()};NA.lm.remove()}catch(e){}NA.lm=NA.mk=null}if(!el)return;
 if(GM.ok){el.innerHTML="";var h=gHost("na",el);if(!h.clk)h.clk=h.map.addListener("click",function(e){naSet({lat:e.latLng.lat(),lng:e.latLng.lng()},"map")});if(!NA.view){NA.view=1;h.map.setCenter({lat:40.80,lng:30.42});h.map.setZoom(11)}return}
 if(!window.L){el.innerHTML='<div class="note" style="padding:14px">Harita yükleniyor…</div>';return}el.innerHTML="";var vw=NA.view&&NA.view.c?NA.view:null;NA.lm=L.map(el).setView(vw?vw.c:[40.80,30.42],vw?vw.z:11);tiles(NA.lm);NA.lm.on("click",function(e){naSet({lat:e.latlng.lat,lng:e.latlng.lng},"map")});var lm=NA.lm;setTimeout(function(){if(NA.lm===lm)lm.invalidateSize()},60)}
function naSync(){var p=naPos();naMark(p,!!(p&&GM.ok&&!NA.gk))}
function naLinkInfo(){var el=naEl("ll"),v=(naEl("link")||{}).value||"";if(!el)return;var p=v.trim()?naPair(v):null;
 el.textContent=!v.trim()?"":p==="short"?"Bu kısa bir bağlantı, içinden konum okunamıyor. Yeri haritada işaretleyin; ya da WhatsApp'ta konuma dokunup açılan sayfanın tam adresini kopyalayın.":p?"✓ Konum okundu ve haritada işaretlendi":"Bu yazıda konum bulunamadı.";el.style.color=p&&p!=="short"?"var(--ok)":"var(--warn)";return p&&p!=="short"?p:null}
function routinAutoSubs(){var n=0;routinPending().forEach(function(c){if(c.subDay==null)return;S.subs.push({id:"s"+uid(),cid:c.id,day:+c.subDay,items:{},active:true,skip:[],fromRoutin:true});n++});return n}
function routinPending(){return S.customers.filter(function(c){return c.routinSub&&!S.subs.some(function(x){return x.cid===c.id})})}
function aSubs(){var RP=routinPending(),pre=RP.length?'<div class="box" style="border:1.5px solid var(--ok)"><h2>Routin\'den abone olarak gelenler</h2><p class="sub">Bu kişiler Routin\'de abone rengiyle işaretliydi. Günü belli olanları tek tıkla abone yapabilirsiniz; ürünleri sonra aşağıdaki tablodan girersiniz.</p><div class="row"><button class="btn" data-act="rt-subs-all">Günü belli olanların hepsini abone yap ('+RP.filter(function(c){return c.subDay!=null}).length+')</button></div><div class="tw"><table class="xl"><thead><tr><th></th><th>Ad soyad</th><th>Mahalle</th><th>Routin\'deki günü</th><th>Teslimat günleri</th><th>Not</th></tr></thead><tbody>'+RP.map(function(c){var z=zoneBy(c.zone);return '<tr><td><button class="btn small" data-act="sub-pick" data-id="'+c.id+'">Abonelik ekle</button></td><td><b style="white-space:nowrap">'+esc(c.name)+'</b></td><td>'+esc(c.zone)+'</td><td>'+(c.subDay!=null?'<b>'+GUN[c.subDay]+'</b>':'–')+'</td><td>'+(z?sortDays(z.days).map(function(d){return GUNK[d]}).join(", "):'')+'</td><td class="note">'+esc(c.note||"")+'</td></tr>'}).join("")+'</tbody></table></div></div>':'';return pre+aSubs0()}
function aSubs0(){
 var nextA=function(day){for(var k=0;k<8;k++){var a=S.demo.abs+k;if(wd(a)===day&&(k>0||S.demo.min<cutoffMin()))return a}return S.demo.abs+7};
 var SDL=S.subs.map(function(x){return x.day}),SD=dayPick(S.draft.sday,SDL),cOf={};S.customers.forEach(function(c){cOf[c.id]=c});
 return '<div class="box"><h2>Haftalık aboneler</h2><p class="sub">Siparişleri her hafta kendiliğinden oluşur. Müşteri size mesaj atarsa buradan o haftayı atlatabilir veya durdurabilirsiniz.</p><div class="row" style="gap:8px;margin-bottom:8px"><input class="inp" style="max-width:320px" placeholder="🔍 İsim ara" data-draft="subq" data-rerender="admin" value="'+esc(S.draft.subq)+'"><span class="note">'+S.subs.length+' abone</span></div>'+dayChips("sday",SD,SDL)+'<div class="tw subtw"><table class="xl"><thead><tr><th>Ad soyad</th><th>Gün</th>'+S.products.map(function(p){return '<th class="n qh" title="'+esc(p.name+" "+p.size)+'">'+esc(pShort(p))+'</th>'}).join("")+'<th>Sıradaki</th><th></th></tr></thead><tbody>'+(function(){var L=(S.subs.filter(function(s){var q=rtNorm(S.draft.subq||"");if(!q)return true;var c=S.customers.filter(function(x){return x.id===s.cid})[0];return !!c&&rtNorm(c.name+" "+c.phone).indexOf(q)>=0})).filter(function(s){return SD===""||String(s.day)===SD}),fn=function(s){var c=S.customers.filter(function(x){return x.id===s.cid})[0]||{name:"?"};var na=nextA(s.day),sk=s.skip.indexOf(na)>=0;return '<tr id="subrow-'+s.cid+'"'+(S.draft.subFocus===s.cid?' style="background:var(--warn-bg);outline:2px solid var(--brand)"':'')+'><td><b>'+esc(c.name)+'</b>'+(s.active?'':' <span class="chip c-mute">Durduruldu</span>')+(orderTotal(S,s.items)?'':' <span class="chip c-warn">Ürünleri girin</span>')+'</td><td>'+admDaySelect(c.zone,s.day,'data-admsubday="'+s.id+'"')+'</td>'+S.products.map(function(p){return '<td class="n"><input class="inp num" type="number" min="0" data-admsubq="'+s.id+'" data-p="'+p.id+'" value="'+(s.items[p.id]||0)+'"></td>'}).join("")+'<td>'+dayLabel(na)+(sk?' <span class="chip c-warn">Atlanacak</span>':'')+'</td><td><div class="row"><button class="btn ghost small" data-act="sub-skip" data-id="'+s.id+'" data-a="'+na+'">'+(sk?"Atlamayı geri al":"Bu hafta atla")+'</button><button class="btn ghost small" data-act="sub-toggle" data-id="'+s.id+'">'+(s.active?"Durdur":"Başlat")+'</button><button class="btn ghost small" data-act="sub-del" data-id="'+s.id+'">Abonelikten çıkar</button></div></td></tr>'};L=L.slice().sort(function(x,y){return ((x.day+6)%7)-((y.day+6)%7)||String((cOf[x.cid]||{}).name||"").localeCompare(String((cOf[y.cid]||{}).name||""),"tr")});var o="",ld=null;L.forEach(function(s){if(s.day!==ld){ld=s.day;o+='<tr class="grp"><td colspan="'+(S.products.length+4)+'" style="background:var(--sunk);padding:8px 12px"><b>'+(GUN[ld]||"Günü belirsiz")+' aboneleri · '+L.filter(function(x){return x.day===ld}).length+' kişi</b></td></tr>'}o+=fn(s)});return o||'<tr><td colspan="'+(S.products.length+4)+'"><span class="note">Eşleşen abone yok.</span></td></tr>'})()+'</tbody></table></div></div>'+
 '<div class="box"><h2>Abone ekle</h2><form id="sub-add" style="display:grid;gap:12px"><div class="grid2"><label class="f">Müşteri<select class="inp" id="sa-c">'+S.customers.map(function(c){return '<option value="'+c.id+'"'+(S.draft.subPick===c.id?' selected':'')+'>'+esc(c.name)+'</option>'}).join("")+'</select></label><label class="f">Gün <span class="h">Sadece müşterinin mahallesine gidilen günler</span><select class="inp" id="sa-d">'+(function(){var pc=(S.draft.subPick&&S.customers.filter(function(c){return c.id===S.draft.subPick})[0])||S.customers[0]||{};return admDayOptions(pc.zone,pc.subDay!=null?pc.subDay:null)})()+'</select></label>'+S.products.map(function(p){return '<label class="f">'+esc(p.name)+' · '+esc(p.size)+'<input class="inp num" type="number" min="0" value="0" id="sa-'+p.id+'"></label>'}).join("")+'</div><button class="btn" type="submit">Aboneliği kaydet</button></form></div>';
}
function campState(k){var t=S.demo.abs,s=campAbs(k.start),e=campAbs(k.end);
 if(!k.active)return["c-mute","Kapalı"];if(e!==null&&t>e)return["c-mute","Süresi doldu"];if(!campOk(k))return["c-warn","Ürün satışta değil"];if(s!==null&&t<s)return["c-info",campDate(s)+" günü başlayacak"];return["c-ok","Yayında"]}
function campWhen(k){var s=campAbs(k.start),e=campAbs(k.end);return s===null&&e===null?"Süresiz":s===null?"Son gün: "+campDate(e):e===null?"Başlangıç: "+campDate(s):campDate(s)+" ile "+campDate(e)+" arası"}
/* Formdaki alanı taslağa yazar; önizleme cümlesi yazarken güncellenir */
function campRead(t){var F=S.draft.campF;if(!F)return;
 if(t.dataset.cfp){F.prods=(F.prods||[]).filter(function(x){return x!==t.dataset.cfp});if(t.checked)F.prods.push(t.dataset.cfp)}
 else{var k=t.dataset.cf;F[k]=k==="all"?t.value==="1":/^(value|min|buyQty)$/.test(k)?Math.max(0,Math.round(+t.value||0)):t.value}
 var p=document.getElementById("camp-prev");if(p)p.textContent=campPrev(F);p=document.getElementById("camp-err");if(p)p.textContent=""}
function campPrev(F){return F.value>0&&campOk(F)&&(F.type!=="sepet"||F.min>0)?campDesc(F):"Bilgileri doldurdukça kampanya cümlesi burada görünür."}
function campShow(){rerenderForm();var f=document.getElementById("camp-form");if(f)f.scrollIntoView({block:"start"})}
function campErr(F){var s=campAbs(F.start),e=campAbs(F.end),mx=F.type==="yanina"?100:90;
 if(F.type==="indirim"&&!campProds(F).length)return "İndirim yapılacak ürünü seçin.";
 if(F.type==="yanina"&&!campProd(F.buy))return "Müşterinin alacağı ürünü seçin.";
 if(F.type==="yanina"&&!campProd(F.get))return "İndirimli verilecek ürünü seçin.";
 if(F.type==="yanina"&&!(F.buyQty>=1))return "Kaç adet alınacağını yazın.";
 if(F.type==="sepet"&&!(F.min>0))return "En az alışveriş tutarını yazın.";
 if(!(F.value>0))return "İndirim miktarını yazın.";
 if(F.unit!=="tutar"&&F.value>mx)return "İndirim en fazla %"+mx+" olabilir.";
 if(F.type==="sepet"&&F.unit==="tutar"&&F.value>=F.min)return "İndirim, alışveriş tutarından küçük olmalı.";
 if(F.type==="indirim"&&F.unit==="tutar"){var ch=campProds(F).filter(function(p){return F.value>=p.price})[0];if(ch)return "İndirim, "+prodN(ch)+" fiyatından ("+tl(ch.price)+") küçük olmalı."}
 if(s!==null&&e!==null&&e<s)return "Son gün, başlangıçtan önce olamaz.";
 if(e!==null&&e<S.demo.abs)return "Son gün geçmişte kalmış.";
 return ""}
function campSave(){var F=S.draft.campF;if(!F)return;var er=campErr(F),b=document.getElementById("camp-err");if(er){if(b)b.textContent=er;return}
 var o={id:F.id||"k"+uid(),type:F.type,title:String(F.title||"").trim().slice(0,80),unit:F.type==="yanina"?"yuzde":F.unit,value:F.value,start:F.start||"",end:F.end||"",active:F.active!==false};
 if(F.type==="indirim"){o.all=!!F.all;o.prods=F.all?[]:F.prods}if(F.type==="yanina"){o.buy=F.buy;o.buyQty=F.buyQty;o.get=F.get}if(F.type==="sepet")o.min=F.min;
 var i=S.campaigns.map(function(k){return k.id}).indexOf(o.id);if(i>=0)S.campaigns[i]=o;else S.campaigns.push(o);
 delete S.draft.campF;rerenderForm();toast(i>=0?"Kampanya güncellendi.":campState(o)[0]==="c-ok"?"Kampanya sitede yayında.":"Kampanya kaydedildi.")}
function campForm(){var F=S.draft.campF,ps=siteProds(),
  opt=function(v){return '<option value="">Ürün seçin</option>'+ps.map(function(p){return '<option value="'+esc(p.id)+'"'+(v===p.id?' selected':'')+'>'+esc(prodN(p))+' ('+tl(p.price)+')</option>'}).join("")},
  num=function(k,l,mx){return '<label class="f">'+l+'<input class="inp num" type="number" inputmode="numeric" min="1"'+(mx?' max="'+mx+'"':'')+' data-cf="'+k+'" value="'+(F[k]||"")+'"></label>'},
  unit='<div class="camp-unit"><b>İndirim şekli</b><div class="seg">'+[["yuzde","Yüzde (%)"],["tutar","Tutar (₺)"]].map(function(u){return '<button type="button" class="'+(F.unit===u[0]?'on':'')+'" aria-pressed="'+(F.unit===u[0])+'" data-act="camp-unit" data-id="'+u[0]+'">'+u[1]+'</button>'}).join("")+'</div></div>',
  amt=F.unit==="tutar"?num("value",F.type==="indirim"?"Adet başına indirim (₺)":"İndirim (₺)"):num("value","İndirim oranı (%)",90),h="";
 if(F.type==="indirim")h='<label class="f">Hangi ürünler<select class="inp" data-cf="all"><option value="1"'+(F.all?' selected':'')+'>Tüm ürünler</option><option value="0"'+(F.all?'':' selected')+'>Seçtiğim ürünler</option></select></label>'+(F.all?'':'<div class="camp-pick">'+ps.map(function(p){return '<label class="switch"><input type="checkbox" data-cfp="'+esc(p.id)+'"'+((F.prods||[]).indexOf(p.id)>=0?' checked':'')+'> '+esc(prodN(p))+' <span class="note">'+tl(p.price)+'</span></label>'}).join("")+'</div>')+'<div class="grid2">'+unit+amt+'</div>';
 if(F.type==="yanina")h='<div class="grid2"><label class="f">Müşteri bunu alınca<select class="inp" data-cf="buy">'+opt(F.buy)+'</select></label>'+num("buyQty","Kaç adet almalı")+'<label class="f">Bu ürün indirimli olsun<select class="inp" data-cf="get">'+opt(F.get)+'</select></label>'+num("value","İndirim oranı (%)",100)+'</div><p class="note" style="margin:0">Yarı fiyatına vermek için 50, hediye etmek için 100 yazın.</p>';
 if(F.type==="sepet")h='<div class="grid2">'+num("min","En az alışveriş tutarı (₺)")+unit+amt+'</div>';
 return '<form id="camp-form" class="box" novalidate><h2>'+(F.id?'Kampanyayı düzenle':'Yeni kampanya')+': '+CAMP_T[F.type]+'</h2>'+h+
  '<div class="grid2"><label class="f">Başlangıç günü <span class="h">Boş bırakırsanız hemen başlar</span><input class="inp" type="date" data-cf="start" value="'+esc(F.start)+'"></label><label class="f">Son gün <span class="h">Boş bırakırsanız siz kapatana kadar sürer</span><input class="inp" type="date" data-cf="end" value="'+esc(F.end)+'"></label></div>'+
  '<label class="f">Kampanya adı <span class="h">İsteğe bağlı. Boş bırakırsanız aşağıdaki cümle kullanılır.</span><input class="inp" maxlength="80" data-cf="title" value="'+esc(F.title)+'" placeholder="Hafta sonu fırsatı"></label>'+
  '<div class="note">Müşterinin göreceği: <b id="camp-prev">'+esc(campPrev(F))+'</b></div><div class="err" id="camp-err" role="alert"></div>'+
  '<div class="row"><button class="btn" type="submit">'+(F.id?'Değişiklikleri kaydet':'Kampanyayı kaydet')+'</button><button type="button" class="btn ghost" data-act="camp-cancel">Vazgeç</button></div></form>'}
function aCamp(){var F=S.draft.campF,L=S.campaigns||[];
 return '<div class="box"><h2>Kampanyalar</h2>'+(L.length?'<p class="sub">Yayındaki kampanyalar sitede görünür ve sepette kendiliğinden uygulanır.</p>'+L.map(function(k){var st=campState(k);
  return '<div class="camp-row"><div><b>'+esc(campTitle(k))+'</b> <span class="chip '+st[0]+'">'+st[1]+'</span><div class="note">'+(k.title?esc(campDesc(k))+'<br>':'')+campWhen(k)+'</div></div><div class="row"><label class="switch"><input type="checkbox" data-camp="'+esc(k.id)+'"'+(k.active?' checked':'')+'> '+(k.active?"Açık":"Kapalı")+'</label><button class="btn ghost small" data-act="camp-ed" data-id="'+esc(k.id)+'">Düzenle</button><button class="btn ghost small" data-act="rm-camp" data-id="'+esc(k.id)+'">Sil</button></div></div>'}).join(""):'<p class="sub">Şu anda kampanya yok. Müşteriler sitede kampanya alanı görmez.</p>')+'</div>'+
 (F?campForm():'<div class="box"><h2>Yeni kampanya oluştur</h2><div class="camp-new">'+[["indirim","Belirli bir süre fiyat indirimi. Örnek: Tüm ürünlerde %10."],["yanina","Örnek: 5lt süt alana yumurta yarı fiyatına."],["sepet","Örnek: 1.000 ₺ ve üzeri alışverişe 100 ₺ indirim."]].map(function(x){return '<button type="button" data-act="camp-new" data-id="'+x[0]+'"><b>'+CAMP_T[x[0]]+'</b><span>'+x[1]+'</span></button>'}).join("")+'</div></div>')+
 '<p class="note">Bir üründe birden fazla fiyat indirimi varsa en yükseği uygulanır. Sepet indirimlerinden de yalnızca en kazançlısı geçerlidir. Kampanyalar aboneliklere ve aynı gün fırsatına uygulanmaz.</p>'}
var VIS_BASE={
 gun:{label:"Bugün",visit:46,uniq:38,newc:14,cart:21,step2:17,step3:14,order:12,phone:89,src:[["WhatsApp bağlantısı",41],["Instagram",27],["Doğrudan (adresi yazarak)",22],["Google araması",10]],
  chart:[[2,"07"],[3,"08"],[6,"09"],[9,"10"],[11,"11"],[3,"12"],[1,"13"],[1,"14"],[2,"15"],[1,"16"],[2,"17"],[3,"18"],[1,"19"],[1,"20"]]},
 hafta:{label:"Bu hafta",visit:312,uniq:241,newc:73,cart:141,step2:118,step3:99,order:86,phone:87,src:[["WhatsApp bağlantısı",38],["Instagram",30],["Doğrudan (adresi yazarak)",20],["Google araması",12]],
  chart:[[71,"Pzt"],[38,"Sal"],[44,"Çar"],[66,"Per"],[29,"Cum"],[46,"Cmt"],[18,"Paz"]]},
 ay:{label:"Bu ay",visit:1284,uniq:874,newc:262,cart:560,step2:470,step3:402,order:351,phone:88,src:[["WhatsApp bağlantısı",36],["Instagram",31],["Doğrudan (adresi yazarak)",21],["Google araması",12]],
  chart:[[38,"1"],[52,"2"],[30,"3"],[33,"4"],[49,"5"],[24,"6"],[41,"7"],[18,"8"],[55,"9"],[29,"10"],[34,"11"],[47,"12"],[22,"13"],[40,"14"],[17,"15"],[58,"16"],[31,"17"],[36,"18"],[51,"19"],[25,"20"],[43,"21"],[19,"22"],[60,"23"],[32,"24"],[35,"25"],[52,"26"],[27,"27"],[45,"28"],[21,"29"],[56,"30"]]}
};
function pct(a,b){return b?Math.round(a/b*100):0}
function aVisitors(){
 var per=S.draft.visP||"gun",B=VIS_BASE[per],L=S.stats||{};
 var v={visit:B.visit+(L.visit||0),cart:B.cart+(L.cart||0),step2:B.step2+(L.step2||0),step3:B.step3+(L.step3||0),order:B.order+(L.order||0)};
 var noCart=v.visit-v.cart,abandon=v.cart-v.order,ret=B.uniq-B.newc;
 var h='<div class="alert c-info">Bu sayfadaki sayılar örnektir. Ön izlemede sizin yaptığınız denemeler de sayılara ekleniyor (siteyi açmanız, sepete ürün atmanız, sipariş vermeniz). Gerçek sürümde bütün ziyaretçiler sayılır.</div>';
 h+='<div class="tabs">'+[["gun","Bugün"],["hafta","Bu hafta"],["ay","Bu ay"]].map(function(q){return '<button aria-selected="'+(per===q[0])+'" data-act="vp" data-id="'+q[0]+'">'+q[1]+'</button>'}).join("")+'</div>';
 h+='<div class="kpis"><div class="kpi"><div class="k">Siteye gelen</div><div class="v num">'+v.visit+'</div><div class="note">'+B.uniq+' farklı kişi</div></div>'+
  '<div class="kpi"><div class="k">Sipariş veren</div><div class="v num">'+v.order+'</div><div class="note">Gelenlerin %'+pct(v.order,v.visit)+'\'i</div></div>'+
  '<div class="kpi"><div class="k">Gezip sipariş vermeyen</div><div class="v num">'+(v.visit-v.order)+'</div><div class="note">Gelenlerin %'+pct(v.visit-v.order,v.visit)+'\'i</div></div>'+
  '<div class="kpi"><div class="k">Sepeti yarım bırakan</div><div class="v num">'+abandon+'</div><div class="note">Ürün seçip vazgeçen</div></div></div>';
 // funnel
 var steps=[["Siteye geldi",v.visit],["Sepete ürün ekledi",v.cart],["Teslimat adresi adımına geçti",v.step2],["Ödeme adımına geçti",v.step3],["Siparişi tamamladı",v.order]];
 h+='<div class="box"><h2>Müşteri nerede vazgeçiyor?</h2><p class="sub">Siteye gelen 100 kişiden kaçının hangi adıma kadar ilerlediği</p><div class="funnel">'+steps.map(function(st,i){var w=pct(st[1],v.visit),drop=i?steps[i-1][1]-st[1]:0;return '<div class="frow"><div class="fl"><b>'+st[0]+'</b>'+(i?'<span class="note">'+drop+' kişi bu adımda ayrıldı</span>':'')+'</div><div class="fb"><i style="width:'+Math.max(w,2)+'%"></i></div><div class="fv num"><b>'+st[1]+'</b> <span class="note">%'+w+'</span></div></div>'}).join("")+'</div>'+
  '<p class="note" style="margin:0">En çok kayıp: '+(function(){var mx=0,at="";for(var i=1;i<steps.length;i++){var d=steps[i-1][1]-steps[i][1];if(d>mx){mx=d;at=steps[i-1][0]+' → '+steps[i][0]}}return '<b>'+at+'</b> ('+mx+' kişi)'})()+'.</p></div>';
 // chart
 var ch=B.chart,mx=Math.max.apply(null,ch.map(function(c){return c[0]}))||1;
 h+='<div class="box"><h2>'+(per==="gun"?'Saatlere göre ziyaret (bugün)':per==="hafta"?'Günlere göre ziyaret (bu hafta)':'Günlere göre ziyaret (bu ay)')+'</h2>'+(per==="gun"?'<p class="sub">Siparişlerin kapandığı saatten ('+esc(S.settings.cutoff)+') önce yoğunluk artıyor.</p>':per==="hafta"?'<p class="sub">Teslimat günlerinde (Pazartesi, Perşembe) ziyaret artıyor.</p>':'')+
  '<div class="vchart'+(ch.length>16?' dense':'')+'">'+ch.map(function(c,i){return '<div class="'+(i===ch.length-1&&per!=="gun"?'last':'')+'"><span class="num">'+(ch.length>16?'':c[0])+'</span><i style="height:'+(c[0]/mx*100).toFixed(1)+'%"></i></div>'}).join("")+'</div><div class="vlabels">'+ch.map(function(c,i){return '<span>'+(ch.length>16&&i%3?'':c[1])+'</span>'}).join("")+'</div></div>';
 // who
 h+='<div class="cols2"><div class="box"><h2>Ziyaretçiler</h2><div class="bars">'+
  '<div class="barrow"><span>Yeni gelen</span><div class="tr"><i style="width:'+pct(B.newc,B.uniq)+'%"></i></div><span class="v num">'+B.newc+'</span></div>'+
  '<div class="barrow"><span>Daha önce gelmiş</span><div class="tr"><i style="width:'+pct(ret,B.uniq)+'%"></i></div><span class="v num">'+ret+'</span></div>'+
  '<div class="barrow"><span>Telefondan</span><div class="tr"><i style="width:'+B.phone+'%"></i></div><span class="v num">%'+B.phone+'</span></div>'+
  '<div class="barrow"><span>Bilgisayardan</span><div class="tr"><i style="width:'+(100-B.phone)+'%"></i></div><span class="v num">%'+(100-B.phone)+'</span></div></div></div>'+
  '<div class="box"><h2>Siteye nereden geliyorlar?</h2><div class="bars">'+B.src.map(function(q){return '<div class="barrow"><span>'+q[0]+'</span><div class="tr"><i style="width:'+q[1]+'%"></i></div><span class="v num">%'+q[1]+'</span></div>'}).join("")+'</div></div></div>';
 // abandoned carts
 var ab=[["Selin T.","0544 123 45 67","Yağcılar","2 × 5 lt süt, 1 tereyağı",1010,"Ödeme adımında ayrıldı"],["Burak E.","0545 234 56 78","Serdivan merkez","1 × 30'lu yumurta",220,"Adres adımında ayrıldı"],["Gül A.","0546 345 67 89","Erenler","1 × 3 lt süt, 1 peynir",570,"Ödeme adımında ayrıldı"]];
 h+='<div class="box"><h2>Sepeti yarım bırakanlar <span class="chip c-mute">örnek</span></h2><p class="sub">Telefon numarasını yazıp siparişi tamamlamayan müşteriler. "Hatırlat" WhatsApp\'ı hazır mesajla açar.</p>'+ab.map(function(a){var msg="Merhaba "+a[0].split(" ")[0]+", Altın Kızlar Jersey Süt Çiftliği'nden yazıyoruz. Sepetinizde ürünler kaldı ("+a[3]+"). Siparişinizi tamamlamak ister misiniz? Yardımcı olmamızı isterseniz bu mesaja yazmanız yeterli.";return '<div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding-top:10px"><div><b>'+a[0]+'</b> · '+a[2]+' · '+a[3]+' · <b class="num">'+tl(a[4])+'</b> <span class="chip c-warn">'+a[5]+'</span></div><a class="btn wa small" target="_blank" rel="noopener" href="'+waLink(a[1],msg)+'">Hatırlat</a></div>'}).join("")+'</div>';
 h+='<p class="note">Gerçek sürümde ziyaretçiler kişisel bilgi toplanmadan sayılır. Sitede kısa bir çerez bilgilendirmesi gösterilir (KVKK gereği). "Sepeti yarım bırakanlar" listesinde sadece telefonunu kendisi yazan müşteriler görünür.</p>';
 return h;
}
var _hist=null,lastXL=null;
function hist(){if(BETA)return S.orders.filter(function(o){return o.abs<=S.demo.abs});if(_hist)return _hist;var seed=20261102;function r(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
 var extra=["Elif Aydın","Murat Yıldırım","Zehra Kılıç","Hüseyin Şahin","Hatice Öztürk","İbrahim Aksoy","Merve Polat","Osman Kurt","Sevgi Arslan","Kemal Doğan","Gülsüm Yavuz","Ramazan Çetin","Derya Kara","Yusuf Erdem","Nurcan Taş","Serkan Bulut","Filiz Güneş","Halil Özkan","Esra Koç","Cemal Uçar","Songül Acar","Bayram Tekin","Sibel Er","Recep Akın","Tuba Bozkurt","Hakan Eren","Aynur Demirci","Levent Sarı","Pınar Gök","Orhan Uysal"];
 var people=S.customers.map(function(c){return{name:c.name,zone:c.zone}}).concat(extra.map(function(n,k){return{name:n,zone:S.zones[k%S.zones.length].name}}));
 people.forEach(function(p){p.sub=r()<.3;p.from=-Math.floor(r()*150)-1});
 var out=[],no=600;
 for(var d=-182;d<0;d++){var w=wd(d),g=1+(d+182)/300;S.zones.forEach(function(z){if(z.days.indexOf(w)<0)return;var pool=people.filter(function(p){return p.zone===z.name&&p.from<=d});
  pool.forEach(function(p){var pr=(p.sub?.85:.33)*g*(z.days.length>1?.8:1);if(r()>pr)return;var it={};
   if(r()<.55)it.milk3=1+(r()<.25?1:0);if(r()<.45)it.milk5=1+(r()<.15?1:0);if(r()<.28)it.butter=1;if(r()<.18)it.cheese=1;if(r()<.3)it.egg30=1;else if(r()<.22)it.egg15=1;
   if(!Object.keys(it).length)it.milk3=1;var tot=0;S.products.forEach(function(q){tot+=(it[q.id]||0)*q.price});
   var x=r(),st=x<.03?"iptal":"teslim";out.push({no:++no,abs:d,name:p.name,zone:z.name,items:it,total:tot,pay:r()<.3?"havale":"kapida",status:st,unpaid:st==="teslim"&&r()<.02,sub:p.sub})})})}
 _hist=out;return out}
var RPER=[["7","Son 7 gün"],["30","Son 30 gün"],["90","Son 3 ay"],["180","Son 6 ay"]],RTABS=[["ozet","Özet"],["urun","Ürünler"],["mahalle","Mahalleler"],["kisi","Kişiler"],["odeme","Ödemeler"],["dokum","Gün gün döküm"]];
function rSet(){var r=S.draft.rep||(S.draft.rep={per:"30",tab:"ozet",zone:"",sort:{}});return r}
function rData(from,to,zone){return hist().filter(function(o){return o.abs>=from&&o.abs<to&&(!zone||o.zone===zone)})}
function pchg(a,b){if(!b)return '';var v=Math.round((a-b)/b*100);return '<span class="chg '+(v>=0?'cu':'cd2')+'">'+(v>=0?'▲ %':'▼ %')+Math.abs(v)+'</span>'}
function xl(id,cols,rows,foot){var rs=rSet(),so=rs.sort[id]||{};
 if(so.k!=null){var sc=cols.filter(function(c){return c.k===so.k})[0]||{},kk=sc.sk||so.k;rows=rows.slice().sort(function(a,b){var x=a[kk],y=b[kk];var c=typeof x==="number"?x-y:String(x).localeCompare(String(y),"tr");return so.d?-c:c})}
 lastXL=lastXL||{};lastXL[id]={cols:cols,rows:rows,foot:foot};
 var f=function(c,v,r){if(c.n&&!v&&v!==undefined&&c.k!=="p"&&c.k!=="pay")return '–';return c.f?c.f(v,r):(c.n?(v?v.toLocaleString("tr-TR"):'–'):esc(String(v)))};
 return '<div class="tw"><table class="xl"><thead><tr>'+cols.map(function(c,k){var on=so.k===c.k;if(c.x)return '<th></th>';return '<th class="'+(c.n?'n ':'')+'sortable" data-act="rsort" data-id="'+id+'" data-v="'+c.k+'" title="Sıralamak için dokunun">'+c.l+(on?(so.d?' ▼':' ▲'):' <span class="si">⇅</span>')+'</th>'}).join("")+'</tr></thead><tbody>'+
  rows.map(function(r){return '<tr>'+cols.map(function(c){var v=r[c.k];return '<td class="'+(c.n?'n':'')+(c.n&&!v?' z':'')+'">'+(c.bar&&v?'<div class="cbar"><i style="width:'+Math.min(100,v/c.bar*100).toFixed(1)+'%"></i><span>'+f(c,v,r)+'</span></div>':f(c,v,r))+'</td>'}).join("")+'</tr>'}).join("")+'</tbody>'+
  (foot?'<tfoot><tr>'+cols.map(function(c){var v=foot[c.k];return '<td class="'+(c.n?'n':'')+'">'+(v==null?'':(typeof v==="number"?f(c,v):esc(v)))+'</td>'}).join("")+'</tr></tfoot>':'')+'</table></div>'+
  '<div class="row" style="justify-content:space-between"><span class="note">Başlığa dokunarak sıralayabilirsiniz.</span><button class="btn ghost small" data-act="rcsv" data-id="'+id+'">⬇ Excel\'e indir</button></div>'}
function sumQ(list){var q={};list.forEach(function(o){for(var k in o.items)q[k]=(q[k]||0)+o.items[k]});return q}
function ltOf(q){return (q.milk3||0)*3+(q.milk5||0)*5}
function aReport(){
 var rs=rSet(),N=+rs.per,to=BETA?S.demo.abs+1:0,from=to-N,zone=rs.zone,all=rData(from,to,zone),prevAll=rData(from-N,from,zone);
 var L=all.filter(function(o){return o.status!=="iptal"}),P=prevAll.filter(function(o){return o.status!=="iptal"});
 var ciro=L.reduce(function(a,o){return a+o.total},0),pciro=P.reduce(function(a,o){return a+o.total},0);
 var ppl={},pppl={};L.forEach(function(o){ppl[o.name]=1});P.forEach(function(o){pppl[o.name]=1});
 var newP=Object.keys(ppl).filter(function(n){return !hist().some(function(o){return o.name===n&&o.abs<from})}).length;
 var lt=ltOf(sumQ(L)),plt=ltOf(sumQ(P)),avg=L.length?ciro/L.length:0,pavg=P.length?pciro/P.length:0;
 var h=BETA?'':'<div class="alert c-info">Bu sayfadaki rakamlar örnek verilerden üretildi. Gerçek sürümde sizin satışlarınızdan hesaplanır.</div>';
 h+='<div class="rbar"><div class="subtabs">'+RPER.map(function(t){return '<button aria-selected="'+(rs.per===t[0])+'" data-act="rper" data-id="'+t[0]+'">'+t[1]+'</button>'}).join("")+'</div><label class="f" style="min-width:200px;flex:0 1 240px">Mahalle<select class="inp" data-rzone="1"><option value="">Tüm mahalleler</option>'+S.zones.map(function(z){return '<option'+(z.name===zone?' selected':'')+'>'+esc(z.name)+'</option>'}).join("")+'</select></label></div>';
 h+='<div class="kpis"><div class="kpi"><div class="k">Ciro</div><div class="v num">'+tl(ciro)+'</div>'+pchg(ciro,pciro)+'</div><div class="kpi"><div class="k">Sipariş</div><div class="v num">'+L.length+'</div>'+pchg(L.length,P.length)+'</div><div class="kpi"><div class="k">Ortalama sipariş tutarı</div><div class="v num">'+tl(avg)+'</div>'+pchg(avg,pavg)+'</div><div class="kpi"><div class="k">Satılan süt</div><div class="v num">'+lt.toLocaleString("tr-TR")+' lt</div>'+pchg(lt,plt)+'</div><div class="kpi"><div class="k">Sipariş veren kişi</div><div class="v num">'+Object.keys(ppl).length+'</div>'+pchg(Object.keys(ppl).length,Object.keys(pppl).length)+'</div><div class="kpi"><div class="k">İlk kez sipariş veren</div><div class="v num">'+newP+'</div></div></div>';
 h+='<p class="note" style="margin:-8px 0 0">▲▼ işaretleri bir önceki aynı uzunluktaki döneme göre değişimi gösterir.</p>';
 h+='<div class="subtabs">'+RTABS.map(function(t){return '<button aria-selected="'+(rs.tab===t[0])+'" data-act="rtab" data-id="'+t[0]+'">'+t[1]+'</button>'}).join("")+'</div>';
 var T=rs.tab,box=function(t,sub,body){return '<div class="box"><h2>'+t+'</h2>'+(sub?'<p class="sub">'+sub+'</p>':'')+body+'</div>'};
 if(T==="ozet"){
  var buckets=[],wk=N>30;for(var d=from;d<to;d+=(wk?7:1)){var e=Math.min(to,d+(wk?7:1)),v=L.filter(function(o){return o.abs>=d&&o.abs<e}).reduce(function(a,o){return a+o.total},0),dt=absDate(d);buckets.push([v,wk?dt.getDate()+' '+AYK[dt.getMonth()]:(N>7?String(dt.getDate()):GUNK[wd(d)])])}
  var mx=Math.max.apply(null,buckets.map(function(b){return b[0]}))||1;
  h+=box('Ciro · '+(wk?'haftalık':'günlük'),'Toplam '+tl(ciro),'<div class="vchart'+(buckets.length>12?' dense':'')+'">'+buckets.map(function(b,k){return '<div class="'+(k===buckets.length-1?'last':'')+'" title="'+b[1]+': '+tl(b[0])+'"><span class="num">'+(b[0]&&buckets.length<=14?Math.round(b[0]/100)/10+"b":"")+'</span><i style="height:'+(b[0]/mx*100).toFixed(1)+'%"></i></div>'}).join("")+'</div><div class="vlabels">'+buckets.map(function(b,k){return '<span>'+(buckets.length>16&&k%3?'':b[1])+'</span>'}).join("")+'</div>');
  var byD=[1,2,4,6].map(function(w){var l=L.filter(function(o){return wd(o.abs)===w}),c=l.reduce(function(a,o){return a+o.total},0);return{g:GUN[w],s:l.length,lt:ltOf(sumQ(l)),c:c,a:l.length?Math.round(c/l.length):0}});
  h+=box('Teslimat günlerine göre','Hangi gün daha yoğun?',xl("gun",[{k:"g",l:"Gün"},{k:"s",l:"Sipariş",n:1},{k:"lt",l:"Süt (lt)",n:1},{k:"c",l:"Ciro",n:1,f:tl,bar:Math.max.apply(null,byD.map(function(x){return x.c}))||1},{k:"a",l:"Ortalama sipariş",n:1,f:tl}],byD,{g:"Toplam",s:L.length,lt:lt,c:ciro,a:Math.round(avg)}));
  var sb=L.filter(function(o){return o.sub}),sbc=sb.reduce(function(a,o){return a+o.total},0);
  h+=box('Aboneler ve tek seferlik siparişler','',xl("abone",[{k:"t",l:"Tür"},{k:"s",l:"Sipariş",n:1},{k:"c",l:"Ciro",n:1,f:tl},{k:"p",l:"Ciro payı",n:1,f:function(v){return '%'+v}}],[{t:"Haftalık aboneler",s:sb.length,c:sbc,p:ciro?Math.round(sbc/ciro*100):0},{t:"Tek seferlik",s:L.length-sb.length,c:ciro-sbc,p:ciro?100-Math.round(sbc/ciro*100):0}],{t:"Toplam",s:L.length,c:ciro,p:100}));
 }else if(T==="urun"){
  var q=sumQ(L),pq=sumQ(P),rows=S.products.map(function(p){var c=(q[p.id]||0)*p.price,pc=(pq[p.id]||0)*p.price;return{u:pShort(p),b:(PUNIT[p.id]||"adet"),f:p.price,m:q[p.id]||0,c:c,pay:ciro?Math.round(c/ciro*1000)/10:0,pc:pc,d:pc?Math.round((c-pc)/pc*100):0}});
  var mc=Math.max.apply(null,rows.map(function(r){return r.c}))||1;
  h+=box('Ürünlere göre satış','Her ürün kaç tane satıldı, ne kadar kazandırdı.',xl("urun",[{k:"u",l:"Ürün"},{k:"b",l:"Birim"},{k:"f",l:"Birim fiyat",n:1,f:tl},{k:"m",l:"Satılan",n:1},{k:"c",l:"Ciro",n:1,f:tl,bar:mc},{k:"pay",l:"Ciro payı",n:1,f:function(v){return '%'+v.toLocaleString("tr-TR")}},{k:"pc",l:"Önceki dönem",n:1,f:tl},{k:"d",l:"Değişim",n:1,f:function(v){return '<span class="chg '+(v>=0?'cu':'cd2')+'">'+(v>=0?'▲ %':'▼ %')+Math.abs(v)+'</span>'}}],rows,{u:"Toplam",c:rows.reduce(function(a,r){return a+r.c},0),pay:100,pc:rows.reduce(function(a,r){return a+r.pc},0)}));
  h+=box('Süt satışı (litre)','',xl("sut",[{k:"t",l:"Şişe"},{k:"m",l:"Satılan şişe",n:1},{k:"lt",l:"Litre",n:1},{k:"c",l:"Ciro",n:1,f:tl}],[{t:"3 litrelik",m:q.milk3||0,lt:(q.milk3||0)*3,c:(q.milk3||0)*S.products[0].price},{t:"5 litrelik",m:q.milk5||0,lt:(q.milk5||0)*5,c:(q.milk5||0)*S.products[1].price}],{t:"Toplam",m:(q.milk3||0)+(q.milk5||0),lt:lt,c:(q.milk3||0)*S.products[0].price+(q.milk5||0)*S.products[1].price}));
 }else if(T==="mahalle"){
  var zr=S.zones.map(function(z){var l=L.filter(function(o){return o.zone===z.name}),c=l.reduce(function(a,o){return a+o.total},0),pp={};l.forEach(function(o){pp[o.name]=1});return{z:z.name,g:sortDays(z.days).map(function(d){return GUNK[d]}).join(", "),s:l.length,k:Object.keys(pp).length,lt:ltOf(sumQ(l)),c:c,a:l.length?Math.round(c/l.length):0,p:ciro?Math.round(c/ciro*1000)/10:0}}).filter(function(r){return !zone||r.z===zone});
  h+=box('Mahallelere göre','Hangi mahalle ne kadar sipariş veriyor.',xl("mah",[{k:"z",l:"Mahalle"},{k:"g",l:"Teslimat günleri"},{k:"s",l:"Sipariş",n:1},{k:"k",l:"Kişi",n:1},{k:"lt",l:"Süt (lt)",n:1},{k:"c",l:"Ciro",n:1,f:tl,bar:Math.max.apply(null,zr.map(function(r){return r.c}))||1},{k:"a",l:"Ortalama sipariş",n:1,f:tl},{k:"p",l:"Ciro payı",n:1,f:function(v){return '%'+v.toLocaleString("tr-TR")}}],zr,{z:"Toplam",s:L.length,k:Object.keys(ppl).length,lt:lt,c:ciro,a:Math.round(avg),p:100}));
 }else if(T==="kisi"){
  var pm={};hist().forEach(function(o){if(o.status==="iptal"||(zone&&o.zone!==zone))return;var x=pm[o.name]=pm[o.name]||{n:o.name,z:o.zone,s:0,c:0,last:-999,ab:o.sub?"Abone":"",first:o.abs};if(o.abs>=from){x.s++;x.c+=o.total}x.last=Math.max(x.last,o.abs);x.first=Math.min(x.first,o.abs)});
  var kr=Object.keys(pm).map(function(k){var x=pm[k];x.l=-x.last;x.a=x.s?Math.round(x.c/x.s):0;return x}).filter(function(x){return x.s>0}).sort(function(a,b){return b.c-a.c});
  var lost=Object.keys(pm).map(function(k){return pm[k]}).filter(function(x){return -x.last>=S.settings.inactiveDays}).sort(function(a,b){return a.last-b.last});
  h+=box('Sipariş veren kişiler','Bu dönemde en çok sipariş verenler en üstte.',xl("kisi",[{k:"n",l:"Ad soyad"},{k:"z",l:"Mahalle"},{k:"ab",l:"Abonelik"},{k:"s",l:"Sipariş",n:1},{k:"c",l:"Toplam",n:1,f:tl,bar:kr.length?kr[0].c:1},{k:"a",l:"Ortalama",n:1,f:tl},{k:"l",l:"Son sipariş (gün önce)",n:1,f:function(v){return v===0?'bugün':String(v)}}],kr,{n:kr.length+" kişi",s:L.length,c:ciro}));
  h+=box('Uzun süredir sipariş vermeyenler',S.settings.inactiveDays+' günden uzun süredir sipariş vermeyenler. Geri kazanmak için Kişiler sekmesinden WhatsApp ile yazabilirsiniz.',lost.length?xl("kayip",[{k:"n",l:"Ad soyad"},{k:"z",l:"Mahalle"},{k:"l",l:"Son sipariş (gün önce)",n:1}],lost.map(function(x){return{n:x.n,z:x.z,l:-x.last}})):'<p class="note" style="margin:0">Yok.</p>');
 }else if(T==="odeme"){
  var cnt=function(f){var l=all.filter(f);return{s:l.length,c:l.reduce(function(a,o){return a+o.total},0)}};
  var kp=cnt(function(o){return o.status!=="iptal"&&o.pay==="kapida"&&!o.unpaid}),hv=cnt(function(o){return o.status!=="iptal"&&o.pay==="havale"}),un=cnt(function(o){return o.unpaid}),ip=cnt(function(o){return o.status==="iptal"});
  var pr=function(t,x,nt){return{t:t,s:x.s,c:x.c,p:ciro?Math.round(x.c/ciro*1000)/10:0,nt:nt}};
  h+=box('Ödeme türlerine göre','',xl("odeme",[{k:"t",l:"Ödeme"},{k:"s",l:"Sipariş",n:1},{k:"c",l:"Tutar",n:1,f:tl},{k:"p",l:"Ciro payı",n:1,f:function(v){return '%'+v.toLocaleString("tr-TR")}},{k:"nt",l:"Açıklama"}],[pr("Kapıda nakit",kp,"Personelin teslimde aldığı"),pr("Havale / EFT",hv,"Hesaba gelen"),pr("Tahsil edilemedi",un,"Kapıda ödenmedi, alacak"),{t:"İptal edilen",s:ip.s,c:ip.c,p:0,nt:"Ciroya dahil değil"}],{t:"Ciro (iptaller hariç)",s:L.length,c:ciro}));
 }else{
  var rows2=[];for(var d2=to-1;d2>=from;d2--){var l2=all.filter(function(o){return o.abs===d2}),lv=l2.filter(function(o){return o.status!=="iptal"});if(!l2.length)continue;var q2=sumQ(lv),dt2=absDate(d2),rw={t:('0'+dt2.getDate()).slice(-2)+'.'+('0'+(dt2.getMonth()+1)).slice(-2)+'.'+dt2.getFullYear(),g:GUN[wd(d2)],s:lv.length,i:l2.length-lv.length,lt:ltOf(q2),c:lv.reduce(function(a,o){return a+o.total},0),kp:lv.filter(function(o){return o.pay==="kapida"}).reduce(function(a,o){return a+o.total},0),hv:lv.filter(function(o){return o.pay==="havale"}).reduce(function(a,o){return a+o.total},0),_d:d2};S.products.forEach(function(p){rw[p.id]=q2[p.id]||0});rows2.push(rw)}
  var tq=sumQ(L),ft={t:"Toplam",s:L.length,i:all.length-L.length,lt:lt,c:ciro,kp:L.filter(function(o){return o.pay==="kapida"}).reduce(function(a,o){return a+o.total},0),hv:L.filter(function(o){return o.pay==="havale"}).reduce(function(a,o){return a+o.total},0)};S.products.forEach(function(p){ft[p.id]=tq[p.id]||0});
  h+=box('Gün gün döküm','Her teslimat gününün satış dökümü. En yeni gün en üstte.',xl("dokum",[{k:"t",l:"Tarih",sk:"_d"},{k:"g",l:"Gün"},{k:"s",l:"Sipariş",n:1},{k:"i",l:"İptal",n:1}].concat(S.products.map(function(p){return{k:p.id,l:pShort(p),n:1}})).concat([{k:"lt",l:"Süt (lt)",n:1},{k:"kp",l:"Kapıda",n:1,f:tl},{k:"hv",l:"Havale",n:1,f:tl},{k:"c",l:"Ciro",n:1,f:tl}]),rows2,ft));
 }
 return h;
}
function aReviews(){
 return '<div class="box"><h2>Müşteri yorumları</h2><p class="sub">Onayladığınız yorumlar sitede görünür.</p>'+(S.reviews.length?'':'<p class="note" style="margin:0">Henüz yorum yok.</p>')+S.reviews.map(function(r,i){return [r,i]}).sort(function(a,b){return (a[0].ok?1:0)-(b[0].ok?1:0)||(b[0].at||0)-(a[0].at||0)||a[1]-b[1]}).map(function(q){var r=q[0];return '<div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding-top:10px"><div style="min-width:0;flex:1;overflow-wrap:anywhere"><span style="font-size:calc(22px*var(--s-fz,1))">'+esc(r.emoji)+'</span> <b>'+esc(r.name)+'</b>'+(r.zone?' · '+esc(r.zone):'')+(r.at?' <span class="note">'+dayLabel(absOf(new Date(r.at)))+'</span>':'')+' '+(r.ok?'<span class="chip c-ok">Yayında</span>':'<span class="chip c-warn">Onay bekliyor</span>')+'<div style="overflow-wrap:anywhere">'+esc(r.text)+'</div></div><div class="row">'+(r.ok?'<button class="btn ghost small" data-act="rv-hide" data-id="'+esc(r.id)+'">Gizle</button>':'<button class="btn small" data-act="rv-ok" data-id="'+esc(r.id)+'">Yayınla</button>')+'<button class="btn ghost small" data-act="rv-del" data-id="'+esc(r.id)+'">Sil</button></div></div>'}).join("")+'</div>';
}
function faqEditor(){return '<div class="box"><h2>Sık sorulan sorular</h2><p class="sub">Müşteri sitesinin altında görünür. {saat} yazarsanız son sipariş saati yazılır.</p>'+S.faq.map(function(f,i){return '<div style="display:grid;gap:6px;border-top:1px solid var(--line);padding-top:10px"><div class="row" style="justify-content:space-between"><b style="font-size:calc(14px*var(--s-fz,1))">Soru '+(i+1)+'</b><button class="btn ghost small" data-act="faq-del" data-id="'+i+'">Sil</button></div><input class="inp" data-faq="'+i+'" data-k="q" value="'+esc(f.q)+'" placeholder="Soru"><textarea class="inp" rows="2" data-faq="'+i+'" data-k="a" placeholder="Cevap">'+esc(f.a)+'</textarea></div>'}).join("")+'<button class="btn ghost small" data-act="faq-add" style="justify-self:start">+ Soru ekle</button></div>'}
function aContact(){var c=S.contact;
 return faqEditor()+'<div class="box"><h2>İletişim bilgileri</h2><p class="sub">Boş bıraktığınız bilgi sitede görünmez.</p><div class="grid2"><label class="f">Telefon<input class="inp" data-contact="phone" value="'+esc(c.phone)+'"></label><label class="f">WhatsApp numarası <span class="h">"Yardım" düğmesi buraya yazar</span><input class="inp" data-contact="wa" value="'+esc(c.wa)+'"></label><label class="f">Instagram<input class="inp" data-contact="ig" value="'+esc(c.ig)+'"></label><label class="f">Çiftlik adresi<input class="inp" data-contact="addr" value="'+esc(c.addr)+'"></label></div><label class="switch"><input type="checkbox" data-contact="addrOn"'+(c.addrOn?' checked':'')+'> Çiftlik adresini sitede göster</label></div>';
}
function bgEditor(t){var c=bgCfg(t,DVM()),hasIm=!!(t.bgImg||bgImg(t));
 var h='<div class="bgedit"><div class="row" style="justify-content:space-between"><b>Bütün sayfalarda arka plan fotoğrafı</b>'+(hasIm?'<label class="switch"><input type="checkbox" data-look="bgOn"'+(t.bgOn!==false?' checked':'')+'> Açık</label>':'')+'</div>';
 if(!hasIm)return h+'<span class="note">Önce bir fotoğraf yükleyin. Üst kısım için yüklediğiniz fotoğraf bütün sayfalarda arka plan olarak da kullanılabilir.</span><label class="btn ghost small" style="justify-self:start">Arka plan için fotoğraf yükle<input type="file" accept="image/*" data-look="bgImg" hidden></label></div>';
 if(t.bgOn===false)return h+'<span class="note">Kapalı. Açınca fotoğraf, sayfa kaydırılsa bile yerinde sabit duran bir arka plan olur.</span></div>';
 h+='<span class="note">Fotoğraf sabit durur; sayfa kaydırılınca yazılar ve kutular onun üstünden akar.</span>'+
  '<span class="lbl2">Hangi ekranlarda?</span><div class="row" style="gap:14px">'+[["bgSite","Müşteri sitesi"],["bgAdmin","Yönetici paneli"],["bgCrew","Personel ekranı"]].map(function(q){return '<label class="switch" style="font-weight:600"><input type="checkbox" data-look="'+q[0]+'"'+(t[q[0]]!==false?' checked':'')+'> '+q[1]+'</label>'}).join("")+'</div>'+
  '<span class="lbl2">Fotoğraf</span><div class="row">'+(t.bgImg?'<span class="chip c-info">Ayrı arka plan fotoğrafı</span><button class="btn ghost small" data-act="bgimg-rm">Üst kısımdaki fotoğrafı kullan</button>':'<span class="chip c-mute">Üst kısımdaki fotoğraf kullanılıyor</span>')+'<label class="btn ghost small">'+(t.bgImg?'Değiştir':'Farklı fotoğraf yükle')+'<input type="file" accept="image/*" data-look="bgImg" hidden></label></div>'+
  bgRng("bgDim","Yazı okunurluğu (fotoğrafın silikliği)",30,96,2,c.dim,"%","Yüksek değer: fotoğraf daha silik, yazılar daha rahat okunur.")+
  bgRng("bgBlur","Bulanıklık",0,12,1,c.blur,"px","Biraz bulanıklık, yazıları öne çıkarır.")+
  bgRng("bgZoom","Yakınlaştırma",100,200,5,c.z,"%","")+
  bgRng("bgX","Sola / sağa",0,100,1,c.x,"%","")+
  bgRng("bgY","Yukarı / aşağı",0,100,1,c.y,"%","")+
  '<button class="btn ghost small" data-act="bg-reset" style="justify-self:start">Arka plan ayarlarını sıfırla</button>'+
  '<span class="note">Bu sayfanın arkasında şu an taslağınız görünüyor; ayarları değiştirdikçe hemen görürsünüz. Müşteriler ve personel "Yayınla" dedikten sonra görür.</span></div>';
 return h}
function bgRng(k,label,min,max,st,val,unit,help){return '<label class="f">'+label+': <span id="bgv-'+k+'">'+(unit==="%"?"%"+val:val+unit)+'</span>'+(help?'<span class="h">'+help+'</span>':'')+'<input type="range" min="'+min+'" max="'+max+'" step="'+st+'" data-look="'+k+'" data-unit="'+unit+'" value="'+val+'"></label>'}
var ED_SECS=[["urun","Ürünler"],["yazilar","Bütün yazılar"],["bolum","Bölümler"],["iletisim","İletişim ve SSS"]];
var ED_PICK={logo:"yazilar",duyuru:"yazilar",ust:"yazilar",guven:"yazilar",urunler:"urun",nasil:"yazilar",abone:"yazilar",bilgi:"yazilar",sss:"iletisim",altbilgi:"iletisim"};
function edT(){if(!S.theme.draft)S.theme.draft=JSON.parse(JSON.stringify(S.theme.pub||{}));return S.theme.draft}
function prodView(p,t){var o=(t.prod||{})[p.id]||{};return {id:p.id,name:o.name!=null?o.name:p.name,size:o.size!=null?o.size:p.size,desc:o.desc!=null?o.desc:(p.desc||""),store:o.store!=null?o.store:(p.store||""),photo:o.photo!=null?o.photo:(p.photo||""),hide:o.hide!=null?o.hide:!!p.hide,price:p.price}}
function prodsDraft(t){var L=S.products.map(function(p){var v=prodView(p,t);return Object.assign({},p,{name:v.name,size:v.size,desc:v.desc,store:v.store,photo:v.photo,hide:v.hide})});var o=t.prodOrder||[];L.sort(function(a,b){var i=o.indexOf(a.id),j=o.indexOf(b.id);return (i<0?999:i)-(j<0?999:j)});return L}
function applyProdDraft(t){if(!t.prod&&!t.prodOrder)return;S.products=prodsDraft(t);delete t.prod;delete t.prodOrder}
function edCol(k,label,help,t,def){var v=t[k]||def||"#000000";return '<div class="ed-row"><div><b>'+label+'</b>'+(help?'<span class="note">'+help+'</span>':'')+'</div><input type="color" data-look="'+k+'" value="'+esc(v)+'" aria-label="'+esc(label)+'">'+(t[k]?'<button class="btn ghost small" data-act="ed-unset" data-id="'+k+'">Varsayılan</button>':'<span class="note" style="min-width:86px">Varsayılan</span>')+'</div>'}
function edRange(k,label,min,max,step,val,unit,help){return '<label class="f">'+label+': <b id="edv-'+k+'">'+val+unit+'</b>'+(help?' <span class="h">'+help+'</span>':'')+'<input type="range" min="'+min+'" max="'+max+'" step="'+step+'" data-look="'+k+'" data-unit="'+unit+'" value="'+val+'"></label>'}
function edSeg(k,opts,cur){return '<div class="seg" role="group">'+opts.map(function(q){var on=String(cur||"")===String(q[0]);return '<button type="button" class="'+(on?'on':'')+'" aria-pressed="'+on+'" data-act="ed-set" data-id="'+k+'" data-v="'+q[0]+'">'+q[1]+'</button>'}).join("")+'</div>'}
function edText(k,label,help){var cur=(S.texts||{})[k];var def=TEXT_DEF[k]||"";if(/^c_brand[12]$/.test(k)&&!cur)def=(S.texts||{})["c_title"+k.slice(-1)]||TEXT_DEF["c_title"+k.slice(-1)];var val=cur!=null&&cur!==""?cur:def,long=val.length>60;return '<label class="f">'+esc(label)+(help?' <span class="h">'+esc(help)+'</span>':'')+(long?'<textarea class="inp" rows="3" data-text="'+k+'">'+esc(val)+'</textarea>':'<input class="inp" data-text="'+k+'" value="'+esc(val)+'">')+'</label>'}
function edSection(sec,t){var b=THEMES[t.preset]||THEMES.altin,h='';
 if(sec==="urun"){
  h+='<div class="tfield-grp" style="border:0;padding:0">'+edText("c_products","Bölüm başlığı")+edText("c_prodsub","Başlığın altındaki yazı")+'<div class="grid2">'+edText("c_addcart","Sepete ekle düğmesi")+edText("c_soldout","Tükendi yazısı")+'</div></div>';
  h+='<span class="note">Fiyat ve stok "Ürün ve stok" sekmesinden değişir. Buradaki değişiklikler "Yayınla" deyince sitede görünür.</span>';
  var L=prodsDraft(t);h+=L.map(function(p,i){var v=prodView(p,t);return '<div class="pd-card'+(v.hide?' off':'')+'"><div style="display:grid;gap:6px;align-content:start"><div class="pd-ph">'+(v.photo?'<img alt="" src="'+U(v.photo)+'">':prodArt(p.id))+'</div><label class="btn ghost small" style="justify-content:center">'+(v.photo?'Değiştir':'Fotoğraf yükle')+'<input type="file" accept="image/*" data-pdimg="'+p.id+'" hidden></label>'+(v.photo?'<button class="btn ghost small" data-act="pd-imgrm" data-id="'+p.id+'">Fotoğrafı kaldır</button>':'')+'</div>'+
   '<div style="display:grid;gap:8px;min-width:0"><div class="row" style="justify-content:space-between"><b>'+esc(v.name)+' · '+tl(p.price)+'</b><span class="row" style="gap:4px"><button class="btn ghost small" data-act="pd-mv" data-id="'+p.id+'" data-v="-1"'+(i===0?' disabled':'')+' aria-label="Yukarı al">▲</button><button class="btn ghost small" data-act="pd-mv" data-id="'+p.id+'" data-v="1"'+(i===L.length-1?' disabled':'')+' aria-label="Aşağı al">▼</button></span></div>'+
   '<div class="grid2"><label class="f">Ürün adı<input class="inp" data-pd="'+p.id+'" data-pk="name" value="'+esc(v.name)+'"></label><label class="f">Alt yazı (boyut, miktar)<input class="inp" data-pd="'+p.id+'" data-pk="size" value="'+esc(v.size)+'"></label></div>'+
   '<label class="f">Açıklama <span class="h">Ürüne dokununca açılan pencerede görünür</span><textarea class="inp" rows="2" data-pd="'+p.id+'" data-pk="desc">'+esc(v.desc||(PDESC[p.id]||[""])[0])+'</textarea></label>'+
   '<label class="f">Saklama bilgisi<input class="inp" data-pd="'+p.id+'" data-pk="store" value="'+esc(v.store||(PDESC[p.id]||["",""])[1])+'"></label>'+
   '<label class="switch"><input type="checkbox" data-pd="'+p.id+'" data-pk="hide"'+(v.hide?'':' checked')+'> Sitede göster</label></div></div>'}).join("");
 }else if(sec==="yazilar"){
  var q=(S.draft.tsearch||"").toLocaleLowerCase("tr");
  h+=cvTextsBox();
  h+='<input class="inp tsearch" placeholder="Yazı ara (ör. teslimat)" data-draft="tsearch" data-rerender="admin" value="'+esc(S.draft.tsearch||"")+'"><span class="note">Sitedeki bütün yazılar burada. Değiştirdiğiniz yazı sağdaki ön izlemede hemen görünür.</span>';
  TEXT_GROUPS.forEach(function(g){if(g[0]==="Personel ekranı"||g[0]==="WhatsApp mesajları")return;var fs=g[1].filter(function(f){return f[0]!=="c_badge"&&TEXT_DEF[f[0]]!=null&&(!q||(f[1]+" "+(S.texts[f[0]]||TEXT_DEF[f[0]])).toLocaleLowerCase("tr").indexOf(q)>=0)});if(!fs.length)return;
   h+='<div class="tfield-grp"><b>'+esc(g[0])+'</b>'+fs.map(function(f){return edText(f[0],f[1],typeof f[2]==="string"?f[2]:(typeof f[3]==="string"?f[3]:""))}).join("")+'</div>'});
  h+='<div class="tfield-grp"><b>Personel ekranı ve WhatsApp mesajları</b><span class="note">Bunlar müşteri sitesinde görünmez; "Yazı yerleşimi (gelişmiş)" sekmesinden düzenlenir.</span><button class="btn ghost small" data-act="tab" data-id="yazilar" style="justify-self:start">Oraya git →</button></div>';
 }else if(sec==="bolum"){
  var sc=t.secs||{},ord=secOrder(t);
  h+='<span class="note">Ana sayfadaki bölümleri gizleyebilir ve sırasını değiştirebilirsiniz. Ürünler bölümü her zaman görünür.</span>'+ord.map(function(k,i){var nm=(SEC_ALL.filter(function(q){return q[0]===k})[0]||[k,k])[1];return '<div class="sec-row"><label class="switch"><input type="checkbox" data-sec="'+k+'"'+(sc[k]===false?'':' checked')+(k==="products"?' disabled':'')+'> '+esc(nm)+'</label><span class="row" style="gap:4px"><button class="btn ghost small" data-act="sec-mv" data-id="'+k+'" data-v="-1"'+(i===0?' disabled':'')+' aria-label="Yukarı al">▲</button><button class="btn ghost small" data-act="sec-mv" data-id="'+k+'" data-v="1"'+(i===ord.length-1?' disabled':'')+' aria-label="Aşağı al">▼</button></span></div>'}).join("")+
   '<div class="sec-row"><label class="switch"><input type="checkbox" data-sec="ann"'+(sc.ann===false?'':' checked')+'> En üstteki duyuru şeridi</label></div><div class="sec-row"><label class="switch"><input type="checkbox" data-sec="help"'+(sc.help===false?'':' checked')+'> Sağ alttaki "Yardım" düğmesi</label></div>';
 }else if(sec==="iletisim"){
  h+='<span class="note">İletişim bilgileri ve sık sorulan sorular kaydedince hemen sitede görünür ("Yayınla" gerekmez).</span>'+aContact()+'<div class="tfield-grp"><b>Alt bilgi yazıları</b>'+edText("c_foot","Tanıtım cümlesi")+'<div class="grid2">'+edText("c_foot_h1","1. sütun başlığı")+edText("c_foot_h2","2. sütun başlığı")+edText("c_foot_h3","3. sütun başlığı")+edText("c_faq","Sık sorulanlar başlığı")+edText("c_pay1","Ödeme yöntemi 1")+edText("c_pay2","Ödeme yöntemi 2")+edText("c_help","Yardım düğmesi")+'</div>'+edText("c_legal","En alttaki yasal yazılar")+'</div>';
 }
 return h}
function aLook(){var t=edT(),sec=S.draft.edSec;if(!ED_SECS.some(function(q){return q[0]===sec}))sec=ED_SECS[0][0];
 var hasCV=!!(CV.get(S.theme.draft||S.theme.pub)&&CV.get(S.theme.draft||S.theme.pub).layers.length);
 return pubBar()+'<div class="box dz-cta"><div><b style="font-size:calc(17px*var(--s-fz,1))">Tasarım stüdyosu</b><p class="sub" style="margin:2px 0 0">Sitenin görünümü artık tamamen stüdyoda: yazı, görsel, logo, fotoğraf ve arka plan. Sürükleyin, büyütün, döndürün. Telefon ve bilgisayar ayrı ayarlanır. Siz <b>Yayınla</b> diyene kadar müşteriler eski hâlini görür.</p>'+''+'</div><div class="row"><button class="btn" data-act="dz-open">🎨 Tasarım stüdyosunu aç</button></div></div>'+cvSummaryBox()+histBoxHTML(false)+
  '<div class="box"><div><h2>Site içeriği</h2><p class="sub" style="margin:2px 0 0">Ürün yazıları, sitedeki bütün yazılar, bölümlerin açık/kapalı durumu, iletişim ve sık sorulan sorular.</p></div><div class="ed-nav" role="tablist" style="margin-top:10px">'+ED_SECS.map(function(q){return '<button role="tab" aria-pressed="'+(sec===q[0])+'" data-act="ed-sec" data-id="'+q[0]+'">'+q[1]+'</button>'}).join("")+'</div></div>'+
  '<div class="box ed-sec" id="ed-body"><h2>'+(ED_SECS.filter(function(q){return q[0]===sec})[0]||["",""])[1]+'</h2>'+edSection(sec,t)+'</div>'+
  '<div class="box"><div class="row"><button class="btn" id="ed-pub" data-act="look-pub"'+((JSON.stringify(t)!==JSON.stringify(S.theme.pub)||textDirty())?'':' disabled')+'>Yayınla</button><button class="btn ghost" data-act="look-cancel">Değişiklikleri bırak</button>'+(S.theme.prev?'<button class="btn ghost" data-act="look-undo">Önceki görünüme dön</button>':'')+'</div></div>';
}
/* ön izleme paneli */
function edDirty(){var t=S.theme.draft;return (t&&JSON.stringify(t)!==JSON.stringify(S.theme.pub))||textDirty()}
function refreshPub(){var o=document.querySelector(".pubbar");if(o){var d=document.createElement("div");d.innerHTML=pubBar();o.replaceWith(d.firstChild)}var b=document.getElementById("ed-pub");if(b)b.disabled=!edDirty()}
/* ===== Tasarım stüdyosu ===== */
var DZ={open:false,el:null,sel:null,info:null,hist:[],fut:[],last:0,dev:"pc",t:null,busy:false,grid:false,snap:true};
window.__dzData=function(){var d=window.__pvData();d.design=true;d.sel=DZ.sel;d.pick=false;d.cvGrid=!!DZ.grid;d.cvSnap=DZ.snap!==false;return d};
function dzKick(ms){clearTimeout(DZ.t);DZ.t=setTimeout(function(){var f=document.getElementById("dzframe");try{if(f&&f.contentWindow&&f.contentWindow.__pvRefresh){DZ.busy=true;try{f.contentWindow.__pvRefresh()}finally{DZ.busy=false}}}catch(e){}},ms==null?60:ms)}
function dzSnap(){return JSON.stringify({t:edT(),texts:S.texts||{},tstyle:S.tstyle||{},layout:S.layout||{}})}
function dzPush(force){var now=Date.now();if(force||now-DZ.last>700){DZ.hist.push(dzSnap());if(DZ.hist.length>80)DZ.hist.shift();DZ.fut=[]}DZ.last=now}
function dzRestore(j){var o=JSON.parse(j);S.theme.draft=o.t;S.texts=o.texts;S.tstyle=o.tstyle;S.layout=o.layout;DZ.fzb=null;DZ.force=1;dzKick(0);dzPanel();dzTop();setTimeout(dzReselect,120)}
function dzReselect(){if(DZ.sel)try{document.getElementById("dzframe").contentWindow.__dzResel(DZ.sel)}catch(x){}}
window.__dzUndo=function(){var cur=dzSnap(),j=null;while(DZ.hist.length){j=DZ.hist.pop();if(j!==cur)break;j=null}if(!j){toast("Geri alınacak bir şey yok.");dzTop();return}DZ.fut.push(cur);dzRestore(j);DZ.last=0};
window.__dzRedo=function(){if(!DZ.fut.length)return;DZ.hist.push(dzSnap());dzRestore(DZ.fut.pop());DZ.last=0};
window.__dzNone=function(){DZ.sel=null;DZ.info=null;dzKick(0);dzPanel()};
window.__dzWid=function(v){dzPush(true);dzOffSet("wd",v);dzPanel()};
window.__dzHt=function(v,sm){dzPush(true);dzOffSet("ht",v);dzOffSet("hs",sm?1:0);dzPanel()};
window.__dzPihGet=function(){return dget(edT(),"pih",100)};
window.__dzPih=function(v){dzPush(true);dset(edT(),"pih",v,100);DZ.force=1;dzKick(0);dzTop();dzPanel()};
window.__dzPc=function(n){dzPush(true);dset(edT(),"pcols",n,0);DZ.force=1;dzKick(0);dzTop();dzPanel()};
/* Genel yazı büyüklüğü: tek tek boyut verilmiş yazılar da aynı oranda büyür */
function dzScaleFs(nv){var t=edT(),tel=DZ.dev==="tel",b=DZ.fzb;if(!b||b.tel!==tel){b=DZ.fzb={tel:tel,v:+dget(t,"fontSize",100)||100,m:{}};Object.keys(t.dz||{}).forEach(function(k){var o=t.dz[k];if(o.fs==null&&o.fsm==null)return;b.m[k]={fs:o.fs,fsm:o.fsm}})}
 var r=nv/b.v;Object.keys(b.m).forEach(function(k){var o=t.dz&&t.dz[k],q=b.m[k];if(!o)return;function R(x){return Math.round(x*r*10)/10}if(tel){var c=q.fsm!=null?q.fsm:q.fs;if(c>0)o.fsm=R(c)}else if(q.fs>0){o.fs=R(q.fs);if(q.fsm==null)o.fsm=q.fs}})}
function dzPboxHTML(){var t=edT(),tel=DZ.dev==="tel",c=+dget(t,"pcols",0)||0;return '<div class="dz-grp"><b>Ürün kutuları (hepsi birden)</b><span class="dz-hint">Bir satırda kaç ürün olsun? Az ürün, büyük kutu demektir.</span><div class="dz-tg">'+(tel?[0,1,2,3]:[0,2,3,4,5,6,7]).map(function(n){return '<button type="button" data-dz-pc="'+n+'" aria-pressed="'+(c===n)+'">'+(n||"Oto")+'</button>'}).join("")+'</div>'+edRange("pih","Fotoğraf boyu",40,200,5,dget(t,"pih",100),"%","")+(tel?'':'<span class="dz-hint">Seçtiğiniz sayı bilgisayar ekranlarında geçerlidir; tablette otomatik ayarlanır.</span>')+'</div>'}
window.__dzFs=function(v){dzPush(true);dzFsSet(v);dzKick(0);dzPanel()};
function dzFsSet(v){var o=dzObj(true);if(!o)return;dzPush();if(DZ.sel.indexOf("free:")===0){if(v)o.fs=v;else delete o.fs}else if(DZ.dev==="tel"){if(v)o.fsm=v;else delete o.fsm}else{if(o.fsm==null)o.fsm=o.fs!=null?o.fs:0;if(v)o.fs=v;else delete o.fs}dzKick();dzTop()}
function dzFsGet(){var o=dzCur()||{};if(DZ.sel.indexOf("free:")!==0&&DZ.dev==="tel"&&o.fsm!=null)return o.fsm>0?o.fsm:((DZ.info||{}).cs||{}).fs||16;return dzV("fs",16)}
function dzEye(key,sig){var t=edT();dzPush(true);t.dz=t.dz||{};var o=t.dz[key]||(t.dz[key]={_s:sig||""}),k=DZ.dev==="tel"?"hideM":"hideD",was=!!(o.hide||o[k]);if(was){if(o.hide){delete o.hide;if(DZ.dev==="tel")o.hideD=1;else o.hideM=1}delete o[k]}else o[k]=1;if(!Object.keys(o).filter(function(x){return x!=="_s"}).length)delete t.dz[key];dzKick(0);dzTop();setTimeout(dzPanel,80);return !was}
window.__dzHide=function(){if(!DZ.sel||!DZ.info||DZ.info.free||DZ.sel.indexOf("cv:")===0)return;if(DZ.info.sec){toast("Bölümler buradan silinmez. Panelde Site içeriği → Bölümler'den kapatabilirsiniz.");return}var n=dzEye(DZ.sel,DZ.info.sig);if(n){DZ.sel=null;DZ.info=null}toast(n?"Gizlendi ("+(DZ.dev==="tel"?"telefonda":"bilgisayarda")+"). Soldaki Katmanlar'da göz simgesiyle geri açabilirsiniz.":"Yeniden gösteriliyor.")};
function dzCur(){var t=edT();if(!DZ.sel)return null;if(DZ.sel.indexOf("free:")===0){var id=DZ.sel.slice(5);return (t.free||[]).filter(function(f){return f.id===id})[0]||null}t.dz=t.dz||{};return t.dz[DZ.sel]||null}
function dzObj(make){var t=edT();if(!DZ.sel)return null;if(DZ.sel.indexOf("free:")===0){var f=dzCur();if(f){f.st=f.st||{};return f.st}return null}t.dz=t.dz||{};if(!t.dz[DZ.sel]&&make)t.dz[DZ.sel]={_s:(DZ.info&&DZ.info.sig)||""};return t.dz[DZ.sel]}
function dzOffSet(k,v){var o=dzObj(true);if(!o)return;dzPush();var tel=DZ.dev==="tel";function put(key,val){if(val===""||val==null||(val===0&&(key==="wd"||key==="wdm")&&false))delete o[key];else o[key]=val}
 if(k==="hs"&&!v&&!o.hs&&!o.hsm){dzKick(0);return}if(tel)put(k+"m",v);else{if(o[k+"m"]==null)o[k+"m"]=o[k]==null?0:o[k];put(k,v)}
 if(DZ.sel.indexOf("free:")<0&&!Object.keys(o).filter(function(x){return x!=="_s"}).length)delete edT().dz[DZ.sel];dzKick(0);dzTop()}
function dzOffGet(o,k){var tel=DZ.dev==="tel";var v=tel&&o[k+"m"]!=null?o[k+"m"]:o[k];return v==null?0:v}
window.__dzOffBy=function(dx,dy){var o=dzObj(true);if(!o||DZ.sel.indexOf("free:")===0)return;dzPush();var tel=DZ.dev==="tel";["ox","oy"].forEach(function(k,i){var d=i?dy:dx;if(!d)return;var cur=dzOffGet(o,k)+d;if(tel)o[k+"m"]=cur;else{if(o[k+"m"]==null)o[k+"m"]=o[k]==null?0:o[k];o[k]=cur}});dzKick(0);dzTop();dzPanel()};
function dzSet(k,v){dzPush();var o=dzObj(true);if(!o)return;if(v===""||v===null||v===false)delete o[k];else o[k]=v;if(DZ.sel.indexOf("free:")<0&&!Object.keys(o).filter(function(x){return x!=="_s"}).length)delete edT().dz[DZ.sel];dzKick();dzTop()}
window.__dzSelect=function(inf){DZ.sel=inf.free?"free:"+inf.free:inf.key;DZ.info=inf;dzPanel()};
window.__dzText=function(txt){if(!DZ.sel)return;dzPush(true);if(DZ.sel.indexOf("free:")===0){var f=dzCur();if(f)f.text=txt}else dzTextPut(txt);dzKick(0);if(DZ.info)DZ.info.text=txt;dzPanel();dzTop()};
window.__dzMove=function(p){var f=dzCur();if(!f||DZ.sel.indexOf("free:")<0||!p)return;dzPush(true);dzSetPlace(f,p);dzKick(0);dzPanel();dzTop()};
function dzSetPlace(f,p){if(p.m){f.am=p.a;f.xm=p.x;f.ym=p.y;f.wm=p.w;f.umy=p.py?"pct":"px"}else{f.a=p.a;f.x=p.x;f.y=p.y;f.w=p.w;f.u=p.u}}
window.__dzNudge=function(dx,dy){var f=dzCur();if(!f||DZ.sel.indexOf("free:")<0)return;dzPush();if(DZ.dev==="tel"){if(f.xm==null){toast("Önce telefonda bir kez sürükleyin.");return}f.xm=+(f.xm+dx*0.5).toFixed(2);f.ym=f.ym+dy}else{var st=f.u==="col"?1:0.25;f.x=+((f.x||0)+dx*st).toFixed(2);f.y=+((f.y||0)+dy*(f.u==="pct"?0.25:1)).toFixed(2)}dzKick(0);dzTop()};
window.__dzDel=function(){var t=edT();if(!DZ.sel||DZ.sel.indexOf("free:")<0)return;dzPush(true);var id=DZ.sel.slice(5);t.free=(t.free||[]).filter(function(f){return f.id!==id});DZ.sel=null;DZ.info=null;dzKick(0);dzPanel();dzTop()};
window.__dzPaste=function(cd){if(!cd)return;var fl=Array.prototype.filter.call(cd.files||[],function(f){return /^image\//.test(f.type)})[0];if(fl){readImg(fl,function(u){dzAdd("img",u)});return}var tx=(cd.getData&&cd.getData("text/plain"))||"";if(tx.trim())dzAdd("text",tx.trim())};
function dzIR(f){if(DZ.info&&DZ.info.ir)return DZ.info.ir;try{var r=document.getElementById("dzframe").contentWindow.__dzNat(f.id);return r&&r.h?r.w/r.h:0}catch(e){return 0}}
function dzLogoOld(u){var t=edT();dzAddOld("img",u||t.logo,{a:"serit",u:"col",x:16,y:8,w:110,logo:1});setTimeout(function(){var fr=dzCur();try{var r=document.getElementById("dzframe").contentWindow.__dzNat(fr.id);if(fr&&r&&r.h){dzPush(true);fr.w=Math.round(48*r.w/r.h);dzKick(0);dzPanel()}}catch(e){}},900);toast("Logo eklendi. Sürükleyerek istediğiniz yere koyun, köşesinden çekerek boyutunu ayarlayın.")}
function dzAnchor(){if(DZ.sel&&DZ.sel.indexOf("free:")<0){var a=DZ.sel.split("|")[0];if(a.indexOf("urun:")!==0)return a}var f=dzCur();if(f&&f.a)return f.a;return "ust"}
function dzAddOld(type,val,opt){dzPush(true);var t=edT();t.free=t.free||[];var sy0=0;try{sy0=document.getElementById("dzframe").contentWindow.__dzScrollY()}catch(e){}
 var f={id:"f"+uid(),a:"site",u:"col",type:type,x:type==="img"?380:120,y:sy0+140,w:type==="img"?280:520,z:5+t.free.length};if(opt)Object.assign(f,opt);if(type==="img")f.img=val;else{f.text=val||"Yeni yazı";f.st={fs:28,fw:"700"}}
 t.free.push(f);DZ.sel="free:"+f.id;DZ.info={free:f.id,label:type==="img"?"Eklenen görsel":"Eklenen yazı",textual:type!=="img",text:f.text||null,img:type==="img",cs:{fs:28,fw:"700",col:"",al:"left",lh:1.3,ls:0,op:100,rad:0,pd:0}};dzKick(0);setTimeout(function(){var fr=document.getElementById("dzframe");try{fr.contentWindow.__dzGo(DZ.sel)}catch(e){}},250);dzPanel();dzTop();toast(type==="img"?"Görsel eklendi. Sürükleyerek yerini, köşesinden çekerek boyutunu ayarlayın.":"Yazı eklendi. Çift tıklayarak yazıyı değiştirin, sürükleyerek taşıyın.")}
/* ===== Eski "＋ Yazı / ＋ Görsel / ＋ Logo" düğmeleri artık yeni canvasVersion 2 katmanı üretir (eski t.free'ye hiçbir şey yazılmaz). ===== */
function cvViewY(){try{return Math.max(0,document.getElementById("dzframe").contentWindow.__dzScrollY())}catch(e){return 0}}
function cvNat(ref,cb){var im=new Image(),done=false;function fin(w,h){if(done)return;done=true;cb(w,h)}im.onload=function(){fin(im.naturalWidth||4,im.naturalHeight||3)};im.onerror=function(){fin(4,3)};setTimeout(function(){fin(4,3)},4000);im.src=U(ref)}
function cvRefOf(v){v=v||"";if(v.indexOf("data:")===0&&v.length>70){var id="x"+uid()+uid();MEDIA[id]=v;return "m:"+id}return v.slice(0,80)}
function dzAdd(type,val){if(type!=="img"){cvAdd("text",val&&val!=="Yeni yazı"?{text:val}:null);return}
 var ref=cvRefOf(val);cvNat(ref,function(nw,nh){var c=CV.get(edT())||CV.empty(),y=cvViewY()+140,r=nh/nw,wd=Math.min(320,nw),wm=Math.min(260,nw);
  dzPush(true);var l=CV.make("image",{id:"l"+uid(),name:"Görsel",content:{ref:ref},style:{lockRatio:true,fit:"cover"},desktop:{x:480,y:y,w:wd,h:Math.round(wd*r),z:cvMaxZ(c,"desktop")+1},mobile:{x:Math.round((390-wm)/2),y:y,w:wm,h:Math.round(wm*r),z:cvMaxZ(c,"mobile")+1}});if(!l)return;c.layers.push(l);DZ.sel="cv:"+l.id;DZ.info={key:DZ.sel,cv:l.id,label:"Görsel"};cvSave(c,true);toast("Görsel eklendi. Sürükleyin, köşelerinden büyütün; sağdaki panelden köşe yuvarlatma ve gölge verin.")})}
function dzLogo(u){var t=edT(),ref=cvRefOf(u||t.logo||"");if(!ref){toast("Önce bir logo yükleyin (＋ Logo).");return}
 cvNat(ref,function(nw,nh){var c=CV.get(edT())||CV.empty(),r=nw/nh;dzPush(true);var l=CV.make("logo",{id:"l"+uid(),name:"Logo",content:{ref:ref,legacy:"site-logo"},style:{lockRatio:true,fit:"contain"},desktop:{x:24,y:12,w:Math.round(48*r),h:48,z:cvMaxZ(c,"desktop")+1},mobile:{x:12,y:8,w:Math.round(40*r),h:40,z:cvMaxZ(c,"mobile")+1}});if(!l)return;c.layers.push(l);DZ.sel="cv:"+l.id;DZ.info={key:DZ.sel,cv:l.id,label:"Logo"};cvSave(c,true);toast("Logo eklendi. İstediğiniz yere sürükleyin; telefon ve bilgisayarda ayrı yer verebilirsiniz.")})}
function dzTop(){clearTimeout(DZ.sv);DZ.sv=setTimeout(function(){try{save()}catch(e){}},900);saveUI();var st=document.getElementById("dz-state");if(st)st.textContent=edDirty()?"Yayınlanmadı":"Yayında";if(st)st.classList.toggle("dirty",edDirty());var ak=DZ.el&&DZ.el.querySelector("[data-dz-ask]");if(ak)ak.hidden=!edDirty();var pb=document.getElementById("dz-pub");if(pb)pb.disabled=!edDirty();var u=document.getElementById("dz-undo");if(u)u.disabled=!DZ.hist.length;var r=document.getElementById("dz-redo");if(r)r.disabled=!DZ.fut.length}
function dzV(k,def){var o=dzCur();o=o&&DZ.sel&&DZ.sel.indexOf("free:")===0?(o.st||{}):o;if(o&&o[k]!=null&&o[k]!=="")return o[k];var c=(DZ.info&&DZ.info.cs)||{};return c[k]!=null&&c[k]!==""?c[k]:def}
/* ===== Köprü: Görünüm ve Metinler sekmeleri yeni tuvali okur (tek yönlü). Yazan taraf: stüdyo ve bu iki kutu → taslak; önizleme yalnızca okur. ===== */
function cvSummaryBox(){var c=CV.get(S.theme.draft||S.theme.pub);if(!c||!c.layers.length)return "";var T={text:"Metin",button:"Düğme",shape:"Şekil",image:"Görsel",logo:"Logo",block:"Blok"};
 return '<div class="box"><div class="row" style="justify-content:space-between;align-items:center"><div><h2>Serbest tasarım katmanları ('+c.layers.length+')</h2><p class="sub" style="margin:2px 0 0">Stüdyoda eklediğiniz katmanlar; yan ön izlemede de görünür. Yerini ve biçimini stüdyoda değiştirirsiniz.</p></div><button class="btn ghost small" data-act="dz-open">Stüdyoda düzenle</button></div><div class="tchips" style="margin-top:8px">'+c.layers.map(function(l){var d=l.layouts.desktop,m=l.layouts.mobile;return '<span class="chip c-mute" title="Bilgisayar: '+(d.visible?"görünür":"gizli")+' · Telefon: '+(m.visible?"görünür":"gizli")+'">'+esc(l.name||T[l.type])+(d.visible?'':' · bilgisayarda gizli')+(m.visible?'':' · telefonda gizli')+'</span>'}).join("")+'</div></div>'}
function cvTextsBox(){var c=CV.get(S.theme.draft||S.theme.pub);var L=c?c.layers.filter(function(l){return l.type==="text"||l.type==="button"}):[];if(!L.length)return "";
 return '<div class="box"><h2>Serbest metin ve düğme katmanları</h2><p class="sub" style="margin:0 0 6px">Stüdyoda eklediğiniz yazılar. Burada değiştirdiğinizde ön izleme güncellenir.</p>'+L.map(function(l){return '<label class="f">'+esc(l.name||l.type)+'<textarea class="inp" rows="2" data-cvtxt="'+esc(l.id)+'">'+esc(l.content.text)+'</textarea></label>'}).join("")+'</div>'}
document.addEventListener("input",function(e){var x=e.target;if(!x||!x.dataset||x.dataset.cvtxt==null)return;e.stopPropagation();var t=edT(),c=CV.get(t),l=c&&c.layers.filter(function(q){return q.id===x.dataset.cvtxt})[0];if(!l||l.content.text===x.value)return;l.content.text=x.value;CV.set(t,c);try{pvKick(250)}catch(er){}if(adminTab==="gorunum"&&view==="yonetici")try{refreshPub()}catch(er){}},true);
/* ===== Yayın geçmişi: son 10 yayın, toplam ~110 KB'ı aşmaz. Geri yükleme önce taslağa yapılır; "Yayına al" iki tıkla. ===== */
var HIST_MAX=10,HIST_CHARS=110000,HARM="";
function histList(){return (S.theme&&S.theme.hist)||[]}
function histPush(theme,text,label){try{var th=JSON.parse(JSON.stringify(theme||{}));delete th.hist;delete th.draft;var e={id:"v"+uid(),at:Date.now(),label:label||"Yayın",theme:th,text:JSON.parse(JSON.stringify(text||{})),n:((CV.get(th)||{layers:[]}).layers||[]).length};
  var sz=JSON.stringify(e).length;if(sz>HIST_CHARS){toast("Bu yayın çok büyük (fotoğraflar), geri yükleme listesine eklenemedi.");return}
  var L=histList().slice();L.unshift(e);while(L.length>HIST_MAX||JSON.stringify(L).length>HIST_CHARS)L.pop();S.theme.hist=L}catch(x){}}
function histAfterPub(){if(!histList().length&&S.theme.prev)histPush(S.theme.prev,S.theme.prevText,"Önceki yayın");histPush(S.theme.pub,S.pubText,"Yayın")}
function histTime(at){try{return new Date(at).toLocaleString("tr-TR",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}catch(e){return ""}}
function histBoxHTML(compact){var L=histList();if(!L.length)return compact?"":'<div class="box"><h2>Yayın geçmişi</h2><p class="sub" style="margin:0">Her "Yayınla" sonrası burada saklanır (son '+HIST_MAX+' yayın). Önceki hâllerden birine tek tıkla dönebilirsiniz.</p></div>';
 var rows=L.map(function(v,i){var arm=HARM===v.id;return '<li><span class="hv-t"><b>'+esc(histTime(v.at))+'</b> · '+esc(v.label||"Yayın")+(i===0?' (şu an yayında)':'')+(v.n?' · '+v.n+' katman':'')+'</span><span class="hv-b"><button type="button" class="btn ghost small" data-hist-load="'+esc(v.id)+'">Taslağa yükle</button>'+(i===0?'':'<button type="button" class="btn small'+(arm?' warn':' ghost')+'" data-hist-pub="'+esc(v.id)+'">'+(arm?'Emin misiniz? Yayına al':'Yayına al')+'</button>')+'</span></li>'}).join("");
 return '<div class="'+(compact?'dz-grp':'box')+'" id="'+(compact?'hist-box-dz':'hist-box')+'"><'+(compact?'b':'h2')+'>Yayın geçmişi</'+(compact?'b':'h2')+'><ul class="hist-list">'+rows+'</ul><span class="'+(compact?'dz-hint':'note')+'">"Taslağa yükle": o sürüm taslağa gelir, siz Yayınla diyene kadar canlı site değişmez. "Yayına al": iki tıkla doğrudan canlıya alır.</span></div>'}
function histLoad(id){var v=histList().filter(function(x){return x.id===id})[0];if(!v)return false;S.theme.draft=JSON.parse(JSON.stringify(v.theme));var tx=JSON.parse(JSON.stringify(v.text||{}));S.texts=tx.texts||{};S.tstyle=tx.tstyle||{};S.layout=tx.layout||{};S.draft.selTk="";return true}
function histRefresh(){if(DZ.open){DZ.hist=[];DZ.fut=[];DZ.sel=null;DZ.info=null;dzKick(0);dzPanel();dzTop()}else{var y=window.scrollY;render();window.scrollTo(0,y)}}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-hist-load],[data-hist-pub]");if(!b)return;e.preventDefault();e.stopPropagation();
 if(b.dataset.histLoad){HARM="";if(histLoad(b.dataset.histLoad)){save();histRefresh();toast("Önceki sürüm taslağa yüklendi. Beğendiyseniz Yayınla deyin.")}return}
 var id=b.dataset.histPub;if(HARM!==id){HARM=id;if(DZ.open)dzPanel();else{var y=window.scrollY;render();window.scrollTo(0,y)}return}
 HARM="";if(!histLoad(id))return;S.theme.prev=S.theme.pub;S.theme.prevText=clone(S.pubText);applyProdDraft(S.theme.draft);S.theme.pub=JSON.parse(JSON.stringify(S.theme.draft));S.pubText=clone(draftText());S.theme.draft=null;histAfterPub();save();histRefresh();toast("Önceki sürüm yayına alındı. Müşteriler artık bu hâli görüyor.")},true);
var DI={undo:'<path d="M9 7H15a5 5 0 0 1 0 10H8"/><path d="M12 4 9 7l3 3"/>',redo:'<path d="M15 7H9a5 5 0 0 0 0 10h7"/><path d="m12 4 3 3-3 3"/>',ekle:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/>',yer:'<path d="m12 4 8 4-8 4-8-4z"/><path d="m4 12 8 4 8-4M4 16l8 4 8-4"/>',yazi:'<path d="M5 7V5h14v2M12 5v14M9 19h6"/>',renk:'<path d="M12 4a8 8 0 1 0 0 16c1.5 0 2-1 1.5-2-.6-1.3.2-2.5 1.700-2.5H17a3 3 0 0 0 3-3C20 7.5 16.5 4 12 4z"/><circle cx="8.5" cy="10.5" r=".8"/><circle cx="12" cy="8" r=".8"/><circle cx="15.5" cy="10" r=".8"/>',foto:'<rect x="4" y="5" width="16" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.5"/><path d="m5 17 5-4 3 2.5 3-3 3 3"/>',gecmis:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 1.5"/>',eye:'<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.5"/>',eyeoff:'<path d="M4 4l16 16M7 7.5C4.5 9.200 3 12 3 12s3.5 6 9 6c1.700 0 3.200-.5 4.5-1.3M10.5 6.100C11 6 11.5 6 12 6c5.5 0 9 6 9 6s-.8 1.400-2.3 2.900"/>',al:'<path d="M5 6h14M5 10h8M5 14h14M5 18h8"/>',ac:'<path d="M5 6h14M8 10h8M5 14h14M8 18h8"/>',ar:'<path d="M5 6h14M11 10h8M5 14h14M11 18h8"/>',dup:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"/>',del:'<path d="M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',unlock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>',up:'<path d="M12 19V6M6 11l6-6 6 6"/>',down:'<path d="M12 5v13M6 13l6 6 6-6"/>',left:'<path d="M19 12H6M11 6l-6 6 6 6"/>',right:'<path d="M5 12h13M13 6l6 6-6 6"/>',box:'<rect x="4" y="4" width="16" height="16" rx="2" stroke-dasharray="3 2.5"/>',play:'<path d="M8 5.5v13l10-6.5z"/>',btn:'<rect x="3" y="8" width="18" height="8" rx="4"/><path d="M8 12h8"/>',circ:'<circle cx="12" cy="12" r="8"/>',sq:'<rect x="4" y="6" width="16" height="12" rx="1"/>',star:'<path d="m12 4 2.3 5 5.5.6-4.100 3.700 1.200 5.400L12 16l-4.900 2.700 1.200-5.400L4.200 9.600 9.700 9z"/>'};
function di(k){return '<svg class="di" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+DI[k]+'</svg>'}
function dzIB(attr,ic,title,on){return '<button type="button" class="dz-ib" '+attr+' title="'+title+'" aria-label="'+title+'"'+(on==null?'':' aria-pressed="'+!!on+'"')+'>'+di(ic)+'</button>'}
function dzAdv(inner){return '<details class="dz-adv"'+(DZ.adv?' open':'')+'><summary>Gelişmiş ayarlar</summary><div class="dz-advin">'+inner+'</div></details>'}
function dzWeights(cur){return [["300","İnce"],["400","Normal"],["500","Orta"],["600","Yarı kalın"],["700","Kalın"],["800","Çok kalın"],["900","En kalın"]].map(function(q){return '<option value="'+q[0]+'"'+(String(cur)===q[0]?' selected':'')+'>'+q[1]+'</option>'}).join("")}
/* Sitenin kendi öğesi seçiliyken sağ panel: önce sık kullanılanlar, gerisi "Gelişmiş ayarlar" altında */
function dzInspectSite(){var inf=DZ.info||{},oo=dzObj(false)||{},tel=DZ.dev==="tel",scr=tel?"telefon":"bilgisayar",hid=!!(oo.hide||(tel?oo.hideM:oo.hideD)),h='<div class="dz-ih"><div><h3>'+esc(inf.label||"Öğe")+'</h3><span class="dz-scr">'+(tel?"Telefon":"Bilgisayar")+' görünümü</span></div><div class="dz-ibs">'+dzIB('data-dz-do="parent"',"box","Bunu saran kutuyu seç")+(inf.sec?'':dzIB('data-dz-do="hide"',hid?"eyeoff":"eye",hid?"Göster":"Gizle ("+scr+")"))+dzIB('data-dz-do="reset"',"undo","İlk hâline döndür")+'</div></div>',adv="";
 if(inf.textual){h+='<div class="dz-grp"><b>Yazı</b><textarea class="inp" rows="2" data-dz="text" aria-label="Yazı içeriği">'+esc((inf.tk?null:dzV("text",null))||inf.text||"")+'</textarea>'+
   '<select class="inp" data-dz="ff" aria-label="Yazı tipi"><option value="">'+(oo.ff?'Sitenin yazı tipine dön':esc((inf.cs||{}).ff||"Sitenin yazı tipi"))+'</option>'+Object.keys(FONT_LIB).map(function(n){return '<option value="'+esc(n)+'"'+(oo.ff===n?' selected':'')+' style="font-family:'+fontStack(n).replace(/"/g,"'")+'">'+esc(n)+'</option>'}).join("")+'</select>'+
   '<div class="dz-2"><div class="dz-step"><button type="button" data-dz-fsb="-2" aria-label="Küçült">−</button><input class="inp" type="number" min="8" max="160" data-dz="fs" value="'+dzFsGet()+'" aria-label="Yazı boyutu"><button type="button" data-dz-fsb="2" aria-label="Büyüt">+</button></div><select class="inp" data-dz="fw" aria-label="Kalınlık">'+dzWeights(dzV("fw","400"))+'</select></div>'+
   '<div class="dz-row"><div class="dz-tg">'+[["left","al","Sola yasla"],["center","ac","Ortala"],["right","ar","Sağa yasla"]].map(function(q){return '<button type="button" data-dz-al="'+q[0]+'" aria-pressed="'+(dzV("al","")===q[0])+'" title="'+q[2]+'">'+di(q[1])+'</button>'}).join("")+'</div><div class="dz-tg"><button type="button" data-dz-tg="it" aria-pressed="'+!!dzV("it",false)+'" title="Eğik"><i>E</i></button><button type="button" data-dz-tg="ul" aria-pressed="'+!!dzV("ul",false)+'" title="Altı çizili"><u>A</u></button><button type="button" data-dz-tg="up" aria-pressed="'+!!dzV("up",false)+'" title="Büyük harf">AA</button></div></div>'+
   '<label class="dz-col"><span>Yazı rengi</span><input type="color" data-dz="col" value="'+(dzV("col","#000000")||"#000000")+'"></label></div>';
  adv+='<div class="dz-2"><label class="dz-f">Harf aralığı<input class="inp" type="number" step="0.5" min="-5" max="20" data-dz="ls" value="'+dzV("ls",0)+'"></label><label class="dz-f">Satır aralığı<input class="inp" type="number" step="0.1" min="0.8" max="3" data-dz="lh" value="'+dzV("lh",1.3)+'"></label></div>'}
 if(inf.img)h+='<div class="dz-grp"><b>Görsel</b>'+(inf.label==="Logo"?'<label class="btn small">Logoyu değiştir<input type="file" accept="image/*" data-look="logo" hidden></label>'+edRange("logoH","Logo yüksekliği",24,110,2,dget(edT(),"logoH",44),"px",""):inf.hero?'<button type="button" class="btn small" data-dz-tab="foto" data-keep="1">Fotoğrafı ve konumunu ayarla</button>':(inf.prod?'<span class="dz-hint">Bu ürünün sitedeki fotoğrafı değişir.</span>':'')+'<label class="btn small">Görseli değiştir<input type="file" accept="image/*" data-dz-img hidden></label><div class="dz-tg"><button type="button" data-dz-fit="cover" aria-pressed="'+(dzV("fit","")==="cover")+'">Kutuyu doldur</button><button type="button" data-dz-fit="contain" aria-pressed="'+(dzV("fit","")==="contain")+'">Tamamı görünsün</button></div>')+'</div>';
 if(inf.pbox||/^urunalani\|/.test(DZ.sel))h+=dzPboxHTML();
 if(inf.sec&&!inf.pbox)h+='<div class="dz-grp"><b>Bölümün yüksekliği</b><div class="dz-2"><label class="dz-ax"><span>Boy</span><input class="inp" type="number" min="0" max="3000" placeholder="'+(inf.h||"oto")+'" data-dzo="ht" value="'+(dzOffGet(oo,"ht")||"")+'"></label>'+(oo.ht||oo.htm?'<button type="button" class="dz-link" data-dz-do="offreset">Otomatik</button>':'')+'</div><span class="dz-hint">Sayfada bölümün alt kenarındaki tutamacı da çekebilirsiniz.</span></div>';
 if(!inf.sec)h+='<div class="dz-grp"><b>Yer ve boyut</b><div class="dz-2"><label class="dz-ax"><span>Sağa</span><input class="inp" type="number" data-dzo="ox" value="'+dzOffGet(oo,"ox")+'"></label><label class="dz-ax"><span>Aşağı</span><input class="inp" type="number" data-dzo="oy" value="'+dzOffGet(oo,"oy")+'"></label></div><div class="dz-row"><div class="dz-tg">'+[["-10,0","left","10 sola"],["10,0","right","10 sağa"],["0,-10","up","10 yukarı"],["0,10","down","10 aşağı"]].map(function(q){return '<button type="button" data-dz-nud="'+q[0]+'" title="'+q[2]+'" aria-label="'+q[2]+'">'+di(q[1])+'</button>'}).join("")+'</div></div><div class="dz-2"><label class="dz-ax"><span>En %</span><input class="inp" type="number" min="5" max="100" placeholder="oto" data-dzo="wd" value="'+((tel&&oo.wdm!=null?oo.wdm:oo.wd)||"")+'"></label><label class="dz-ax"><span>Boy</span><input class="inp" type="number" min="0" max="2000" placeholder="oto" data-dzo="ht" value="'+(dzOffGet(oo,"ht")||"")+'"></label></div>'+((oo.ox||oo.oy||oo.oxm||oo.oym||oo.wd||oo.wdm||oo.ht||oo.htm)?'<button type="button" class="dz-link" data-dz-do="offreset">Yerini ve boyutunu ilk hâline döndür</button>':'')+'</div>';
 if(!(inf.img&&!inf.textual))h+='<div class="dz-grp"><b>Zemin</b><div class="dz-row"><label class="dz-col" style="flex:1"><span>'+(dzV("bg","")&&dzV("bg","")!=="transparent"?"Zemin rengi":"Zemin yok")+'</span><input type="color" data-dz="bg" value="'+(/^#/.test(dzV("bg","")||"")?dzV("bg",""):"#ffffff")+'"></label><button type="button" class="dz-link" data-dz-do="nobg">Kaldır</button></div></div>';
 adv+='<div class="dz-2"><label class="dz-f">Köşe yuvarlaklığı<input class="inp" type="number" min="0" max="200" data-dz="rad" value="'+dzV("rad",0)+'"></label><label class="dz-f">İç boşluk<input class="inp" type="number" min="0" max="120" data-dz="pd" value="'+dzV("pd",0)+'"></label></div><div class="dz-2"><label class="dz-f">Kenarlık (px)<input class="inp" type="number" min="0" max="20" data-dz="bw" value="'+dzV("bw","")+'" placeholder="yok"></label><label class="dz-f">Kenarlık rengi<input type="color" data-dz="bc" value="'+(dzV("bc","#000000")||"#000000")+'"></label></div><label class="dz-f">Saydamlık: <span id="dz-opv">'+dzV("op",100)+'%</span><input type="range" min="0" max="100" data-dz="op" value="'+dzV("op",100)+'"></label><div class="dz-tg"><button type="button" data-dz-tg="sh" aria-pressed="'+!!dzV("sh",false)+'">Gölge</button></div><div class="dz-2"><label class="dz-f">Üstte boşluk<input class="inp" type="number" min="-60" max="200" data-dz="mt" value="'+dzV("mt",0)+'"></label><label class="dz-f">Altta boşluk<input class="inp" type="number" min="-60" max="200" data-dz="mb" value="'+dzV("mb",0)+'"></label></div><span class="dz-hint">Renk, yazı tipi ve bu bölümdeki ayarlar iki ekranda ortaktır. Yazı boyutu, yer, genişlik ve gizleme her ekranda ayrıdır.</span>';
 return h+dzAdv(adv)}
function dzPanelBase(){var P=document.getElementById("dz-panel");if(!P)return;var inf=DZ.info;
 if(!DZ.sel||!inf){P.innerHTML='<h3>Bir şey seçin</h3><p class="dz-hint">Soldaki sitede değiştirmek istediğiniz yere <b>tıklayın</b>: başlık, yazı, düğme, görsel, kutu… Seçtiğiniz şeyin bütün ayarları burada açılır.</p><p class="dz-hint"><b>Çift tıklayınca</b> yazıyı doğrudan sitenin üstünde değiştirirsiniz.</p><p class="dz-hint"><b>＋ Logo</b> ile logonuzu yükleyin; üst şeritte istediğiniz yere sürükleyin.</p><p class="dz-hint">Üstteki <b>＋ Yazı</b> ve <b>＋ Görsel</b> ile istediğiniz yere yeni yazı veya resim koyabilirsiniz. Bir resmi ya da yazıyı kopyalayıp <b>Ctrl+V</b> ile de yapıştırabilirsiniz.</p><p class="dz-hint"><b>Ctrl+Z</b> geri alır, <b>Delete</b> eklenen öğeyi siler, ok tuşları eklenen öğeyi kaydırır.</p>';return}
 var free=DZ.sel.indexOf("free:")===0,f=free?dzCur():null,h='<div><h3>'+esc(inf.label||"Öğe")+'</h3><div class="row" style="gap:6px;margin-top:8px">'+(free?'':'<button class="btn ghost small" data-dz-do="parent">↖ Dış kutuyu seç</button>')+'<button class="btn ghost small" data-dz-do="reset">Biçimi sıfırla</button>'+(free?'<button class="btn ghost small" data-dz-do="dup">Çoğalt</button><button class="btn ghost small" data-dz-do="front">Öne getir</button><button class="btn ghost small" data-dz-do="back">Arkaya gönder</button><button class="btn ghost small" data-dz-do="del" style="color:var(--bad)">Sil</button>':'')+'</div></div>';
 if(inf.textual){h+='<div class="dz-grp"><b>Yazı</b><label class="dz-f">İçerik<textarea class="inp" rows="3" data-dz="text">'+esc((free?(f&&f.text):(dzV("text",null)))||inf.text||"")+'</textarea></label>'+
  '<label class="dz-f">Yazı tipi<select class="inp" data-dz="ff"><option value="">'+esc(dzV("ff","")||"Sitenin yazı tipi")+' (şu anki)</option>'+Object.keys(FONT_LIB).map(function(n){return '<option value="'+esc(n)+'"'+(dzV("ff","")===n&&(dzObj()||{}).ff?' selected':'')+' style="font-family:'+fontStack(n).replace(/"/g,"'")+'">'+esc(n)+'</option>'}).join("")+'</select></label>'+
  '<div class="dz-2"><label class="dz-f">Boyut (px)<input class="inp" type="number" min="8" max="160" data-dz="fs" value="'+dzV("fs",16)+'"></label><label class="dz-f">Kalınlık<select class="inp" data-dz="fw">'+[["300","İnce"],["400","Normal"],["500","Orta"],["600","Yarı kalın"],["700","Kalın"],["800","Çok kalın"],["900","En kalın"]].map(function(q){return '<option value="'+q[0]+'"'+(String(dzV("fw","400"))===q[0]?' selected':'')+'>'+q[1]+'</option>'}).join("")+'</select></label></div>'+
  '<input type="range" min="8" max="120" data-dz="fs" value="'+dzV("fs",16)+'" aria-label="Boyut">'+
  '<div class="dz-tg"><button type="button" data-dz-tg="it" aria-pressed="'+!!dzV("it",false)+'" title="Eğik"><i>E</i></button><button type="button" data-dz-tg="ul" aria-pressed="'+!!dzV("ul",false)+'" title="Altı çizili"><u>A</u></button><button type="button" data-dz-tg="up" aria-pressed="'+!!dzV("up",false)+'" title="BÜYÜK HARF">AA</button>'+
   [["left","⬅ Sola"],["center","↔ Ortala"],["right","Sağa ➡"]].map(function(q){return '<button type="button" data-dz-al="'+q[0]+'" aria-pressed="'+(dzV("al","")===q[0])+'">'+q[1]+'</button>'}).join("")+'</div>'+
  '<div class="dz-2"><label class="dz-f">Yazı rengi<input type="color" data-dz="col" value="'+(dzV("col","#000000")||"#000000")+'"></label><label class="dz-f">Harf aralığı<input class="inp" type="number" step="0.5" min="-5" max="20" data-dz="ls" value="'+dzV("ls",0)+'"></label></div>'+
  '<label class="dz-f">Satır aralığı<input class="inp" type="number" step="0.1" min="0.8" max="3" data-dz="lh" value="'+dzV("lh",1.3)+'"></label></div>'}
 if(inf.img){h+='<div class="dz-grp"><b>Görsel</b>'+(inf.prod?'<span class="dz-hint">Bu ürünün sitedeki fotoğrafı değişir.</span>':inf.hero?'<span class="dz-hint">Üst kısmın büyük fotoğrafı değişir. Konumunu "Hızlı ayarlar → Üst bölüm"den ayarlayabilirsiniz.</span>':'')+'<label class="btn ghost small" style="justify-content:center">Görseli değiştir<input type="file" accept="image/*" data-dz-img hidden></label>'+(free?'':'<div class="dz-tg"><button type="button" data-dz-fit="cover" aria-pressed="'+(dzV("fit","")==="cover")+'">Kutuyu doldur</button><button type="button" data-dz-fit="contain" aria-pressed="'+(dzV("fit","")==="contain")+'">Tamamı görünsün</button></div>')+'</div>'}
 h+='<div class="dz-grp"><b>Kutu</b><div class="dz-2"><label class="dz-f">Zemin rengi<input type="color" data-dz="bg" value="'+(dzV("bg","")||"#ffffff")+'"></label><label class="dz-f">&nbsp;<button type="button" class="btn ghost small" data-dz-do="nobg">Zemini kaldır</button></label></div>'+
  '<div class="dz-2"><label class="dz-f">Köşe yuvarlaklığı<input class="inp" type="number" min="0" max="200" data-dz="rad" value="'+dzV("rad",0)+'"></label><label class="dz-f">İç boşluk<input class="inp" type="number" min="0" max="120" data-dz="pd" value="'+dzV("pd",0)+'"></label></div>'+
  '<div class="dz-2"><label class="dz-f">Kenarlık (px)<input class="inp" type="number" min="0" max="20" data-dz="bw" value="'+(dzV("bw","")===""?"":dzV("bw",""))+'" placeholder="yok"></label><label class="dz-f">Kenarlık rengi<input type="color" data-dz="bc" value="'+(dzV("bc","#000000")||"#000000")+'"></label></div>'+
  '<label class="dz-f">Saydamlık: <span id="dz-opv">'+dzV("op",100)+'%</span><input type="range" min="0" max="100" data-dz="op" value="'+dzV("op",100)+'"></label>'+
  '<div class="dz-tg"><button type="button" data-dz-tg="sh" aria-pressed="'+!!dzV("sh",false)+'">Gölge</button></div></div>';
 if(free&&f){var tel=DZ.dev==="tel",sfx=tel?"m":"",gx=tel&&f.xm!=null?f.xm:f.x,gy=tel&&f.ym!=null?f.ym:f.y,gw=tel&&f.wm!=null?f.wm:f.w,ux=tel?"%":(f.u==="col"?"px":"%"),uy=tel?(f.umy==="pct"?"%":"px"):(f.u==="pct"?"%":"px"),noM=tel&&f.xm==null;
  h+='<div class="dz-grp"><b>Nerede dursun</b><div class="dz-tg"><button type="button" data-dz-anc="site" aria-pressed="'+((tel?(f.am||f.a):f.a)!=="serit")+'">Sayfada serbest</button><button type="button" data-dz-anc="serit" aria-pressed="'+((tel?(f.am||f.a):f.a)==="serit")+'">Üst şeritte (hep görünür)</button></div><span class="dz-hint">'+((tel?(f.am||f.a):f.a)==="serit"?'Menünün olduğu üst şeritle birlikte durur; sayfa kaydırılsa da görünür. Logo için en uygunu.':'Bıraktığınız bölüme yapışır; o bölüm hangi ekranda nerede olursa olsun onunla birlikte durur.')+'</span>'+
   (f.logo?'<label class="switch"><input type="checkbox" data-dz-brand'+(edT().hideBrand?' checked':'')+'> Üst şeritteki yazılı site adını gizle</label>':'')+'</div>'+
   '<div class="dz-grp"><b>Konum ve boyut '+(tel?'(telefon)':'(bilgisayar)')+'</b>'+(noM?'<span class="dz-hint">Telefondaki yeri bilgisayardakinden kendiliğinden hesaplanıyor. Telefonda ayrı yer vermek için öğeyi sürükleyin.</span>':'<div class="dz-2"><label class="dz-f">Soldan ('+ux+')<input class="inp" type="number" step="0.5" data-dzf="x'+sfx+'" value="'+(gx||0)+'"></label><label class="dz-f">Üstten ('+uy+')<input class="inp" type="number" step="0.5" data-dzf="y'+sfx+'" value="'+(gy||0)+'"></label></div><label class="dz-f">Genişlik ('+ux+')<input class="inp" type="number" min="1" data-dzf="w'+sfx+'" value="'+(gw||30)+'"></label>'+(f.type==="img"&&!tel&&f.u==="col"&&dzIR(f)?'<label class="dz-f">Yükseklik (px)<input class="inp" type="number" min="8" data-dzh value="'+Math.round((f.w||0)/dzIR(f))+'"></label>':''))+
   '<span class="dz-hint">Sürükleyerek taşıyın, sağ alt köşesinden çekerek büyütün. Bilgisayar ve telefon görünümünde yeri <b>ayrı ayrı</b> ayarlanır: üstten "Telefon"a geçip telefondaki yerini de düzeltebilirsiniz.</span>'+(f.xm!=null?'<button class="btn ghost small" data-dz-do="sameM">Telefondaki yeri bilgisayarla aynı yap</button>':'')+'</div>'}
 else{var oo=dzObj(false)||{},tl2=DZ.dev==="tel";h+='<div class="dz-grp"><b>Kutunun yeri ve genişliği ('+(tl2?'telefon':'bilgisayar')+')</b><span class="dz-hint">Kutuyu ön izlemede fareyle sürükleyebilir ya da aşağıdan ayarlayabilirsiniz. Telefon ve bilgisayar için ayrı ayrı tutulur.</span><div class="dz-2"><label class="dz-f">Sola (−) / sağa (+) px<input class="inp" type="number" step="1" data-dzo="ox" value="'+dzOffGet(oo,"ox")+'"></label><label class="dz-f">Yukarı (−) / aşağı (+) px<input class="inp" type="number" step="1" data-dzo="oy" value="'+dzOffGet(oo,"oy")+'"></label></div><div class="dz-tg"><button type="button" data-dz-nud="-10,0">⬅ 10</button><button type="button" data-dz-nud="10,0">10 ➡</button><button type="button" data-dz-nud="0,-10">⬆ 10</button><button type="button" data-dz-nud="0,10">⬇ 10</button></div><label class="dz-f">Genişlik (%) · 0 = otomatik<input class="inp" type="number" min="0" max="100" step="1" data-dzo="wd" value="'+dzOffGet(oo,"wd")+'"></label><button class="btn ghost small" data-dz-do="offreset" style="justify-self:start">Yerini ve genişliğini sıfırla</button></div>'}
 if(!free)h+='<div class="dz-grp"><b>Boşluk</b><div class="dz-2"><label class="dz-f">Üstte boşluk<input class="inp" type="number" min="-60" max="200" data-dz="mt" value="'+dzV("mt",0)+'"></label><label class="dz-f">Altta boşluk<input class="inp" type="number" min="-60" max="200" data-dz="mb" value="'+dzV("mb",0)+'"></label></div></div>';
 h+='<div class="dz-grp"><b>Görünürlük</b>'+(free?'':'<label class="switch"><input type="checkbox" data-dzc="hide"'+(dzV("hide",false)?' checked':'')+'> Bunu sitede gizle</label>')+'<label class="switch"><input type="checkbox" data-dzc="hideM"'+(dzV("hideM",false)?' checked':'')+'> Telefonda gösterme</label><label class="switch"><input type="checkbox" data-dzc="hideD"'+(dzV("hideD",false)?' checked':'')+'> Bilgisayarda gösterme</label></div>';
 P.innerHTML=h}
/* ===== Serbest tuval: stüdyo tarafı (yazan taraf). Çerçeve yalnızca okur; buraya yalnızca fare/klavye olaylarıyla yazar. ===== */
function cvDevOf(){return DZ.dev==="tel"?"mobile":"desktop"}
function cvLayerOf(c,id){return c&&c.layers.filter(function(l){return l.id===id})[0]||null}
function cvSelLayer(){return DZ.sel&&DZ.sel.indexOf("cv:")===0?cvLayerOf(CV.get(edT()),DZ.sel.slice(3)):null}
function cvSave(c,reselect){CV.set(edT(),c);dzKick(0);dzTop();dzPanel();if(reselect)setTimeout(function(){try{document.getElementById("dzframe").contentWindow.__dzGo(DZ.sel)}catch(x){}},220)}
function cvMaxZ(c,dev){return c.layers.reduce(function(m,l){return Math.max(m,l.layouts[dev].z)},0)}
window.__cvCommit=function(id,dev,v){if(DZ.busy||dev!==cvDevOf())return;var c=CV.get(edT());var l=cvLayerOf(c,id);if(!l||l.layouts[dev].locked)return;var L=l.layouts[dev];
 if(L.x===v.x&&L.y===v.y&&L.w===v.w&&L.h===v.h&&L.rot===v.rot)return;dzPush(true);L.x=v.x;L.y=v.y;L.w=v.w;L.h=v.h;L.rot=v.rot;cvSave(c)};
window.__cvNudge=function(id,dev,dx,dy){if(DZ.busy||dev!==cvDevOf())return;var c=CV.get(edT());var l=cvLayerOf(c,id);if(!l||l.layouts[dev].locked)return;dzPush();var L=l.layouts[dev];L.x+=dx;L.y+=dy;cvSave(c)};
window.__cvText=function(id,txt){var c=CV.get(edT());var l=cvLayerOf(c,id);if(!l||l.content.text===txt)return;dzPush(true);l.content.text=txt;cvSave(c)};
window.__cvDelete=function(id){var c=CV.get(edT());var l=cvLayerOf(c,id);if(!l)return;dzPush(true);c.layers=c.layers.filter(function(x){return x.id!==id});if(DZ.sel==="cv:"+id){DZ.sel=null;DZ.info=null}cvSave(c)};
window.__cvDup=function(id){var c=CV.get(edT());var l=cvLayerOf(c,id);if(!l)return;dzPush(true);var n=JSON.parse(JSON.stringify(l));n.id="l"+uid();n.name=(l.name||l.type)+" kopya";["desktop","mobile"].forEach(function(d){n.layouts[d].x+=20;n.layouts[d].y+=20;n.layouts[d].z=cvMaxZ(c,d)+1;n.layouts[d].locked=false});c.layers.push(n);DZ.sel="cv:"+n.id;DZ.info={key:DZ.sel,cv:n.id,label:n.name};cvSave(c,true)};
function cvAdd(type,o){var c=CV.get(edT())||CV.empty(),n=c.layers.length,D={
  text:{name:"Metin",content:{text:"Yeni yazı"},style:{},desktop:{x:460,y:cvViewY()+160+n*8,w:360,h:60,fontSize:32,align:"center"},mobile:{x:45,y:cvViewY()+140+n*8,w:300,h:50,fontSize:24,align:"center"}},
  shape:{name:"Şekil",content:{shape:"rect"},style:{bg:"#c9a24a"},desktop:{x:540,y:200+n*8,w:200,h:120},mobile:{x:95,y:180+n*8,w:200,h:100}},
  button:{name:"Düğme",content:{text:"Düğme",href:"#",shape:"pill"},style:{bg:"#2f6f3e",color:"#ffffff"},desktop:{x:540,y:240+n*8,w:200,h:56,fontSize:20,align:"center"},mobile:{x:95,y:220+n*8,w:200,h:48,fontSize:16,align:"center"}}}[type];if(!D)return;
 if(o&&o.text)D.content={text:o.text};dzPush(true);var l=CV.make(type,{id:"l"+uid(),name:D.name,content:D.content,style:D.style,desktop:Object.assign({z:cvMaxZ(c,"desktop")+1},D.desktop),mobile:Object.assign({z:cvMaxZ(c,"mobile")+1},D.mobile)});if(!l)return;c.layers.push(l);DZ.sel="cv:"+l.id;DZ.info={key:DZ.sel,cv:l.id,label:l.name};cvSave(c,true)}
function cvOp(op,id){var c=CV.get(edT());var l=cvLayerOf(c,id);if(!l)return;var dev=cvDevOf(),L=l.layouts[dev];
 if(op==="dup")return window.__cvDup(id);if(op==="del")return window.__cvDelete(id);
 dzPush(true);
 if(op==="vis")L.visible=!L.visible;else if(op==="lock")L.locked=!L.locked;
 else if(op==="up"||op==="down"){var ord=c.layers.slice().sort(function(a,b){return a.layouts[dev].z-b.layouts[dev].z}),i=ord.indexOf(l),j=op==="up"?i+1:i-1;if(j<0||j>=ord.length){DZ.hist.pop();return}ord.splice(i,1);ord.splice(j,0,l);ord.forEach(function(x,k){x.layouts[dev].z=k+1})}
 cvSave(c,true)}
function cvReorder(id,beforeId){var c=CV.get(edT());var l=cvLayerOf(c,id);if(!l||id===beforeId)return;var dev=cvDevOf(),ord=c.layers.slice().sort(function(a,b){return b.layouts[dev].z-a.layouts[dev].z});ord.splice(ord.indexOf(l),1);var at=beforeId?ord.indexOf(cvLayerOf(c,beforeId)):ord.length;if(at<0)at=ord.length;ord.splice(at,0,l);dzPush(true);var n=ord.length;ord.forEach(function(x,k){x.layouts[dev].z=n-k});cvSave(c,true)}
function cvSetField(k,v){var c=CV.get(edT());var l=DZ.sel&&cvLayerOf(c,DZ.sel.slice(3));if(!l)return;var L=l.layouts[cvDevOf()];if(L.locked||!(k in L))return;v=+v;if(!isFinite(v)||L[k]===v)return;
 dzPush();var r=(l.style.lockRatio&&(k==="w"||k==="h")&&L.w>0&&L.h>0)?L.w/L.h:0;L[k]=v;if(r){if(k==="w")L.h=Math.max(1,Math.round(v/r*10)/10);else L.w=Math.max(1,Math.round(v*r*10)/10)}CV.set(edT(),c);dzKick(120);dzTop();cvWarnRefresh()}
var CV_SHADOWS=[["","Yok"],["0 2px 6px rgba(0,0,0,.25)","Hafif"],["0 6px 18px rgba(0,0,0,.30)","Orta"],["0 12px 32px rgba(0,0,0,.42)","Güçlü"]];
function cvWarnHTML(l){var dev=cvDevOf(),L=l.layouts[dev],ck=null;try{ck=L.visible?document.getElementById("dzframe").contentWindow.__cvCheck(dev,L):null}catch(e){}return ck?((ck.out?'<span class="dz-hint bad">⚠ Katman tuvalin dışına taşıyor; dışta kalan kısım kırpılır.</span>':'')+(ck.bar.length?'<span class="dz-hint bad">⚠ Üst şerittekilerle çakışıyor: '+esc(ck.bar.join(", "))+'. Menü/sepet tıklanamayabilir.</span>':'')):''}
function cvWarnRefresh(){clearTimeout(DZ.wt);DZ.wt=setTimeout(function(){var l=cvSelLayer(),el=document.getElementById("cv-warn");if(l&&el)el.innerHTML=cvWarnHTML(l)},350)}
function cvInspectHTML(){var l=cvSelLayer();if(!l)return "";var dev=cvDevOf(),L=l.layouts[dev],S_=l.style,ty=l.type,tx=ty==="text"||ty==="button",im=ty==="image"||ty==="logo",dis=L.locked?' disabled':'';
 function nf(k,lab,st){return '<label class="dz-f">'+lab+'<input class="inp" type="number" step="'+(st||1)+'" data-cvf="'+k+'" value="'+L[k]+'"'+dis+'></label>'}
 function sn(k,lab,st,mn,mx){return '<label class="dz-f">'+lab+'<input class="inp" type="number" step="'+(st||1)+'"'+(mn!=null?' min="'+mn+'"':'')+(mx!=null?' max="'+mx+'"':'')+' data-cvs="'+k+'" data-t="n" value="'+S_[k]+'"></label>'}
 function sc(k,lab,def){return '<label class="dz-f">'+lab+'<input type="color" data-cvs="'+k+'" data-t="s" value="'+esc(/^#[0-9a-f]{6}$/i.test(S_[k])?S_[k]:def)+'"></label>'}
 function tg(k,lab,t){return '<button type="button" data-cvtg="'+k+'" aria-pressed="'+!!S_[k]+'" title="'+t+'">'+lab+'</button>'}
 var warn='<div id="cv-warn">'+cvWarnHTML(l)+'</div>';
 var h='<div class="dz-ih" data-cvl="'+esc(l.id)+'"><div><h3>'+esc(l.name||ty)+'</h3><span class="dz-scr">'+(dev==="mobile"?"Telefon":"Bilgisayar")+' görünümü</span></div><div class="dz-ibs">'+dzIB('data-cv-op="vis"',L.visible?"eye":"eyeoff",L.visible?"Gizle":"Göster")+dzIB('data-cv-op="lock"',L.locked?"lock":"unlock",L.locked?"Kilidi aç":"Kilitle")+dzIB('data-cv-op="dup"',"dup","Çoğalt (Ctrl+D)")+dzIB('data-cv-op="del"',"del","Sil (Delete)")+'</div></div>'+warn,adv="";
 if(tx){h+='<div class="dz-grp"><b>Yazı</b><textarea class="inp" rows="2" data-cvt aria-label="Yazı içeriği">'+esc(l.content.text)+'</textarea><select class="inp" data-cvs="font" data-t="s" aria-label="Yazı tipi"><option value="">Sitenin yazı tipi</option>'+Object.keys(FONT_LIB).map(function(n){return '<option value="'+esc(n)+'"'+(S_.font===n?' selected':'')+' style="font-family:'+fontStack(n).replace(/"/g,"'")+'">'+esc(n)+'</option>'}).join("")+'</select>'+
   '<div class="dz-2"><div class="dz-step"><button type="button" data-dz-fsb="-2" aria-label="Küçült">−</button><input class="inp" type="number" min="6" max="300" data-cvf="fontSize" value="'+L.fontSize+'"'+dis+' aria-label="Yazı boyutu"><button type="button" data-dz-fsb="2" aria-label="Büyüt">+</button></div><select class="inp" data-cvs="fw" data-t="n" aria-label="Kalınlık">'+dzWeights(S_.fw)+'</select></div>'+
   '<div class="dz-row"><div class="dz-tg">'+[["left","al","Sola yasla"],["center","ac","Ortala"],["right","ar","Sağa yasla"]].map(function(q){return '<button type="button" data-cval="'+q[0]+'" aria-pressed="'+(L.align===q[0])+'" title="'+q[2]+'">'+di(q[1])+'</button>'}).join("")+'</div><div class="dz-tg">'+tg("it","<i>E</i>","Eğik")+tg("ul","<u>A</u>","Altı çizili")+'</div></div><label class="dz-col"><span>Yazı rengi</span><input type="color" data-cvs="color" data-t="s" value="'+esc(/^#[0-9a-f]{6}$/i.test(S_.color)?S_.color:"#222222")+'"></label></div>';
  adv+='<div class="dz-2">'+sn("ls","Harf aralığı",.5,-5,30)+sn("lh","Satır aralığı",.1,.8,3)+'</div>'}
 if(im){h+='<div class="dz-grp"><b>'+(ty==="logo"?"Logo":"Görsel")+'</b><label class="btn small">'+(ty==="logo"?"Logoyu":"Görseli")+' değiştir<input type="file" accept="image/*" data-cv-img hidden></label><div class="dz-tg"><button type="button" data-cvfit="cover" aria-pressed="'+(S_.fit==="cover")+'">Kutuyu doldur</button><button type="button" data-cvfit="contain" aria-pressed="'+(S_.fit==="contain")+'">Tamamı görünsün</button></div>'+(ty==="logo"?'<label class="switch"><input type="checkbox" data-dz-brand'+(edT().hideBrand?' checked':'')+'> Üst şeritteki yazılı site adını gizle</label>':'')+'</div>'}
 h+='<div class="dz-grp"><b>Şekil ve zemin</b><div class="dz-tg">'+[["rect","Düz"],["round","Yuvarlak köşe"],["pill","Hap"],["circle","Daire"]].map(function(q){return '<button type="button" data-cvshape="'+q[0]+'" aria-pressed="'+(l.content.shape===q[0])+'">'+q[1]+'</button>'}).join("")+'</div>'+(l.content.shape==="round"?sn("radius","Köşe yuvarlaklığı",1,0,500):'')+(im?'':'<div class="dz-row"><label class="dz-col" style="flex:1"><span>'+(S_.bg?"Zemin rengi":"Zemin yok")+'</span><input type="color" data-cvs="bg" data-t="s" value="'+esc(/^#[0-9a-f]{6}$/i.test(S_.bg)?S_.bg:"#ffffff")+'"></label><button type="button" class="dz-link" data-cvdo="nobg">Kaldır</button></div>')+'</div>';
 function ax(k,lab){return '<label class="dz-ax"><span>'+lab+'</span><input class="inp" type="number" data-cvf="'+k+'" value="'+L[k]+'"'+dis+'></label>'}
 h+='<div class="dz-grp"><b>Yer ve boyut</b><div class="dz-2">'+ax("x","Soldan")+ax("y","Üstten")+ax("w","En")+ax("h","Boy")+'</div></div>';
 adv+='<div class="dz-2">'+nf("rot","Döndürme (°)",.5)+'<label class="dz-f">Gölge<select class="inp" data-cvs="shadow" data-t="s">'+CV_SHADOWS.map(function(q){return '<option value="'+esc(q[0])+'"'+(S_.shadow===q[0]?' selected':'')+'>'+q[1]+'</option>'}).join("")+'</select></label></div><label class="switch"><input type="checkbox" data-cvr'+(S_.lockRatio?' checked':'')+'> Büyütürken oranı koru</label><div class="dz-2">'+sn("bw","Kenarlık (px)",1,0,40)+sc("bc","Kenarlık rengi","#000000")+'</div><label class="dz-f">Saydamlık: <span id="cv-opv">'+S_.opacity+'%</span><input type="range" min="0" max="100" data-cvs="opacity" data-t="n" value="'+S_.opacity+'"></label>';
 return h+dzAdv(adv)}
function cvStyleSet(k,v,t){var c=CV.get(edT()),l=DZ.sel&&cvLayerOf(c,DZ.sel.slice(3));if(!l)return;if(t==="n"){v=+v;if(!isFinite(v))return}if(l.style[k]===v)return;dzPush();l.style[k]=v;CV.set(edT(),c);dzKick(100);dzTop()}
function cvPatch(fn,panel){var c=CV.get(edT()),l=DZ.sel&&cvLayerOf(c,DZ.sel.slice(3));if(!l)return;dzPush(true);fn(l,c);CV.set(edT(),c);dzKick(0);dzTop();if(panel!==false)dzPanel()}
function cvFontOf(ff){var f0=String(ff||"").split(",")[0].replace(/["'\s]+/g," ").trim().toLowerCase(),hit="";Object.keys(FONT_LIB).forEach(function(n){var q=String(fontStack(n)).split(",")[0].replace(/["'\s]+/g," ").trim().toLowerCase();if(!hit&&q===f0)hit=n});return hit}
function cvHexOf(c){var m=/^rgba?\(([^)]+)\)$/.exec(String(c||"").trim());if(!m)return "";var a=m[1].split(/[,\s\/]+/).filter(Boolean).map(Number);if(a.length>3&&a[3]<1)return "rgba("+a[0]+","+a[1]+","+a[2]+","+a[3]+")";return "#"+[0,1,2].map(function(i){return ("0"+Math.max(0,Math.min(255,Math.round(a[i]||0))).toString(16)).slice(-2)}).join("")}
var CV_CONV={c_title1:"Başlık 1. satır",c_title2:"Başlık 2. satır",c_sub:"Tanıtım yazısı"};
function cvPending(){return 0;var t=edT(),c=CV.get(t),n=0;Object.keys(CV_CONV).forEach(function(k){if(!(c&&c.layers.some(function(l){return l.content&&l.content.legacy===k})))n++});return n}
function cvConvert(){var fr=document.getElementById("dzframe");if(!fr||DZ.convBusy)return;DZ.convBusy=true;var keep=DZ.dev||"pc",res={};toast("Sitedeki yazılar ölçülüyor, lütfen bekleyin…");
 function sw(dev,cb){var b=document.querySelector('#dz-dev [data-dz-dev="'+dev+'"]');if(b&&DZ.dev!==dev)b.click();setTimeout(function(){try{fr.contentWindow.scrollTo(0,0);res[dev]=fr.contentWindow.__cvMeasure()}catch(e){res[dev]=null}cb()},1200)}
 sw("pc",function(){sw("tel",function(){sw(keep,function(){DZ.convBusy=false;var d=res.pc,m=res.tel;if(!d||!m){toast("Ölçüm yapılamadı. Stüdyoyu kapatıp açın ve tekrar deneyin.");return}
  var t=edT(),c=CV.get(t)||CV.empty(),n=0;dzPush(true);
  function itm(r,k){return r.items.filter(function(x){return x.k===k})[0]}
  Object.keys(CV_CONV).forEach(function(k){if(c.layers.some(function(l){return l.content&&l.content.legacy===k}))return;var a=itm(d,k),b=itm(m,k)||a;if(!a||!a.text)return;
   function lay(r,o,mob){var g=r.vis?r:{x:mob?16:o.x,y:o.y,w:Math.min(o.w,mob?358:o.w),h:o.h};return{x:g.x,y:g.y,w:g.w+(r.vis?2:0),h:g.h,fontSize:Math.round(r.fs),align:r.align,visible:!!r.vis}}
   var l=CV.make("text",{id:"l"+uid(),name:CV_CONV[k],content:{text:a.text,legacy:k},style:{font:cvFontOf(a.ff),color:cvHexOf(a.color),fw:a.fw,it:a.it,lh:Math.round(a.lh*100)/100,ls:Math.round(a.ls*10)/10,shadow:a.sh,opacity:a.op||100},desktop:Object.assign(lay(a,a,false),{z:cvMaxZ(c,"desktop")+1}),mobile:Object.assign(lay(b,a,true),{z:cvMaxZ(c,"mobile")+1})});if(l){c.layers.push(l);n++}});
  if(!n){toast("Çevrilecek yeni bir öğe bulunamadı.");return}
  cvSave(c);toast(n+" öğe katmana çevrildi (taslakta). Şimdi sürükleyip büyütebilirsiniz; siz Yayınla diyene kadar müşteriler eski hâlini görür.")})})})}
function cvBgHTML(){var t=edT(),im=bgImg(t),pp=imgPos(t,DVM());
 var h='<div class="dz-grp" id="cv-bg">';
 h+='<span class="dz-hint">Ayarlar şu an <b>'+(DVM()?'telefon':'bilgisayar')+'</b> görünümü için. Üstteki "Telefon / Bilgisayar" düğmesiyle değiştirin.</span>';
 h+='<b>Üst kısmın fotoğrafı</b><div class="row">'+(t.heroImg?'<img src="'+U(t.heroImg)+'" alt="" style="height:60px;width:auto;border-radius:8px">':'')+'<label class="btn ghost small">'+(t.heroImg?'Fotoğrafı değiştir':'Fotoğraf yükle')+'<input type="file" accept="image/*" data-look="heroImg" hidden></label>'+(t.heroImg?'<button class="btn ghost small" data-act="hero-rm">Fotoğrafı kaldır</button>':'')+'</div>';
 h+=hbEditor(t,edRange);
 if(im)h+=edRange("zoom","Yakınlaştırma",100,300,5,pp.z,"%","")+edRange("posX","Sola / sağa",0,100,1,pp.x,"%","")+edRange("posY","Yukarı / aşağı",0,100,1,pp.y,"%","")+edRange("overlay","Fotoğrafın üstündeki karartma",0,80,5,dget(t,"overlay",45),"%","Yazılar rahat okunsun diye");
 h+=bgEditor(t);return h+'</div>'}
function cvRenkHTML(){var t=edT(),b=THEMES[t.preset]||THEMES.altin,h='<div class="dz-grp"><b>Hazır renk takımları</b><span class="dz-hint">Birini seçince renkler ona döner. Sonra aşağıdan tek tek değiştirebilirsiniz.</span><div class="theme-cards">'+Object.keys(THEMES).map(function(k){var x=THEMES[k];return '<button class="tcard ed-tc" data-act="preset" data-id="'+k+'" aria-pressed="'+(t.preset===k)+'"><span class="ed-sw"><i style="background:'+x.bg+'"></i><i style="background:'+x.surface+'"></i><i style="background:'+x.accent+'"></i><i style="background:'+x.fg+'"></i></span><span>'+esc(x.name)+'</span></button>'}).join("")+'</div></div>';
 var defs={accent:b.accent,cAccentFg:b.accentFg,cBg:b.bg,cSurface:b.surface,cFg:b.fg,cMuted:b.muted,cBand:/^#/.test(b.band||"")?b.band:b.bg,cFoot:b.surface,cFootFg:b.muted,cAnn:b.accent,cAnnFg:b.accentFg},MAIN={accent:1,cBg:1,cSurface:1,cFg:1,cAnn:1};
 h+='<div class="dz-grp"><b>Ana renkler</b>'+TCOL.filter(function(q){return MAIN[q[0]]}).map(function(q){return edCol(q[0],q[1],q[2],t,defs[q[0]])}).join("")+'</div>';
 h+='<div class="dz-grp"><button type="button" class="btn ghost small" data-dz-more="1" style="justify-self:start">'+(DZ.moreCol?'Diğer renkleri gizle ▴':'Diğer renkler ▾')+'</button>'+(DZ.moreCol?TCOL.filter(function(q){return !MAIN[q[0]]}).map(function(q){return edCol(q[0],q[1],q[2],t,defs[q[0]])}).join("")+edRange("radius","Ürün kartı köşeleri",0,28,1,dget(t,"radius",0),"px","0 = keskin")+edRange("bradius","Düğme köşeleri",0,28,1,dget(t,"bradius",0),"px","")+'<span class="lbl2">"Sepete ekle" düğmesi</span>'+edSeg("btnStyle",[["","Çerçeveli"],["dolu","Dolu"],["koyu","Koyu dolu"]],t.btnStyle):'')+'</div>';
 return h}
function cvYaziHTML(){var t=edT(),fl=Object.keys(FONT_LIB);fl.forEach(ensureFont);
 var fz=dget(t,"fontSize",100),h='<div class="dz-grp"><b>Sitedeki bütün yazıların boyutu</b><div class="dz-fz"><button type="button" data-dz-fz="-5" aria-label="Bütün yazıları küçült" title="Hepsini küçült">A−</button>'+edRange("fontSize",DZ.dev==="tel"?"Telefonda":"Bilgisayarda",70,160,5,fz,"%","")+'<button type="button" class="big" data-dz-fz="5" aria-label="Bütün yazıları büyüt" title="Hepsini büyüt">A+</button></div><span class="dz-hint">Telefon ve bilgisayar ayrı ayarlanır. Tek tek boyut verdiğiniz yazılar da aynı oranda değişir.</span></div>';
 h+='<div class="dz-grp"><b>Üst kısımdaki yazılar</b><span class="dz-hint">Sitedeki başka bir yazıyı değiştirmek için sayfada üstüne çift tıklayın.</span>'+edText("c_eyebrow","Küçük üst yazı")+edText("c_title1","Başlık, 1. satır")+edText("c_title2","Başlık, 2. satır")+edText("c_sub","Tanıtım yazısı")+edText("c_ann1","Duyuru şeridi 1")+edText("c_ann2","Duyuru şeridi 2")+'</div>';
 h+='<div class="dz-grp"><b>Başlık yazı tipi</b><div class="fcards">'+fl.map(function(f){var on=(t.font||"")===f;return '<button type="button" data-act="ed-set" data-id="font" data-v="'+esc(f)+'" aria-pressed="'+on+'"><span class="fs" style="font-family:'+fontStack(f).replace(/"/g,"'")+'">Altın Kızlar</span><small>'+esc(f)+'</small></button>'}).join("")+'</div></div>';
 h+='<div class="dz-grp"><b>Gövde yazı tipi</b><div class="fcards">'+[["","Temanın kendi yazı tipi"]].concat(fl.filter(function(f){return FONT_LIB[f]!=="cursive"}).map(function(f){return [f,f]})).map(function(q){var on=(t.fontBody||"")===q[0];return '<button type="button" data-act="ed-set" data-id="fontBody" data-v="'+esc(q[0])+'" aria-pressed="'+on+'"><span style="'+(q[0]?'font-family:'+fontStack(q[0]).replace(/"/g,"'"):'')+'">Sabah sağımı Jersey sütü</span><small>'+esc(q[1])+'</small></button>'}).join("")+'</div></div>';
 return h}
var DZ_TABS=[["ekle","Ekle"],["yer","Katmanlar"],["yazi","Yazılar"],["renk","Renkler"],["foto","Fotoğraflar"],["gecmis","Geçmiş"]];
function dzEkleHTML(){return '<div class="dz-grp"><b>Yazı</b><button type="button" class="dz-addt big" data-dz-new="baslik">Başlık ekle</button><button type="button" class="dz-addt" data-dz-new="metin">Düz yazı ekle</button></div><div class="dz-grp"><b>Görsel</b><div class="dz-tiles"><label class="dz-tile">'+di("foto")+'Görsel yükle<input type="file" accept="image/*" data-dz-add hidden></label><label class="dz-tile">'+di("star")+'Logo yükle<input type="file" accept="image/*" data-dz-logo hidden></label></div></div><div class="dz-grp"><b>Şekil ve düğme</b><div class="dz-tiles"><button type="button" class="dz-tile" data-dz-new="kare">'+di("sq")+'Dikdörtgen</button><button type="button" class="dz-tile" data-dz-new="daire">'+di("circ")+'Daire</button><button type="button" class="dz-tile" data-cv-add="button">'+di("btn")+'Düğme</button></div></div><div class="dz-grp"><b>Yerleştirme yardımı</b><label class="switch"><input type="checkbox" data-dz-aid="snap"'+(DZ.snap!==false?' checked':'')+'> Hizalama çizgileri</label><label class="switch"><input type="checkbox" data-dz-aid="grid"'+(DZ.grid?' checked':'')+'> Izgara</label></div><span class="dz-hint">Eklediğiniz öğe sayfanın o an gördüğünüz yerine gelir. Bilgisayardaki bir resmi kopyalayıp Ctrl+V ile de yapıştırabilirsiniz.</span>'}
function cvPanelHTML(){var c=CV.get(edT()),dev=cvDevOf(),ls=c?c.layers.slice().sort(function(a,b){return b.layouts[dev].z-a.layouts[dev].z}):[];
 var IK={text:"yazi",image:"foto",logo:"star",shape:"sq",button:"btn",block:"box"},h='<div class="dz-grp" id="cv-layers"><b>Eklediklerim</b>';
 if(!ls.length)h+='<span class="dz-hint">Henüz bir şey eklemediniz. Soldaki <b>Ekle</b> ile başlayın.</span>';
 else h+='<ul class="cv-list">'+ls.map(function(l){var L=l.layouts[dev],nm=(l.type==="text"||l.type==="button")&&l.content.text?l.content.text.slice(0,28):(l.name||l.type);return '<li draggable="true" data-cvl="'+esc(l.id)+'" class="'+(DZ.sel==="cv:"+l.id?'on':'')+(L.visible?'':' off')+'">'+di(IK[l.type]||"box")+'<button type="button" class="cv-nm" data-cv-sel="'+esc(l.id)+'">'+esc(nm)+'</button><span class="cv-ops">'+dzIB('data-cv-op="up"',"up","Öne getir")+dzIB('data-cv-op="down"',"down","Arkaya gönder")+dzIB('data-cv-op="lock"',L.locked?"lock":"unlock",L.locked?"Kilidi aç":"Kilitle",L.locked)+dzIB('data-cv-op="vis"',L.visible?"eye":"eyeoff",L.visible?"Gizle":"Göster")+'</span></li>'}).join("")+'</ul>';
 return h+'</div>'+dzTreeHTML()}
function dzTreeHTML(){var T=[],K={im:"foto",bt:"btn",pr:"sq",tx:"yazi"};try{T=document.getElementById("dzframe").contentWindow.__dzTree()}catch(e){}DZ.sig={};DZ.treeOpen=DZ.treeOpen||{ust:1};
 function row(q,cls){DZ.sig[q.key]=q.sig;return '<div class="dz-tr '+cls+(q.hid?' off':'')+(DZ.sel===q.key?' on':'')+'" data-dz-hk="'+esc(q.key)+'">'+(cls==="it"?di(K[q.kind]||"box"):'')+'<button type="button" class="cv-nm" data-dz-pk="'+esc(q.key)+'">'+esc(q.label)+'</button>'+(cls==="it"?dzIB('data-dz-eye="'+esc(q.key)+'"',q.hid?"eyeoff":"eye",q.hid?"Göster":"Gizle"):'')+'</div>'}
 return '<div class="dz-grp" id="dz-tree"><b>Sitedeki öğeler</b>'+(T.length?T.map(function(g){var k=g.key.split("|")[0],hn=g.items.filter(function(x){return x.hid}).length;return '<details data-dz-sec="'+esc(k)+'"'+(DZ.treeOpen[k]||(DZ.sel&&g.items.some(function(x){return x.key===DZ.sel}))?' open':'')+'><summary>'+esc(g.label)+(hn?'<i>'+hn+' gizli</i>':'')+'</summary>'+row(Object.assign({},g,{label:"Bölümün kendisi"}),"it")+g.items.map(function(x){return row(x,"it")}).join("")+'</details>'}).join(""):'<span class="dz-hint">Site yükleniyor…</span>')+'</div>'}
function dzDrawer(){var D=document.getElementById("dz-drawer");if(!D)return;var tb=DZ.tab||"",el=DZ.el;el.classList.toggle("dr",!!tb);Array.prototype.forEach.call(el.querySelectorAll(".dz-rail [data-dz-tab]"),function(b){b.setAttribute("aria-selected",b.dataset.dzTab===tb)});if(!tb){D.innerHTML="";DZ.lastTab="";return}
 var ae=document.activeElement;if(!DZ.force&&DZ.lastTab===tb&&ae&&D.contains(ae)&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)&&ae.type!=="file"&&ae.type!=="checkbox")return;
 var sc=DZ.lastTab===tb?D.scrollTop:0,ttl=DZ_TABS.filter(function(q){return q[0]===tb})[0],h="";try{h=tb==="ekle"?dzEkleHTML():tb==="yer"?cvPanelHTML():tb==="yazi"?cvYaziHTML():tb==="renk"?cvRenkHTML():tb==="foto"?cvBgHTML():(histBoxHTML(true)||'<span class="dz-hint">Henüz yayın geçmişi yok. Her "Yayınla" dediğinizde o hâli burada saklanır; istediğinize geri dönebilirsiniz.</span>')}catch(e){h='<span class="dz-hint bad">Bu bölüm açılamadı. Stüdyoyu kapatıp yeniden açın.</span>'}
 D.innerHTML='<div class="dz-dh"><h3>'+(ttl?ttl[1]:"")+'</h3><button type="button" class="dz-ib" data-dz-tab="'+tb+'" title="Kapat" aria-label="Kapat">✕</button></div>'+h;D.scrollTop=sc;DZ.lastTab=tb}
function dzPanel(){var P=document.getElementById("dz-panel");if(!P)return;var h="",sc=DZ.lastSel===DZ.sel?P.scrollTop:0;DZ.lastSel=DZ.sel;
 if(DZ.sel&&DZ.sel.indexOf("cv:")===0){try{h=cvInspectHTML()}catch(e){}if(!h){DZ.sel=null;DZ.info=null}}
 else if(DZ.sel&&DZ.info&&DZ.sel.indexOf("free:")===0){dzPanelBase();dzDrawer();DZ.force=0;return}
 else if(DZ.sel&&DZ.info)h=dzInspectSite();
 if(!h)h='<div class="dz-empty"><h3>Bir öğe seçin</h3><p>Sayfada bir yazıya, fotoğrafa ya da düğmeye tıklayın. Ayarları burada açılır.</p><ul><li><b>Sürükle</b><span>Seçili öğeyi taşır</span></li><li><b>Köşe</b><span>Büyütür, küçültür</span></li><li><b>Çift tık</b><span>Yazıyı değiştirir</span></li><li><b>Ok tuşları</b><span>1 piksel kaydırır</span></li><li><b>Ctrl+Z</b><span>Geri alır</span></li><li><b>Delete</b><span>Gizler ya da siler</span></li></ul></div>';
 P.innerHTML=h;P.scrollTop=sc;dzDrawer();DZ.force=0}
function cvBind(d){
 d.addEventListener("change",function(e){if(e.target.id!=="dz-vw")return;DZ.vw=+e.target.value||0;DZ.zoom="fit";if(d.classList.contains("prev"))dzPreview(true);dzFit();setTimeout(function(){dzFit();dzReselect()},250)});
 /* renk, yazı, fotoğraf ayarları: değişmeden hemen önce geri-al kaydı */
 function pre(x){var k=(x.dataset.look||x.dataset.text||x.dataset.act||"")+(x.dataset.id||"");dzPush(DZ.pk!==k);DZ.pk=k}
 d.addEventListener("input",function(e){var x=e.target;if(x&&x.dataset&&x.type!=="file"&&(x.dataset.look||x.dataset.text)){pre(x);if(x.dataset.look==="fontSize")dzScaleFs(+x.value);if(x.dataset.text)dzTkClear(x.dataset.text)}},true);
 d.addEventListener("change",function(e){if(e.target.dataset&&e.target.dataset.look==="fontSize")DZ.fzb=null});
 d.addEventListener("change",function(e){var x=e.target;if(x&&x.dataset&&x.dataset.look&&(x.type==="file"||x.type==="checkbox")){dzPush(true);if(x.type==="file")[1800,4000].forEach(function(ms){setTimeout(function(){dzKick(0);dzTop();dzPanel()},ms)})}},true);
 d.addEventListener("click",function(e){var x=e.target.closest&&e.target.closest("[data-act]");if(x&&x.dataset.act.indexOf("look-")!==0)dzPush(true)},true);
 d.addEventListener("toggle",function(e){var x=e.target;if(x.classList&&x.classList.contains("dz-adv"))DZ.adv=x.open;else if(x.dataset&&x.dataset.dzSec){DZ.treeOpen=DZ.treeOpen||{};DZ.treeOpen[x.dataset.dzSec]=x.open?1:0}},true);
 d.addEventListener("mouseover",function(e){var r=e.target.closest&&e.target.closest("[data-dz-hk]"),k=r?r.dataset.dzHk:"";if(k===DZ.hk)return;DZ.hk=k;try{document.getElementById("dzframe").contentWindow.__dzHover(k)}catch(x){}});
 d.addEventListener("change",function(e){var x=e.target;if(x.dataset.dzAid){if(x.dataset.dzAid==="grid")DZ.grid=x.checked;else DZ.snap=x.checked;dzKick(0)}});
 d.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-dz-pk],[data-dz-eye],[data-dz-new],[data-dz-fsb],[data-dz-nud],[data-dz-zb],[data-dz-prev],[data-dz-ask],[data-dz-pc],[data-dz-fz]");if(!b)return;var ds=b.dataset,fw=null;try{fw=document.getElementById("dzframe").contentWindow}catch(x){}
  if(ds.dzPc!=null){window.__dzPc(+ds.dzPc);return}
  if(ds.dzFz){var rg=d.querySelector('#dz-drawer [data-look="fontSize"]');if(!rg)return;DZ.pk="";rg.value=+rg.value+(+ds.dzFz);rg.dispatchEvent(new Event("input",{bubbles:true}));rg.dispatchEvent(new Event("change",{bubbles:true}));return}
  if(ds.dzPk){try{fw.__dzGo(ds.dzPk)}catch(x){}return}
  if(ds.dzEye){dzEye(ds.dzEye,(DZ.sig||{})[ds.dzEye]);return}
  if(ds.dzNud){var nn=ds.dzNud.split(",");window.__dzOffBy(+nn[0],+nn[1]);return}
  if(ds.dzFsb){var st=+ds.dzFsb;if(DZ.sel.indexOf("cv:")===0){var l=cvSelLayer();if(l){cvSetField("fontSize",Math.max(6,l.layouts[cvDevOf()].fontSize+st));dzPanel()}}else{dzFsSet(Math.max(8,Math.min(160,dzFsGet()+st)));dzPanel()}return}
  if(ds.dzNew){dzNew(ds.dzNew);return}
  if(ds.dzZb){var cur=DZ.scale||1;DZ.zoom=ds.dzZb==="fit"?"fit":Math.max(.3,Math.min(1.5,Math.round((cur+(+ds.dzZb))*10)/10));dzFit();setTimeout(function(){try{fw.__dzRedraw()}catch(x){}},120);return}
  if(ds.dzPrev!=null){dzPreview(!d.classList.contains("prev"));return}
  if(ds.dzAsk!=null){if(DZ.ask){clearTimeout(DZ.ask);DZ.ask=0;b.textContent="Değişiklikleri bırak";b.classList.remove("ask");document.getElementById("dz-cancel").click();return}b.textContent="Emin misiniz? Bırak";b.classList.add("ask");DZ.ask=setTimeout(function(){DZ.ask=0;b.textContent="Değişiklikleri bırak";b.classList.remove("ask")},4000)}});
 d.addEventListener("input",function(e){var x=e.target;if(x&&x.dataset&&(x.dataset.look||x.dataset.text)){setTimeout(function(){dzKick(60);dzTop()},30)}});
 d.addEventListener("change",function(e){var x=e.target;if(x&&x.dataset&&x.dataset.look){setTimeout(function(){dzKick(60);dzTop();dzPanel()},700)}});
 d.addEventListener("click",function(e){var x=e.target.closest&&e.target.closest("[data-act=preset],[data-act=hb-rm],[data-act=hb-toggle],[data-act=hero-rm],[data-act=bg-reset],[data-act=bgimg-rm],[data-act=ed-set],[data-act=ed-unset]");if(x)setTimeout(function(){DZ.force=1;dzKick(0);dzTop();dzPanel()},60)});
 d.addEventListener("click",function(e){var q=e.target.closest("[data-cvtg],[data-cval],[data-cvfit],[data-cvshape],[data-cvdo]");if(q){var ds=q.dataset;cvPatch(function(l){var dv=cvDevOf();if(ds.cvtg)l.style[ds.cvtg]=!l.style[ds.cvtg];else if(ds.cval)l.layouts[dv].align=ds.cval;else if(ds.cvfit)l.style.fit=ds.cvfit;else if(ds.cvshape)l.content.shape=ds.cvshape;else if(ds.cvdo==="nobg")l.style.bg=""});return}var b=e.target.closest("[data-cv-add],[data-cv-tg],[data-cv-op],[data-cv-sel],[data-cv-conv],[data-cv-bgtg],[data-dz-tab],[data-dz-more]");if(!b)return;
  if(b.dataset.dzTab){DZ.tab=(DZ.tab===b.dataset.dzTab&&!b.dataset.keep)?"":b.dataset.dzTab;dzPanel();dzFit();setTimeout(function(){try{document.getElementById("dzframe").contentWindow.__dzRedraw()}catch(x){}},150);return}
  if(b.dataset.dzMore){DZ.moreCol=!DZ.moreCol;dzPanel();return}
  if(b.dataset.cvConv){cvConvert();return}
  if(b.dataset.cvBgtg){DZ.bgOpen=!DZ.bgOpen;dzPanel();return}
  if(b.dataset.cvAdd){cvAdd(b.dataset.cvAdd);return}
  if(b.dataset.cvTg){if(b.dataset.cvTg==="grid")DZ.grid=!DZ.grid;else DZ.snap=DZ.snap===false;dzKick(0);dzPanel();return}
  var li=b.closest("[data-cvl]");var id=b.dataset.cvSel||(li&&li.dataset.cvl);if(!id)return;
  if(b.dataset.cvSel){DZ.sel="cv:"+id;DZ.info={key:DZ.sel,cv:id,label:""};dzPanel();var f=document.getElementById("dzframe");try{f.contentWindow.__dzGo(DZ.sel)}catch(x){}return}
  cvOp(b.dataset.cvOp,id)});
 d.addEventListener("input",function(e){var x=e.target;if(x.dataset.cvs){cvStyleSet(x.dataset.cvs,x.value,x.dataset.t);if(x.dataset.cvs==='opacity'){var ov=document.getElementById('cv-opv');if(ov)ov.textContent=x.value+'%'}return}if(x.dataset.cvf){cvSetField(x.dataset.cvf,x.value);return}if(x.hasAttribute("data-cvt")){var c=CV.get(edT()),l=cvSelLayer();if(l){dzPush();var l2=cvLayerOf(c,l.id);l2.content.text=x.value;CV.set(edT(),c);dzKick(150);dzTop()}}});
 d.addEventListener("change",function(e){var x=e.target;if(x.hasAttribute("data-cv-img")&&x.files&&x.files[0]){var sid=DZ.sel;readImg(x.files[0],function(u){if(DZ.sel!==sid)return;cvPatch(function(l){l.content.ref=cvRefOf(u)})});x.value="";return}if(x.dataset.cvs&&x.tagName==="SELECT"){cvStyleSet(x.dataset.cvs,x.value,x.dataset.t);dzPanel();return}if(x.hasAttribute("data-cvr")){var c=CV.get(edT()),l=cvSelLayer();if(l){dzPush(true);cvLayerOf(c,l.id).style.lockRatio=x.checked;CV.set(edT(),c);dzTop()}}});
 var dragId=null;
 d.addEventListener("dragstart",function(e){var li=e.target.closest&&e.target.closest("[data-cvl]");if(!li)return;dragId=li.dataset.cvl;try{e.dataTransfer.setData("text/plain",dragId);e.dataTransfer.effectAllowed="move"}catch(x){}});
 d.addEventListener("dragover",function(e){if(dragId&&e.target.closest&&e.target.closest("[data-cvl],.cv-list"))e.preventDefault()});
 d.addEventListener("drop",function(e){if(!dragId)return;var li=e.target.closest&&e.target.closest("[data-cvl]");if(!li&&!(e.target.closest&&e.target.closest(".cv-list")))return;e.preventDefault();var id=dragId;dragId=null;cvReorder(id,li?li.dataset.cvl:null)});
 d.addEventListener("dragend",function(){dragId=null})}
function dzBuild(){if(DZ.el)return;var d=document.createElement("div");d.id="dzstudio";
 d.innerHTML='<div class="dz-top"><div class="dz-tl"><button type="button" class="dz-back" data-dz-do="close" title="Yönetici paneline dön">'+di("left")+'<span>Panele dön</span></button><i class="dz-sep"></i>'+'<button type="button" class="dz-ib" id="dz-undo" data-dz-do="undo" title="Geri al (Ctrl+Z)" aria-label="Geri al">'+di("undo")+'</button><button type="button" class="dz-ib" id="dz-redo" data-dz-do="redo" title="Yinele (Ctrl+Y)" aria-label="Yinele">'+di("redo")+'</button><span class="dz-st" id="dz-save"></span></div>'+
  '<div class="dz-tc"><div class="seg" id="dz-dev"><button type="button" data-dz-dev="pc" class="on" aria-pressed="true">Bilgisayar</button><button type="button" data-dz-dev="tel" aria-pressed="false">Telefon</button></div><div class="dz-zm" id="dz-zoom"><button type="button" data-dz-zb="-.1" title="Uzaklaş" aria-label="Uzaklaş">−</button><button type="button" data-dz-zb="fit" id="dz-scl" title="Ekrana sığdır">%100</button><button type="button" data-dz-zb=".1" title="Yakınlaş" aria-label="Yakınlaş">+</button></div><select class="dz-vw" id="dz-vw" title="Hangi ekranda nasıl görüneceğini seçin" aria-label="Ekran genişliği"><option value="0">Bu ekran ('+Math.max(1100,innerWidth)+')</option><option value="1280">Küçük ekran (1280)</option><option value="1366">Dizüstü (1366)</option><option value="1536">Dizüstü (1536)</option><option value="1920">Büyük ekran (1920)</option></select></div>'+
  '<div class="dz-tr2"><span class="dz-st" id="dz-state"></span><button type="button" class="dz-link" data-dz-ask>Değişiklikleri bırak</button><button hidden id="dz-cancel" data-act="look-cancel"></button><button type="button" class="btn ghost small" id="dz-prevb" data-dz-prev>'+di("play")+'<span>Önizle</span></button><button class="btn small" id="dz-pub" data-act="look-pub">Yayınla</button></div></div>'+
  '<div class="dz-main"><nav class="dz-rail" role="tablist" aria-label="Araçlar">'+DZ_TABS.map(function(q){return '<button type="button" role="tab" data-dz-tab="'+q[0]+'" aria-selected="false">'+di(q[0])+'<span>'+q[1]+'</span></button>'}).join("")+'</nav><aside class="dz-drawer" id="dz-drawer"></aside><div class="dz-canvas" id="dz-canvas"><div class="dz-scale" id="dz-scale"><iframe id="dzframe" title="Tasarım alanı" src="'+'/#tasarim"></iframe></div></div><aside class="dz-panel" id="dz-panel"></aside></div><div class="dz-prevw" id="dz-prevw"></div>';
 document.body.appendChild(d);DZ.el=d;cvBind(d);
 d.addEventListener("click",function(e){var b=e.target.closest("[data-dz-do],[data-dz-dev],[data-dz-tg],[data-dz-al],[data-dz-fit],[data-dz-anc],[data-dz-zm]");if(!b)return;var f=document.getElementById("dzframe");
  if(b.dataset.dzZm){DZ.zoom=b.dataset.dzZm;d.querySelectorAll("#dz-zoom button").forEach(function(x){var on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)});dzFit();setTimeout(function(){try{f.contentWindow.__dzRedraw()}catch(x){}},150);return}
  if(b.dataset.dzDev){DZ.dev=b.dataset.dzDev;d.classList.toggle("tel",DZ.dev==="tel");dzFit();if(d.classList.contains("prev"))dzPreview(true);DZ.force=1;setTimeout(function(){dzReselect();dzPanel()},260);d.querySelectorAll("#dz-dev button").forEach(function(x){var on=x.dataset.dzDev===DZ.dev;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)});setTimeout(function(){try{f.contentWindow.__dzRedraw()}catch(x){}},200);dzPanel();return}
  if(b.dataset.dzTg){var k=b.dataset.dzTg,on=b.getAttribute("aria-pressed")!=="true";dzSet(k,on?1:"");if(k==="up"&&!on)dzSet("up",0);b.setAttribute("aria-pressed",on);return}
  if(b.dataset.dzAl){dzSet("al",b.dataset.dzAl);d.querySelectorAll("[data-dz-al]").forEach(function(x){x.setAttribute("aria-pressed",x===b)});return}
  if(b.dataset.dzFit){dzSet("fit",b.dataset.dzFit);d.querySelectorAll("[data-dz-fit]").forEach(function(x){x.setAttribute("aria-pressed",x===b)});return}
  if(b.dataset.dzAnc){var fa=dzCur();if(fa&&fa.a!==b.dataset.dzAnc){var r0=null,anc=b.dataset.dzAnc;try{if(anc==="site")anc=f.contentWindow.dzAnchorAt(f.contentWindow.dzSelEl(),"");r0=f.contentWindow.__dzRect(fa.id,anc)}catch(x){}dzPush(true);if(r0){if(r0.m){dzSetPlace(fa,r0)}else{dzSetPlace(fa,r0)}}else fa.a=anc;dzKick(0);dzPanel();dzTop()}return}
  if(b.dataset.dzNud){var nn=b.dataset.dzNud.split(",");window.__dzOffBy(+nn[0],+nn[1]);return}
  var a=b.dataset.dzDo,t=edT();
  if(a==="close"){if(d.classList.contains("prev"))dzPreview(false);dzClose()}else if(a==="hide")window.__dzHide();else if(a==="undo")__dzUndo();else if(a==="redo")__dzRedo();else if(a==="addtext")dzAdd("text");
  else if(a==="parent"){try{f.contentWindow.__dzParent()}catch(x){}}
  else if(a==="reset"){dzPush(true);if(DZ.sel.indexOf("free:")===0){var fr=dzCur();if(fr)fr.st=fr.type==="img"?{}:{fs:28,fw:"700"}}else if(t.dz)delete t.dz[DZ.sel];dzKick(0);setTimeout(function(){try{f.contentWindow.__dzGo(DZ.sel)}catch(x){}},200);dzTop()}
  else if(a==="offreset"){var oo2=dzObj(false);if(oo2){dzPush(true);if(DZ.dev==="tel"){["oxm","oym","wdm","htm","hsm"].forEach(function(k){delete oo2[k]})}else{["ox","oy","wd","oxm","oym","wdm","ht","htm","hs","hsm"].forEach(function(k){delete oo2[k]})}if(DZ.sel.indexOf("free:")<0&&!Object.keys(oo2).filter(function(x){return x!=="_s"}).length)delete t.dz[DZ.sel];dzKick(0);dzPanel();dzTop()}}
  else if(a==="del")__dzDel();
  else if(a==="sameM"){var fm=dzCur();if(fm){dzPush(true);delete fm.xm;delete fm.ym;delete fm.wm;delete fm.am;delete fm.umy;dzKick(0);dzPanel();dzTop()}}
  else if(a==="nobg"){dzSet("bg","transparent")}
  else if(a==="dup"){var c=dzCur();if(c){dzPush(true);var n=JSON.parse(JSON.stringify(c));n.id="f"+uid();n.y=(n.y||0)+30;n.z=(n.z||5)+1;t.free.push(n);DZ.sel="free:"+n.id;dzKick(0);setTimeout(function(){try{f.contentWindow.__dzGo(DZ.sel)}catch(x){}},200);dzTop()}}
  else if(a==="front"||a==="back"){var c2=dzCur();if(c2){dzPush(true);var zs=(t.free||[]).map(function(q){return q.z||5});c2.z=a==="front"?Math.max.apply(null,zs)+1:Math.max(1,Math.min.apply(null,zs)-1);dzKick(0);dzTop()}}});
 d.addEventListener("input",function(e){var x=e.target;if(x.dataset.dzo){dzOffSet(x.dataset.dzo,x.value===""?"":+x.value);return}if(x.dataset.dz==="fs"){var fv=+x.value;if(fv>=8&&fv<=160)dzFsSet(fv);return}if(x.dataset.dz){var k=x.dataset.dz,v=x.value;if(k==="text"){window.__dzTextLive(v);return}if(["fs","ls","lh","rad","pd","op","bw","mt","mb"].indexOf(k)>=0)v=v===""?"":+v;dzSet(k,v);if(k==="fs")d.querySelectorAll('[data-dz="fs"]').forEach(function(y){if(y!==x)y.value=x.value});if(k==="op"){var ov=document.getElementById("dz-opv");if(ov)ov.textContent=x.value+"%"}return}
  if(x.dataset.dzf){var fr=dzCur();if(fr){dzPush();fr[x.dataset.dzf]=+x.value;dzKick();dzTop()}}
  if(x.hasAttribute("data-dzh")){var fh=dzCur(),ir=fh&&dzIR(fh);if(fh&&ir&&+x.value>0){dzPush();fh.w=Math.round(+x.value*ir);var wi=d.querySelector('[data-dzf="w"]');if(wi)wi.value=fh.w;dzKick();dzTop()}}});
 d.addEventListener("change",function(e){var x=e.target;if(x.dataset.dzc!==undefined){dzSet(x.dataset.dzc,x.checked?1:"");return}
  if(x.dataset.dz==="ff"){ensureFont(x.value);dzSet("ff",x.value);return}
  if(x.hasAttribute("data-dz-add")&&x.files&&x.files[0]){readImg(x.files[0],function(u){dzAdd("img",u)});x.value="";return}
  if(x.hasAttribute("data-dz-logo")&&x.files&&x.files[0]){readImg(x.files[0],function(u){dzLogo(u)});x.value="";return}
  if(x.dataset.dzBrand!==undefined){dzPush(true);var tb=edT();if(x.checked)tb.hideBrand=1;else delete tb.hideBrand;dzKick(0);dzTop();return}
  if(x.hasAttribute("data-dz-img")&&x.files&&x.files[0]){var inf0=DZ.info||{};if(inf0.prod){var pk=inf0.prod;readRaw(x.files[0],function(u0){photoEdit(u0,function(v0){storeImg(v0,function(v){dzPush(true);var tp=edT();tp.prod=tp.prod||{};tp.prod[pk]=Object.assign({},tp.prod[pk],{photo:v});dzKick(0);dzTop();toast("Ürün görseli değişti. Sitede görünmesi için Yayınla deyin.")})})});x.value="";return}readImg(x.files[0],function(u){var inf=DZ.info||{};if(inf.hero){dzPush(true);edT().heroImg=u;dzKick(0);dzTop();toast("Üst kısmın fotoğrafı değişti.");return}if(DZ.sel.indexOf("free:")===0){var fr=dzCur();if(fr){dzPush(true);fr.img=u;dzKick(0)}}else dzSet("img",u);dzTop()});x.value=""}});
 document.addEventListener("paste",function(e){if(!DZ.open)return;var tg=e.target;if(tg&&(tg.tagName==="INPUT"||tg.tagName==="TEXTAREA"))return;e.preventDefault();__dzPaste(e.clipboardData)});
 document.addEventListener("keydown",function(e){if(!DZ.open)return;var tg=e.target;if(tg&&(tg.tagName==="INPUT"||tg.tagName==="TEXTAREA"||tg.tagName==="SELECT"))return;var k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&k==="z"){e.preventDefault();e.shiftKey?__dzRedo():__dzUndo()}else if((e.ctrlKey||e.metaKey)&&k==="y"){e.preventDefault();__dzRedo()}else if(DZ.sel&&DZ.sel.indexOf("cv:")===0&&/^arrow/.test(k)){e.preventDefault();var st0=e.shiftKey?10:1;window.__cvNudge(DZ.sel.slice(3),cvDevOf(),k==="arrowleft"?-st0:k==="arrowright"?st0:0,k==="arrowup"?-st0:k==="arrowdown"?st0:0)}else if(DZ.sel&&DZ.sel.indexOf("cv:")===0&&(k==="delete"||k==="backspace")){e.preventDefault();window.__cvDelete(DZ.sel.slice(3))}else if(DZ.sel&&DZ.sel.indexOf("cv:")!==0&&DZ.sel.indexOf("free:")!==0&&/^arrow/.test(k)){e.preventDefault();var s1=e.shiftKey?10:1;window.__dzOffBy(k==="arrowleft"?-s1:k==="arrowright"?s1:0,k==="arrowup"?-s1:k==="arrowdown"?s1:0)}else if(DZ.sel&&(k==="delete"||k==="backspace")){e.preventDefault();DZ.sel.indexOf("free:")===0?window.__dzDel():window.__dzHide()}else if(k==="escape"){if(DZ.el.classList.contains("prev"))dzPreview(false);else window.__dzNone()}})}
function dzNew(k){if(k==="baslik"||k==="metin"){cvAdd("text",{text:k==="baslik"?"Başlık yazın":"Buraya yazınızı yazın"});cvPatch(function(l){if(k==="baslik"){l.style.fw=700;l.layouts.desktop.fontSize=48;l.layouts.desktop.w=460;l.layouts.desktop.h=64;l.layouts.mobile.fontSize=32;l.layouts.mobile.h=44}else{l.layouts.desktop.fontSize=20;l.layouts.desktop.h=32;l.layouts.mobile.fontSize=16;l.layouts.mobile.h=26}})}else{cvAdd("shape");if(k==="daire")cvPatch(function(l){l.content.shape="circle";l.name="Daire";l.layouts.desktop.w=l.layouts.desktop.h=160;l.layouts.mobile.w=l.layouts.mobile.h=110})}}
/* Önizle: müşterinin sitesiyle aynı kurallarla (body.pub), gerçek ekran genişliğinde, taslağın kendisi */
function dzPreview(on){var d=DZ.el,w=document.getElementById("dz-prevw"),b=document.getElementById("dz-prevb");if(!d||!w)return;d.classList.toggle("prev",on);b.innerHTML=on?"<span>Düzenlemeye dön</span>":di("play")+"<span>Önizle</span>";w.innerHTML="";if(!on){dzFit();return}var f=document.createElement("iframe");f.title="Müşterinin göreceği hâl";f.addEventListener("load",function(){try{f.contentDocument.body.classList.add("pub");f.contentWindow.dispatchEvent(new Event("resize"))}catch(e){}});f.src="/#onizleme";if(DZ.dev!=="tel"&&DZ.vw){var W=DZ.vw,k=Math.min(1,window.innerWidth/W);f.style.width=W+"px";f.style.height=((window.innerHeight-52)/k)+"px";f.style.transform="scale("+k+")";f.style.transformOrigin="0 0";if(k<1)w.style.justifyItems="start";else w.style.justifyItems=""}else w.style.justifyItems="";w.appendChild(f)}
window.__dzTextLive=function(v){if(!DZ.sel)return;dzPush();if(DZ.sel.indexOf("free:")===0){var f=dzCur();if(f)f.text=v}else dzTextPut(v);dzKick(150);dzTop()};
function dzTextPut(v){var tk=DZ.info&&DZ.info.tk;if(tk){S.texts=S.texts||{};S.texts[tk]=(v.trim()===TEXT_DEF[tk]||!v.trim())?"":v;dzTkClear(tk);var o1=edT().dz&&edT().dz[DZ.sel];if(o1)delete o1.text;return}var o=dzObj(true);o.text=v}
function dzTkClear(tk){try{document.getElementById("dzframe").contentWindow.__dzTkKeys(tk).forEach(function(k){var q=edT().dz&&edT().dz[k];if(q&&q.text!=null){delete q.text;if(!Object.keys(q).filter(function(x){return x!=="_s"}).length)delete edT().dz[k]}})}catch(e){}}
function dzFit(){var c=document.getElementById("dz-canvas"),w=document.getElementById("dz-scale"),f=document.getElementById("dzframe");if(!c||!w||!f)return;var cw=c.clientWidth-28,ch=c.clientHeight-28;
 if(DZ.dev==="tel"){try{f.contentDocument.documentElement.style.setProperty("--dzk",1)}catch(e){}f.style.width="";f.style.transform="none";f.style.height=ch+"px";w.style.width="390px";w.style.height=ch+"px";return}
 var W=dzVW(),FW=dzFW(W),r=FW/W,sc=typeof DZ.zoom==="number"?DZ.zoom/r:Math.min(1/r,cw/FW);DZ.scale=sc*r;var sl=document.getElementById("dz-scl");if(sl)sl.textContent="%"+Math.round(sc*r*100);try{f.contentDocument.documentElement.style.setProperty("--dzk",Math.max(1,1/sc).toFixed(2))}catch(e){}f.style.width=FW+"px";f.style.transform="scale("+sc+")";f.style.height=(ch/sc)+"px";w.style.width=(FW*sc)+"px";w.style.height=ch+"px"}
/* Canlı site 1100 px ve üstünde .88 ölçekle çizilir: aynı yerleşim için tuval, ekran genişliği / .88 olmalı (kaydırma çubuğu hariç) */
function dzVW(){return DZ.vw||Math.max(1100,window.innerWidth)}
function dzFW(W){if(W<1100)return W;var sb=0;try{var fw=document.getElementById("dzframe").contentWindow;sb=Math.max(0,fw.innerWidth-fw.document.documentElement.clientWidth)}catch(e){}if(sb>30)sb=0;return Math.round((W-sb)/.88+sb)}
window.addEventListener("resize",function(){if(DZ.open)dzFit()});
function dzOpen(){dzBuild();DZ.open=true;if(DZ.tab==null)DZ.tab=innerWidth>=1700?"yer":"";setTimeout(dzFit,0);DZ.el.classList.add("on");document.body.classList.add("dz-open");if(PV.el)PV.el.classList.remove("on");dzPanel();dzTop();dzKick(300)}
function dzClose(){DZ.open=false;if(DZ.el)DZ.el.classList.remove("on");document.body.classList.remove("dz-open");var y=window.scrollY;render();window.scrollTo(0,y)}
var PV={el:null,ready:false,t:null,pc:false,pick:false,open:false};
window.__pvData=function(){var t=edT();return {theme:Object.assign({},t),text:clone(draftText()),products:prodsDraft(t),zones:S.zones,zonePoly:S.zonePoly,mahZone:S.mahZone,mahNames:S.mahNames,ilMah:S.ilMah,ilceZone:S.ilceZone,contact:S.contact,faq:S.faq,reviews:S.reviews,campaigns:S.campaigns,settings:S.settings,media:MEDIA,pick:PV.pick}};
window.__pvReady=function(){PV.ready=true;if(DZ.open)setTimeout(function(){if(DZ.open){dzFit();dzPanel()}},500);if(DZ.open)setTimeout(dzMigrate,700)};
function dzMigrate(){var t=edT(),L=(t.free||[]).filter(function(f){return !f.u});if(!L.length||DZ.dev==="tel")return;var f=document.getElementById("dzframe"),r=null;try{r=f.contentWindow.__dzLegacy(L.map(function(x){return x.id}))}catch(e){return}if(!r)return;var n=0;dzPush(true);
 L.forEach(function(x){var p=r[x.id];if(!p||p.m)return;x.a=p.a;x.x=p.x;x.y=p.y;x.w=p.w;x.u=p.u;n++});if(n){dzKick(0);dzTop();toast(n+" öğe yeni yerleşim yöntemine çevrildi. Kontrol edip Yayınla deyin.")}}
window.__pvPick=function(k){var sec=k.indexOf("urun:")===0?"urun":(ED_PICK[k]||"yazilar");S.draft.edSec=sec;if(innerWidth<1100)pvShow(false);var y=window.scrollY;render();var eb=document.getElementById("ed-body");if(eb)eb.scrollIntoView({behavior:"smooth",block:"start"});else window.scrollTo(0,y);
 if(k.indexOf("urun:")===0)setTimeout(function(){var el=document.querySelector('[data-pd="'+k.slice(5)+'"]');if(el){el.scrollIntoView({behavior:"smooth",block:"center"});el.focus()}},120);toast("\""+(ED_SECS.filter(function(q){return q[0]===sec})[0]||["",sec])[1]+"\" açıldı")};
function pvBuild(){if(PV.el)return;var d=document.createElement("div");d.id="pvdock";d.innerHTML='<div class="pvh"><b>Ön izleme</b><div class="seg" id="pv-dev"><button type="button" data-pv="tel" class="on" aria-pressed="true">Telefon</button><button type="button" data-pv="pc" aria-pressed="false">Bilgisayar</button></div><label class="switch" style="font-weight:600;font-size:calc(14px*var(--s-fz,1))"><input type="checkbox" id="pv-pick"> Dokunarak seç</label><button type="button" class="btn ghost small pvx" data-pv="close">Kapat</button></div><div class="pvbody"><iframe id="pvframe" title="Müşteri sitesi ön izlemesi" src="'+'/#onizleme"></iframe></div>';document.body.appendChild(d);PV.el=d;
 var fab=document.createElement("button");fab.className="pv-fab";fab.type="button";fab.textContent="👁 Ön izleme";fab.addEventListener("click",function(){pvShow(true)});document.body.appendChild(fab);
 d.addEventListener("click",function(e){var b=e.target.closest("[data-pv]");if(!b)return;var v=b.dataset.pv;if(v==="close"){pvShow(false);return}PV.pc=v==="pc";d.classList.toggle("pc",PV.pc);document.body.classList.toggle("pv-pc",PV.pc);d.querySelectorAll("#pv-dev button").forEach(function(x){var on=x.dataset.pv===v;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)});var syq=window.scrollY;render();window.scrollTo(0,syq)});
 d.querySelector("#pv-pick").addEventListener("change",function(e){PV.pick=e.target.checked;pvKick(0)})}
function pvShow(on){PV.open=on;if(PV.el)PV.el.classList.toggle("on",on||innerWidth>=1100)}
function pvKick(ms){clearTimeout(PV.t);PV.t=setTimeout(function(){var f=document.getElementById("pvframe");try{if(f&&f.contentWindow&&f.contentWindow.__pvRefresh)f.contentWindow.__pvRefresh()}catch(e){}},ms==null?250:ms)}
function pvSync(){var on=view==="yonetici"&&adminTab==="gorunum"&&!PREVIEW&&!PUBLIC&&!DZ.open;document.body.classList.toggle("pv-on",on);if(!on){if(PV.el)PV.el.classList.remove("on");return}pvBuild();PV.el.classList.toggle("on",innerWidth>=1100||PV.open);pvKick()}
window.addEventListener("resize",function(){if(PV.el&&document.body.classList.contains("pv-on"))PV.el.classList.toggle("on",innerWidth>=1100||PV.open)});
function tkLabel(k){var l=k;TEXT_GROUPS.forEach(function(g){g[1].forEach(function(f){if(f[0]===k)l=f[1]})});return l}
function selEditor(){return '<div style="border:2px solid var(--accent);border-radius:16px;padding:14px">'+inspector(S.draft.selTk)+'</div>'}
var STYLE_KEYS=HERO_DEF.concat(["c_badge","c_products","c_reviews","c_days","c_days_note","c_how","c_subhead","c_subtext"]);
var FONT_ORDER=Object.keys(FONT_OPTS);
function seg(k,field,opts,cur){return '<div class="seg" role="group">'+opts.map(function(q){var on=String(cur==null?"":cur)===String(q[0]);return '<button type="button" class="'+(on?'on':'')+'" aria-pressed="'+on+'" data-act="ts-set" data-id="'+k+'" data-k="'+field+'" data-v="'+q[0]+'"'+(q[2]?' style="'+q[2]+'"':'')+'>'+q[1]+'</button>'}).join("")+'</div>'}
function swatches(k,field,cur,list){return '<div class="sw-row">'+list.map(function(q){var on=(cur||"")===q[0];return '<button type="button" class="sw'+(on?' on':'')+'" aria-pressed="'+on+'" title="'+q[1]+'" data-act="ts-set" data-id="'+k+'" data-k="'+field+'" data-v="'+q[0]+'" style="'+(q[0]?'background:'+q[0]:'background:linear-gradient(135deg,var(--surface) 45%,var(--line) 45% 55%,var(--surface) 55%)')+'"><span class="sr">'+q[1]+'</span></button>'}).join("")+'<label class="sw sw-pick" title="Kendi rengini seç"><input type="color" data-ts="'+k+'" data-tsk="'+field+'" value="'+(/^#[0-9a-f]{6}$/i.test(cur||"")?cur:"#c27a26")+'"><span aria-hidden="true">+</span></label></div>'}
var COLORS=[["","Varsayılan"],["#ffffff","Beyaz"],["#f6eee0","Krem"],["#e0a14f","Bal"],["#c27a26","Koyu bal"],["#1d2431","Lacivert"],["#000000","Siyah"],["#2f7d4f","Yeşil"],["#b3412d","Kırmızı"]];
function rng(k,field,min,max,stepv,val,unit,label){return '<label class="rng"><span>'+label+'</span><input type="range" min="'+min+'" max="'+max+'" step="'+stepv+'" data-ts="'+k+'" data-tsk="'+field+'" value="'+val+'"><output id="tsv-'+k+'-'+field+'" class="num">'+(unit==="%"?"%"+val:val+unit)+'</output></label>'}
function isChanged(k){var tx=draftText();if(k==="c_badge")return !!(tx.tstyle.c_badge||["c_badge_ring","c_badge1","c_badge2"].some(function(x){return tx.texts[x]}));return !!(tx.texts[k]||tx.tstyle[k])}
function textField(k,label){var cur=S.texts[k]||TEXT_DEF[k],long=(cur||"").length>60||/^m_|_note$|c_sub$|c_subtext|s$/.test(k)&&(cur||"").length>40,help=(TEXT_DEF[k].match(/\{\w+\}/g)||[]).join(", ");
 return '<label class="f">'+(label||"Yazı")+(long?'<textarea class="inp" rows="3" data-text="'+k+'">'+esc(cur)+'</textarea>':'<input class="inp" data-text="'+k+'" value="'+esc(cur)+'">')+(help?'<span class="h">'+esc(help)+' kelimelerini silmeyin; sistem onların yerine bilgiyi yazar.</span>':'')+(S.texts[k]?'<button type="button" class="linkbtn" data-act="text-reset" data-id="'+k+'">Varsayılan yazıya dön</button>':'')+'</label>'}
function inspector(k){
 if(!k)return '<div class="insp-empty"><b>Bir yazı seçin</b><p class="note" style="margin:0">Soldaki ön izlemede bir yazıya dokunun ya da aşağıdaki listeden seçin. Ayarları burada açılır.</p></div>';
 var st=tsOf(k),styl=STYLE_KEYS.indexOf(k)>=0,isHero=HERO_DEF.indexOf(k)>=0,ord=heroOrder(),i=ord.indexOf(k),btn=(k==="c_cta"||k==="c_account");
 var h='<div class="insp-head"><div><span class="eyebrow">Seçili yazı</span><b>'+tkLabel(k)+'</b></div><button class="btn ghost small" data-act="sel-clear">Kapat</button></div>'+devBar();
 if(k==="c_badge"){
  h+='<div class="insp-sec"><h3>Yazılar</h3>'+textField("c_badge_ring","Halkadaki yazı")+'<div class="grid2">'+textField("c_badge1","Ortadaki 1. satır")+textField("c_badge2","Ortadaki 2. satır")+'</div><span class="note">Halkadaki yazı, halkayı dolduracak şekilde kendiliğinden tekrarlanır. Ortada tek satır isterseniz 2. satırı boş bırakın.</span></div>';
  h+='<div class="insp-sec"><h3>Nerede görünsün?</h3>'+seg(k,"show",[["pc","Sadece bilgisayarda"],["all","Telefonda da"],["off","Gizle"]],st.show||"pc")+'</div>';
  h+='<div class="insp-sec"><h3>Boyut</h3>'+rng(k,"bsize",120,320,10,st.bsize||210,"px","Rozet büyüklüğü")+rng(k,"cr",30,80,2,st.cr||52,"","Ortadaki daire")+'</div>';
  h+='<div class="insp-sec"><h3>Renkler</h3><span class="lbl2">Halkadaki yazı ve çizgi</span>'+swatches(k,"rc",st.rc,COLORS)+'<span class="lbl2">Ortadaki daire</span>'+swatches(k,"fc",st.fc,COLORS)+'<span class="lbl2">Ortadaki yazı</span>'+swatches(k,"tc",st.tc,COLORS)+
   '<label class="switch" style="font-weight:600"><input type="checkbox" data-ts="c_badge" data-tsk="line" data-cb="1"'+(st.line==="0"?'':' checked')+'> Dış çizgiyi göster</label></div>';
  h+='<div class="insp-sec"><h3>Yazı tipi</h3>'+fontPick(k,st)+'<span class="lbl2">Kalınlık</span>'+seg(k,"w",[["","Varsayılan"],["400","İnce"],["600","Normal"],["700","Kalın"],["800","Çok kalın"]],st.w)+seg(k,"it",[["","Düz"],["1","<i>İtalik</i>"]],st.it)+'</div>';
  h+='<div class="insp-sec"><h3>Görünürlük</h3>'+rng(k,"op",30,100,5,st.op||100,"%","Silik ↔ net")+'</div>';
 }else{
  if(TEXT_DEF[k]!=null)h+='<div class="insp-sec">'+textField(k)+'</div>';
  if(styl){
   h+='<div class="insp-sec"><h3>Yazı tipi ve boyut</h3>'+fontPick(k,st)+rng(k,"size",60,220,5,dget(st,"size",100),"%","Boyut")+'</div>';
   h+='<div class="insp-sec"><h3>Kalınlık ve stil</h3>'+seg(k,"w",[["","Varsayılan"],["400","İnce"],["600","Normal"],["700","Kalın"],["800","Çok kalın"]],st.w)+'<div class="row" style="gap:8px">'+seg(k,"it",[["","Düz"],["1","<i>İtalik</i>"]],st.it)+seg(k,"up",[["","Normal"],["1","BÜYÜK HARF"]],st.up)+'</div></div>';
   h+='<div class="insp-sec"><h3>Renk</h3>'+swatches(k,"col",st.col,COLORS)+'</div>';
   h+='<div class="insp-sec"><h3>Kontrast ve okunurluk</h3>'+rng(k,"op",30,100,5,st.op||100,"%","Silik ↔ net")+'<span class="lbl2">Yazı gölgesi</span>'+seg(k,"sh",[["","Yok"],["1","Hafif"],["2","Güçlü"]],st.sh)+
    (btn?'':'<span class="lbl2">Arkasına zemin</span>'+seg(k,"bx",[["","Yok"],["l","Açık zemin"],["d","Koyu zemin"]],st.bx))+'<span class="note">Yazı fotoğrafın üstünde zor okunuyorsa gölge ya da zemin ekleyin.</span></div>';
   h+='<div class="insp-sec"><h3>Hizalama'+(isHero?' ve sıra':'')+'</h3>'+seg(k,"align",[["","Varsayılan"],["l","Sola"],["c","Ortaya"],["r","Sağa"]],st.align)+
    (isHero?'<div class="row" style="gap:8px"><button type="button" class="btn ghost small" data-act="ts-up" data-id="'+k+'"'+(i<=0?' disabled':'')+'>↑ Yukarı al</button><button type="button" class="btn ghost small" data-act="ts-down" data-id="'+k+'"'+(i>=ord.length-1?' disabled':'')+'>↓ Aşağı al</button></div>':'')+'</div>';
  }else h+='<p class="note">Bu yazının sadece metni değiştirilebilir.</p>';
 }
 if(dget(st,"dx",0)||dget(st,"dy",0))h+='<button class="btn ghost small" data-act="ts-pos" data-id="'+k+'">Yerini sıfırla (taşımayı geri al)</button>';
 if(tsOf(k)&&Object.keys(tsOf(k)).length)h+='<button class="btn ghost small" data-act="ts-reset" data-id="'+k+'">Bu yazının bütün görünüm ayarlarını sıfırla</button>';
 return h;
}
function fontPick(k,st){return '<div class="fontpick">'+[[""].concat(FONT_ORDER)][0].map(function(f){var on=(st.font||"")===f;return '<button type="button" class="'+(on?'on':'')+'" aria-pressed="'+on+'" data-act="ts-set" data-id="'+k+'" data-k="font" data-v="'+esc(f)+'" style="'+(f?'font-family:'+FONT_OPTS[f].replace(/"/g,"'"):'')+'">'+(f?'Aa <small>'+f+'</small>':'Aa <small>Varsayılan</small>')+'</button>'}).join("")+'</div>'}
function pubBar(){var d=textDirty()||(S.theme.draft&&JSON.stringify(S.theme.draft)!==JSON.stringify(S.theme.pub));
 return '<div class="pubbar'+(d?' on':'')+'"><span>'+(d?'<b>Yayınlanmamış değişiklikleriniz var.</b> Müşteriler hâlâ eski hali görüyor.':'Sitedeki hali ile ön izleme aynı. Yayınlanmamış değişiklik yok.')+'</span><span class="row"><button class="btn small" data-act="look-pub"'+(d?'':' disabled')+'>Yayınla</button><button class="btn ghost small" data-act="look-cancel"'+(d?'':' disabled')+'>Değişiklikleri bırak</button></span></div>'}
function aTexts(){
 var t=S.theme.draft||S.theme.pub,dev=S.draft.lookPrev||"tel",sel=S.draft.selTk;
 var h=pubBar()+'<div class="studio"><div class="st-left">';
 h+='<div class="box"><div class="row" style="justify-content:space-between"><div><h2>Ana sayfa · üst kısım</h2><p class="sub" style="margin:2px 0 0">Yazıya dokunun: seçilir. Sürükleyin: yeri değişir.</p></div><div class="seg">'+[["tel","Telefon"],["pc","Bilgisayar"]].map(function(q){return '<button class="'+(dev===q[0]?'on':'')+'" aria-pressed="'+(dev===q[0])+'" data-act="look-prev" data-id="'+q[0]+'">'+q[1]+'</button>'}).join("")+'</div></div>'+
  '<div class="'+(dev==="tel"?'prev-tel':'prev-pc')+'"><div class="mini site" style="'+themeVars(t)+';min-height:0;padding:0">'+heroHTML(t,true)+'</div></div>'+
  '<button class="btn ghost small" data-act="ts-reset-all" style="justify-self:start">Bütün yazı ayarlarını ve yerleşimi ilk haline döndür</button></div>';
 h+=cvTextsBox();h+='<div class="box"><h2>Sayfadaki bütün yazılar</h2><p class="sub" style="margin:0">Düzenlemek istediğinize dokunun. <span class="dotc"></span> işaretliler değiştirilmiş.</p>';
 TEXT_GROUPS.forEach(function(g){h+='<div class="tgroup"><span class="lbl2">'+g[0]+'</span><div class="tchips">'+g[1].map(function(f){var k=f[0],ch=isChanged(k);return '<button class="tchip'+(sel===k?' on':'')+'" data-act="sel" data-id="'+k+'">'+(ch?'<span class="dotc"></span>':'')+f[1]+(STYLE_KEYS.indexOf(k)>=0?'':' <small>metin</small>')+'</button>'}).join("")+'</div></div>'});
 h+='</div></div><div class="box st-insp" id="insp">'+inspector(sel)+'</div></div>';
 return h;
}
function aSettings(){return pushBox()+staffBox()+aSettings0()}
function aSettings0(){var s=S.settings;
 return '<div class="cols2"><div class="box"><h2>Sipariş ve teslimat</h2><div class="grid2"><label class="f">Aynı gün için son sipariş saati<input class="inp num" type="time" data-set="cutoff" value="'+s.cutoff+'"></label><label class="f">Çiftlikten çıkış saati<input class="inp num" type="time" data-set="depart" value="'+s.depart+'"></label><label class="f">Müşteriye kaç dakika önceden haber verilsin<input class="inp num" type="number" min="5" max="90" data-set="notifyWin" value="'+s.notifyWin+'"></label><label class="f">"Uzun süredir sipariş vermedi" sayılacak gün<input class="inp num" type="number" min="14" data-set="inactiveDays" value="'+s.inactiveDays+'"></label></div>'+
 '<label class="f">Çiftliğin konumu <span class="h">Rota buradan başlar. Google Maps bağlantısını yapıştırın.</span><input class="inp" id="farm-link" value="https://maps.google.com/?q='+s.farm.lat+','+s.farm.lng+'"></label><button class="btn small" style="justify-self:start" data-act="farm-save">Konumu kaydet</button></div>'+
 '<div class="box"><h2>Ödeme</h2><label class="switch"><input type="checkbox" data-set="cod"'+(s.cod?' checked':'')+'> Kapıda nakit ödeme</label><label class="switch"><input type="checkbox" data-set="havale"'+(s.havale?' checked':'')+'> Havale / EFT</label><label class="switch" style="opacity:.6"><input type="checkbox" disabled> Kartla ödeme <span class="chip c-mute">Ödeme şirketi onayından sonra açılır</span></label><label class="f">IBAN<input class="inp num" data-set="iban" value="'+esc(s.iban)+'"></label>'+
 '<div style="border-top:1px solid var(--line);padding-top:12px;display:grid;gap:8px"><b>WhatsApp mesajları</b><span class="note">Şu an ücretsiz yöntem: personel düğmeye basar, WhatsApp hazır mesajla açılır. İleride resmi otomatik sisteme geçmek isterseniz buradan açılacak.</span><label class="switch" style="opacity:.6"><input type="checkbox" disabled> Otomatik gönderim (ücretli)</label></div>'+
 '<div style="border-top:1px solid var(--line);padding-top:12px;display:grid;gap:8px"><b>Müşteriler dağıtım aracının konumunu görsün mü?</b>'+[["all","Evet, o gün siparişi olan herkes görsün"],["near","Sadece sırasına 3 teslimat veya daha az kalanlar görsün"],["off","Hayır, sadece yönetici görsün"]].map(function(q){return '<label class="switch" style="font-weight:600"><input type="radio" name="ct" data-set="custTrack" value="'+q[0]+'"'+((S.settings.custTrack||"all")===q[0]?' checked':'')+'> '+q[1]+'</label>'}).join("")+'<span class="note">Personelin konumu sadece "Çiftlikten çıktım" ile dağıtım bitene kadar paylaşılır.</span></div>'+
 '<div style="border-top:1px solid var(--line);padding-top:12px;display:grid;gap:8px"><b>Personel</b><span class="chip c-mute" style="justify-self:start">Mehmet (örnek) · sadece teslimat ekranı</span><span class="note">Gerçek sürümde personel ekleyip şifre verebileceksiniz.</span></div></div></div>';
}

/* ===== PERSONEL ===== */
function prepItems(list){var q={};list.forEach(function(o){for(var k in o.items)q[k]=(q[k]||0)+o.items[k]});
 var L=[["milk5","5 litrelik süt"],["milk3","3 litrelik süt"],["butter","Tereyağı 500 gr"],["cheese","Kızartmalık peynir 1 kg"],["egg30","30'lu yumurta"],["egg15","15'li yumurta"]];
 S.products.forEach(function(p){if(!PSHORT[p.id])L.push([p.id,p.name+" "+p.size])});return L.filter(function(x){return q[x[0]]}).map(function(x){return{id:x[0],label:x[1],n:q[x[0]]}})}
function crewPrep(list,cw){
 var it=prepItems(list),ld=cw.loaded||{},all=it.length&&it.every(function(x){return ld[x.id]}),liters=(it.filter(function(x){return x.id==="milk5"})[0]||{n:0}).n*5+(it.filter(function(x){return x.id==="milk3"})[0]||{n:0}).n*3;
 if(cw.started&&list.length&&list.every(function(o){return o.status==="teslim"}))return "";
 if(cw.started){var left=prepItems(list.filter(function(o){return o.status!=="teslim"})),lm={};left.forEach(function(x){lm[x.id]=x.n});
  var spx=surplusToday(),spt=S.products.filter(function(p){return spx[p.id]}).map(function(p){return spx[p.id]+' adet '+p.name.toLowerCase()+' '+p.size.replace(" şişe","").replace(" viyol","")}).join(", ");
  return '<div class="box vanbox"><div class="row" style="justify-content:space-between"><b>Araçtaki ürünler</b><span class="note">teslim ettikçe azalır</span></div>'+(spt?'<div class="vanfazla">İptalden kalan fazla: <b>'+esc(spt)+'</b><br><span class="note">Sitede bugüne satışa açık; satılırsa yeni adres listeye eklenir.</span></div>':'')+'<div class="vanlist">'+it.map(function(x){var n=lm[x.id]||0;return '<div class="vanrow'+(n?'':' empty')+'"><b class="num">'+n+' adet</b><span>'+x.label+'</span><small class="num">'+(n<x.n?'başta '+x.n:'')+'</small></div>'}).join("")+'</div></div>'}
 return '<div class="box prepbox'+(all?' ready':'')+'"><h2>Bugün hazırlanacaklar</h2><p class="sub">'+(S.demo.min<cutoffMin()?'Siparişler saat '+esc(S.settings.cutoff)+'\'de kesinleşir; o saate kadar sayılar değişebilir.':'Siparişler kesinleşti.')+' Araca yükledikçe işaretleyin.</p>'+
  it.map(function(x){return '<button class="loadrow'+(ld[x.id]?' on':'')+'" data-act="load" data-id="'+x.id+'" aria-pressed="'+(!!ld[x.id])+'"><span class="tick" aria-hidden="true">'+(ld[x.id]?'✓':'')+'</span><span class="n num">'+x.n+' <small>adet</small></span><span>'+x.label+'</span></button>'}).join("")+
  (liters?'<p class="note" style="margin:0">Toplam süt: <b class="num">'+liters+' litre</b></p>':'')+
  (all?'<div class="chip c-ok" style="justify-self:start;font-size:calc(15px*var(--s-fz,1));padding:6px 12px">Hepsi yüklendi, yola çıkabilirsiniz</div>':'')+'</div>'}
var UNPAID_R=["Evde yoktu, kapıya bırakıldı","Sonra ödeyecek","Havale yapacak","Komşuya / kapıcıya bırakıldı"];
function crewNavLink(o){if(/Android/i.test(navigator.userAgent)){var c=custOf(o);if(c&&needsPos(c)&&(o.street||c.street))return "geo:0,0?q="+encodeURIComponent((o.zone?o.zone+", ":"")+(o.street||c.street));return "geo:"+o.lat+","+o.lng+"?q="+o.lat+","+o.lng}return dirLinkO(o)}
function crewEditChip(o){return o&&o.crewEdit?' <span class="chip c-warn" title="Dağıtıcı teslimat sırasında siparişi değiştirdi">✎ Dağıtıcı düzenledi'+(o.crewEdit.at!=null?' · '+hm(o.crewEdit.at):'')+'</span>':''}
function crewEditNote(o){if(!o||!o.crewEdit)return '';var f={};try{f=JSON.parse(o.crewEdit.from||"{}")}catch(e){}return '<div class="cednote"><b>✎ Dağıtıcı düzenledi</b> · önceki sipariş: '+esc(itemsShort(f)||"–")+(o.extraCash?' · fark nakit alındı '+tl(o.extraCash):'')+'</div>'}
function xDiff(o){return o&&o.pay==="havale"&&o.paid&&o.paidAmt!=null&&o.total>o.paidAmt?o.total-o.paidAmt:0}
function cashSummary(route){var T=function(o){return o.status==="teslim"},c=route.filter(function(o){return T(o)&&o.pay==="kapida"}),got=c.filter(function(o){return o.paid}),exG=route.filter(function(o){return T(o)&&o.extraCash}),un=c.filter(function(o){return o.unpaid&&!o.paid}).concat(route.filter(function(o){return T(o)&&o.pay==="havale"&&o.unpaid&&!o.paid&&o.paidPart}));
 return{got:got.concat(exG),un:un,oldGot:S.payments.filter(function(p){return p.abs===S.demo.abs&&p.method==="nakit"}).reduce(function(x,p){return x+p.amt},0),gotSum:got.reduce(function(x,o){return x+o.total},0)+exG.reduce(function(x,o){return x+o.extraCash},0)+S.payments.filter(function(p){return p.abs===S.demo.abs&&p.method==="nakit"}).reduce(function(x,p){return x+p.amt},0)+un.filter(function(o){return o.pay==="kapida"&&o.paidPart}).reduce(function(x,o){return x+o.paidPart},0),unSum:un.reduce(function(x,o){return x+debtLeft(o)},0),hav:route.filter(function(o){return o.pay==="havale"&&T(o)&&o.paid}),hvw:route.filter(function(o){return o.pay==="havale"&&T(o)&&!o.paid&&!o.paidPart})}}
function crewItems(items){var L={milk3:"3 litrelik süt",milk5:"5 litrelik süt",butter:"tereyağı (500 gr)",cheese:"kızartmalık peynir (1 kg)",egg15:"15'li yumurta",egg30:"30'lu yumurta"};return S.products.filter(function(p){return items[p.id]}).map(function(p){return '<li><b class="num">'+items[p.id]+' adet</b> '+(L[p.id]||esc(p.name))+'</li>'}).join("")}
function crewAlerts(){var a=S.demo.abs,h="";S.orders.forEach(function(o){if(o.abs!==a||o.crewSeen!==false)return;
  if(o.lateCancel)h+='<div class="lateal bad"><b>⚠ '+esc(o.name)+' siparişini iptal etti</b><span>'+esc(o.zone)+' · '+esc(o.lateReason||"")+' · '+hm(o.lateAt)+'</span><span>Bu adrese gitmeyin. Ürünler araçta kaldı:</span><ul class="items">'+crewItems(o.items)+'</ul><button class="btn small" data-act="crew-seen" data-id="'+o.id+'">Gördüm</button></div>';
  else if(o.fromSurplus&&o.status==="bekliyor")h+='<div class="lateal ok"><b>➕ Yeni sipariş eklendi: '+esc(o.name)+'</b><span>'+esc(o.zone)+' · araçtaki fazla üründen. Listenin sonuna eklendi.</span><ul class="items">'+crewItems(o.items)+'</ul><button class="btn small" data-act="crew-seen" data-id="'+o.id+'">Gördüm</button></div>'});return h}
function crewEditor(o){var ei=S.draft.crewItems||{},sub=orderTotal(S,ei),L={milk3:"3 litrelik süt",milk5:"5 litrelik süt",butter:"Tereyağı 500 gr",cheese:"Kızartmalık peynir 1 kg",egg15:"15'li yumurta",egg30:"30'lu yumurta"};
 var rows=S.products.map(function(p){var q=ei[p.id]||0,old=o.items[p.id]||0;return '<div class="cq'+(q?' on':'')+'"><div class="cqn"><b>'+esc(L[p.id]||p.name+" "+p.size)+'</b><small>'+tl(p.price)+(q!==old?' · <span class="dif">'+(q>old?'+':'')+(q-old)+'</span>':'')+'</small></div><div class="cqs"><button type="button" aria-label="Azalt" data-act="crew-ed-dec" data-id="'+p.id+'">–</button><output class="num">'+q+'</output><button type="button" class="plus" aria-label="Artır" data-act="crew-ed-inc" data-id="'+p.id+'">+</button></div></div>'}).join("");
 var nd=Math.max(0,sub-scaledDisc(o,sub)),changed=JSON.stringify(normItems(ei))!==JSON.stringify(normItems(o.items)),empty=!sub;
 return '<div class="ced"><div class="chips-h"><b>Siparişi düzenle</b><span class="note">Araçtan eklediklerinizi de yazın</span></div><div class="cqlist">'+rows+'</div><div class="cedtot"><span>Yeni toplam</span><b class="num">'+tl(nd)+'</b>'+(nd!==o.total?'<small>önceki '+tl(o.total)+'</small>':'')+'</div>'+
  (o.pay==="havale"&&o.paid&&nd>(o.paidAmt!=null?o.paidAmt:o.total)?'<div class="cedwarn">Havale ile '+tl(o.paidAmt!=null?o.paidAmt:o.total)+' ödenmişti. Fark olan '+tl(nd-(o.paidAmt!=null?o.paidAmt:o.total))+' nakit alınacak.</div>':'')+
  (empty?'<div class="cedwarn">En az bir ürün kalmalı. Teslim edilmeyecekse "Evde yok, sonra bırak"ı kullanın.</div>':'')+
  '<div class="row"><button class="btn dok" style="flex:1" data-act="crew-ed-save" data-id="'+o.id+'"'+(changed&&!empty?'':' disabled')+'>Kaydet</button><button class="btn ghost" data-act="crew-ed-cancel">Vazgeç</button></div></div>'}
function renderCrew(){
 var a=S.demo.abs,list=todayOrders();
 var cw=S.crew[a]=S.crew[a]||{started:false,notified:[]};
 var tlc=S.draft.ctab==="harita"?"":" tl",phH='<div class="ph"><div><h1>'+T("p_title")+'</h1><p>'+(BETA?'Dağıtım':'Mehmet (örnek)')+' · '+dayLabel(a)+'</p></div></div>',h='<div class="crew wrap'+tlc+'">'+phH;
 var locNote='';
 if(!list.length)return h+'<div class="box"><h2>Bugün teslimat yok</h2><p class="sub">'+(BETA?(function(){var nx=S.orders.filter(function(o){return o.abs>a&&o.status==="bekliyor"}).map(function(o){return o.abs}).sort(function(x,y){return x-y})[0];return nx!=null?'Sıradaki teslimat: <b>'+dayLabel(nx)+'</b> ('+S.orders.filter(function(o){return o.abs===nx&&o.status==="bekliyor"}).length+' sipariş). O gün sabah liste burada hazır olur.':'Henüz bekleyen sipariş yok.'})():'Üstteki şeritten Pazartesi, Salı, Perşembe veya Cumartesi\'yi seçin.')+'</p></div></div>';
 var route=getRoute().map(byId).filter(Boolean),et=etas();
 var cur=route.filter(function(o){return o.status!=="teslim"})[0];
 var done=route.filter(function(o){return o.status==="teslim"}).length;
 h=h.replace(phH,'<div class="chead"><div class="ct"><b>'+dayLabel(a)+'</b><span>'+(done<route.length?(route.length-done)+' teslimat kaldı':'Hepsi tamamlandı')+'</span></div><div class="cprog" aria-label="'+done+' / '+route.length+' teslim edildi"><span class="num">'+done+'<small>/'+route.length+'</small></span><i><u style="width:'+(route.length?Math.round(done/route.length*100):0)+'%"></u></i></div></div><div class="ctabs" role="tablist"><button type="button" role="tab" class="'+(S.draft.ctab==="harita"?'':'on')+'" data-act="ctab" data-v="liste">📋 Teslimat</button><button type="button" role="tab" class="'+(S.draft.ctab==="harita"?'on':'')+'" data-act="ctab" data-v="harita">🗺 Harita</button></div>');
 if(S.draft.ctab==="harita")return h+crewMapTab(route,cw,cur,et)+'</div>';
 try{rtcEnsure(route)}catch(e){}var prep=crewPrep(list,cw);if(!cw.started)h+=prep;
 if(cw.started)h+=crewAlerts();

 if(!cw.started){
  var early=S.demo.min<toMin(S.settings.depart);
  h+='<div class="box"><h2>'+route.length+' teslimat · en kısa rota hazır</h2><p class="sub">'+(early?'Siparişler saat '+esc(S.settings.cutoff)+'\'de kesinleşir. Liste o saate kadar değişebilir.':'Siparişler kesinleşti.')+'</p><button class="btn big" data-act="crew-start">'+T("p_start")+'</button></div>';
 }else if(cur){
  var idx=route.indexOf(cur),notifyH="";
  // haber verilecekler
  var queue=route.filter(function(o){return o.status!=="teslim"&&!o.notified&&et[o.id]!==undefined&&et[o.id]<=S.settings.notifyWin});
  if(queue.length&&cw.atStop!==false){
   var n=queue[0],first=n.name.split(" ")[0],dk=et[n.id];
   var msg=Traw("m_notify",{ad:first,dakika:dk});
   var wait=Date.now()<notifyCooldown;
   notifyH='<div class="notify"><h3>'+T("p_notify_head")+' ('+queue.length+' kişi)</h3><a class="btn wa big" target="_blank" rel="noopener" data-act="notify" data-id="'+n.id+'" href="'+waLink(n.phone,msg)+'"'+(wait?' aria-disabled="true" style="opacity:.5;pointer-events:none"':'')+'>Haber ver: '+esc(n.name)+' (yaklaşık '+dk+' dk)</a><span class="note">Dokununca WhatsApp hazır mesajla açılır; Gönder\'e basıp buraya dönün. Her müşteriye bir kez haber verilir.</span><button class="btn ghost small" data-act="notify-skip" style="justify-self:start">Haber vermeden yola devam et</button></div>';
  }
  var ced=S.draft.crewEdit===cur.id,dk0=cur.cid||cur.phone,dd0=debtOf(dk0),old0=dd0?dd0.list.filter(function(o){return o.id!==cur.id}).reduce(function(x,o){return x+debtLeft(o)},0):0;
  var payBox=cur.pay==="kapida"?'<div class="cpay cash"><span>Tahsil edilecek</span><b class="num">'+tl(cur.total)+'</b><small>nakit</small></div>':(cur.paid?(xDiff(cur)?'<div class="cpay cash"><span>Havale '+tl(cur.paidAmt)+' ödenmişti · fark nakit</span><b class="num">'+tl(xDiff(cur))+'</b></div>':'<div class="cpay ok"><span>✓ Havalesi geldi</span><small>Para almayın'+(cur.paidAmt!=null&&cur.total<cur.paidAmt?' · fazla ödeme '+tl(cur.paidAmt-cur.total)+' (iade veya sonraki siparişe)':'')+'</small></div>'):'<div class="cpay wait"><span>Havale seçmişti, para henüz gelmedi</span><b class="num">'+tl(cur.total)+'</b><small>Nakit verirse "Nakit aldım"a basın</small></div>');
  h+='<article class="stop"><div class="shead"><span class="sno num">'+(idx+1)+'</span><div class="swho"><div class="who">'+esc(cur.name)+'</div><div class="smeta">'+(idx+1)+' / '+route.length+(cur.fromSurplus?' · <span style="color:var(--ok)">fazla üründen</span>':'')+'</div></div><div class="qact"><a class="qb call" aria-label="Ara" href="tel:'+esc(cur.phone.replace(/\s/g,""))+'">📞</a><a class="qb wa" aria-label="WhatsApp mesajı" target="_blank" rel="noopener" href="'+waLink(cur.phone,crewWaMsg(cur))+'"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a></div></div>'+
   (old0?'<div class="olddebt"><div class="odh"><span>Müşteri bakiyesi</span><b class="num">'+tl(old0)+'</b></div><small>'+(function(){var f=Math.min.apply(null,dd0.list.filter(function(o){return o.id!==cur.id}).map(function(o){return o.abs}));return (S.demo.abs-f)+' gün önceki teslimatlardan ödenmemiş. Nakit verdiyse tutarı işaretleyin.'})()+'</small>'+(S.draft.debtPart===dk0?'<div class="odrow"><input class="inp" id="crew-debt-amt" type="number" inputmode="numeric" min="1" max="'+old0+'" placeholder="Alınan tutar (₺)" autocomplete="off"><button class="btn small" data-act="crew-debt-part" data-id="'+esc(dk0)+'" data-v="'+old0+'">Kaydet</button><button class="btn ghost small" data-act="crew-debt-cancel">Vazgeç</button></div>':'<div class="odrow"><button class="btn small" data-act="crew-debt" data-id="'+esc(dk0)+'" data-v="'+old0+'">Tamamını aldım · '+tl(old0)+'</button><button class="btn ghost small" data-act="crew-debt-open" data-id="'+esc(dk0)+'">Bir kısmını aldı</button></div>')+'<small class="odnote">Hiç ödemediyse bir şey işaretlemeyin. Bu teslimatta da havale diyorsa aşağıdaki "Havale yapacak"a basın, bakiye yükselir.</small></div>':'')+
   '<div class="addr">'+esc(cur.zone)+', '+esc(cur.street)+'<br><b>Bina '+esc(cur.bina)+(cur.blok?' · '+esc(cur.blok):'')+' · Daire '+esc(cur.daire)+'</b>'+(cur.tarif?'<br><span class="tarif">'+esc(cur.tarif)+'</span>':'')+'</div>'+
   (cur.note?'<div class="warnnote'+(cur.noteNew?' fresh':'')+'">'+(cur.noteNew?'<span class="newtag">YENİ NOT'+(cur.noteAt!=null?' · '+hm(cur.noteAt):'')+'</span>':'')+esc(cur.note)+(cur.noteNew?'<button class="btn small" style="margin-top:8px;text-transform:none;display:flex" data-act="note-seen" data-id="'+cur.id+'">Gördüm</button>':'')+'</div>':'')+
   (ced?crewEditor(cur):'<div class="chips-h"><b>Sipariş</b><button class="btn ghost small" data-act="crew-edit" data-id="'+cur.id+'">✎ Düzenle</button></div><ul class="items">'+crewItems(cur.items)+'</ul>'+(cur.crewEdit?'<div class="cedited">Teslimatta düzenlendi'+(cur.crewEdit.at!=null?' · '+hm(cur.crewEdit.at):'')+'</div>':'')+payBox)+
   (needsPos(custOf(cur))?'<div class="nopos"><b>📍 Bu kişinin konumu henüz kayıtlı değil.</b><span>Kapıya varınca aşağıdaki düğmeye basın; telefonunuzun konumu kaydedilir.</span><button class="btn small" data-act="save-pos" data-id="'+cur.id+'">Konumu buraya kaydet</button><input class="inp posin" data-poscid="'+esc(cur.cid||"")+'" placeholder="Veya yapıştırın: 40.78123, 30.40456" autocomplete="off"></div>':'')+
   (!ced&&cur.pay==="kapida"?(S.draft.partOpen===cur.id?'<div class="partbox"><b>Müşteri toplamın bir kısmını verdi</b><div class="odrow"><input class="inp" id="crew-part-amt" type="number" inputmode="numeric" min="1" max="'+(cur.total-1)+'" placeholder="Alınan tutar (₺)" autocomplete="off"><button class="btn small partok" data-act="deliver" data-id="'+cur.id+'" data-v="part">Teslim et, kalanı borca yaz</button><button class="btn ghost small" data-act="part-cancel">Vazgeç</button></div><small>Toplam '+tl(cur.total)+'. Kalan tutar müşterinin bakiyesine yazılır.</small></div>':'<div class="row sec"><button class="btn ghost small" data-act="part-open" data-id="'+cur.id+'">Müşteri kısmen ödedi</button></div>'):'')+'</article>';
  if(!ced)h+='<div class="crewdock" role="toolbar" aria-label="Teslimat işlemleri"><div class="dk1"><a class="btn dnav" target="_blank" rel="noopener" href="'+crewNavLink(cur)+'">🧭 Yol tarifi</a></div>'+
   (cur.pay==="havale"&&cur.paid?(xDiff(cur)?'<div class="dk2"><button class="btn dok" data-act="deliver" data-id="'+cur.id+'" data-v="fark">💵 Fark aldım</button><button class="btn dhv" data-act="deliver" data-id="'+cur.id+'" data-v="farkyok">Fark alınamadı</button></div>':'<button class="btn dok" data-act="deliver" data-id="'+cur.id+'" data-v="">✓ Teslim ettim · havalesi gelmişti</button>'):
    '<div class="dk2"><button class="btn dok pc-cash" data-act="deliver" data-id="'+cur.id+'" data-v="nakit">💵 Nakit aldım</button><button class="btn dhv pc-hv" data-act="deliver" data-id="'+cur.id+'" data-v="havale">🏦 Havale yapacak</button></div>')+'</div>';
  h+=notifyH+prep+locNote;
 }else{
  var cs=cashSummary(route),f=S.settings.farm;
  h+='<div class="daydone"><div class="okic" aria-hidden="true">✓</div><h2>'+T("p_daydone")+'</h2><p class="note" style="margin:0">'+route.length+' teslimatın hepsi tamamlandı.</p>'+
   '<a class="btn big" style="background:var(--brand);color:var(--bg)" target="_blank" rel="noopener" href="'+(/Android/i.test(navigator.userAgent)?'geo:'+f.lat+','+f.lng+'?q='+f.lat+','+f.lng:dirLink(f.lat,f.lng))+'">Çiftliğe dön · yol tarifi</a>'+
   '<div class="cashgrid"><div class="cg ok"><span>Toplanan nakit</span><b class="num">'+tl(cs.gotSum)+'</b><small>'+cs.got.length+' müşteri</small></div>'+
   '<div class="cg '+(cs.un.length?'bad':'')+'"><span>Alınamayan</span><b class="num">'+tl(cs.unSum)+'</b><small>'+cs.un.length+' müşteri</small></div>'+
   '<div class="cg"><span>Havale gelen</span><b class="num">'+tl(cs.hav.reduce(function(x,o){return x+o.total-(o.extraCash||0)},0))+'</b><small>'+cs.hav.length+' kişi'+(cs.hvw.length?' · '+cs.hvw.length+' havale bekleniyor':'')+'</small></div></div>'+
   '<div class="handover">Çiftliğe teslim edilecek nakit: <b class="num">'+tl(cs.gotSum)+'</b>'+(cs.oldGot?'<div class="note">Bunun '+tl(cs.oldGot)+' eski bakiye tahsilatı</div>':'')+'</div>'+
   (cs.un.length?'<div class="unlist"><b>Ödeme alınamayanlar</b>'+cs.un.map(function(o){return '<div class="row" style="justify-content:space-between"><span>'+esc(o.name)+' <span class="note">· '+esc(o.unpaidReason||"")+'</span></span><b class="num">'+tl(debtLeft(o))+'</b></div>'}).join("")+'<span class="note">Yönetici bu listeyi panelde görüyor.</span></div>':'')+'</div>';
 }
 var rc=cashSummary(route);if(cw.started&&!cur)return h+'</div>';h+='<div class="box"><div class="row" style="justify-content:space-between"><h2>Bugünün listesi ('+done+' / '+route.length+')</h2><button class="btn ghost small" data-act="rt-calc">↻ Bulunduğum yerden en kısa sıra</button></div>'+(rc.got.length||rc.un.length?'<p class="sub" style="margin:0">Toplanan nakit: <b class="num">'+tl(rc.gotSum)+'</b>'+(rc.un.length?' · Alınamayan: <b class="num" style="color:var(--bad)">'+tl(rc.unSum)+'</b>':'')+'</p>':'')+'<div class="upcoming">'+route.map(function(o,i){var e=et[o.id];var isC=cw.started&&cur&&o.id===cur.id,canGo=o.status!=="teslim"&&!(cur&&o.id===cur.id);return '<div class="up'+(o.status==="teslim"?' done':'')+(canGo?' go':'')+(isC?' iscur':'')+'"'+(canGo?' role="button" tabindex="0" data-act="crew-go" data-id="'+o.id+'"':'')+'><span class="n">'+(o.status==="teslim"?"✓":i+1)+'</span><div style="min-width:0"><b>'+esc(o.name)+'</b><br><span class="note">'+esc(o.zone)+' · Bina '+esc(o.bina)+(o.blok?' '+esc(o.blok):'')+' D '+esc(o.daire)+'</span>'+(o.note&&o.status!=="teslim"?'<br><span class="chip '+(o.noteNew?'c-bad':'c-warn')+'">'+(o.noteNew?'Yeni not: ':'Not: ')+esc(o.note)+'</span>':'')+'</div><span class="note num rgt">'+(o.status==="teslim"?"Teslim":(isC?'<b class="nowchip">Şu an</b>':(o.notified?"Haber verildi":(cw.started&&e?"~"+e+" dk":""))))+(canGo?'<span class="gochip">Önce git ›</span>':'')+'</span></div>'}).join("")+'</div></div>';
 return h+'</div>';
}

/* ===== OLAYLAR ===== */
function readForm(){var d=S.draft;return d}
function placeOrder(){if(PUBLIC){placeWebOrder();return}
 var d=S.draft,err=validateAddr();
 if(!cartCount())err.push("Sepetiniz boş.");
 var box=document.getElementById("form-err");
 if(err.length){box.textContent=err.join(" ");return}
 var wasSur=!!(S.co&&S.co.surplus);if(wasSur){var ve=validateAddr();if(ve.length){document.getElementById("form-err").textContent=ve.join(" ");return}}
 var kc=knownCust(),a=effAddr(),nd=coDelivery(),c=kc;
 if(!wasSur&&cartCount()&&nd!=null&&!cartFits(nd)){document.getElementById("form-err").textContent="Seçtiğiniz gün için bazı ürünlerde yeterli stok kalmadı. Başka bir gün seçin veya miktarı azaltın.";return}
 if(c){
  if(d.alt&&d.saveAlt)["zone","street","bina","blok","daire","tarif","lat","lng"].forEach(function(k){c[k]=a[k]});
  c.lastDaysAgo=0;
 }else{
  c={id:"c"+uid(),name:a.name,phone:d.phone,zone:a.zone,street:a.street,bina:a.bina,blok:a.blok||"",daire:a.daire,tarif:a.tarif,note:a.note,lat:+a.lat,lng:+a.lng,lastDaysAgo:0};
  S.customers.push(c);
 }
 var cc=cartCalc();
 var o=addOrder(S,Object.assign({},a,{id:c.id,phone:c.phone,lat:+a.lat,lng:+a.lng}),Object.assign({},S.cart),d.pay==="havale"||!S.settings.cod?"havale":"kapida",nd,{discount:cc.disc,min:S.demo.min});
  o.paid=false;
  applyStock(S,o.items,-1);
  if(wasSur){o.fromSurplus=true;o.crewSeen=false}
  if(d.sub&&!wasSur){var s={id:"s"+uid(),cid:c.id,day:wd(nd),items:Object.assign({},S.cart),active:true,skip:[]};S.subs.push(s);o.subId=s.id;o.sub=true}
  if(cc.camp)o.camp=cc.camp;
 track("order");S.myOrders.push(o.id);trackId=o.id;S.acct={phone:d.phone,tab:"siparis"};
 S.cart=wasSur?(S.savedCart||{}):{};S.savedCart=null;S.draft={phone:d.phone};S.co={step:1};
 custScreen="shop";S.draft.justOrdered=o.id;S.draft.homeOrd=o.id;render();window.scrollTo(0,0);
}
function orderEditor(o){var ei=S.draft.editItems||{},sub=orderTotal(S,ei),empty=!sub;
 var rows=S.products.map(function(p){var q=ei[p.id]||0,old=o.items[p.id]||0;return '<div class="sh-row"><div class="sh-img">'+(p.photo?'<img alt="" src="'+U(p.photo)+'">':prodArt(p.id))+'</div><div style="min-width:0"><b>'+esc(p.name)+'</b><div class="muted" style="font-size:calc(14px*var(--s-fz,1))">'+esc(p.size)+' · '+tl(p.price)+'</div>'+(q!==old?'<span class="chip c-warn" style="margin-top:4px">'+(q>old?'+':'')+(q-old)+' adet</span>':'')+'</div><div class="qty"><button type="button" aria-label="Azalt" data-act="ed-dec" data-id="'+p.id+'">'+(q===1?'🗑':'–')+'</button><output class="num">'+q+'</output><button type="button" class="plus" aria-label="Artır" data-act="ed-inc" data-id="'+p.id+'">+</button></div></div>'}).join("");
 var changed=JSON.stringify(normItems(ei))!==JSON.stringify(normItems(o.items));
 return '<div class="card" style="gap:10px;border:2px solid var(--s-accent)"><b style="font-size:calc(18px*var(--s-fz,1))">Siparişi değiştir</b><span class="muted" style="font-size:calc(14px*var(--s-fz,1))">İstemediğiniz ürünü çıkarın veya yeni ürün ekleyin. Teslimat günü: '+dayLabel(o.abs)+'.</span><div class="sh-list">'+rows+'</div>'+
  '<div class="row" style="justify-content:space-between;font-size:calc(18px*var(--s-fz,1))"><b>Yeni toplam</b><b class="num">'+tl(Math.max(0,sub-scaledDisc(o,sub)))+'</b></div>'+(empty?'<div class="err">Bütün ürünleri çıkardınız. Kaydederseniz sipariş iptal edilir.</div>':'')+
  '<div id="ed-err" class="err" role="alert"></div><button class="btn big" data-act="ord-save" data-id="'+o.id+'"'+(changed?'':' disabled')+'>'+(empty?'Siparişi iptal et':'Değişiklikleri kaydet')+'</button><button class="btn ghost small" data-act="ord-edit-cancel" style="justify-self:start">Vazgeç</button></div>'}
function normItems(it){var o={};Object.keys(it).sort().forEach(function(k){if(it[k])o[k]=it[k]});return o}
function scaledDisc(o,newSub){var oldSub=orderTotal(S,o.items);return o.discount&&oldSub?Math.round(o.discount*newSub/oldSub):0}
function saveOrderEdit(o){
 if(!canCustCancel(o)){toast("Son değişiklik saati geçti.");return false}
 var ni=normItems(S.draft.editItems||{});
 if(!Object.keys(ni).length){cancelOrder(o,"cust");return true}
 var old=o.items;o._skip=true;applyStock(S,old,1);
 var bad=S.products.filter(function(p){return ni[p.id]&&availDay(p,o.abs)<ni[p.id]});
 delete o._skip;
 if(bad.length){applyStock(S,old,-1);var e=document.getElementById("ed-err");if(e)e.textContent=bad.map(function(p){return p.name+" "+p.size+": en fazla "+availDay(p,o.abs)+" adet"}).join(" · ")+" (stok yetmiyor).";return false}
 var newSub=orderTotal(S,ni);o.discount=scaledDisc(o,newSub);o.items=ni;o.total=newSub-o.discount;o.editedAt=S.demo.min;o.changedNew=true;
 applyStock(S,ni,-1);
 toast("Siparişiniz güncellendi. Yeni toplam: "+tl(o.total));return true}
function canCustCancel(o){return o&&o.status==="bekliyor"&&!o.sub&&(o.abs>S.demo.abs||(o.abs===S.demo.abs&&S.demo.min<cutoffMin()))}
function cancelOrder(o,who){
 if(!o||o.status!=="bekliyor")return;
 if(who==="cust"&&!canCustCancel(o)){toast("Bu sipariş artık iptal edilemez; son iptal saati geçti.");return}
 o.status="iptal";applyStock(S,o.items,1);
 toast(who==="cust"?"Siparişiniz iptal edildi.":"Sipariş iptal edildi, stok geri eklendi.");
}
function parseLinks(txt){var re=/q=(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)|@(-?\d{1,2}\.\d+),(-?\d{1,3}\.\d+)/g,m,out=[],seen={};
 while((m=re.exec(txt))){var lat=+(m[1]||m[3]),lng=+(m[2]||m[4]);var k=lat.toFixed(5)+","+lng.toFixed(5);if(seen[k])continue;seen[k]=1;out.push({lat:lat,lng:lng})}return out}
/* ===== Routin yedeğinden içe aktarma ===== */
var rtImp=null;
var RT_F=[["name","Ad soyad (veya ad)"],["surname","Soyad (ayrıysa)"],["phone","Telefon"],["lat","Enlem"],["lng","Boylam"],["coord","Konum (bağlantı veya \"enlem, boylam\")"],["addr","Adres"],["note","Not"],["color","Renk / etiket"]];
var RT_RX={name:/^(ad|adi|ad soyad|adi soyadi|ad soyadi|isim soyisim|isim|name|full ?name|title|başlık|baslik|müşteri|musteri|customer|client|contact|kişi|kisi|stop ?name|durak)$/i,surname:/^(soyad|soyadi|soyisim|surname|last ?name|lastname)$/i,phone:/(tel|phone|gsm|cep|mobile|numara)/i,lat:/^(lat|latitude|enlem|y|lat_?deg)$/i,lng:/^(lng|lon|long|longitude|boylam|x|lon_?deg)$/i,coord:/(konum|location|coord|koordinat|link|url|maps|position|geo)/i,addr:/(adres|address|addr|sokak|street)/i,note:/(not|note|notes|açıklama|aciklama|description|desc|comment|yorum|memo|info)/i,color:/(renk|color|colour|etiket|tag|label|kategori|category|group|grup|style|stil|icon)/i};
function flatObj(o,pre,out){out=out||{};Object.keys(o||{}).forEach(function(k){var v=o[k],key=pre?pre+"."+k:k;if(v&&typeof v==="object"&&!Array.isArray(v))flatObj(v,key,out);else if(Array.isArray(v)){if(v.length===2&&typeof v[0]==="number"&&typeof v[1]==="number")out[key]=v.join(",");else if(v.every(function(x){return typeof x!=="object"}))out[key]=v.join(", ")}else out[key]=v});return out}
function allArrays(x){var out=[];(function walk(v,d,path){if(d>7||!v||typeof v!=="object")return;if(Array.isArray(v)){var objs=v.filter(function(e){return e&&typeof e==="object"&&!Array.isArray(e)});if(objs.length)out.push({label:path||"liste",rows:objs});v.forEach(function(e,i){if(i<3)walk(e,d+1,path)})}else Object.keys(v).forEach(function(k){walk(v[k],d+1,path?path+"."+k:k)})})(x,0,"");return out}
function rtScore(rows){var fl=rows.slice(0,30).map(function(r){return flatObj(r)}),cols=[];fl.forEach(function(r){Object.keys(r).forEach(function(k){if(cols.indexOf(k)<0)cols.push(k)})});var m=rtGuess(cols),sc=0;if(m.name)sc+=3;if((m.lat&&m.lng)||m.coord)sc+=3;else if(fl.some(function(r){return Object.keys(r).some(function(k){return rtCoordFrom(r[k])})}))sc+=2;if(m.phone)sc+=1;if(m.note)sc+=1;if(m.color)sc+=1;return sc+Math.min(2,Math.log10(rows.length+1))}
function bestArray(x){var best=null;(function walk(v,d){if(d>6||!v||typeof v!=="object")return;if(Array.isArray(v)){var objs=v.filter(function(e){return e&&typeof e==="object"&&!Array.isArray(e)});if(objs.length&&(!best||objs.length>best.length))best=objs;v.forEach(function(e){walk(e,d+1)})}else Object.keys(v).forEach(function(k){walk(v[k],d+1)})})(x,0);return best||[]}
function parseCSV(t){t=t.replace(/^\ufeff/,"");var first=t.split(/\r?\n/)[0]||"",cnt=function(c){return first.split(c).length};var del=[";",",","\t"].sort(function(a,b){return cnt(b)-cnt(a)})[0];
 var rows=[],row=[],f="",q=false;for(var i=0;i<t.length;i++){var ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=ch}else if(ch==='"')q=true;else if(ch===del){row.push(f);f=""}else if(ch==="\n"||ch==="\r"){if(ch==="\r"&&t[i+1]==="\n")i++;row.push(f);f="";if(row.some(function(x){return x.trim()}))rows.push(row);row=[]}else f+=ch}
 row.push(f);if(row.some(function(x){return x.trim()}))rows.push(row);if(rows.length<2)return [];var h=rows[0].map(function(x,k){return x.trim()||("Sütun "+(k+1))});return rows.slice(1).map(function(r){var o={};h.forEach(function(k,j){o[k]=(r[j]||"").trim()});return o})}
function parseGeoXML(t){var d=new DOMParser().parseFromString(t,"text/xml"),out=[];
 Array.prototype.forEach.call(d.getElementsByTagName("Placemark"),function(pm){var o={},g=function(n){var e=pm.getElementsByTagName(n)[0];return e?e.textContent.trim():""};o.name=g("name");o.description=g("description").replace(/<[^>]*>/g," ").trim();var c=g("coordinates").split(/[\s]+/)[0].split(",");if(c.length>=2){o.lat=c[1];o.lng=c[0]}o.style=g("styleUrl").replace("#","");Array.prototype.forEach.call(pm.getElementsByTagName("Data"),function(dd){o[dd.getAttribute("name")]=(dd.getElementsByTagName("value")[0]||{}).textContent||""});out.push(o)});
 Array.prototype.forEach.call(d.getElementsByTagName("wpt"),function(w){var g=function(n){var e=w.getElementsByTagName(n)[0];return e?e.textContent.trim():""};out.push({name:g("name"),description:g("desc")||g("cmt"),lat:w.getAttribute("lat"),lng:w.getAttribute("lon"),type:g("type")||g("sym")})});return out}
function rtNum(v){var n=parseFloat(String(v==null?"":v).replace(",","."));return isFinite(n)?n:null}
function rtCoordFrom(v){v=String(v==null?"":v);var m=v.match(/(-?\d{1,2}[.,]\d{3,})\s*[,;\s]\s*(-?\d{1,3}[.,]\d{3,})/)||v.match(/[?&]q=(-?\d{1,2}\.\d+)%2C(-?\d{1,3}\.\d+)/i)||v.match(/@(-?\d{1,2}\.\d+),(-?\d{1,3}\.\d+)/);if(!m)return null;var a=rtNum(m[1]),b=rtNum(m[2]);if(a==null||b==null)return null;if(Math.abs(a)>Math.abs(b)&&a>35&&b<50&&b>35){var x=a;a=b;b=x}if(a>34&&a<43&&b>25&&b<46)return{lat:a,lng:b};if(b>34&&b<43&&a>25&&a<46)return{lat:b,lng:a};return{lat:a,lng:b}}
function rtColorKey(v){if(v==null||v==="")return "";if(typeof v==="number"||/^-?\d{4,}$/.test(String(v).trim())){var n=Number(v)>>>0;return "#"+("000000"+(n&0xffffff).toString(16)).slice(-6)}var t=String(v).trim();if(/^#?[0-9a-f]{6}([0-9a-f]{2})?$/i.test(t)){t=t.replace("#","");if(t.length===8)t=t.slice(2);return "#"+t.toLowerCase()}return t.toLocaleLowerCase("tr")}
var RT_NAMED={kırmızı:"#d93025",kirmizi:"#d93025",red:"#d93025",mavi:"#1a73e8",blue:"#1a73e8",yeşil:"#1e8e3e",yesil:"#1e8e3e",green:"#1e8e3e",sarı:"#f9ab00",sari:"#f9ab00",yellow:"#f9ab00",turuncu:"#fa7b17",orange:"#fa7b17",mor:"#9334e6",purple:"#9334e6",pembe:"#e52592",pink:"#e52592",siyah:"#202124",black:"#202124",gri:"#80868b",gray:"#80868b",grey:"#80868b",kahverengi:"#795548",brown:"#795548",lacivert:"#1a237e",navy:"#1a237e",turkuaz:"#12b5cb",cyan:"#12b5cb",beyaz:"#ffffff",white:"#ffffff"};
var GRPORD=[1,2,3,4,5,6,0];
function custSubDay(c){var sb=S.subs.filter(function(x){return x.cid===c.id&&x.active})[0];if(sb)return sb.day;if(c.routinSub)return c.subDay!=null?+c.subDay:-1;return null}
/* Aboneleri güne göre ayıran düğmeler. cur: "" = bütün günler, "-1" = günü belirsiz */
function dayChips(act,cur,days){var n={},t=0;days.forEach(function(d){d=d==null||d<0?-1:d;n[d]=(n[d]||0)+1;t++});var b=function(k,l,c){return '<button class="btn small'+(String(cur)===String(k)?'':' ghost')+'" data-act="'+act+'" data-id="'+k+'" aria-pressed="'+(String(cur)===String(k))+'">'+l+' <b>'+c+'</b></button>'};
 return '<div class="row daychips" style="gap:6px">'+b("","Bütün günler",t)+GRPORD.filter(function(d){return n[d]}).map(function(d){return b(d,GUN[d],n[d])}).join("")+(n[-1]?b(-1,"Günü belirsiz",n[-1]):"")+'</div>'}
function dayPick(v,days){v=v==null?"":String(v);return v===""||days.some(function(d){return String(d==null||d<0?-1:d)===v})?v:""}
function headH(){var hb=0;[].forEach.call(document.body.children,function(e){var cs=getComputedStyle(e);if((cs.position==="sticky"||cs.position==="fixed")&&e.getClientRects().length){var r=e.getBoundingClientRect();if(r.top<=1&&r.height<innerHeight*.4&&r.width>innerWidth*.6)hb=Math.max(hb,r.height)}});return hb}
function groupRows(items,info,rowFn,span){var G={},N=[],U=[];items.forEach(function(it){var f=info(it);if(f.day==null)N.push([it,f]);else if(f.day<0)U.push([it,f]);else(G[f.day]=G[f.day]||[]).push([it,f])});
 var cmp=function(a,b){var x=a[1].age,y=b[1].age;if(x==null&&y==null)return 0;if(x==null)return 1;if(y==null)return -1;return x-y};
 var head=function(label,arr,note){var cc={},best="",bn=0;arr.forEach(function(a){var k=a[1].color;if(k){cc[k]=(cc[k]||0)+1;if(cc[k]>bn){bn=cc[k];best=k}}});return '<tr class="grp"><td colspan="'+span+'" style="background:var(--sunk);padding:10px 12px"><b>'+(best?rtSwatch(best)+' ':'')+esc(label)+' · '+arr.length+' kişi</b>'+(note?' <span class="note">'+note+'</span>':'')+'</td></tr>'};
 var h='';GRPORD.forEach(function(d){var a=G[d];if(!a)return;a.sort(cmp);h+=head(GUN[d]+" aboneleri",a,"")+a.map(function(x){return rowFn(x[0])}).join("")});
 if(U.length){U.sort(cmp);h+=head("Günü belirsiz aboneler",U,"")+U.map(function(x){return rowFn(x[0])}).join("")}
 if(N.length){N.sort(cmp);h+=head("Abone olmayanlar",N,"son siparişi en yakın olandan en eskiye")+N.map(function(x){return rowFn(x[0])}).join("")}
 return h}
function rtSwatch(k){var c=/^#/.test(k)?k:RT_NAMED[k];return c?'<i class="rtsw" style="background:'+c+'"></i>':'<i class="rtsw rtsw-x"></i>'}
function rtNorm(t){return String(t).toLocaleLowerCase("tr").replace(/ı/g,"i").replace(/ş/g,"s").replace(/ğ/g,"g").replace(/ü/g,"u").replace(/ö/g,"o").replace(/ç/g,"c").replace(/[_\-]+/g," ").trim()}
function rtGuess(cols){var m={};Object.keys(RT_RX).forEach(function(f){var c=cols.filter(function(k){var base=rtNorm(k.split(".").pop());return RT_RX[f].test(base)||RT_RX[f].test(rtNorm(k))});m[f]=c[0]||""});
 if(m.name&&m.name===m.surname)m.surname="";if(m.coord&&(m.coord===m.lat||m.coord===m.lng))m.coord="";if(m.note&&m.note===m.addr)m.note="";return m}
function rtLoad(rows,fname,isRt){rows=(rows||[]).map(function(r){return flatObj(r)}).filter(function(r){return Object.keys(r).some(function(k){return String(r[k]).trim()})});if(!rows.length){toast("Dosyada kişi listesi bulunamadı. Dosyayı bana gönderirseniz okuyabilirim.");return}
 var cols=[];rows.forEach(function(r){Object.keys(r).forEach(function(k){if(k.charAt(0)!=="_"&&cols.indexOf(k)<0)cols.push(k)})});rtImp={file:fname,rows:rows,cols:cols,map:rtGuess(cols),colors:{},zones:{},mz:{},upd:true,routin:!!isRt,maxAge:0};
 S.mahNames=S.mahNames||{};rows.forEach(function(r){var mn=r["Mahalle"]||"";if(mn&&!S.mahNames[mahKey(mn)])S.mahNames[mahKey(mn)]=mn});save();
 if(isRt){rtImp.map.color="Renk";var byc={};rows.forEach(function(r){var k=rtColorKey(r["Renk"]);if(!k)return;var b=byc[k]=byc[k]||{n:0,d:{}};b.n++;if(r._gday>=0)b.d[r._gday]=(b.d[r._gday]||0)+1});
  Object.keys(byc).forEach(function(k){var b=byc[k],tot=0,best=-1,bn=0;Object.keys(b.d).forEach(function(d){tot+=b.d[d];if(b.d[d]>bn){bn=b.d[d];best=+d}});if(best>=0&&bn>=3&&bn/tot>=.8&&bn/b.n>=.5)rtImp.colors[k]="abone:"+best})}var y=window.scrollY;render();window.scrollTo(0,y);toast(rows.length+" kayıt bulundu. Eşleşmeleri kontrol edin.")}
function rtScript(src,ok,fail){if(rtScript[src]){ok();return}var sc=document.createElement("script");sc.src=src;sc.onload=function(){rtScript[src]=1;ok()};sc.onerror=fail;document.head.appendChild(sc)}
function rtFinish(sets,fname){sets=(sets||[]).filter(function(x){return x.rows&&x.rows.length});if(!sets.length){toast("Dosyada kişi listesi bulunamadı. Dosyayı bana gönderirseniz okuyabilirim.");return}
 sets.forEach(function(x){x.score=rtScore(x.rows)});sets.sort(function(a,b){return b.score-a.score});rtLoad(sets[0].rows,fname,sets[0].routin);if(rtImp){rtImp.sets=sets;rtImp.setIdx=0;var y=window.scrollY;render();window.scrollTo(0,y)}}
function rtFromText(t,fname,cb){t=String(t||"").replace(/^﻿/,"");
 if(/^\s*[\[{]/.test(t)){try{return cb(allArrays(JSON.parse(t)))}catch(e){}}
 if(/<kml|<gpx|<Placemark/i.test(t))return cb([{label:"harita noktaları",rows:parseGeoXML(t)}]);
 var b=t.replace(/\s+/g,"");if(b.length>40&&/^[A-Za-z0-9+/=]+$/.test(b)){try{var bin=atob(b),u=new Uint8Array(bin.length);for(var k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);return rtFromBytes(u.buffer,fname,cb)}catch(e){}}
 cb([{label:"tablo",rows:parseCSV(t)}])}
var RT_DAYS={pazartesi:1,sali:2,carsamba:3,persembe:4,cumartesi:6,cuma:5,pazar:0};
function rtPoly(s){var pts=[],i=0,la=0,lo=0;try{while(i<s.length){for(var k=0;k<2;k++){var r=0,sh=0,b;do{b=s.charCodeAt(i++)-63;r|=(b&31)<<sh;sh+=5}while(b>=32);var v=(r&1)?~(r>>1):(r>>1);if(k===0)la+=v;else lo+=v}pts.push([la/1e5,lo/1e5])}}catch(e){return []}return pts}
function rtHv(a,b){var R=6371000,r=Math.PI/180,dp=(b[0]-a[0])*r,dl=(b[1]-a[1])*r,h=Math.sin(dp/2)*Math.sin(dp/2)+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dl/2)*Math.sin(dl/2);return 2*R*Math.asin(Math.sqrt(h))}
function rtMed(a){a=a.slice().sort(function(x,y){return x-y});var n=a.length;return n?(n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2):null}
function rtPosFromRoutes(routes,rs){var by={},est={},ex={};rs.forEach(function(x){(by[x.routeId]=by[x.routeId]||[]).push(x)});
 Object.keys(routes).forEach(function(id){var r=routes[id],sh=r&&r.shape;if(!sh||!by[id])return;var pts=rtPoly(sh);if(pts.length<2||!(pts[0][0]>35&&pts[0][0]<43&&pts[0][1]>25&&pts[0][1]<46))return;
  var cum=[0];for(var k=0;k<pts.length-1;k++)cum.push(cum[k]+rtHv(pts[k],pts[k+1]));
  var st=by[id].slice().sort(function(a,b){return a.sequenceNumber-b.sequenceNumber}),td=st.map(function(x){return +x.toDistance||0});
  for(var q=0;q<td.length-1;q++)if(td[q]>td[q+1])return;
  if(!r.distance||Math.abs(td[td.length-1]-r.distance)>60)return;var sc=cum[cum.length-1]/r.distance;
  if(r.endLocation==="~auto~"&&isFinite(r.endLat)&&isFinite(r.endLon)&&Math.abs(r.endLat)>1)(ex[st[st.length-1].stopId]=ex[st[st.length-1].stopId]||[]).push([+r.endLat,+r.endLon]);
  st.forEach(function(x,i){if(td[i]<=0)return;var t=td[i]*sc,lo=0,hi=cum.length-1;if(t>=cum[hi]){(est[x.stopId]=est[x.stopId]||[]).push(pts[hi]);return}
   while(hi-lo>1){var m=(lo+hi)>>1;if(cum[m]<=t)lo=m;else hi=m}var f=(t-cum[lo])/Math.max(cum[hi]-cum[lo],1e-9);(est[x.stopId]=est[x.stopId]||[]).push([pts[lo][0]+f*(pts[hi][0]-pts[lo][0]),pts[lo][1]+f*(pts[hi][1]-pts[lo][1])])})});
 var out={};Object.keys(ex).forEach(function(k){var a=ex[k];out[k]={lat:rtMed(a.map(function(p){return p[0]})),lng:rtMed(a.map(function(p){return p[1]})),src:"tam"}});
 Object.keys(est).forEach(function(k){if(out[k])return;var a=est[k];out[k]={lat:rtMed(a.map(function(p){return p[0]})),lng:rtMed(a.map(function(p){return p[1]})),src:"yol",n:a.length}});return out}
function rtParseRoutin(u){var dv=new DataView(u.buffer,u.byteOffset,u.byteLength),i=0,td=new TextDecoder("utf-8"),sec="",stops=[],routes={},rs=[];
 while(i+4<=u.length){var n=dv.getUint32(i);i+=4;if(n>u.length-i)return null;var t=td.decode(u.subarray(i,i+n));i+=n;
  if(t.charAt(0)!=="{"){sec=t;continue}var o;try{o=JSON.parse(t)}catch(e){continue}
  if(sec==="STOPS_START")stops.push(o);else if(sec==="ROUTES_START")routes[o.rid]=o;else if(sec==="ROUTESTOPS_START")rs.push(o)}
 if(!stops.length)return null;var last={},cnt={},now=Date.now();
 var PP={};try{PP=rtPosFromRoutes(routes,rs)}catch(e){}
 rs.forEach(function(x){var r=routes[x.routeId];if(!r||!r.routeDate)return;last[x.stopId]=Math.max(last[x.stopId]||0,r.routeDate);cnt[x.stopId]=(cnt[x.stopId]||0)+1});
 return stops.map(function(s){var g=String(s.groupName||"").trim(),gm=rtNorm(g).match(/(pazartesi|sali|carsamba|persembe|cumartesi|cuma|pazar)\s*abone/),a=String(s.address||""),mm=a.match(/([^,]+?)\s+Mahallesi/i),parts=a.split(",").map(function(x){return x.trim()});
  var isN=function(v){return typeof v==="number"||/^\s*-?\d{1,3}\.\d+\s*$/.test(String(v==null?"":v))},la=isN(s.lat)?rtNum(s.lat):null,lo=isN(s.lon)?rtNum(s.lon):null,row={"İsim":s.stopName||"","Telefon":s.phoneNumber||s.phoneSecondaryNumber||"","Adres":a,"Not":s.stopNote||"","Renk":s.stopColor||"","Grup":g,"Mahalle":mm?mm[1].trim():"","İlçe":parts.length>3?parts[parts.length-4]:""};
  if(la!=null&&lo!=null&&Math.abs(la)<=90&&Math.abs(lo)<=180){row["Enlem"]=la;row["Boylam"]=lo}
  else if(PP[s.sid]&&PP[s.sid].lat!=null){row["Enlem"]=+PP[s.sid].lat.toFixed(7);row["Boylam"]=+PP[s.sid].lng.toFixed(7);row._psrc=PP[s.sid].src}
  row._day=-1;row._gday=gm?RT_DAYS[gm[1]]:-1;row._age=last[s.sid]?Math.max(0,Math.floor((now-last[s.sid])/864e5)):null;row._n=cnt[s.sid]||0;return row})}
function rtFromBytes(buf,fname,cb){var u=new Uint8Array(buf),hd=String.fromCharCode.apply(null,u.slice(0,16));
 if(u.length>8&&u[0]===0&&u.indexOf(0x53)>0){var probe=new TextDecoder("utf-8").decode(u.subarray(0,Math.min(u.length,4000)));if(probe.indexOf("STOPS_START")>=0){var rr=rtParseRoutin(u);if(rr){var ccount=rr.length;cb([{label:"Routin kayıtlı duraklar",rows:rr,routin:true}]);return}}}
 if(u[0]===0x50&&u[1]===0x4b){rtScript("https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js",function(){JSZip.loadAsync(buf).then(function(z){var names=Object.keys(z.files).filter(function(n){return !z.files[n].dir}),all=[],left=names.length;if(!left)return cb([]);
   names.forEach(function(n){var low=n.toLowerCase();if(/\.(xlsx|xls)$/.test(low)){left--;if(!left)cb(all);return}z.files[n].async("arraybuffer").then(function(ab){rtFromBytes(ab,n,function(sets){sets.forEach(function(x){x.label=n+" › "+x.label});all=all.concat(sets);left--;if(!left)cb(all)})},function(){left--;if(!left)cb(all)})})},function(){toast("Sıkıştırılmış dosya açılamadı.")})},function(){toast("Dosya açıcı yüklenemedi.")});return}
 if(u[0]===0x1f&&u[1]===0x8b&&window.DecompressionStream){new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer().then(function(ab){rtFromBytes(ab,fname,cb)},function(){toast("Sıkıştırılmış dosya açılamadı.")});return}
 if(hd.indexOf("SQLite format 3")===0){var base="https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.2/";rtScript(base+"sql-wasm.js",function(){initSqlJs({locateFile:function(f){return base+f}}).then(function(SQL){var db=new SQL.Database(u),sets=[];
   db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE 'android_%'").forEach(function(r){r.values.forEach(function(v){try{var res=db.exec('SELECT * FROM "'+String(v[0]).replace(/"/g,'""')+'" LIMIT 5000')[0];if(res)sets.push({label:"tablo: "+v[0],rows:res.values.map(function(row){var o={};res.columns.forEach(function(c,i){var x=row[i];if(x instanceof Uint8Array)return;if(typeof x==="string"&&/^\s*[\[{]/.test(x)){try{var j=JSON.parse(x);if(j&&typeof j==="object"&&!Array.isArray(j)){Object.assign(o,flatObj(j,c));return}}catch(e){}}o[c]=x});return o})})}catch(e){}})});cb(sets)},function(){toast("Veritabanı okuyucu açılamadı.")})},function(){toast("Veritabanı okuyucu yüklenemedi.")});return}
 var t;try{t=new TextDecoder("utf-8",{fatal:false}).decode(u)}catch(e){t=""}rtFromText(t,fname,cb)}
function rtReadFile(f){var nm=f.name.toLowerCase(),rd=new FileReader();
 if(/\.xlsx?$/.test(nm)){var go=function(){rd.onload=function(){try{var wb=XLSX.read(new Uint8Array(rd.result),{type:"array"}),sets=wb.SheetNames.map(function(sn){return{label:"sayfa: "+sn,rows:XLSX.utils.sheet_to_json(wb.Sheets[sn],{defval:""})}});rtFinish(sets,f.name)}catch(e){toast("Excel dosyası okunamadı.")}};rd.readAsArrayBuffer(f)};
  rtScript("https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js",go,function(){toast("Excel okuyucu yüklenemedi. Dosyayı CSV olarak kaydedip deneyin.")});return}
 rd.onload=function(){try{rtFromBytes(rd.result,f.name,function(sets){rtFinish(sets,f.name)})}catch(e){toast("Dosya okunamadı: "+e.message)}};rd.readAsArrayBuffer(f)}
var RT_DIST={serdivan:"Serdivan",arifiye:"Arifiye",erenler:"Erenler",sogutlu:"Söğütlü"};
function rtZoneGuess(r,addr){var mh=rtNorm(r["Mahalle"]||""),a=rtNorm(addr||""),hit="";var mz0=mahZoneOf(r["Mahalle"]||mahOf(addr));if(mz0&&rtImp.mz[r["Mahalle"]||"?"]==null)return mz0;
 if(rtImp.mz[r["Mahalle"]||"?"]!=null)return rtImp.mz[r["Mahalle"]||"?"];
 S.zones.forEach(function(z){if(hit)return;var w=rtNorm(z.name).replace(/\(.*?\)/g," ").split(/\s+/).filter(function(x){return x.length>3&&x!=="merkez"});var alt=(z.name.match(/\((.*?)\)/)||[])[1];if(alt)w.push(rtNorm(alt));if(w.some(function(x){return mh.indexOf(x)>=0}))hit=z.name});
 if(!hit)S.zones.forEach(function(z){if(hit)return;var w=rtNorm(z.name).replace(/\(.*?\)/g," ").split(/\s+/).filter(function(x){return x.length>3&&x!=="merkez"});if(w.some(function(x){return a.indexOf(x)>=0}))hit=z.name});
 if(!hit){var il=rtNorm(r["İlçe"]||"");Object.keys(RT_DIST).some(function(k){if(il.indexOf(k)>=0||a.indexOf(k)>=0){var z=S.zones.filter(function(z){return rtNorm(z.name).indexOf(k)>=0})[0];if(z)hit=z.name;return !!z}})}
 return hit}
function rtRows(){if(!rtImp)return [];var M=rtImp.map,g=function(r,f){return M[f]?String(r[M[f]]==null?"":r[M[f]]).trim():""};
 return rtImp.rows.map(function(r,i){var name=(g(r,"name")+(g(r,"surname")?" "+g(r,"surname"):"")).replace(/\s+/g," ").trim(),ph=phDigits(g(r,"phone")),pos=null,la=rtNum(g(r,"lat")),lo=rtNum(g(r,"lng"));
  if(la!=null&&lo!=null)pos={lat:la,lng:lo};if(!pos&&M.coord)pos=rtCoordFrom(g(r,"coord"));if(!pos)Object.keys(r).some(function(k){var c=rtCoordFrom(r[k]);if(c&&/maps|q=|@|,/.test(String(r[k])))pos=c;return !!pos});
  if(rtImp.skipPos&&pos&&r._psrc)pos=null;var addr=g(r,"addr"),zone=rtImp.zones[i]||(pos?nearestZone(pos):rtZoneGuess(r,addr));
  var ex=S.customers.filter(function(c){return (ph.length===10&&phDigits(c.phone)===ph)||(name&&c.name.toLocaleLowerCase("tr")===name.toLocaleLowerCase("tr"))})[0];
  var ck=rtColorKey(M.color?r[M.color]:""),cv=ck?(rtImp.colors[ck]||""):"",day=r._day>=0?r._day:(cv.indexOf("abone:")===0?+cv.slice(6):(r._gday>=0&&rtImp.colors[ck]==null?r._gday:-1)),sub=day>=0||cv==="abone"||cv.indexOf("abone:")===0;
  var old=!!(rtImp.maxAge&&(r._age==null||r._age>rtImp.maxAge)&&!sub);
  return{i:i,name:name,phone:ph.length===10?"0"+fmtPhone(ph):g(r,"phone"),pos:pos,addr:addr,note:g(r,"note"),color:ck,sub:sub,day:day,zone:zone,ex:ex,age:r._age,mah:r["Mahalle"]||"",old:old,psrc:r._psrc||""}})}
function rtImport(){var R=rtRows(),n=0,u=0,sk=0,sub=0;S.mahZone=S.mahZone||{};R.forEach(function(r){if(r.old)return;if(!r.name||!r.zone){sk++;return}if(r.mah&&!S.mahZone[mahKey(r.mah)])S.mahZone[mahKey(r.mah)]=r.zone;
  if(r.ex){if(!rtImp.upd){sk++;return}var c=r.ex;if(r.pos&&(!c.lat||c.noPos||rtImp.posUpd)){c.lat=r.pos.lat;c.lng=r.pos.lng;c.noPos=false;if(r.psrc){c.geoApprox=r.psrc==='yol'?'yol':null;c.posManual=true;c.geoSrc='routin-'+r.psrc}}if(r.note&&(c.note||"").indexOf(r.note)<0)c.note=(c.note?c.note+" · ":"")+r.note;if(!c.phone&&r.phone)c.phone=r.phone;if(r.age!=null&&(c.lastDaysAgo==null||r.age<c.lastDaysAgo))c.lastDaysAgo=r.age;if(r.color||r.sub){c.routinColor=r.color;c.routinSub=r.sub;if(r.day>=0)c.subDay=r.day}if(r.addr&&!c.street)c.street=r.addr;u++}
  else{S.customers.push({id:"c"+uid(),name:r.name,phone:r.phone,zone:r.zone||(S.zones[0]||{}).name,street:r.addr,mahalle:r.mah||mahOf(r.addr),bina:"",daire:"",note:r.note,lat:r.pos?r.pos.lat:(zoneBy(r.zone)||S.zones[0]||{}).lat,lng:r.pos?r.pos.lng:(zoneBy(r.zone)||S.zones[0]||{}).lng,noPos:!r.pos,geoApprox:r.psrc==='yol'?'yol':null,posManual:!!r.psrc,geoSrc:r.psrc?'routin-'+r.psrc:'',member:false,lastDaysAgo:r.age!=null?r.age:9999,routin:true,routinColor:r.color,routinSub:r.sub,subDay:r.day>=0?r.day:null});n++}
  if(r.sub)sub++});var autoN=routinAutoSubs();rtImp=null;var y=window.scrollY;render();window.scrollTo(0,y);toast(n+" kişi eklendi"+(u?", "+u+" kişi güncellendi":"")+(sk?", "+sk+" satır atlandı":"")+"."+(sub?" "+sub+" abone"+(autoN?", "+autoN+" kişi abone olarak kaydedildi":"")+"; Abonelikler sekmesinde her birinin ürünlerini girin.":""))}
function posFromText(t){t=String(t||"").trim();if(!t)return null;var m=t.match(/(?:[?&]|^)(?:ll|pt|whatshere(?:%5B|\[)point(?:%5D|\]))=(-?\d+\.\d+)(?:%2C|,)(-?\d+\.\d+)/i);if(m)return{lat:+m[2],lng:+m[1]};
 m=t.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);if(m)return{lat:+m[1],lng:+m[2]};
 var c=rtCoordFrom(t);if(c)return c;if(/goo\.gl|maps\.app|\/maps\/-\/|yandex\.[a-z.]+\/-\//i.test(t))return "short";return null}
function addrSearch(addr){var q=encodeURIComponent(addr);return navApp()==="google"?"https://www.google.com/maps/search/?api=1&query="+q:navApp()==="apple"?"https://maps.apple.com/?q="+q:"https://yandex.com.tr/maps/?text="+q}
function setCustPos(c,pos,manual){c.lat=pos.lat;c.lng=pos.lng;c.noPos=false;c.geoApprox=null;if(manual){c.posManual=true;c.geoLv="elle";c.geoSrc=""}S.orders.forEach(function(o){if(o.cid===c.id&&o.status==="bekliyor"){o.lat=pos.lat;o.lng=pos.lng}})}
function geoBar(n){var auto=S.customers.filter(function(c){return c.street&&!c.posManual}).length;return '<div class="geobar"><div><b>Adreslerden otomatik bul</b><span class="note">Sokak ve kapı numarası haritada aranır; sistem bulduğu sokağın adını kontrol eder, benzemiyorsa kabul etmez. Kapı numarası haritada kayıtlıysa tam kapıya, değilse sokağa, sokak da yoksa mahallenin ortasına (yaklaşık) konur.</span></div><span id="geo-prog" class="note">'+(GEO.run?'Aranıyor…':'')+'</span>'+(GEO.run?'<button class="btn small" data-act="geo-run">Durdur</button>':'<div class="row" style="gap:6px">'+(S.customers.some(function(c){return c.posPrev})?'<button class="btn ghost small" data-act="geo-undo">↩ Son yenilemeyi geri al</button>':'')+(n?'<button class="btn small" data-act="geo-run">▶ '+n+' kişiyi bul</button>':'')+(auto?'<button class="btn ghost small" data-act="geo-run" data-id="tekrar">↻ Otomatik bulunanların hepsini yeniden kontrol et ('+auto+')</button>':'')+'</div>')+'</div>'}
var LIVE_T=0;
function liveRender(t){var key=t.dataset.draft,pos=t.selectionStart;clearTimeout(LIVE_T);LIVE_T=setTimeout(function(){keepSubView(function(){render()});var back=function(){var q=document.querySelector('[data-draft="'+key+'"]');if(q&&document.activeElement!==q&&(!document.activeElement||document.activeElement===document.body)){try{q.focus({preventScroll:true});q.setSelectionRange(pos,pos)}catch(e){}}};back();setTimeout(back,60);setTimeout(back,250)},120)}
function keepSubView(fn){var y=window.scrollY,tw=document.querySelector(".subtw"),st=tw?tw.scrollTop:0,sl=tw?tw.scrollLeft:0,ae=document.activeElement,ak=ae&&ae.dataset&&ae.dataset.admsubq?[ae.dataset.admsubq,ae.dataset.p]:null,dk=ae&&ae.dataset&&ae.dataset.draft&&/^(subq|csearch|cmpq)$/.test(ae.dataset.draft)?[ae.dataset.draft,ae.selectionStart]:null;fn();window.scrollTo(0,y);var t2=document.querySelector(".subtw");if(t2){t2.scrollTop=st;t2.scrollLeft=sl}
 if(dk){var q2=document.querySelector('[data-draft="'+dk[0]+'"]');if(q2){try{q2.focus({preventScroll:true});q2.setSelectionRange(dk[1],dk[1])}catch(e){}}}
 if(ak){var q=document.querySelector('[data-admsubq="'+ak[0]+'"][data-p="'+ak[1]+'"]');if(q){try{q.focus({preventScroll:true})}catch(e){q.focus()}if(q.select)q.select()}}}
function zoneDaysText(zn){var z=zoneBy(zn);return z&&z.days&&z.days.length?sortDays(z.days).map(function(d){return GUN[d]}).join(", "):"belirlenmemiş"}
function ceZoneRefresh(){var zs=document.getElementById("ce-zone");if(!zs)return;var zn=zs.value,z=zoneBy(zn),ds=z?sortDays(z.days):[],info=document.getElementById("ce-zdays");
 if(info)info.innerHTML="· Günler: <b>"+esc(zoneDaysText(zn))+"</b>";
 var sel=document.getElementById("ce-sday");if(!sel)return;var cur=sel.value===""?null:+sel.value,pick=ds.indexOf(cur)>=0?cur:(ds.length?ds[0]:null);sel.innerHTML=ds.length?ds.map(function(d){return '<option value="'+d+'"'+(d===pick?' selected':'')+'>Her '+GUN[d]+'</option>'}).join(""):'<option value="">Teslimat günü yok</option>';var m=document.getElementById("ce-dnote");if(m)m.textContent=(cur!==pick&&pick!==null)?"Bölge değişti: gün her "+GUN[pick]+" olarak ayarlandı (kaydedince geçerli olur).":""}
/* Kişi kartındaki abonelik bölümü: Aboneler sayfasıyla aynı kaydı (S.subs) okur ve yazar */
function ceSubOf(c){return S.subs.filter(function(x){return x.cid===c.id})[0]||null}
function ceSubHTML(c){var L=S.subs.filter(function(x){return x.cid===c.id}),x=L[0],open=x||S.draft.ceSub===c.id;
 if(!open)return '<div class="rtinfo cesub" id="ce-subs"><div class="row" style="gap:8px"><b>Abonelik:</b> yok <button type="button" class="btn small" data-act="ce-subnew" data-id="'+c.id+'">Abone yap</button></div></div>';
 var it=x?x.items||{}:{},z=zoneBy(c.zone),day=x?x.day:(c.subDay!=null&&z&&z.days.indexOf(+c.subDay)>=0?+c.subDay:null),P=S.products.filter(function(p){return !p.hide||it[p.id]});
 return '<div class="rtinfo cesub" id="ce-subs"><div class="row" style="gap:18px"><span><b>'+(x?"Haftalık abonelik":"Yeni abonelik")+'</b>'+(x&&!x.active?' <span class="chip c-mute">Durduruldu</span>':'')+'</span><label class="cesday"><span>Teslimat günü</span><select class="inp" id="ce-sday">'+admDayOptions(c.zone,day)+'</select></label></div><span class="note" id="ce-dnote"></span>'+
  '<div class="cesp">'+P.map(function(p){return '<label title="'+esc(p.name+" "+p.size)+'"><span>'+esc(pShort(p))+'</span><input class="inp num" type="number" inputmode="numeric" min="0" max="99" id="ce-sq-'+p.id+'" value="'+(it[p.id]||0)+'"></label>'}).join("")+'</div>'+
  '<div class="row" style="gap:6px"><button type="button" class="btn small" data-act="ce-subsave">Aboneliği kaydet</button>'+(x?'<button type="button" class="btn ghost small" data-act="sub-toggle" data-id="'+x.id+'">'+(x.active?"Durdur":"Başlat")+'</button><button type="button" class="btn ghost small" data-act="sub-del" data-id="'+x.id+'">Abonelikten çıkar</button>':'<button type="button" class="btn ghost small" data-act="ce-subcancel">Vazgeç</button>')+'<span class="note" id="ce-stot">'+ceSubTot(it)+'</span><span id="ce-serr" class="err" role="alert" style="color:var(--bad)"></span></div>'+(L.length>1?'<span class="note">Bu kişinin '+L.length+' aboneliği var; diğerlerini Aboneler sayfasından düzenleyin.</span>':'')+'</div>'}
function ceSubTot(it){var t=orderTotal(S,it);return t?"Haftalık tutar: <b>"+tl(t)+"</b>":""}
function ceSubRead(){var it={};S.products.forEach(function(p){var e=document.getElementById("ce-sq-"+p.id);if(e){var q=Math.max(0,Math.min(99,Math.floor(+e.value||0)));if(q)it[p.id]=q}});return it}
/* must: "Aboneliği kaydet"e basıldı → ürün şart. Dönen: hata metni, "" (kaydedildi) ya da null (yapılacak iş yok) */
function ceSubCheck(c,must){var de=document.getElementById("ce-sday");if(!de)return null;var x=ceSubOf(c),it=ceSubRead(),n=Object.keys(it).length;if(!n){if(must||(x&&Object.keys(x.items||{}).some(function(k){return x.items[k]})))return "En az bir ürüne adet yazın. Aboneliği bitirmek için \"Abonelikten çıkar\"a basın.";if(!x)return null}if(de.value==="")return "Bu bölgenin teslimat günü tanımlı değil.";return ""}
function ceSubWrite(c){var x=ceSubOf(c),it=ceSubRead(),d=+document.getElementById("ce-sday").value;if(!x){x={id:"s"+uid(),cid:c.id,day:d,items:it,active:true,skip:[]};S.subs.push(x)}else{var hid={};S.products.forEach(function(p){if(x.items[p.id]&&!document.getElementById("ce-sq-"+p.id))hid[p.id]=x.items[p.id]});x.items=Object.assign(hid,it);x.day=d;delete S.subDraft[x.id];syncSubOrder(x)}S.draft.ceSub="";genSubs(S.demo.abs)}
function custEditBox(){var id=S.draft.cedit,c=id&&S.customers.filter(function(x){return x.id===id})[0];if(!c)return "";var pos=!(c.noPos||c.lat==null);
 var f=function(i,l,v,extra){return '<label class="f">'+l+'<input class="inp" id="ce-'+i+'" value="'+esc(v||"")+'"'+(extra||"")+'></label>'};
 return '<div class="box cmpf" data-cid="'+c.id+'" style="border:1.5px solid var(--brand)"><div class="row" style="justify-content:space-between"><h2>Kişiyi düzenle</h2><button class="btn ghost small" data-act="cust-edit-close">Kapat</button></div>'+
 '<div class="ce2"><div class="cecol">'+f("name","Ad soyad",c.name)+f("phone","Telefon",c.phone,' inputmode="tel" placeholder="0532 111 22 33"')+
 '<label class="f">Konum (enlem, boylam)<input class="inp" id="ce-pos" placeholder="40.123456, 30.123456" value="'+(pos?(+c.lat).toFixed(6)+", "+(+c.lng).toFixed(6):"")+'"></label>'+
 '<div class="cebt"><button class="btn ghost small" type="button" data-act="ce-rev">📍 Adresi bul</button><button class="btn ghost small" type="button" data-act="pin-open" data-id="'+c.id+'">🗺 '+(pos?"Haritada göster":"Haritada işaretle")+'</button></div><div id="ce-revmsg" class="note"></div>'+f("note","Not (dağıtıcı görür)",c.note)+'</div>'+
 '<div class="cecol"><label class="f"><span>Bölge <span class="note" id="ce-zdays">· Günler: <b>'+esc(zoneDaysText(c.zone))+'</b></span></span><select class="inp" id="ce-zone">'+S.zones.map(function(z){return '<option'+(z.name===c.zone?' selected':'')+'>'+esc(z.name)+'</option>'}).join("")+'</select></label>'+
 f("mahalle","Mahalle",c.mahalle)+f("street","Sokak / cadde",c.street)+f("blok","Site / blok adı",c.blok)+'<div class="cebt">'+f("bina","Bina no",c.bina)+f("daire","Daire no",c.daire)+'</div></div></div>'+
 ceSubHTML(c)+(SMS_ON?chkText(c):"")+
 '<div class="savebar"><button class="btn" data-act="cust-edit-save">Kaydet</button><button class="btn ghost" data-act="cust-edit-close">Kapat</button><button class="btn ghost" data-act="rm-cust" data-id="'+c.id+'">🗑 Kişiyi sil</button><span id="ce-err" class="err" role="alert" style="color:var(--bad)"></span></div></div>'}
function cmpBox(){var f=S.draft.cmpf||"todo",q=rtNorm(S.draft.cmpq||"");
 var L=S.customers.filter(function(c){return custSubDay(c)!=null||/^routin/.test(c.geoSrc||"")||c.cmpDiff!=null}),done=L.filter(function(c){return c.cmpDiff!=null}).length;
 var V=L.filter(function(c){return (f==="all"||c.cmpDiff==null)&&(!q||rtNorm(c.name).indexOf(q)>=0)}).sort(function(a,b){var x=custSubDay(a),y=custSubDay(b);x=x==null||x<0?9:(x+6)%7;y=y==null||y<0?9:(y+6)%7;return x-y||a.name.localeCompare(b.name,"tr")});
 return '<div class="box"><h2>🎯 Abone konumlarını Routin ile karşılaştır</h2><p class="sub">Routin\'de adres defterinden kişinin "Durak bilgisini düzenle" ekranındaki enlem ve boylamı kopyalayıp sağdaki kutuya yapıştırın (ikisi birlikte, "40.123456, 30.123456" gibi). Sekme (Tab) tuşuna basınca kaydedilir ve hesaplanan konumla arasındaki fark metre olarak yazılır. Sol taraftaki "Haritada aç" ile hesaplanan konuma bakabilirsiniz.</p>'+
 '<div class="row" style="gap:8px"><b>'+done+' / '+L.length+' kişi girildi</b><select class="inp" style="max-width:200px" data-draft="cmpf" data-rerender="admin"><option value="todo"'+(f==="todo"?' selected':'')+'>Girilmeyenler</option><option value="all"'+(f==="all"?' selected':'')+'>Hepsi</option></select><input class="inp" style="max-width:240px" placeholder="İsim ara" data-draft="cmpq" data-rerender="admin" value="'+esc(S.draft.cmpq)+'"></div>'+
 (V.length?'<div class="tw"><table class="t"><thead><tr><th>Ad</th><th>Gün</th><th>Hesaplanan konum</th><th>Routin\'deki konumu yapıştırın</th><th>Durum</th></tr></thead><tbody>'+V.map(function(c){var d=custSubDay(c),pv=c.cmpPrev||{lat:c.lat,lng:c.lng};return '<tr><td><b>'+esc(c.name)+'</b></td><td>'+(d!=null&&d>=0?GUNK[d]:'')+'</td><td class="num" style="white-space:nowrap">'+(c.lat!=null&&!c.noPos?(+pv.lat).toFixed(6)+', '+(+pv.lng).toFixed(6)+' <a href="https://www.google.com/maps?q='+pv.lat+','+pv.lng+'" target="_blank" rel="noopener">Haritada aç</a>':'<span class="note">konum yok</span>')+'</td><td><input class="inp" data-cmpcid="'+c.id+'" placeholder="40.123456, 30.123456"></td><td>'+(c.cmpDiff!=null?'<span class="chip c-ok">✓ girildi'+(c.cmpDiff>=1?' · '+c.cmpDiff+' m fark':' · aynı')+'</span>':(c.geoSrc==="routin-tam"?'<span class="chip c-info">tam konum</span>':c.geoSrc==="routin-yol"?'<span class="chip c-warn">hesaplandı</span>':''))+'</td></tr>'}).join("")+'</tbody></table></div>':'<p class="note" style="margin:10px 0 0">'+(L.length?'Bu görünümde kişi yok.':'Karşılaştırılacak abone yok.')+'</p>')+'</div>'}
function posBox(){var L=S.customers.filter(function(c){return needsPos(c)});if(!L.length)return '<div class="box posbox"><h2>📍 Konumlar</h2><p class="sub">✓ Herkesin konumu kayıtlı, burada yapmanız gereken bir şey yok. Tek bir kişinin konumunu değiştirmek için listede "Konumu gör"e basın.</p>'+(S.customers.some(function(c){return c.street&&!c.posManual})?geoBar(0):"")+'</div>';var nNo=L.filter(function(c){return c.noPos}).length;var q=rtNorm(S.draft.possearch||""),zf=S.draft.poszone||"";
 var F=L.filter(function(c){return (!zf||c.zone===zf)&&(!q||rtNorm(c.name+" "+(c.street||"")).indexOf(q)>=0)}),zs={};L.forEach(function(c){zs[c.zone]=(zs[c.zone]||0)+1});
 var h='<div class="box posbox"><div class="row" style="justify-content:space-between"><h2>📍 Konumu eksik olanlar <span class="chip c-warn">'+L.length+' kişi</span></h2></div>'+
  geoBar(L.length)+
  '<details class="poshelp"><summary>Konum nasıl eklenir? (bir kez okuyun)</summary><ol><li>Önce üstteki <b>"konumunu bul"</b> düğmesiyle adreslerden otomatik bulmayı çalıştırın.</li><li>Kalanlar için satırdaki <b>"📍 Haritada işaretle"</b>ye basın; açılan haritada evin üstüne dokunun ve <b>Kaydet</b> deyin.</li><li>İsterseniz Yandex/Google bağlantısı veya koordinat da yapıştırabilirsiniz.</li></ol><p class="note">Kişi size WhatsApp\'tan konum attıysa o bağlantıyı da yapıştırabilirsiniz. Kısa bağlantılar (goo.gl gibi) okunamaz; o durumda koordinatları kopyalayın. Ayrıca dağıtıcı kapıda "Konumu buraya kaydet"e basınca da kaydedilir.</p></details>'+
  '<div class="row" style="gap:10px"><label class="dsearch"><span aria-hidden="true">🔍</span><input class="inp" id="pos-search" type="search" placeholder="İsim veya adres ara" value="'+esc(S.draft.possearch||"")+'" autocomplete="off"></label><select class="inp" style="max-width:260px" data-draft="poszone" data-rerender="admin"><option value="">Tüm bölgeler</option>'+Object.keys(zs).sort().map(function(z){return '<option value="'+esc(z)+'"'+(z===zf?' selected':'')+'>'+esc(z)+' · '+zs[z]+'</option>'}).join("")+'</select></div>';
 if(!F.length)return h+'<p class="note" style="margin:0">Eşleşen kişi yok.</p></div>';
 h+='<div class="tw posprev"><table class="xl"><thead><tr><th>Ad soyad</th><th>Adres</th><th>Bölge</th><th>Harita</th><th>veya bağlantı / koordinat yapıştırın</th></tr></thead><tbody>'+F.slice(0,80).map(function(c){return '<tr><td><b style="white-space:nowrap">'+esc(c.name)+'</b>'+(c.routinSub?' <span class="chip c-ok">Abone</span>':'')+'</td><td><span class="note rtaddr">'+esc(c.street||"–")+'</span></td><td style="white-space:nowrap">'+esc(c.zone)+'</td><td style="white-space:nowrap"><button class="btn small" data-act="pin-open" data-id="'+c.id+'">📍 Haritada işaretle</button>'+(c.geoApprox==="mahalle"?' <span class="chip c-info">mahalle merkezi</span>':'')+'</td><td><input class="inp posin" data-poscid="'+c.id+'" placeholder="Yapıştırın: 40.78123, 30.40456" autocomplete="off"></td></tr>'}).join("")+'</tbody></table></div>'+(F.length>80?'<p class="note" style="margin:0">İlk 80 kişi gösteriliyor; bölge seçerek ya da arayarak diğerlerine ulaşın.</p>':'');
 return h+'</div>'}
var ZCOL=["#1e8e3e","#1a73e8","#e37400","#9334e6","#d93025","#12b5cb","#795548","#e52592","#5f6368","#f9ab00","#0b4d2a","#3949ab"];
function zColor(name){var i=S.zones.findIndex(function(z){return z.name===name});return i<0?"#9aa0a6":ZCOL[i%ZCOL.length]}
function mahOf(addr){var m=String(addr||"").match(/([^,]+?)\s+(?:Mahallesi|Mahalle|Mah\.?|Mh\.?)(?=\s*,|\s*$)/i);return m?m[1].trim():""}
function mahKey(m){return rtNorm(m).replace(/\s+/g," ")}
function mahZoneOf(m){S.mahZone=S.mahZone||{};return m?S.mahZone[mahKey(m)]||"":""}
/* Sakarya resmi ilçe ve mahalle listesi (kaynak: turkey-neighbourhoods, MIT) */
var SAK_RAW="Adapazarı:Abalı,Acıelmalık,Akıncılar,Alandüzü,Aşırlar,Bağlar,Bayraktar,Bileciler,Budaklar,Büyükhataplı,Cumhuriyet,Çağlayan,Çaltıcak,Çamyolu,Çelebiler,Çerçiler,Çökekler,Çukurahmediye,Dağdibi,Demirbey,Doğancılar,Elmalı,Evrenköy,Göktepe,Güllük,Güneşler Merkez,Güneşler Yeni,Hacılar,Hacıramazanlar,Harmantepe,Hızırtepe,Işıklar,İkizce Müslim,İkizce Osmaniye,İlyaslar,İstiklal,Karadavutlu,Karadere,Karakamış,Karaköy,Karaosman,Karapınar,Kasımlar,Kavaklıorman,Kayrancık,Kışla,Kömürlük,Köprübaşı,Kurtbeyler,Kurtuluş,Küçükhataplı,Mahmudiye,Maltepe,Mithatpaşa,Nasuhlar,Orta,Ozanlar,Örentepe,Papuççular,Poyrazlar,Rüstemler,Sakarya,Salmanlı,Semerciler,Solaklar,Süleymanbey,Şeker,Şirinevler,Taşkısığı,Taşlık,Tekeler,Tepekum,Tığcılar,Turnadere,Tuzla,Yağcılar,Yahyalar,Yenicami,Yenidoğan,Yenigün,Yeşilyurt,15 Temmuz Camili,Karaman,Korucuk;Akyazı:Akbalık,Alaağaç,Altındere Cumhuriyet,Altındere Gündoğan,Altındere Osmanağa,Ballıkaya,Batakköy,Bedil Kazancı,Bedilkadırbey,Bediltahirbey,Beldibi,Bıçkıdere,Boztepe,Buğdaylı,Cumhuriyet,Çakıroğlu,Çatalköprü,Çıldırlar,Dedeler,Dokurcun,Durmuşlar,Düzyazı,Erdoğdu,Eskibedil,Fatih,Gazi Süleyman Paşa,Gebeş,Gökçeler,Güvençler,Güzlek,Hanyatak,Harunusta,Hasanbey,Hastahane,Haydarlar,İnönü,Kabakulak,Karaçalılık,Kepekli,Kızılcıkorman,Konuralp,Kumköprü,Kuzuluk Ortamahalle,Kuzuluk Topçusırtı,Küçücek Cumhuriyet,Küçücek İstiklal,Madenler,Mansurlar,Merkezyeniköy,Osmanbey,Ömercikler,Pazarköy,Reşadiye,Salihiye,Seyfeler,Sukenarı,Şerefiye,Taşağıl,Taşburun,Taşyatak,Topağaç,Türkormanköy,Uzunçınar,Vakıf,Yağcılar,Yahyalı,Yeni,Yenidoğan,Yeniorman,Yongalık,Yörükyeri,Yunus Emre,Yuvalak;Arifiye:Adliye,Ahmediye,Arifbey,Aşağı Kirazca,Boğazköy,Cumhuriyet,Çaybaşı Fuadiye,Çınardibi,Fatih,Hacıköy,Hanlı Merkez,Hanlı Sakarya,Hanlıköy,Karaaptiler,Karaçomaklar,Kemaliye,Kışlaçay,Kirazca,Kumbaşı,Mollaköy,Neviye,Sakarya I.organize Sanayi Bölgesi,Semerciler,Türkçaybaşı,Yukarıkirazca;Erenler:Alancuma,Bağlar,Bekirpaşa,Büyükesence,Çaybaşıyeniköy,Çaykışla,Değirmendere,Dilmen,Ekinli,Emirler,Epçeller,Erenler,Hacıoğlu,Hasanbey,Horozlar,Hürriyet,Kamışlı,Kayalarmemduhiye,Kayalarreşitbey,Kozluk,Küçükesence,Küpçüler,Nakışlar,Pirahmetler,Sarıcalar,Şeyhköy,Şükriye,Tabakhane,Tepe,Tuapsalar,Yazılı,Yeni,Yeşiltepe;Ferizli:Abdürrezzak,Ağacık,Akçukur,Bakırlı,Ceylandere,Damlık,Değirmencik,Devlet,Doğancı,Ferizliosb,Gölkent,Hocaoğlu,İnönü,İstiklal,Karadiken,Kemalpaşa,Kusca,Nalköy,Osmanağa Çiftliği,Sarıahmetler,Seyifler,Sinanoğlu,Teberik,Tokat,Yeni;Geyve:Ahibaba,Akdoğan,Akıncı,Akkaya,Alıplar,Alifuatpaşa,Aydınlar,Bağcaz,Bağlarbaşı,Bayat,Belpınar,Bozören,Burhaniye,Camikebir,Ceceler,Çamlık,Çayköy,Çeltikler,Çengel,Çine,Çukurköy,Demirler,Dereköy,Doğancıl,Doğançay,Doğantepe,Düzakçaşehir,Epçeler,Esenköy,Eşme,Fındıksuyu,Gazi Süleyman Paşa,Güney,Günhoşlar,Hacılar,Hacıosmanlar,Halidiye,Hırka,Hisarlık,Ilıca,İhsaniye,İlimbey,İnciksuyu,Kamışlı,Karacaören,Karaçam,Kızılkaya,Koru,Kozan,Köprübaşı,Kulfallar,Maksudiye,Melekşeoruç,Melekşesolak,Nuruosmaniye,Orhaniye,Örencik,Poydular,Sabırlar,Safibey,Saraçlı,Sarıgazi,Sekiharman,Setçe,Suçatı,Sütalan,Şehren,Şerefiye,Taşoluk,Tepecikler,Umurbey,Yaylak,Yörükler;Hendek:Akarca,Akçayır,Akova,Akpınar,Aksu,Aktefek,Aşağıçalıca,Bakacak,Balıklıihsaniye,Başpınar,Bayraktepe,Beyköy,Beylice,Bıçkıatik,Büyükdere,Çağlayan,Çakallık,Çamlıca,Çayırbaşı,Çiftlik,Çobanyatak,Çukurhan,Dereboğazı,Dereköy,Dikmen,Esentepe,Eskibıçkı,Göksu,Güldibi,Gündoğan,Güney,Hacıkışla,Hacimbey,Halaç,Hamitli,Harmantepe,Hicriye,Hüseyinşeyh,İkbaliye,İkramiye,Kadifekale,Kahraman,Kalayık,Karadere,Karatoprak,Kargalı Hanbaba,Kargalı Hanbabaosb,Kargalıyeniköy,Kazımiye,Kemaliye,Kırktepe,Kızanlık,Kocaahmetler,Kocatöngel,Köprübaşı,Kurtköy,Kurtuluş,Lütfiyeköşk,Mahmutbey,Martinler,Muradiye,Nuriye,Paşaköy,Pınarlı,Puna Ortaköy,Rasimpaşa,Sarıdede,Sarıyer,Servetiye,Sivritepe,Sofular,Soğuksu,Sukenarı,Süleymaniye,Sümbüllü,Şeyhler,Turanlar,Tuzak,Türbe,Uzuncaorman,Uzunçarşı,Yağbasan,Yarıca,Yayalar,Yeni,Yeniköy,Yeniyayla,Yeşilköy,Yeşilvadi,Yeşilyurt,Yukarıçalıca,Yukarıhüseyinşeyh;Karapürçek:Ahmediye,Ahmetler,Cumhuriyet,Çeşmebaşı,Hocaköy,İnönü,Kanlıçay,Kızılbayır,Küçükkarapürçek,Mecidiye,Mesudiye,Meşepınarı,Yazılıgürgen,Yüksel;Karasu:Adatepe,Akkum,Ardıçbeli,Aziziye,Camitepe,Çatalövez,Darıçayırı,Denizköy,Gölköprü,Hürriyet,İhsaniye,İncilli,Kabakoz,Kabakoz Osb,Kancalar,Karamüezzinler,Karanlıkdere,Karapınar,Karasu,Kızılcık,Konacık,Kurudere,Kurumeşe,Kuyumcullu,Kuzuluk,Limandere,Manavpınarı,Ortaköy,Paralı,Resuller,Subatağı,Taşlıgeçit,Tepetarla,Tuzla,Üçoluk,Yalı,Yassıgeçit,Yeni,Yenidoğan,Yeşilköy,Yuvalıdere;Kaynarca:Akbaşlı,Arifağa,Başoğlu,Birlik,Büyükyanık,Cebek,Duduköy,Eğrioğlu,Gaziler,Gölce,Gürpınar,Güven,Hatipler,İmamlar,İşaret,Kalburcu,Karaçalı,Karamanlar,Kayacık,Kertil,Kırktepe,Kızılcaali,Konak,Kulaklı,Küçükkaynarca,Küçükkışla,Merkez,Müezzinler,Okçular,Orta,Ortaköy,Osmanlı,Ömerağa,Sabırlı,Sarıbeyli,Şeyhtımarı,Taşoluk,Topçu,Turnalı,Uğurlu,Uzakkışla,Uzunalan,Yeniçam,Yeşilova,Ziahmet;Kocaali:Açmabaşı,Ağalar,Akpınar,Aktaş,Alandere,Aydoğan,Beyler,Bezirgan,Caferiye,Çakmaklı,Çukurköy,Demiraçma,Görele,Gümüşoluk,Hızar,Kadıköy,Karalar,Karapelit,Karşı,Kestanepınarı,Kızılüzüm,Kirazlı,Koğutpelit,Kozluk,Köyyeri,Küplük,Melen,Merkez,Selahiye,Süngüt,Şerbetpınar,Yalı,Yalpankaya,Yanıksayvant,Yayla,Yeni;Pamukova:Ağaççılar,Ahılar,Akçakaya,Bacıköy,Bakacak,Bayırakçaşehir,Cihadiye,Cumhuriyet,Çardak,Çilekli,Eğriçay,Elperek,Eskiyayla,Fevziye,Gonca,Gökgöz,Hayrettin,Hüseyinli,İsabalı,Kadıköy,Karapınar,Kazımiye,Kemaliye,Mekece,Oruçlu,Özbek,Paşalar,Pınarlı,Şahmelek,Şeyhvarmaz,Teşvikiye,Turgutlu,Yenice;Sapanca:Akçay,Balkaya,Camicedit,Çayiçi,Fevziye,Gazipaşa,Göl,Güldibi,Hacımercan,İkramiye,İlmiye,İstanbuldere,Kırkpınar Hasanpaşa,Kırkpınar Soğuksu,Kırkpınar Tepebaşı,Kurtköy Dibektaş,Kurtköy Fatih,Kurtköy Yavuzselim,Kuruçeşme,Mahmudiye,Memnuniye,Muradiye,Nailiye,Rüstempaşa,Şükriye,Uzunkum,Ünlüce,Yanık,Yeni;Serdivan:Arabacıalanı,Aralık,Aşağıdereköy,Bahçelievler,Beşevler,Beşköprü,Çubuklu,Dağyoncalı,Esentepe,Hamitabat,İstiklal,Kazımpaşa,Kemalpaşa,Kızılcıklı,Kuruçeşme,Meşeli,Otuziki Evler,Reşadiye,Selahiye,Uzunköy,Yukarıdereköy,Köprübaşı,Vatan,Yazlık;Söğütlü:Akarca,Akçakamış,Akgöl,Beşdeğirmen,Cami Cedit,Fındıklı,Gündoğan,Hasanfakı,İmamlar,Kantar,Karateke,Kurudil,Küçük Söğütlü,Levent,Mağara,Maksudiye,Orta,Rüstemler,Sıraköy,Soğucak,Soğucakosb,Tokmaklıdere,Türkbeylikkışla,Yeniköy;Taraklı:Akçapınar,Aksu,Alballar,Avdan,Çamtepe,Dışdedeler,Duman,Esenyurt,Hacıaliler,Hacımurat,Hacıyakup,Harkköy,İçdedeler,Kemaller,Mahdumlar,Pirler,Tuzla,Uğurlu,Ulucamii,Yenidoğan,Yeniköy,Yusufbey",SAK=null;
function sak(){if(!SAK){SAK={};SAK_RAW.split(";").forEach(function(p){var i=p.indexOf(":");SAK[p.slice(0,i)]=p.slice(i+1).split(",")})}return SAK}
function ILCELER(){return Object.keys(sak())}
function mahStrip(m){return String(m||"").replace(/\s*\b(mahallesi|mahalle|mah\.?|mh\.?)\s*$/i,"").trim()}
function imKey(il,m){return rtNorm(il||"")+"|"+mahKey(mahStrip(m))}
function zoneOfIM(il,m){S.ilMah=S.ilMah||{};S.ilceZone=S.ilceZone||{};var z=(il&&m&&m!=="__yok"&&S.ilMah[imKey(il,m)])||(il&&S.ilceZone[il])||"";return zoneBy(z)?z:""}
function imConfigured(){return Object.keys(S.ilMah||{}).length+Object.keys(S.ilceZone||{}).length>0}
function delivIlce(){var L=ILCELER();if(!imConfigured())return L;return L.filter(function(il){return delivMah(il).length>0})}
function delivMah(il){var A=sak()[il]||[];if(!imConfigured())return A;return A.filter(function(m){return !!zoneOfIM(il,m)})}
function ilceOfMah(m){var k=mahKey(mahStrip(m));return ILCELER().filter(function(il){return sak()[il].some(function(x){return mahKey(x)===k})})}
function imMigrate(){if(S.imV2)return;S.ilMah=S.ilMah||{};var mz=S.mahZone||{},moved=0,drop=0;S.mahOld={mahZone:mz,mahNames:S.mahNames||{}};
 Object.keys(mz).forEach(function(k){var z=mz[k];if(!zoneBy(z))return;var ils=ilceOfMah(k);if(ils.length>1){var zz=zoneBy(z)||{};var pick=ils.filter(function(il){return rtNorm(il)===rtNorm(z)||(zz.ilce&&rtNorm(il)===rtNorm(zz.ilce))});ils=pick.length===1?pick:ils}
  if(ils.length===1){var il=ils[0],nm=sak()[il].filter(function(x){return mahKey(x)===mahKey(mahStrip(k))})[0];S.ilMah[imKey(il,nm)]=z;moved++}else drop++});
 var names=Object.keys(S.mahNames||{}).length;S.mahZone={};S.mahNames={};S.imV2=true;return {moved:moved,drop:drop,names:names}}
function mahResHtml(d){var q=rtNorm(d.mahq||""),A=delivMah(d.ilce).filter(function(m){return !q||rtNorm(m).indexOf(q)>=0});
 A.sort(function(a,b){var x=q&&rtNorm(a).indexOf(q)===0?0:1,y=q&&rtNorm(b).indexOf(q)===0?0:1;return x-y||a.localeCompare(b,"tr")});
 var h=A.slice(0,5).map(function(m){return '<button type="button" class="mahbtn" data-act="mah-pick" data-id="'+esc(m)+'">'+esc(m)+' <span>Mah.</span></button>'}).join("");
 if(A.length>5)h+='<span class="mahmore">'+(A.length-5)+' mahalle daha var · aramak için yazın</span>';
 if(!A.length)h+='<span class="mahmore">"'+esc(d.mahq||"")+'" bulunamadı. Yazılışını kontrol edin.</span>';
 return h+'<button type="button" class="mahnone" data-act="mah-none">Mahallem listede yok</button>'}
function mahPickHtml(d){var IL=delivIlce(),z=d.zone?zoneBy(d.zone):null;
 var h='<div class="ilmah"><label class="f">İlçe<select class="inp" id="f-ilce" data-draft="ilce" data-rerender="form"><option value="">İlçenizi seçin</option>'+IL.map(function(il){return '<option'+(d.ilce===il?' selected':'')+'>'+esc(il)+'</option>'}).join("")+'</select></label><div class="f"><span>Mahalle</span>';
 if(!d.ilce)h+='<input class="inp" disabled placeholder="Önce ilçenizi seçin">';
 else if(d.mah)h+='<div class="mahsel"><b>'+(d.mah==="__yok"?'Listede yok':esc(d.mah)+' Mah.')+'</b><button type="button" class="btn ghost small" data-act="mah-clear">Değiştir</button></div>';
 else h+='<input class="inp" id="f-mahq" type="search" autocomplete="off" enterkeyhint="search" placeholder="Mahallenizi yazın" value="'+esc(d.mahq||"")+'"><div class="mahres" id="mah-res">'+mahResHtml(d)+'</div>';
 h+='</div></div>';
 if(d.mah==="__yok")h+='<span class="h" style="color:var(--s-err)">Şimdilik listedeki mahallelere teslimat yapıyoruz. Mahalleniz için WhatsApp\'tan bize yazın.</span>';
 else if(d.mah&&!d.zone)h+='<span class="h" style="color:var(--s-err)">Bu mahalleye şu an teslimat yapmıyoruz. WhatsApp\'tan bize yazın.</span>';
 else if(z)h+='<span class="h">Teslimat günleri: <b>'+sortDays(z.days).map(function(x){return GUN[x]}).join(", ")+'</b></span>';
 return h}
function mahList(){S.mahZone=S.mahZone||{};S.mahNames=S.mahNames||{};var L={};function add(n,c){if(!n)return;var k=mahKey(n);if(!L[k])L[k]={k:k,name:S.mahNames[k]||n,n:0};L[k].n+=c||0}
 S.customers.forEach(function(c){add(c.mahalle||mahOf(c.street),1)});Object.keys(S.mahNames).forEach(function(k){add(S.mahNames[k],0)});Object.keys(S.mahZone).forEach(function(k){if(!L[k])L[k]={k:k,name:S.mahNames[k]||k,n:0}});
 return Object.keys(L).map(function(k){return L[k]}).sort(function(a,b){return a.name.localeCompare(b.name,"tr")})}
function setMahZone(name,zone){var ils0=ilceOfMah(name);if(ils0.length===1){S.ilMah=S.ilMah||{};var nm0=sak()[ils0[0]].filter(function(x){return mahKey(x)===mahKey(mahStrip(name))})[0];if(zone)S.ilMah[imKey(ils0[0],nm0)]=zone;else delete S.ilMah[imKey(ils0[0],nm0)]}S.mahZone=S.mahZone||{};S.mahNames=S.mahNames||{};var k=mahKey(name);S.mahNames[k]=S.mahNames[k]||name;if(zone)S.mahZone[k]=zone;else delete S.mahZone[k];var n=0;
 if(zone)S.customers.forEach(function(c){if(mahKey(c.mahalle||mahOf(c.street))===k&&c.zone!==zone){c.zone=zone;n++;S.orders.forEach(function(o){if(o.cid===c.id&&o.status==="bekliyor")o.zone=zone})}});return n}
function mahBoard(){var br=S.draft.brush||"",il=S.draft.mahIl||"",q=rtNorm(S.draft.mahq||""),only=!!S.draft.mahUn,cnt={};S.ilMah=S.ilMah||{};S.ilceZone=S.ilceZone||{};
 ILCELER().forEach(function(x){sak()[x].forEach(function(m){var z=zoneOfIM(x,m);if(z){cnt[z]=cnt[z]||{m:0};cnt[z].m++}})});
 var h='<details class="box mahboard"'+(S.draft.mbOpen?' open':'')+'><summary data-act="mb-tog"><b>Mahalleyi elle başka bölgeye taşı</b> <span class="note">(sınırın kenarında kalan bir mahalleyi düzeltmek için)</span></summary><p class="sub">1) Bir <b>bölge</b> seçin. 2) Bir <b>ilçe</b> seçin. 3) O bölgeye ait <b>mahallelere dokunun</b> ya da <b>"Bütün ilçeyi bağla"</b> deyin.</p>';
 h+='<div class="zcards">'+S.zones.map(function(z){var c=cnt[z.name]||{m:0};return '<button class="zcard'+(br===z.name?' on':'')+'" data-act="brush" data-id="'+esc(z.name)+'" style="--zc:'+zColor(z.name)+'"><i></i><b>'+esc(z.name)+'</b><span>'+(z.days.length?sortDays(z.days).map(function(d){return GUNK[d]}).join(", "):'gün seçilmedi')+'</span><small>'+c.m+' mahalle</small></button>'}).join("")+'</div>';
 h+=br?'<div class="brushnote" style="--zc:'+zColor(br)+'">Şu an seçili bölge: <b>'+esc(br)+'</b> · dokunduğunuz mahalleler bu bölgeye bağlanır</div>':'<div class="brushnote off">Önce yukarıdan bir bölge seçin.</div>';
 h+='<div class="ilchips">'+ILCELER().map(function(x){var n=sak()[x].filter(function(m){return zoneOfIM(x,m)}).length;return '<button class="mchip'+(n?' set':'')+(x===il?' ilon':'')+'" data-act="mah-il" data-id="'+esc(x)+'" style="--zc:'+(n?'var(--brand)':'transparent')+'">'+esc(x)+' <small>'+n+'/'+sak()[x].length+'</small></button>'}).join("")+'</div>';
 if(!il)return h+'<p class="note" style="margin:0">Mahallelerini görmek için bir ilçeye dokunun.</p></details>';
 var iz=S.ilceZone[il]||"";
 h+='<div class="row" style="gap:10px;align-items:center;flex-wrap:wrap"><b>'+esc(il)+'</b>'+(iz?'<span class="chip" style="background:'+zColor(iz)+';color:#fff">İlçenin tamamı: '+esc(iz)+'</span>':'')+'<button class="btn ghost small" data-act="il-all">'+(iz&&iz===br?'İlçe bağlantısını kaldır':'Bütün ilçeyi '+(br?esc(br)+' bölgesine':'seçili bölgeye')+' bağla')+'</button></div>';
 h+='<div class="row" style="gap:10px"><label class="dsearch"><span aria-hidden="true">🔍</span><input class="inp" id="mah-search" type="search" placeholder="'+esc(il)+' içinde mahalle ara" value="'+esc(S.draft.mahq||"")+'" autocomplete="off"></label><label class="switch"><input type="checkbox" data-act="mah-un"'+(only?' checked':'')+'> Sadece bağlanmamışlar</label></div>';
 var F=sak()[il].filter(function(m){return (!only||!zoneOfIM(il,m))&&(!q||rtNorm(m).indexOf(q)>=0)});
 h+='<div class="mahchips">'+(F.length?F.map(function(m){var own=S.ilMah[imKey(il,m)],z=zoneOfIM(il,m);return '<button class="mchip'+(z?' set':'')+'" data-act="mah-tap" data-id="'+esc(m)+'" style="--zc:'+(z?zColor(z):'transparent')+'" title="'+(z?esc(z)+(own?'':' (ilçe ile)'):'Bağlanmadı')+'">'+esc(m)+(z?'<em>'+esc(z)+(own?'':' ·ilçe')+'</em>':'')+'</button>'}).join(""):'<span class="note">Aramanıza uyan mahalle yok.</span>')+'</div>';
 return h+'</details>'}
function routinNote(o){var c=S.customers.filter(function(x){return x.id===o.cid})[0]||{},parts=[];
 S.products.forEach(function(p){var q=o.items[p.id];if(q)parts.push(q+" "+({milk3:"x 3lt süt",milk5:"x 5lt süt",butter:"tereyağı",cheese:"peynir",egg15:"x 15li yumurta",egg30:"x 30lu yumurta"}[p.id]||p.name))});
 var pay=o.pay==="havale"?(o.paid?"Havale ödendi":"Havale bekleniyor"):"Nakit "+o.total+" TL";return parts.join(", ")+" | "+pay+(o.note?" | "+o.note:"")+(c.note&&c.note!==o.note?" | "+c.note.replace(/\s+/g," "):"")}
function routinRows(a){return S.orders.filter(function(o){return o.abs===a&&o.status==="bekliyor"}).map(function(o){var c=S.customers.filter(function(x){return x.id===o.cid})[0]||{};var addr=(c.street||o.street||"")+(o.bina?" No "+o.bina:"")+(o.daire?" D "+o.daire:"");if(!/sakarya/i.test(addr))addr+=", "+(o.zone||"")+", Sakarya";
 var known=!(c.noPos)&&o.lat!=null;return{"Name":o.name,"Address":addr,"Phone":o.phone||"","Notes":routinNote(o),"Latitude":known?(+o.lat).toFixed(6):"","Longitude":known?(+o.lng).toFixed(6):"","Color":c.routinColor||"","Group":o.sub?(GUN[wd(a)]+" Abonesi"):"","Order ID":String(o.no)}})}
function routinDownload(a){var R=routinRows(a);if(!R.length){toast("Bu gün için bekleyen sipariş yok.");return}var cols=Object.keys(R[0]),q=function(v){return '"'+String(v==null?"":v).replace(/"/g,'""')+'"'};
 var csv="\ufeff"+[cols.join(",")].concat(R.map(function(r){return cols.map(function(c){return q(r[c])}).join(",")})).join("\r\n"),d=absDate(a),fn="routin-"+d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)+".csv";
 if(window.claude&&window.claude.use){window.claude.use("downloads").then(function(dl){if(!dl){toast("Bu görünümde indirme yapılamıyor.");return}dl.save({filename:fn,data:csv}).then(function(){toast(R.length+" durak indirildi. Routin'de dosyadan içe aktarın.")},function(e){if(e&&e.code!=="declined")toast("İndirilemedi.")})})}
 else{var bl=new Blob([csv],{type:"text/csv"}),au=document.createElement("a");au.href=URL.createObjectURL(bl);au.download=fn;document.body.appendChild(au);au.click();au.remove()}}
/* ===== MÜŞTERİ (herkese açık) MODU ===== */
function maskName(n){return String(n||"").trim().split(/\s+/).filter(Boolean).map(function(w){return w.charAt(0).toLocaleUpperCase("tr")+"***"}).join(" ")}
function pbGet(p10){if(PB[p10]!==undefined)return PB[p10];PB[p10]=undefined;if(!pbGet.q)pbGet.q={};if(pbGet.q[p10])return null;pbGet.q[p10]=1;
 FS().doc("phonebook/"+p10).get().then(function(d){var b=d.exists?d.data():null;PB[p10]=b?{id:b.cid,name:b.m,zone:b.z,mahalle:b.mh,st:b.st||"",street:"",bina:"",daire:"",lat:null,lng:null,masked:true,member:!!b.mem,phone:"0"+fmtPhone(p10)}:null;rerenderForm()},function(){PB[p10]=null;rerenderForm()});return null}
function zoneFromPoint(la,lo){var Z=S.zonePoly||{},hit="";Object.keys(Z).forEach(function(z){if(!hit&&zoneBy(z)&&pip([la,lo],Z[z]))hit=z});return hit}
function autoZone(){var d=S.draft;if(!d.lat)return;var zp0=zoneFromPoint(+d.lat,+d.lng);if(zp0){d.zone=zp0;return}if(d.mah&&d.mah!=="__yok"&&zoneOfIM(d.ilce,d.mah))return;if(imConfigured())return;var z=zoneFromPoint(+d.lat,+d.lng);if(z)d.zone=z}
var WEBBUSY=false;
function placeWebOrder(){if(WEBBUSY)return;realClock();var d=S.draft,err=validateAddr(),box=document.getElementById("form-err");if(!cartCount())err.push("Sepetiniz boş.");if(err.length){box.textContent=err.join(" ");return}
 var shown=d.dayShown,kc=knownCust(),a=effAddr(),nd=coDayCheck(),cc=cartCalc();if(cartCount()&&nd!==shown){rerenderForm();var dm=document.getElementById("day-moved");if(dm)dm.scrollIntoView({block:"center"});return}
 /* Sayfa açıkken kampanya bittiyse veya fiyat değiştiyse müşteri yeni toplamı görmeden sipariş gitmez */
 if(SHOWNTOT!==null&&cc.total!==SHOWNTOT){rerenderForm();box=document.getElementById("form-err");if(box)box.textContent="Fiyat veya kampanya değişti. Yeni toplam: "+tl(cc.total)+". Uygunsa siparişi tekrar onaylayın.";return}
 if(nd!=null&&!cartFits(nd)){box.textContent="Seçtiğiniz gün için bazı ürünlerde yeterli stok kalmadı. Başka bir gün seçin veya miktarı azaltın.";return}
 var w={uid:AUTHUID,status:"yeni",at:Date.now(),phone:"0"+fmtPhone(phDigits(d.phone)),cid:kc?kc.id:"",name:kc&&!d.alt?kc.name:(d.name||(kc?kc.name:"")),items:Object.assign({},S.cart),pay:(d.pay==="havale"||!S.settings.cod)?"havale":"kapida",abs:nd,discount:cc.disc||0,total:cc.total,note:d.note||"",code:cc.camp,/* uygulanan kampanyaların adı */member:!!d.member};
 if(!kc||d.alt){w.addr={zone:a.zone||"",ilce:d.ilce||"",mahalle:d.mah&&d.mah!=="__yok"?d.mah:"",street:a.street||"",bina:a.bina||"",blok:a.blok||"",daire:a.daire||"",tarif:a.tarif||"",lat:+a.lat||null,lng:+a.lng||null,pinSrc:d.pinSrc||""};w.saveAddr=!kc||!!d.saveAlt;if(!kc)w.name=String(d.name||"").trim()}
 box.textContent="";var btn=document.querySelector('#pay-form button[type=submit]');if(btn){btn.disabled=true;btn.textContent="Gönderiliyor…"}
 var ed=S.co&&S.co.editWeb;if(ed)w.replaces=ed;var SM=!!(S.co&&S.co.subMode);if(SM&&hasActiveSub()){if(btn){btn.disabled=false;btn.textContent="Haftalık abone ol"}box.textContent="Zaten bir aboneliğiniz var. Hesabım → Aboneliğim bölümünden ürün ve gününüzü güncelleyebilirsiniz.";return}if(SM){if(nd==null){if(btn){btn.disabled=false;btn.textContent="Haftalık abone ol"}box.textContent="Teslimat günü seçilemedi.";return}ed="";delete w.replaces;w.kind="abone";w.day=wd(nd);w.skip=[];w.active=true;w.chAt=Date.now();w.discount=0;w.total=cc.sub;w.code=""}
 WEBBUSY=true;webSubmit(w,SM?{}:webNeed(w.items),ed).then(function(ref){WEBBUSY=false;S.cart=SM?(S.savedCart||{}):{};if(SM)S.savedCart=null;S.acct=Object.assign({},S.acct,{phone:phDigits(d.phone)});S.draft={phone:d.phone};S.co={step:1};custScreen="shop";S.draft.justWeb=ref.id;S.draft.justSub=SM;save();render();window.scrollTo(0,0);toast(SM?"Aboneliğiniz başladı. Teşekkür ederiz!":"Siparişiniz alındı. Teşekkür ederiz!")},function(e){WEBBUSY=false;
  /* Onaylarken stok bitti: sipariş kendiliğinden başka güne yazılmaz, yeni gün gösterilir ve müşteri yeniden onaylar */
  if(e&&e.stok){PUBRESV[e.abs]=e.stok;rerenderForm();var sm=S.draft.dayShown!==e.abs&&document.getElementById("day-moved");if(sm){sm.scrollIntoView({block:"center"});return}e="stok"}btn=document.querySelector('#pay-form button[type=submit]')||btn;box=document.getElementById("form-err")||box;if(btn){btn.disabled=false;btn.textContent="Siparişi onayla"}box.textContent=e==="stok"?"Üzgünüz, siz sipariş verirken bazı ürünlerin stoğu tükendi. Sepetinizi güncelleyip tekrar deneyin.":"Sipariş gönderilemedi ("+(e&&e.code||"bağlantı")+"). İnternetinizi kontrol edip tekrar deneyin."})}
function hasActiveSub(){return mySubs().length>0}
function webSubmit(w,need,ed){var db=FS(),ref=db.collection("weborders").doc(),hasN=Object.keys(need).length>0;
 if(hasN){w.res=need;w.auto=true}
 if(!hasN&&!ed)return ref.set(w).then(function(){return ref});
 return db.runTransaction(function(tx){var rN=hasN?db.doc("stockres/"+w.abs):null,oR=ed?db.doc("weborders/"+ed):null;
  return Promise.all([rN?tx.get(rN):null,oR?tx.get(oR):null]).then(function(r){
   var rd=r[0]&&r[0].exists?Object.assign({},r[0].data()):{},od=r[1]&&r[1].exists?r[1].data():null,oldUn=!!(od&&od.status==="yeni"&&od.res),rdO=null,raw=Object.assign({},rd),pr=Promise.resolve(),oldRef2=null;
   if(oldUn&&od.abs!==w.abs){oldRef2=db.doc("stockres/"+od.abs);pr=tx.get(oldRef2).then(function(x){rdO=x.exists?Object.assign({},x.data()):{}})}
   return pr.then(function(){
    if(oldUn&&od.abs===w.abs)Object.keys(od.res).forEach(function(k){rd[k]=Math.max(0,(rd[k]||0)-od.res[k])});
    var cred=(od&&od.status==="alindi"&&od.abs===w.abs&&od.items)?webNeed(od.items):{},pl=(PUBPOOL&&PUBPOOL[w.abs])||null;
    if(hasN&&pl)Object.keys(need).forEach(function(k){if(pl[k]!=null&&pl[k]-(rd[k]||0)+(cred[k]||0)<need[k])throw {stok:raw,abs:w.abs}});
    if(hasN){Object.keys(need).forEach(function(k){rd[k]=(rd[k]||0)+need[k]});tx.set(rN,rd)}
    if(oldRef2&&rdO){Object.keys(od.res).forEach(function(k){rdO[k]=Math.max(0,(rdO[k]||0)-od.res[k])});tx.set(oldRef2,rdO)}
    if(od&&(od.status==="yeni"||od.status==="alindi"))tx.update(oR,{status:od.status==="yeni"?"iptal":"iptal-istek"});
    tx.set(ref,w)})})}).then(function(){return ref})}
var WST={yeni:"Siparişiniz alındı",isleniyor:"Siparişiniz alındı",alindi:"Siparişiniz alındı",teslim:"Teslim edildi",iptal:"İptal edildi","iptal-istek":"İptal isteğiniz iletildi","iptal-isleniyor":"İptal ediliyor"};
function webCanCancel(w){return (w.status==="yeni"||w.status==="alindi")&&(w.abs>S.demo.abs||(w.abs===S.demo.abs&&S.demo.min<cutoffMin()))}
function webCancel(id){var w=MYWEB.filter(function(x){return x.id===id})[0];if(!w||!webCanCancel(w)){toast("Son değişiklik saati geçti; bize WhatsApp'tan yazın.");return}if(!confirm("Siparişinizi iptal etmek istediğinize emin misiniz?"))return;
 var db=FS(),ref=db.doc("weborders/"+id);
 if(w.status==="yeni"&&w.res){var rr=db.doc("stockres/"+w.abs);db.runTransaction(function(tx){return Promise.all([tx.get(ref),tx.get(rr)]).then(function(r){if(!r[0].exists||r[0].data().status!=="yeni")throw "taken";var d=r[1].exists?Object.assign({},r[1].data()):{};Object.keys(w.res).forEach(function(k){d[k]=Math.max(0,(d[k]||0)-w.res[k])});tx.set(rr,d);tx.update(ref,{status:"iptal"})})}).then(function(){toast("Siparişiniz iptal edildi.")},function(e){toast(e==="taken"?"Siparişiniz işleme alındı; birkaç saniye sonra tekrar deneyin.":"İptal edilemedi; WhatsApp'tan bize yazın.")});return}
 ref.update({status:w.status==="yeni"?"iptal":"iptal-istek"}).then(function(){toast("İptal isteğiniz alındı.")},function(){toast("İptal edilemedi; WhatsApp'tan bize yazın.")})}
function webEdit(id){var w=MYWEB.filter(function(x){return x.id===id})[0];if(!w||!webCanCancel(w)){toast("Son değişiklik saati geçti; bize WhatsApp'tan yazın.");return}
 S.cart=Object.assign({},w.items);S.co={step:1,editWeb:id};webEditDraft(w);custScreen="shop";save();render();setTimeout(function(){var e=document.getElementById("urunler");if(e)e.scrollIntoView({block:"start"});else window.scrollTo(0,0)},60);toast("Ürünleriniz sepette. İstediğinizi ekleyin veya çıkarın, sonra siparişi onaylayın.")}
/* Müşteri yorumu: yöneticiye web siparişleriyle aynı kutudan ulaşır, onaylanınca sitede görünür */
function revName(){return loggedIn()&&CD&&CD.name?CD.name:""}
function revShort(n){var w=String(n||"").replace(/[*]/g,"").trim().split(/\s+/).filter(Boolean);return w.length?w[0].charAt(0).toLocaleUpperCase("tr")+w[0].slice(1,20)+(w[1]?" "+w[1].charAt(0).toLocaleUpperCase("tr")+".":""):"Misafir"}
var REVBUSY=false;
function sendReview(){if(REVBUSY)return;var d=S.draft,tx=String(d.rtext||"").trim().slice(0,REV_MAX),er=document.getElementById("rev-err");if(REV_EMO.indexOf(d.remoji)<0||!tx){toast("Bir emoji seçin ve birkaç kelime yazın.");return}
 var nm=revShort(d.rname==null?revName():d.rname),pb=loggedIn()&&PB[S.acct.phone],zn=(pb&&pb.zone)||"",done=function(){REVBUSY=false;["rtext","remoji","rname","showRF"].forEach(function(k){delete S.draft[k]});save();rerenderForm();toast("Yorumunuz için teşekkür ederiz.")};
 if(!PUBLIC){S.reviews.push({id:uid(),name:nm,zone:zn,emoji:d.remoji,text:tx,at:Date.now(),ok:false});done();return}
 var bt=document.querySelector("#review-form button[type=submit]"),fail=function(e){REVBUSY=false;var b=document.querySelector("#review-form button[type=submit]"),x=document.getElementById("rev-err");if(b){b.disabled=false;b.textContent="Yorumu gönder"}if(x)x.textContent="Yorumunuz gönderilemedi ("+(e&&e.code||"bağlantı")+"). İnternetinizi kontrol edip tekrar deneyin."};
 if(!AUTHUID){fail();return}if(er)er.textContent="";REVBUSY=true;if(bt){bt.disabled=true;bt.textContent="Gönderiliyor…"}
 tmo(FS().collection("weborders").add({uid:AUTHUID,kind:"yorum",status:"yeni",at:Date.now(),phone:loggedIn()?"0"+fmtPhone(S.acct.phone):"",cid:"",name:nm,items:{},abs:S.demo.abs,zone:zn,emoji:d.remoji,text:tx}),20000).then(done,fail)}
/* Güncellenen sipariş gününü, ödemesini, notunu ve kendi adresini korur; kampanyası liveCamps'te korunur */
function webEditDraft(w){var A=w.addr,p10=phDigits(w.phone),d=S.draft={phone:fmtPhone(p10),note:w.note||"",pay:w.pay==="havale"&&S.settings.havale?"havale":"kapida",delAbs:w.abs};
 /* Panele işlenmiş ve kayıtlara yazılmış adreste telefon defteri geçerlidir; diğer adresler siparişten taşınır */
 if(A){["zone","ilce","street","bina","blok","daire","tarif","lat","lng","pinSrc"].forEach(function(k){d[k]=A[k]==null?"":A[k]});d.mah=A.mahalle||"";d.name=w.name||"";d.alt=!w.saveAddr||w.status==="yeni";d.saveAlt=d.alt&&!!w.saveAddr}}
function webEditCancel(){S.draft={phone:S.draft.phone};S.cart={};S.co={step:1};save();render()}
function webSubCancel(){S.cart=S.savedCart||{};S.savedCart=null;S.co={step:1};save();render()}
function webSubBar(){if(!SMODE())return "";var n=cartCount();return '<div class="wrap s-col" style="padding-block:14px 0"><div class="okbox"><b>Haftalık abonelik · 3 kolay adım</b><ol class="substeps"><li class="on"><b>1.</b> Her hafta gelmesini istediğiniz ürünleri seçin</li><li><b>2.</b> Bilgilerinizi teyit edin</li><li><b>3.</b> Günü seçin</li></ol><div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn small" data-act="checkout">Devam →</button><button class="btn ghost small" data-act="w-sub-cancel">Vazgeç</button></div></div></div>'}
function webEditBar(){var id=S.co&&S.co.editWeb;if(!id)return webSubBar();return '<div class="wrap s-col" style="padding-block:14px 0"><div class="okbox"><b>Siparişinizi güncelliyorsunuz</b><span>Ürünleri değiştirip sepetten siparişi onaylayın. Onayladığınızda önceki siparişiniz iptal edilir.</span><div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn small" data-act="cart-open">Sepete git</button><button class="btn ghost small" data-act="w-edit-cancel">Vazgeç</button></div></div></div>'}
var PUBVEH=null;
function subCanChange(a){return a>S.demo.abs||(a===S.demo.abs&&S.demo.min<cutoffMin())}
function subVehicleBox(w){var v=PUBVEH;if(!v||!v.at||Date.now()-v.at>15*60000||v.abs!==S.demo.abs)return '<div class="delivery-pill">Bugün teslimat günü. Aracımız yola çıkınca konumunu burada canlı göreceksiniz.</div>';
 var cp={lat:+v.lat,lng:+v.lng},home=w.addr&&w.addr.lat?{lat:+w.addr.lat,lng:+w.addr.lng}:null,pts=home?[cp,home]:[cp,{lat:cp.lat+0.012,lng:cp.lng+0.012},{lat:cp.lat-0.012,lng:cp.lng-0.012}];
 return '<div class="card"><div class="row" style="justify-content:space-between"><b style="font-size:calc(18px*var(--s-fz,1))">Dağıtım aracı nerede?</b><span class="livechip"><span class="dot live"></span> Canlı</span></div><div class="mapbox">'+mapSVG({truck:cp,pin:home,box:fitBox(pts,0.8,true),small:true,label:"Dağıtım aracının konumu"})+'</div><p class="muted" style="margin:0;font-size:calc(13px*var(--s-fz,1))">Mavi nokta dağıtım aracımız'+(home?', kırmızı işaret sizin adresiniz':'')+'. Konum birkaç saniyede bir güncellenir.</p></div>'}
function webZone(w){return (w.addr&&w.addr.zone)||(PB[phDigits(w.phone)]||{}).zone||""}
/* Boyut önde yazılır: "5lt Jersey Sütü", "30'lu Yumurta" */
function prodN(p){return (String(p.size||"").replace(" şişe","").replace(" viyol","").replace(/\s*litre(lik)?(?=\s|$)/i,"lt")+" "+p.name).trim()}
function subPN(p){return esc(prodN(p))}
function subEditor(w,E){var z=zoneBy(webZone(w)),days=z&&z.days.length?sortDays(z.days):[+w.day],tot=0;
 var rows=S.products.map(function(p){var q=E.items[p.id]||0,t=subPN(p);tot+=q;return '<div class="subx-prow'+(q?' has':'')+'"><span class="pn"><b>'+t+'</b></span><span class="stepper"><button type="button" data-act="se-dec" data-id="'+p.id+'" aria-label="Azalt"'+(q?'':' disabled')+'>−</button><b class="num">'+q+'</b><button type="button" data-act="se-inc" data-id="'+p.id+'" aria-label="Artır">+</button></span></div>'}).join("");
 var dys=days.map(function(x){var n=nextOnDay(x);return '<label class="subx-day'+(E.day===x?' on':'')+'"><input type="radio" name="se-day" data-act="se-day" data-v="'+x+'"'+(E.day===x?' checked':'')+'><span class="dt"><b>Her '+GUN[x]+'</b>'+(n!=null?'<small>Sıradaki teslimat: '+dayLabel(n)+'</small>':'')+'</span></label>'}).join("");
 return '<div class="subx-ed"><div class="subx-h"><span class="no">1</span><b>Ürünleri seçin</b></div><div class="subx-plist">'+rows+'</div><div class="subx-h"><span class="no">2</span><b>Hangi gün gelsin?</b></div><div class="subx-dlist">'+dys+'</div><p class="err" id="se-err" role="alert"></p><div class="subx-act2"><button class="btn" data-act="se-save">Kaydet</button><button class="btn ghost" data-act="se-cancel">Vazgeç</button></div></div>'}
function webSubCard(w){var act=w.active!==false,sk=w.skip||[],E=S.draft.subEd,its=S.products.filter(function(p){return (w.items||{})[p.id]}).map(function(p){var t=subPN(p);return '<li><b class="q num">'+w.items[p.id]+' ×</b><span class="n">'+t+'</span></li>'}).join("");
 var h='<div class="card subx"><div class="subx-top"><div><span class="subx-eye">Haftalık aboneliğiniz</span><h3 class="subx-title">Her '+GUN[w.day]+'</h3></div><span class="subx-st'+(act?'':' off')+'">'+(act?'Aktif':'Durduruldu')+'</span></div><div class="subx-bd">',
  prod='<div><h4 class="subx-lb">Her hafta gelen ürünler</h4><ul class="subx-items">'+(its||'<li><small>Ürün seçilmemiş</small></li>')+'</ul></div>';
 if(w.cd)return h+prod+'<p class="subx-note">Aboneliğiniz hesabınıza bağlanıyor. Birkaç saniye sonra buradan değiştirebilirsiniz.</p></div></div>';
 if(E&&E.id===w.id&&custScreen==="account")return h+subEditor(w,E)+'</div></div>';
 var more='';
 if(act){var a0=nextOnDay(w.day);if(a0!=null){
   var dl=function(a){var d=absDate(a);return {g:GUN[d.getDay()],n:d.getDate(),m:AY[d.getMonth()]}},x0=dl(a0),s0=sk.indexOf(a0)>=0,k0=a0-S.demo.abs;
   h+='<div class="subx-next'+(s0?' off':'')+'"><div class="subx-nx"><span class="subx-cal" aria-hidden="true"><i>'+x0.m+'</i><b class="num">'+x0.n+'</b></span><div class="dt"><small>'+(s0?'Bu teslimat atlanacak':'Sıradaki teslimat')+'</small><b>'+x0.n+' '+x0.m+' '+x0.g+'</b>'+(s0?'':'<small>'+(k0===0?'Bugün':k0===1?'Yarın':k0+' gün sonra')+'</small>')+'</div></div>'+(subCanChange(a0)?'<button class="btn ghost" data-act="ws-skip" data-id="'+w.id+'" data-abs="'+a0+'" aria-label="'+(s0?'Sıradaki teslimatın atlamasını geri al':'Sıradaki teslimatı atla')+'">'+(s0?'Geri al':'Atla')+'</button>':'<span class="subx-closed">Değişiklik kapandı</span>')+'</div>';
   for(var k=1;k<4;k++){var a=a0+7*k,sx=sk.indexOf(a)>=0,d2=dl(a),t2=d2.n+' '+d2.m;more+='<div class="subx-c'+(sx?' off':'')+'"><b>'+t2+'</b>'+(sx?'<em>Atlanacak</em>':'')+'<button type="button" class="subx-link" data-act="ws-skip" data-id="'+w.id+'" data-abs="'+a+'" aria-label="'+t2+(sx?' atlamasını geri al':' teslimatını atla')+'">'+(sx?'Geri al':'Atla')+'</button></div>'}
   more='<div><h4 class="subx-lb">Sonraki teslimatlar</h4><div class="subx-chips">'+more+'</div></div>'}
  if(wd(S.demo.abs)===w.day&&sk.indexOf(S.demo.abs)<0)more+=subVehicleBox(w)}
 else h+='<p class="subx-note">Aboneliğiniz durduruldu, şu an teslimat yapılmıyor. İstediğiniz zaman yeniden başlatabilirsiniz.</p>';
 return h+prod+more+'<div class="subx-act3"><button class="btn subx-main" data-act="ws-edit" data-id="'+w.id+'">Değiştir</button><button class="btn ghost" data-act="ws-pause" data-id="'+w.id+'">'+(act?'Durdur':'Başlat')+'</button><button class="btn ghost subx-danger" data-act="ws-stop" data-id="'+w.id+'">İptal et</button></div></div></div>'}
function webSubSave(){var E=S.draft.subEd,w=E&&MYWEB.filter(function(x){return x.id===E.id})[0],er=document.getElementById("se-err");if(!w)return;
 var items={};Object.keys(E.items).forEach(function(k){if(E.items[k]>0)items[k]=E.items[k]});
 if(!Object.keys(items).length){if(er)er.textContent="En az bir ürün seçin.";return}
 var z=zoneBy(webZone(w));if(z&&z.days.indexOf(E.day)<0){if(er)er.textContent="Bu gün mahallenize teslimat yapılmıyor.";return}
 var upd={items:items,chAt:Date.now()};if(E.day!==+w.day){upd.day=E.day;upd.skip=[]}
 FS().doc("weborders/"+w.id).update(upd).then(function(){delete S.draft.subEd;if(CI&&CI.cid&&!teyDone("abo")){teySend("abo");if(!teyDone("adr"))custScreen="teyit"}rerenderForm();toast("Aboneliğiniz güncellendi. Değişiklik bir sonraki teslimattan geçerli.")},function(){toast("Kaydedilemedi; WhatsApp'tan bize yazın.")})}
function webSubStop(id){var w=MYWEB.filter(function(x){return x.id===id})[0];if(!w){toast("Aboneliğiniz hesabınıza bağlanıyor. Birkaç saniye sonra tekrar deneyin.");return}if(!confirm("Aboneliğinizi tamamen iptal etmek istediğinize emin misiniz? Bu işlem geri alınamaz; dilerseniz daha sonra yeniden abone olabilirsiniz."))return;
 /* Kişinin tek aboneliği olur: önceden kalan kopya kayıtlar varsa onlar da kapanır */
 var at=Date.now(),L=MYWEB.filter(function(x){return x.kind==="abone"&&x.status!=="iptal"&&!x.cancelled});
 Promise.all(L.map(function(x){return FS().doc("weborders/"+x.id).update({cancelled:true,active:false,chAt:at})})).then(function(){delete S.draft.subEd;if(S.draft.justSub){delete S.draft.justWeb;delete S.draft.justSub}save();rerenderForm();toast("Aboneliğiniz iptal edildi.")},function(){toast("İptal edilemedi; WhatsApp'tan bize yazın.")})}
function webSubSkip(id,a){var w=MYWEB.filter(function(x){return x.id===id})[0];if(!w)return;if(!subCanChange(a)){toast("Son değişiklik saati geçti; bize WhatsApp'tan yazın.");return}
 var sk=(w.skip||[]).slice(),i=sk.indexOf(a);if(i>=0)sk.splice(i,1);else sk.push(a);
 FS().doc("weborders/"+id).update({skip:sk,chAt:Date.now()}).then(function(){toast(i>=0?"Atlama geri alındı.":dayLabel(a)+" teslimatı atlanacak.")},function(){toast("Kaydedilemedi; WhatsApp'tan bize yazın.")})}
function webSubPause(id){var w=MYWEB.filter(function(x){return x.id===id})[0];if(!w)return;var act=w.active!==false;if(act&&!confirm("Aboneliğinizi durdurmak istediğinize emin misiniz? İstediğiniz zaman yeniden başlatabilirsiniz."))return;
 FS().doc("weborders/"+id).update({active:!act,chAt:Date.now()}).then(function(){toast(act?"Aboneliğiniz durduruldu.":"Aboneliğiniz yeniden başladı.")},function(){toast("Kaydedilemedi; WhatsApp'tan bize yazın.")})}
function webCard(w){return '<div class="card webord"><div class="row" style="justify-content:space-between"><b>'+dayLabel(w.abs)+'</b><span class="chip '+(w.status==="iptal"?'c-bad':w.status==="teslim"?'c-ok':'c-info')+'">'+(WST[w.status]||w.status)+'</span></div><div class="muted">'+esc(itemsText(S,w.items||{}))+'</div><div class="row" style="justify-content:space-between"><span>'+(w.pay==="havale"?"Havale / EFT":"Kapıda nakit")+(w.no?' · Sipariş no '+w.no:'')+'</span><b class="num">'+tl(w.total||0)+'</b></div>'+(w.pay==="havale"&&w.status!=="iptal"?'<div class="muted" style="font-size:calc(13px*var(--s-fz,1))">IBAN: <b>'+esc(S.settings.iban||"")+'</b> · açıklamaya adınızı yazın</div>':'')+(webCanCancel(w)?'<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn small" data-act="w-edit" data-id="'+w.id+'">Siparişi güncelle</button><button class="btn ghost small" data-act="w-cancel" data-id="'+w.id+'">Siparişi iptal et</button></div>':'')+'</div>'}
function pubTrack(){var LI=loggedIn(),SB=LI?mySubs():[];var L2=(LI?MYWEB:[]).filter(function(w){return w.kind!=="abone"&&w.kind!=="yedek"&&w.kind!=="adres"&&w.kind!=="teyit"&&w.kind!=="yorum"&&w.abs>=S.demo.abs&&w.status!=="iptal"&&w.status!=="teslim"}).sort(function(a,b){return a.abs-b.abs});var jw=S.draft.justWeb;
 if(!L2.length&&!jw&&!SB.length)return "";return '<div class="wrap s-col" style="padding-block:14px 4px"><section class="sec hometrack'+(SB.length&&!L2.length&&!jw&&!MYWEBERR?' onlysub':'')+'">'+(jw?'<div class="okbox"><b>'+(S.draft.justSub?'Aboneliğiniz başladı ✓':'Siparişiniz alındı ✓')+'</b><span>'+(S.draft.justSub?'Hesabım → Aboneliğim bölümünden dilediğiniz zaman değiştirebilirsiniz.':'Siparişinizin durumunu buradan ve Hesabım sayfasından görebilirsiniz.')+'</span><div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn small" data-act="account">Siparişlerim</button><button class="btn ghost small" data-act="w-dismiss">Tamam, kapat</button></div></div>':'')+(MYWEBERR?'<p class="muted" style="font-size:calc(13px*var(--s-fz,1))">Siparişleriniz şu an okunamadı ('+esc(MYWEBERR)+'). Siparişiniz bize ulaşmıştır; sayfayı yenileyip tekrar deneyin.</p>':'')+(SB.length?SB.map(webSubCard).join(""):'')+(L2.length?'<h2 style="font-size:calc(20px*var(--s-fz,1))">Siparişleriniz</h2>'+L2.map(webCard).join(""):'')+'</section></div>'}
function renderLogin(){var d=S.draft,up=S.acct&&S.acct.lmode==="up";
 var h='<div class="wrap s-col sec" style="padding-top:28px"><button class="btn ghost small" data-act="back-shop" style="justify-self:start">← Alışverişe dön</button><h2>'+(up?'Kayıt ol':'Giriş yap')+'</h2>';
 h+='<div class="acctabs" role="tablist"><button type="button" class="acctab'+(up?'':' on')+'" data-act="login-mode" data-id="in">Giriş yap</button><button type="button" class="acctab'+(up?' on':'')+'" data-act="login-mode" data-id="up">Kayıt ol</button></div>';
 h+='<form class="card" id="login-form" novalidate><label class="f" for="f-lphone">Cep telefonu numaranız</label>'+phBox("f-lphone",d.lphone||"",'data-draft="lphone"')+'<label class="f" for="f-lpass">'+(up?'Kendi belirleyeceğiniz şifre (en az 6 karakter)':'Şifreniz')+'</label><input class="in" id="f-lpass" type="password" autocomplete="'+(up?'new-password':'current-password')+'" minlength="6" style="width:100%">'+(up?'<label class="f" for="f-lpass2">Şifrenizi tekrar yazın</label><input class="in" id="f-lpass2" type="password" autocomplete="new-password" minlength="6" style="width:100%"><span class="ps-hint">Önceden abone olduysanız aynı telefon numarasıyla kayıt olun; aboneliğiniz hesabınıza kendiliğinden gelir.</span>':'<span class="ps-hint">İlk kez mi geliyorsunuz? Üstteki <b>Kayıt ol</b> sekmesini seçin.</span>')+'<div id="form-err" class="err" role="alert"></div><button class="btn" type="submit">'+(up?'Kayıt ol':'Giriş yap')+'</button>'+(!up&&SMS_ON?'<button type="button" class="btn ghost small" data-act="forgot-open" style="justify-self:center">Şifremi unuttum</button>':'')+'</form>';
 return h+'</div>';
}
/* ===== SMS ile kayıt, şifre yenileme ve numara doğrulama =====
   SMS ve sunucu işlevi (functions/index.js) ücretli Firebase planı ister; plan açılıp işlev ve custinfo kuralı kurulmadan SMS_ON açılmamalı. */
var SMS_ON=true,/* false yapılırsa SMS'siz eski kayıt geri gelir */SMS_URL="https://europe-west1-altin-kizlar.cloudfunctions.net/setPassword";
var SMS={st:"phone",mode:"up",p10:"",code:"",p1:"",p2:"",err:"",busy:"",at:0,conf:null,tok:"",rv:null};
var SMS_T={up:"Kayıt ol",forgot:"Şifremi unuttum",verify:"Numaranızı doğrulayın"};
function smsOpen(mode){SMS=Object.assign(SMS,{st:"phone",mode:mode,code:"",p1:"",p2:"",err:"",busy:"",conf:null,tok:""});if(mode==="verify")S.draft.lphone=fmtPhone(CUSTPH);custScreen="sms";render();window.scrollTo(0,0)}
function renderSms(){var up=SMS.mode==="up",st=SMS.st,dis=SMS.busy?' disabled':'';
 var h='<div class="wrap s-col sec" style="padding-top:28px"><button class="btn ghost small" data-act="'+(SMS.mode==="verify"?'account':'login-open')+'" style="justify-self:start">← Geri dön</button><h2>'+SMS_T[SMS.mode]+'</h2>';
 if(up&&st==="phone")h+='<div class="acctabs" role="tablist"><button type="button" class="acctab" data-act="login-open">Giriş yap</button><button type="button" class="acctab on">Kayıt ol</button></div>';
 h+='<form class="card" id="sms-form" novalidate>';
 if(st==="phone")h+='<label class="f" for="f-lphone">Cep telefonu numaranız</label>'+phBox("f-lphone",S.draft.lphone||"",'data-draft="lphone"'+(SMS.mode==="verify"?' readonly':''))+'<span class="ps-hint">Bu numaraya SMS ile 6 haneli bir kod göndereceğiz.'+(up?' Daha önce sipariş verdiyseniz aynı numarayı yazın, bilgileriniz karşınıza gelsin.':'')+'</span>';
 else if(st==="code")h+='<label class="f" for="sms-code">0'+esc(fmtPhone(SMS.p10))+' numarasına gelen 6 haneli kod</label><input class="inp" id="sms-code" data-sms="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" value="'+esc(SMS.code)+'" style="font-size:24px;letter-spacing:.3em"><div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn ghost small" data-act="sms-again"'+dis+'>Kodu tekrar gönder</button>'+(SMS.mode==="verify"?'':'<button type="button" class="btn ghost small" data-act="sms-phone"'+dis+'>Numarayı değiştir</button>')+'</div>';
 else h+='<div class="okbox"><b>Numaranız doğrulandı ✓</b></div><input type="text" autocomplete="username" value="0'+esc(SMS.p10)+'" hidden><label class="f" for="sms-p1">'+(up?'Şifre belirleyin':'Yeni şifreniz')+' (en az 6 karakter)</label><input class="inp" id="sms-p1" data-sms="p1" type="password" autocomplete="new-password" value="'+esc(SMS.p1)+'"><label class="f" for="sms-p2">Şifrenizi tekrar yazın</label><input class="inp" id="sms-p2" data-sms="p2" type="password" autocomplete="new-password" value="'+esc(SMS.p2)+'">';
 return h+'<div id="form-err" class="err" role="alert">'+esc(SMS.err)+'</div><button class="btn" type="submit"'+dis+'>'+(SMS.busy||(st==="phone"?'Kodu gönder':st==="code"?'Kodu onayla':up?'Kaydı tamamla':'Şifremi kaydet'))+'</button></form></div>'}
function smsApp(){return firebase.apps.filter(function(a){return a.name==="sms"})[0]||firebase.initializeApp(FB_CFG,"sms")}
function smsFail(e){var c=(e&&e.code)||"";SMS.busy="";SMS.err=c==="auth/invalid-verification-code"||c==="auth/missing-verification-code"?"Kod hatalı. SMS'teki 6 haneyi kontrol edin.":c==="auth/code-expired"||c==="expired"?"Kodun süresi doldu. Yeni kod isteyin.":c==="auth/too-many-requests"?"Çok fazla deneme yapıldı. Bir süre sonra tekrar deneyin.":c==="auth/invalid-phone-number"?"Telefon numarası geçerli değil.":c==="auth/network-request-failed"||c==="timeout"?"Bağlantı kurulamadı. İnternetinizi kontrol edip tekrar deneyin.":"İşlem tamamlanamadı ("+(c||"bağlantı")+"). Biraz sonra tekrar deneyin.";if(c==="expired"){SMS.st="phone";SMS.tok=""}if(custScreen==="sms")render()}
function smsBusy(t){SMS.busy=t;SMS.err="";render()}
function smsSend(){var p=SMS.mode==="verify"?CUSTPH:phDigits(S.draft.lphone||"");if(!phValid(p)){SMS.err="Telefon numaranızı başında 0 olmadan, 10 haneli yazın.";render();return}
 if(SMS.at&&SMS.p10===p&&Date.now()-SMS.at<45000){if(SMS.conf){SMS.st="code";SMS.err="Kod az önce gönderildi. Gelmediyse bir dakika sonra tekrar isteyin.";render();return}}
 SMS.p10=p;smsBusy("Gönderiliyor…");var ap=smsApp(),box=document.getElementById("sms-rc");if(SMS.rv){try{SMS.rv.clear()}catch(e){}SMS.rv=null}if(box)box.remove();box=document.createElement("div");box.id="sms-rc";document.body.appendChild(box);
 ap.auth().languageCode="tr";ap.auth().setPersistence(firebase.auth.Auth.Persistence.NONE).then(function(){SMS.rv=new firebase.auth.RecaptchaVerifier(box,{size:"invisible"},ap);return ap.auth().signInWithPhoneNumber("+90"+p,SMS.rv)}).then(function(c){SMS.conf=c;SMS.at=Date.now();SMS.busy="";SMS.code="";SMS.st="code";if(custScreen==="sms"){render();var i=document.getElementById("sms-code");if(i)i.focus()}}).catch(smsFail)}
function smsSubmit(){if(SMS.busy)return;if(SMS.st==="phone"){smsSend();return}
 if(SMS.st==="code"){var k=SMS.code.replace(/\D/g,"");if(k.length!==6||!SMS.conf){SMS.err="SMS'teki 6 haneli kodu yazın.";render();return}smsBusy("Kontrol ediliyor…");SMS.conf.confirm(k).then(function(r){return r.user.getIdToken()}).then(function(t){SMS.tok=t;SMS.busy="";SMS.st="pass";render()}).catch(smsFail);return}
 if(SMS.p1.length<6){SMS.err="Şifreniz en az 6 karakter olmalı.";render();return}if(SMS.p1!==SMS.p2){SMS.err="İki şifre aynı değil. Tekrar yazın.";render();return}
 smsBusy("Kaydediliyor…");var au=FA(),cu=au.currentUser,p10=SMS.p10,pw=SMS.p1,md=SMS.mode;
 (cu&&cu.isAnonymous?cu.getIdToken().catch(function(){return ""}):Promise.resolve("")).then(function(an){return tmo(fetch(SMS_URL,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+SMS.tok},body:JSON.stringify({password:pw,anonToken:an})}),30000)}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){if(!r.ok)throw {code:j.error||"sunucu"}})}).then(function(){return au.signInWithEmailAndPassword(p10+CUSTDOM,pw)}).then(function(){
  SMS=Object.assign(SMS,{st:"phone",code:"",p1:"",p2:"",err:"",busy:"",conf:null,tok:"",at:0});smsApp().auth().signOut().catch(function(){});CUSTPH="";custAuthSet(au.currentUser);S.draft.phone=fmtPhone(p10);S.draft.lphone="";S.acct=Object.assign({},S.acct,{phone:p10,tab:"menu",lmode:"in"});custScreen="shop";TEYASK=true;save();render();window.scrollTo(0,0);toast(md==="up"?"Kayıt tamamlandı. Hoş geldiniz!":"Şifreniz kaydedildi. Hoş geldiniz!");teyMaybe()}).catch(smsFail)}
/* ===== Kayıtlı müşterinin bilgi ve abonelik onayı ===== custinfo'yu yalnızca numarası doğrulanmış hesap okuyabilir */
var CI=null,TEYASK=false,TEYBUSY="";
function ciLoad(u){CI=null;if(!SMS_ON||!CUSTPH||!u||!u.emailVerified)return;var ph=CUSTPH;FS().doc("custinfo/"+ph).get().then(function(d){if(ph!==CUSTPH)return;CI=d.exists?fsDec(d.data()):{};teyMaybe();softRender()},function(){})}
function teyDone(part){return !!((CI&&CI.chk&&CI.chk[part])||MYWEB.some(function(w){return w.kind==="teyit"?w.part===part:part==="abo"?w.kind==="abone"&&!w.link:!!w.saveAddr}))}
function teyNeed(){return !!(CI&&CI.cid&&MYWEBOK&&(!teyDone("adr")||(mySubs().length&&!teyDone("abo"))))}
function teyMaybe(){if(TEYASK&&custScreen==="shop"&&teyNeed()){TEYASK=false;custScreen="teyit";render();window.scrollTo(0,0)}}
function teySend(part){if(TEYBUSY)return;TEYBUSY=part;rerenderForm();tmo(FS().collection("weborders").add({uid:AUTHUID,kind:"teyit",part:part,status:"yeni",at:Date.now(),phone:"0"+fmtPhone(CUSTPH),cid:(CI&&CI.cid)||"",name:(CI&&CI.name)||"",items:{},abs:S.demo.abs}),20000).then(function(){TEYBUSY="";CI=CI||{};CI.chk=Object.assign({},CI.chk);CI.chk[part]=Date.now();rerenderForm();if(custScreen==="teyit"&&!teyNeed()){custScreen="shop";render();window.scrollTo(0,0);toast("Teşekkür ederiz, bilgileriniz onaylandı.")}},function(e){TEYBUSY="";rerenderForm();toast("Gönderilemedi ("+(e&&e.code||"bağlantı")+"). Tekrar deneyin.")})}
function ciAddr(){var a=(CI&&CI.addr)||{},s=[a.mahalle&&String(a.street||"").indexOf(a.mahalle)<0?a.mahalle+" Mah.":"",a.street,a.ilce&&String(a.street||"").indexOf(a.ilce)<0?a.ilce:""].filter(Boolean).join(", ");return esc(s||"Adres kayıtlı değil")+([a.bina,a.blok,a.daire].some(Boolean)?'<br>'+[a.bina?'Bina '+esc(a.bina):'',a.blok&&!/^yok$/i.test(a.blok)?esc(a.blok):'',a.daire?'Daire '+esc(a.daire):''].filter(Boolean).join(' · '):'')+(a.tarif?'<br><span class="muted">'+esc(a.tarif)+'</span>':'')}
function teyBtns(part,edit){return teyDone(part)?'<div class="okbox"><b>Onayladınız ✓</b></div>':'<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" data-act="tey-ok" data-id="'+part+'"'+(TEYBUSY?' disabled':'')+'>'+(TEYBUSY===part?'Gönderiliyor…':'Evet, doğru')+'</button><button class="btn ghost" data-act="'+edit+'">Değiştirmek istiyorum</button></div>'}
function renderTeyit(){var sb=mySubs()[0],its=sb?S.products.filter(function(p){return (sb.items||{})[p.id]}).map(function(p){return '<li><b class="num">'+sb.items[p.id]+' ×</b> '+subPN(p)+'</li>'}).join(""):"";
 return '<div class="wrap s-col sec" style="padding-top:28px"><h2>Bilgileriniz doğru mu?</h2><p class="muted" style="margin:0">Numaranız bizde kayıtlı. Teslimatın doğru yapılması için aşağıdaki bilgileri kontrol edin.</p>'+
  '<div class="card" style="gap:10px"><b>Ad ve teslimat adresi</b><div style="font-size:calc(17px*var(--s-fz,1));line-height:1.5"><b>'+esc(CI&&CI.name||"")+'</b><br>'+ciAddr()+'</div>'+teyBtns("adr","tey-adr")+'</div>'+
  (sb?'<div class="card" style="gap:10px"><b>Haftalık aboneliğiniz</b><div style="font-size:calc(17px*var(--s-fz,1))">Her <b>'+GUN[sb.day]+'</b>'+(sb.active===false?' · durduruldu':'')+'</div><ul style="margin:0;padding-left:20px;display:grid;gap:4px">'+its+'</ul>'+teyBtns("abo","tey-abo")+'</div>':'')+'</div>'}
function teyBar(){if(!SMS_ON||!CUSTPH)return "";var u=FA().currentUser;if(u&&!u.emailVerified)return '<div class="delivery-pill">Numaranızı SMS ile doğrulayın; kayıtlı adresinizi görüp onaylayabilirsiniz. <button class="btn small" data-act="sms-verify">Doğrula</button></div>';return teyNeed()?'<div class="delivery-pill">Kayıtlı bilgilerinizi henüz onaylamadınız. <button class="btn small" data-act="tey-open">Kontrol et</button></div>':""}
function acctTab(){var t=S.acct&&S.acct.tab;return t==="abo"||t==="adr"||t==="gec"?t:"sip"}
function pastOrders(){var web=MYWEB.filter(function(w){return w.kind!=="abone"&&w.kind!=="yedek"&&w.kind!=="adres"&&w.kind!=="teyit"&&w.kind!=="yorum"&&(w.status==="teslim"||w.status==="iptal")}),seen={},out=[];
 web.forEach(function(w){out.push({abs:w.abs||0,at:w.at||0,html:webCard(w)});if(w.no)seen[String(w.no)]=1});
 ((CD&&CD.orders)||[]).forEach(function(o){if(o.no&&seen[String(o.no)])return;if(!o.no&&web.some(function(w){return w.status==="teslim"&&w.abs===o.abs&&JSON.stringify(normItems(w.items||{}))===JSON.stringify(o.items||{})}))return;
  out.push({abs:o.abs||0,at:0,html:'<div class="card webord"><div class="row" style="justify-content:space-between"><b>'+dayLabel(o.abs)+'</b><span class="chip c-ok">Teslim edildi</span></div><div class="muted">'+esc(itemsText(S,o.items||{}))+'</div><div class="row" style="justify-content:space-between"><span>'+(o.pay==="havale"?"Havale / EFT":"Kapıda nakit")+(o.no?' · Sipariş no '+o.no:'')+'</span><b class="num">'+tl(o.total||0)+'</b></div></div>'})});
 return out.sort(function(x,y){return (y.abs-x.abs)||(y.at-x.at)}).slice(0,60)}
function adrPanel(){var pb=loggedIn()&&PB[S.acct.phone],d=S.draft,last=MYWEB.filter(function(w){return w.kind==="adres"}).sort(function(x,y){return y.at-x.at})[0];
 if(!pb)return '<div class="card"><p class="muted" style="margin:0">Bu numara için kayıtlı adres bulunamadı. İlk siparişinizde adresiniz kaydedilir.</p></div>';
 var h='<div class="card" style="gap:8px"><b>Kayıtlı adresiniz</b><div style="font-size:calc(17px*var(--s-fz,1));line-height:1.5"><b>'+esc(pb.name)+'</b><br>'+esc(pbAddr(pb))+'</div>'+(last&&last.status==="yeni"?'<div class="delivery-pill">Yeni adresiniz alındı, kısa süre içinde kayıtlara işlenecek.</div>':'');
 if(!d.adrEd)return h+'<button class="btn small" data-act="adr-edit" style="justify-self:start">Adresimi güncelle</button><p class="muted" style="font-size:calc(13px*var(--s-fz,1));margin:0">Adresinizi değiştirirseniz henüz yola çıkmamış siparişleriniz ve aboneliğiniz yeni adrese teslim edilir.</p></div>';
 return h+'</div><form class="card" id="adr-form" novalidate><b>Yeni adresiniz</b>'+(CI&&CI.cid?'<label class="f">Adınız soyadınız<input class="inp" id="f-newname" data-draft="newName" maxlength="60" autocomplete="name" value="'+esc(d.newName==null?CI.name:d.newName)+'"></label>':'')+addrFields(d)+'<div id="form-err" class="err" role="alert"></div><div class="row" style="gap:8px"><button class="btn" type="submit">Adresimi güncelle</button><button type="button" class="btn ghost" data-act="adr-cancel">Vazgeç</button></div></form>'}
function adrClear(){var d=S.draft;d.adrEd=false;d.alt=false;["ilce","mah","zone","street","bina","blok","daire","tarif","lat","lng","pinSrc","revSug","findMsg","view","streetAuto","newName"].forEach(function(k){delete d[k]})}
function webAddrSave(){var d=S.draft,er=validateAddr(),box=document.getElementById("form-err");if(er.length){if(box)box.textContent=er.join(" ");return}
 var kc=knownCust(),a=effAddr(),btn=document.querySelector('#adr-form button[type=submit]');
 var w={uid:AUTHUID,kind:"adres",status:"yeni",at:Date.now(),phone:"0"+fmtPhone(phDigits(d.phone)),cid:kc?kc.id:"",name:kc?kc.name:"",items:{},abs:S.demo.abs,saveAddr:true,addr:{zone:a.zone||"",ilce:d.ilce||"",mahalle:d.mah&&d.mah!=="__yok"?d.mah:"",street:a.street||"",bina:a.bina||"",blok:a.blok||"",daire:a.daire||"",tarif:a.tarif||"",lat:+a.lat||null,lng:+a.lng||null,pinSrc:d.pinSrc||""}};
 var nn=CI&&CI.cid&&d.newName!=null?String(d.newName).trim():"";if(nn&&nn!==CI.name)w.newName=nn.slice(0,60);
 if(btn){btn.disabled=true;btn.textContent="Gönderiliyor…"}
 FS().collection("weborders").add(w).then(function(){var p10=phDigits(d.phone);if(CI&&CI.cid){CI.addr=Object.assign({},w.addr);if(w.newName)CI.name=w.newName;var tn=teyNeed();CI.chk=Object.assign({},CI.chk,{adr:Date.now()});if(tn&&teyNeed())custScreen="teyit"}if(PB[p10]){PB[p10].mahalle=w.addr.mahalle;PB[p10].st=w.addr.street;PB[p10].zone=w.addr.zone}adrClear();save();rerenderForm();toast("Yeni adresiniz alındı.")},function(e){if(btn){btn.disabled=false;btn.textContent="Adresimi güncelle"}if(box)box.textContent="Gönderilemedi ("+(e&&e.code||"bağlantı")+"). İnternetinizi kontrol edip tekrar deneyin."})}
function renderPubAccount(){if(loggedIn())pbGet(S.acct.phone);var tab=acctTab(),SB=mySubs(),all=MYWEB.filter(function(w){return w.kind!=="abone"&&w.kind!=="yedek"&&w.kind!=="adres"&&w.kind!=="teyit"&&w.kind!=="yorum"&&w.status!=="teslim"&&w.status!=="iptal"}).sort(function(x,y){return (y.at||0)-(x.at||0)}),pb=loggedIn()&&PB[S.acct.phone];
 var h='<div class="wrap s-col sec" style="padding-top:24px"><button class="btn ghost small" data-act="back-shop" style="justify-self:start">← Ürünlere dön</button><h1 style="font-size:calc(26px*var(--s-fz,1))">Hesabım</h1>'+(pb?'<p style="margin:0">Merhaba <b>'+esc(myName(pb))+'</b></p>':'')+(!CUSTPH?'<div class="delivery-pill">Hesabınızı şifreyle koruyun; her cihazdan girin, aboneliğiniz kaybolmasın. <button class="btn small" data-act="login-up">Kayıt ol</button></div>':'')+teyBar()+
  '<div class="acctabs" role="tablist">'+[["sip","Siparişlerim"],["gec","Geçmiş siparişlerim"],["abo","Aboneliğim"],["adr","Adresim"]].map(function(t){return '<button type="button" role="tab" class="acctab'+(tab===t[0]?' on':'')+'" aria-selected="'+(tab===t[0])+'" data-act="ac-tab" data-id="'+t[0]+'">'+t[1]+(t[0]==="abo"&&SB.length?' <i class="cdot"></i>':'')+'</button>'}).join("")+'</div>';
 if(tab==="sip"){
  h+=all.length?all.map(webCard).join(""):(MYWEBERR?'<p class="muted">Siparişleriniz okunamadı ('+esc(MYWEBERR)+'). Sayfayı yenileyip tekrar deneyin; sorun sürerse bize WhatsApp\'tan yazın.</p>':(S.draft&&S.draft.justWeb?'<p class="muted">Siparişiniz alındı; birkaç saniye içinde burada görünecek.</p>':(pastOrders().length?'<p class="muted">Bekleyen siparişiniz yok. Eski siparişleriniz için <b>Geçmiş siparişlerim</b> sekmesine bakın.</p>':'<p class="muted">Bu telefondan henüz sipariş verilmedi.</p>')));
 }else if(tab==="gec"){
  var PO=pastOrders();h+=PO.length?PO.map(function(x){return x.html}).join(""):(MYWEBERR?'<p class="muted">Siparişleriniz okunamadı ('+esc(MYWEBERR)+'). Sayfayı yenileyip tekrar deneyin.</p>':'<p class="muted">Henüz teslim edilmiş siparişiniz yok.</p>');
 }else if(tab==="abo"){
  h+=SB.length?SB.map(webSubCard).join(""):'<div class="card"><p class="muted" style="margin:0">Henüz haftalık aboneliğiniz yok. Sütünüz her hafta seçtiğiniz gün kendiliğinden gelsin.</p><button class="btn" data-act="start-sub" style="justify-self:start">Haftalık abone ol</button></div>';
 }else h+=adrPanel();
 return h+'<div style="border-top:1.5px solid var(--s-line);padding-top:14px;display:grid;gap:6px;justify-items:start"><button class="btn ghost small" data-act="pub-logout">Hesaptan çıkış yap</button><span class="muted" style="font-size:calc(12.5px*var(--s-fz,1))">Ortak kullandığınız bir telefondaysanız çıkış yapın; siparişleriniz ve kayıtlı bilgileriniz bu telefonda görünmez olur.</span></div></div>'}
var PUBMEDIA=null;
var IDBH=null,IDBW=[];function idbOpen(cb){if(IDBH)return cb(IDBH);if(IDBH===false)return cb(null);IDBW.push(cb);if(IDBW.length>1)return;function done(d){IDBH=d||false;var w=IDBW;IDBW=[];w.forEach(function(f){f(d||null)})}try{var r=indexedDB.open("ak-media",1);r.onupgradeneeded=function(){r.result.createObjectStore("m")};r.onsuccess=function(){done(r.result)};r.onerror=function(){done(null)}}catch(e){done(null)}}
function idbGet(id,cb){idbOpen(function(d){if(!d)return cb(null);try{var q=d.transaction("m").objectStore("m").get(id);q.onsuccess=function(){cb(q.result||null)};q.onerror=function(){cb(null)}}catch(e){cb(null)}})}
function idbPut(id,v){idbOpen(function(d){if(!d)return;try{d.transaction("m","readwrite").objectStore("m").put(v,id)}catch(e){}})}
function idbPrune(keep){idbOpen(function(d){if(!d)return;try{var os=d.transaction("m","readwrite").objectStore("m"),q=os.openCursor();q.onsuccess=function(){var c=q.result;if(!c)return;if(!keep[c.key])c.delete();c.continue()}}catch(e){}})}
function mediaLoader(db){var asked={},none={},queue=[],busy=0,T=null,failed=false,fb=false;
 function paint(){if(T)return;T=setTimeout(function(){T=null;softRender();applyBg()},50)}
 function fallback(){if(fb)return;fb=true;db.collection("media").onSnapshot(function(sn){sn.docChanges().forEach(function(c){if(c.type==="removed")delete MEDIA[c.doc.id];else MEDIA[c.doc.id]=(c.doc.data()||{}).d||""});Object.keys(asked).forEach(function(id){if(!MEDIA[id])none[id]=1});paint()},function(){})}
 function pump(){while(busy<3&&queue.length){(function(id){busy++;
  idbGet(id,function(v){if(v){MEDIA[id]=v;busy--;paint();pump();return}
   db.collection("media").doc(id).get().then(function(d){var x=d.exists?((d.data()||{}).d||""):"";if(x){MEDIA[id]=x;idbPut(id,x)}else none[id]=1;busy--;paint();pump()},function(){busy--;if(!failed){failed=true;fallback()}pump()})})})(queue.shift())}}
 /* Açılış ekranı, tasarımın görselleri (logo, üst fotoğraf, zemin) inip çözülene kadar kalır; bağlantı çok yavaşsa en çok 8 saniye */
 var ids0=[];function pending(){return ids0.some(function(id){return !MEDIA[id]&&!none[id]})}
 return{pending:pending,first:function(done){var ids=ids0,end=Date.now()+8000;
   (function chk(){if(Date.now()<end&&pending()){setTimeout(chk,50);return}
    var dec=Promise.all(ids.filter(function(id){return MEDIA[id]}).map(function(id){var im=new Image();im.src=U("m:"+id);return im.decode?im.decode().catch(function(){}):null}));
    Promise.race([dec,new Promise(function(r){setTimeout(r,1500)})]).then(done)})()},
  want:function(b){var t0=Object.assign({},b.theme&&b.theme.pub),m0,r0=/"m:([A-Za-z0-9]+)"/g;delete t0.prod;t0=JSON.stringify([t0,b.layout]);ids0=[];while((m0=r0.exec(t0)))if(ids0.indexOf(m0[1])<0)ids0.push(m0[1]);
   var ids=[],seen={},m,re=/"m:([A-Za-z0-9]+)"/g,t=JSON.stringify([b.theme,b.products,b.layout,b.texts,b.tstyle,b.pubText,b.reviews,b.campaigns,b.faq,b.contact]);
  while((m=re.exec(t))){if(!seen[m[1]]){seen[m[1]]=1;ids.push(m[1])}}
  ids.forEach(function(id){if(MEDIA[id]||asked[id])return;asked[id]=1;queue.push(id)});pump();idbPrune(seen)}}}
function applyPublic(b){if(PUBMEDIA)try{PUBMEDIA.want(b)}catch(e){};["products","zones","zonePoly","mahZone","mahNames","ilMah","ilceZone","contact","texts","tstyle","layout","pubText","faq","campaigns","reviews","closed"].forEach(function(k){if(b[k]!==undefined)S[k]=JSON.parse(JSON.stringify(b[k]))});if(b.theme&&b.theme.pub)S.theme.pub=b.theme.pub;if(b.settings)Object.assign(S.settings,b.settings);PUBAVAIL=b.avail||{};PUBPOOL=b.pools||{}}
function startPublic(){document.body.classList.add("pub");gmLoad();var msg=document.getElementById("lg-msg");var fm=document.getElementById("lg-form");if(fm)fm.hidden=true;var sb=document.querySelector("#beta-load .lgsub");if(sb)sb.textContent="Jersey süt çiftliği";msg.textContent="Yükleniyor…";var db=FS(),gotPub=false;
 var anonOnce=FA().onAuthStateChanged(function(u){anonOnce();if(!u)FA().signInAnonymously().catch(function(){})});
 S.customers=[];S.orders=[];S.subs=[];PUBMEDIA=mediaLoader(db);db.doc("public/site").onSnapshot(function(d){if(!d.exists){msg.textContent="Site hazırlanıyor, lütfen daha sonra tekrar deneyin.";return}applyPublic(fsDec(d.data()));if(!gotPub){gotPub=true;PUBREADY=true;setView("musteri");PUBMEDIA.first(function(){var ov=document.getElementById("beta-load");softRender();applyBg();if(!ov)return;ov.classList.add("bitti");setTimeout(function(){ov.remove()},300)})}softRender();applyBg()},function(){msg.textContent="Bağlantı kurulamadı. İnternetinizi kontrol edip sayfayı yenileyin."});
 db.doc("public/vehicle").onSnapshot(function(d){PUBVEH=d.exists?d.data():null;softRender()},function(){});
 db.collection("stockres").onSnapshot(function(sn){var o={};sn.forEach(function(d){o[+d.id]=d.data()});PUBRESV=o;softRender()},function(){});
 FA().onAuthStateChanged(function(u){if(u)custAuthSet(u);if(!u||AUTHUID===u.uid)return;AUTHUID=u.uid;MYWEBALL=[];MYWEB=[];MYWEBOK=false;myWebListen(db,u.uid,0)})}
var MYWEBERR="",MYWEBOK=false;
function custAuthSet(u){var ph=(u&&u.email&&u.email.slice(-CUSTDOM.length)===CUSTDOM)?u.email.slice(0,-CUSTDOM.length):"";if(ph===CUSTPH)return;CUSTPH=ph;CD=null;CDLINK=false;if(ph){S.acct=Object.assign({},S.acct,{phone:ph});try{save()}catch(e){}FS().doc("custdata/"+ph).get().then(function(d){CD=d.exists?fsDec(d.data()):{};try{cdLink()}catch(e){}softRender()},function(){CD={};softRender()})}ciLoad(u);softRender()}
function myName(pb){return (CD&&CD.name)||String((pb&&pb.name)||"")}
/* custdata yönetici paneli yazana kadar eski kalır: müşterinin iptal ettiği abonelik oradan geri gelmemeli */
function cdSubs(){if(!CD||!CD.subs)return [];var C=MYWEB.filter(function(w){return w.kind==="abone"&&w.cancelled});if(C.some(function(w){return !w.subId&&(w.status==="yeni"||w.status==="isleniyor")}))return [];return CD.subs.filter(function(x){return x.active!==false&&!C.some(function(w){return w.subId===x.id})})}
function mySubs(){var r=MYWEB.filter(function(w){return w.kind==="abone"&&w.status!=="iptal"&&!w.cancelled});if(!r.length&&CUSTPH&&MYWEBOK)r=cdSubs().map(function(x){return {id:"cd-"+x.id,kind:"abone",status:"alindi",day:x.day,items:x.items||{},active:true,skip:x.skip||[],cd:true,at:0}});return r}
function cdLink(){if(CDLINK||!CUSTPH||!MYWEBOK||!CD||!CD.subs||!AUTHUID)return;if(MYWEB.some(function(w){return w.kind==="abone"&&!w.cancelled&&w.status!=="iptal"}))return;var sb=cdSubs()[0];if(!sb)return;CDLINK=true;FS().collection("weborders").add({uid:AUTHUID,kind:"abone",status:"yeni",at:Date.now(),phone:"0"+fmtPhone(CUSTPH),cid:CD.cid||"",name:CD.name||"",items:sb.items||{},day:+sb.day,active:true,skip:sb.skip||[],abs:S.demo.abs,link:true}).catch(function(){CDLINK=false})}
var MYWEBALL=null;function mwRefresh(){if(!MYWEBALL)return;var lp=(S.acct&&S.acct.phone)?phDigits(S.acct.phone):"";MYWEB=lp?MYWEBALL.filter(function(w){return phDigits(w.phone)===lp}):MYWEBALL.slice()}
function myWebListen(db,uid,n){if(MYWEBUN){try{MYWEBUN()}catch(e){}MYWEBUN=null}MYWEBUN=db.collection("weborders").where("uid","==",uid).onSnapshot(function(sn){MYWEBOK=true;MYWEBERR="";MYWEBALL=sn.docs.map(function(x){var o=x.data();o.id=x.id;return o});mwRefresh();try{cdLink()}catch(e){}teyMaybe();var j=S.draft&&S.draft.justWeb;if(j&&MYWEB.some(function(w){return w.id===j&&w.status!=="yeni"&&w.status!=="isleniyor"})){delete S.draft.justWeb;try{save()}catch(e){}}softRender()},function(e){MYWEBERR=(e&&e.code)||"hata";if(n<2)setTimeout(function(){myWebListen(db,uid,n+1)},4000);softRender()})}
function webDismiss(){if(S.draft){delete S.draft.justWeb;delete S.draft.justSub}try{save()}catch(e){}render()}
/* ===== YÖNETİM: herkese açık bilgi, telefon defteri, web siparişleri, personel ===== */
function publicDoc(){var T=S.demo.abs,av={},pl={};for(var k=0;k<28;k++){var a=T+k;if(!serviceDay(a))continue;var m={};S.products.forEach(function(p){m[p.id]=availDay(p,a)});av[a]=m;var q={};S.products.forEach(function(p){if(q[p.stock]===undefined)q[p.stock]=Math.max(0,remOn(a,p.stock))});pl[a]=q}
 var o={v:1,at:T,avail:av,pools:pl,reviews:(S.reviews||[]).filter(function(r){return r.ok}),theme:{pub:S.theme.pub}};["products","zones","zonePoly","mahZone","mahNames","ilMah","ilceZone","contact","texts","tstyle","layout","pubText","faq","campaigns"].forEach(function(k){o[k]=S[k]===undefined?null:S[k]});o.closed=S.closed||{};
 var st=S.settings||{},ps={};["cutoff","depart","cod","havale","card","iban","surOn","surDisc","notifyWin","pRatio"].forEach(function(k){if(st[k]!==undefined)ps[k]=st[k]});o.settings=ps;return o}
function phonebookTasks(tasks){synced.p=synced.p||{};S.customers.forEach(function(c){var p10=phDigits(c.phone);if(p10.length!==10)return;var b={m:maskName(c.name),z:c.zone||"",mh:c.mahalle||mahOf(c.street)||"",st:c.street||"",cid:c.id,pos:!c.noPos,mem:!!c.member},j=JSON.stringify(b);if(synced.p[p10]!==j)tasks.push(function(){return wr("phonebook/"+p10,b).then(function(){synced.p[p10]=j})})})}
function custdataTasks(tasks){synced.cd=synced.cd||{};S.customers.forEach(function(c){var p10=phDigits(c.phone);if(p10.length!==10)return;var b={name:c.name||"",cid:c.id,subs:S.subs.filter(function(x){return x.cid===c.id}).map(function(x){return {id:x.id,day:x.day,items:x.items||{},active:!!x.active,skip:(x.skip||[]).slice()}}),orders:S.orders.filter(function(o){return o.cid===c.id&&o.status==="teslim"&&!o.archived}).sort(function(x,y){return (y.abs||0)-(x.abs||0)}).slice(0,40).map(function(o){return {id:o.id,abs:o.abs,items:normItems(o.items||{}),total:+o.total||0,pay:o.pay||"",no:o.no||0}})},j=JSON.stringify(b);if(synced.cd[p10]!==j)tasks.push(function(){return wr("custdata/"+p10,b).then(function(){synced.cd[p10]=j})})})}
function custinfoTasks(tasks){if(!SMS_ON)return;synced.ci=synced.ci||{};S.customers.forEach(function(c){var p10=phDigits(c.phone);if(p10.length!==10)return;var a={};["zone","ilce","mahalle","street","bina","blok","daire","tarif"].forEach(function(k){a[k]=c[k]||""});a.lat=c.noPos||c.lat==null?null:+c.lat;a.lng=c.noPos||c.lng==null?null:+c.lng;var b={cid:c.id,name:c.name||"",addr:a,chk:c.chk||{}},j=JSON.stringify(b);if(synced.ci[p10]!==j)tasks.push(function(){return wr("custinfo/"+p10,b).then(function(){synced.ci[p10]=j})})})}
function chkText(c){var k=c.chk||{},f=function(t){return t?'✓ '+new Date(t).toLocaleDateString("tr-TR"):'bekleniyor'};return '<div class="note">Müşteri onayı · Bilgiler: <b>'+f(k.adr)+'</b>'+(ceSubOf(c)?' · Abonelik: <b>'+f(k.abo)+'</b>':'')+'</div>'}
function webStatusTasks(tasks){S.orders.forEach(function(o){if(!o.web)return;var ws=o.status==="teslim"?"teslim":o.status==="iptal"?"iptal":null;if(ws&&o.webSt!==ws){tasks.push(function(){return tmo(DB.doc("weborders/"+o.web).update({status:ws}),20000).then(function(){o.webSt=ws;save()})})}})}
function findCustByPhone(ph){var p10=phDigits(ph);return S.customers.filter(function(c){return phDigits(c.phone)===p10})[0]}
function processWeb(doc){var w=doc.data(),ref=DB.doc("weborders/"+doc.id),st0=w.status,claim=st0==="yeni"?"isleniyor":"iptal-isleniyor";
 FS().runTransaction(function(tx){return tx.get(ref).then(function(s2){if(!s2.exists||s2.data().status!==st0)throw "taken";w=s2.data();tx.update(ref,{status:claim})})}).then(function(){
  if(st0==="iptal-istek"){var o0=byId(w.oid);if(o0&&o0.status==="bekliyor"){cancelOrder(o0,"admin")}ref.update({status:"iptal"});save();softRender();toast(w.name+" siparişini iptal etti.");return}
  var c=(w.cid&&S.customers.filter(function(x){return x.id===w.cid})[0])||findCustByPhone(w.phone),A=w.addr;
  /* Panel görmeden iptal edilmiş abonelik: yeni abone açma, varsa eskisini kapat (sonradan yeniden abone olduysa dokunma) */
  if(w.kind==="abone"&&w.cancelled){var xs=c&&S.subs.filter(function(x){return x.cid===c.id})[0];if(xs&&(xs.webAt||0)>(w.chAt||0))xs=null;ref.update({status:"alindi",subId:xs?xs.id:""});if(xs){var fr=subEnd(xs);save();softRender();toast(c.name+" aboneliğini iptal etti"+(fr?"; stok geri eklendi.":"."))}return}
  if(w.kind==="teyit"){if(c&&/^(adr|abo)$/.test(w.part)){c.chk=Object.assign({},c.chk);c.chk[w.part]=Math.min(+w.at||Date.now(),Date.now());save();softRender();toast(c.name+(w.part==="adr"?" bilgilerini":" aboneliğini")+" onayladı.")}ref.update({status:"alindi"});return}
  if(!c){c={id:"c"+uid(),name:w.name||"İsimsiz",phone:w.phone,zone:(A&&A.zone)||"",ilce:(A&&A.ilce)||"",mahalle:(A&&A.mahalle)||"",street:(A&&A.street)||"",bina:(A&&A.bina)||"",blok:(A&&A.blok)||"",daire:(A&&A.daire)||"",tarif:(A&&A.tarif)||"",note:w.note||"",lat:A&&A.lat?A.lat:null,lng:A&&A.lng?A.lng:null,noPos:!(A&&A.lat),posManual:!!(A&&A.lat&&(!A.pinSrc||A.pinSrc==="elle"||A.pinSrc==="gps")),geoLv:A&&A.pinSrc?A.pinSrc.replace("oto-",""):"",member:false,lastDaysAgo:0,web:true};S.customers.push(c)}
  else if(A&&w.saveAddr){c.changed={at:Date.now(),seen:false,old:{zone:c.zone,street:c.street,bina:c.bina,blok:c.blok||"",daire:c.daire,mahalle:c.mahalle||"",lat:c.lat,lng:c.lng}};["zone","ilce","mahalle","street","bina","blok","daire","tarif"].forEach(function(k){if(A[k])c[k]=A[k]});if(A.lat){var man=!A.pinSrc||A.pinSrc==="elle"||A.pinSrc==="gps";setCustPos(c,{lat:A.lat,lng:A.lng},man);if(!man)c.geoLv=A.pinSrc.replace("oto-","")}}
  
  if(w.kind==="adres"){if(w.newName&&c)c.name=String(w.newName).trim().slice(0,60)||c.name;c.chk=Object.assign({},c.chk,{adr:Math.min(+w.at||Date.now(),Date.now())});var oz=c.changed&&c.changed.old?c.changed.old.zone:"",zch=oz!==c.zone;
   S.orders.forEach(function(o){if(o.cid!==c.id||o.status!=="bekliyor")return;if(o.abs<S.demo.abs||(o.abs===S.demo.abs&&S.demo.min>=cutoffMin()))return;["name","zone","street","bina","blok","daire","tarif","lat","lng"].forEach(function(k){o[k]=c[k]});if(zch&&!o.sub){var z=zoneBy(c.zone);if(z&&z.days.indexOf(wd(o.abs))<0){var nd=nextDelivery(c.zone);if(nd!==null)o.abs=nd}}});
   if(zch){var z2=zoneBy(c.zone);S.subs.forEach(function(s2){if(s2.cid!==c.id||!z2||!z2.days.length||z2.days.indexOf(s2.day)>=0)return;s2.day=sortDays(z2.days)[0];s2.webAt=Date.now();delete S.subDraft[s2.id];syncSubOrder(s2);if(s2.web)DB.doc("weborders/"+s2.web).update({day:s2.day,chAt:s2.webAt}).catch(function(){})})}
   ref.update({status:"alindi"});save();softRender();toast(c.name+" adresini güncelledi.");return}
  if(w.kind==="abone"){var ex=S.subs.filter(function(x){return x.cid===c.id})[0];if(ex){ex.day=+w.day;ex.items=Object.assign({},w.items);ex.active=w.active!==false;ex.skip=w.skip?w.skip.slice():[];ex.web=doc.id;ex.webAt=w.chAt||Date.now();delete S.subDraft[ex.id];syncSubOrder(ex);genSubs(S.demo.abs);ref.update({status:"alindi",subId:ex.id});save();softRender();toast(c.name+" aboneliğini yeniledi.");return}}
  if(w.kind==="abone"){var sb={id:"s"+uid(),cid:c.id,day:+w.day,items:Object.assign({},w.items),active:w.active!==false,skip:(w.skip||[]).slice(),web:doc.id,webAt:w.chAt||0};S.subs.push(sb);c.lastDaysAgo=0;ref.update({status:"alindi",subId:sb.id});genSubs(S.demo.abs);save();softRender();toast("Yeni abone: "+c.name+" · her "+GUN[sb.day]);return}
  /* Eski sayfası açık kalmış telefondan gelen yedek liste isteği: ürünü yok, sipariş açılmaz */
  if(!Object.keys(w.items||{}).length){c.lastDaysAgo=0;ref.update({status:"alindi"});save();softRender();toast(c.name+" eski sayfadan yedek listeye yazılmak istedi. Yedek liste artık yok; kendisine haber verin.");return}
  c.lastDaysAgo=0;var base=(A&&!w.saveAddr)?Object.assign({},c,A,{id:c.id}):c;
  var o=addOrder(S,base,Object.assign({},w.items),w.pay==="havale"?"havale":"kapida",w.abs,{discount:Math.max(0,Math.min(orderTotal(S,w.items),+w.discount||0)),min:S.demo.min});o.paid=false;if(o.discount&&w.code)o.camp=String(w.code).slice(0,160);o.web=doc.id;o.webSt="";if(w.note)o.note=w.note;applyStock(S,o.items,-1);releaseRes(w);
  ref.update({status:"alindi",no:o.no,oid:o.id});save();softRender();toast("Yeni web siparişi: "+o.name+" · "+dayLabel(o.abs))},function(){})}
/* Dışarıdan gelen metin: kimlik, emoji ve uzunluk burada sınırlanır. Kayıt sunucuya yazılmadan "alındı" denmez, yoksa yorum kaybolabilir */
function takeReview(doc){var w=doc.data(),id="w"+String(doc.id).replace(/[^A-Za-z0-9_-]/g,""),ref=DB.doc("weborders/"+doc.id);
 if(!TAKENR[id]&&!S.reviews.some(function(r){return r.id===id})){if(S.reviews.filter(function(r){return !r.ok}).length>=200)return;
  var tx=String(w.text||"").trim().slice(0,REV_MAX);if(tx){S.reviews.push({id:id,name:String(w.name||"Misafir").slice(0,30),zone:zoneBy(w.zone)?w.zone:"",emoji:REV_EMO.indexOf(w.emoji)>=0?w.emoji:"🙂",text:tx,at:Math.min(+w.at||Date.now(),Date.now()),ok:false});save();softRender();toast("Yeni müşteri yorumu onayınızı bekliyor.")}}
 TAKENR[id]=1;(function wait(){if(SAVE.dirty||saving){setTimeout(wait,1500);return}ref.update({status:"alindi"}).catch(function(){})})()}
var TAKENR={};
function releaseRes(w){if(!w.res||!w.auto)return;var r=DB.doc("stockres/"+w.abs);DB.runTransaction(function(tx){return tx.get(r).then(function(x){if(!x.exists)return;var d=Object.assign({},x.data());Object.keys(w.res).forEach(function(k){d[k]=Math.max(0,(d[k]||0)-w.res[k])});tx.set(r,d)})}).catch(function(){})}
function healRes(){DB.collection("weborders").where("status","==","yeni").get().then(function(sn){var want={};sn.docs.forEach(function(d){var w=d.data();if(w.auto&&w.res){var k=String(w.abs);want[k]=want[k]||{};Object.keys(w.res).forEach(function(p){want[k][p]=(want[k][p]||0)+w.res[p]})}});
 return DB.collection("stockres").get().then(function(s2){s2.forEach(function(d){var W=want[d.id]||{},ref=d.ref;DB.runTransaction(function(tx){return tx.get(ref).then(function(x){if(!x.exists)return;var cur=x.data(),nw={},ch=false;Object.keys(cur).forEach(function(k){var v=Math.min(cur[k]||0,W[k]||0);nw[k]=v;if(v!==(cur[k]||0))ch=true});if(ch)tx.set(ref,nw)})}).catch(function(){})})})}).catch(function(){})}
/* Aboneliği kapatır: kesinleşmemiş siparişini iptal eder, stoğu günceller; iptal edilen sipariş sayısını döner */
function subEnd(s){var was=S.orders.filter(function(o){return o.subId===s.id&&o.status==="bekliyor"}),n=0;s.active=false;delete S.subDraft[s.id];syncSubOrder(s);was.forEach(function(o){if(o.status==="iptal")n++});S.subs=S.subs.filter(function(x){return x.id!==s.id});return n}
function startWebSubs(){DB.collection("weborders").where("kind","==","abone").onSnapshot(function(sn){sn.docChanges().forEach(function(ch){if(ch.type==="removed")return;var w=ch.doc.data();if(!w.subId)return;var s=S.subs.filter(function(x){return x.id===w.subId})[0];if(!s)return;
  /* İptal, telefon ve panel saatleri farklı olsa da geçerli */
  if(w.cancelled&&(s.web===ch.doc.id||(w.chAt||0)>(s.webAt||0))){var nc=(S.customers.filter(function(x){return x.id===s.cid})[0]||{name:"Bir abone"}).name,fr=subEnd(s);save();softRender();toast(nc+" aboneliğini iptal etti"+(fr?"; stok geri eklendi.":"."));return}
  if(w.cancelled||!((w.chAt||0)>(s.webAt||0)))return;
  s.webAt=w.chAt;s.skip=(w.skip||[]).slice();s.active=w.active!==false;if(w.items&&Object.keys(w.items).length)s.items=Object.assign({},w.items);if(w.day!=null)s.day=+w.day;delete S.subDraft[s.id];var was=S.orders.filter(function(o){return o.subId===s.id&&o.status==="bekliyor"});syncSubOrder(s);genSubs(S.demo.abs);var freed=0;was.forEach(function(o){if(o.status==="iptal")freed++});var nm=(S.customers.filter(function(x){return x.id===s.cid})[0]||{name:"Bir abone"}).name;save();softRender();toast(nm+" aboneliğini güncelledi"+(freed?"; stok geri eklendi.":"."))})},function(){})}
function startWebInbox(){startWebSubs();var healed=false;DB.collection("weborders").where("status","in",["yeni","iptal-istek"]).onSnapshot(function(sn){if(!healed){healed=true;setTimeout(healRes,8000)}sn.docChanges().forEach(function(ch){if(ch.type==="removed")return;if(ch.doc.data().kind==="yorum")takeReview(ch.doc);else processWeb(ch.doc)})},function(e){syncNote(e.code==="permission-denied"?"Bu hesabın yönetici yetkisi yok: web siparişleri okunamıyor ve değişiklikler kaydedilmiyor. Çıkış yapıp yönetici hesabınızla girin.":"Web siparişleri okunamadı ("+e.code+")",true)})}
var STAFF=[];
function startStaffDoc(){DB.doc("access/staff").onSnapshot(function(d){STAFF=(d.exists&&d.data().emails)||[];softRender()},function(){})}
function crewPhoneOf(em){return em&&em.indexOf(CREW_DOMAIN)>0?em.split("@")[0]:""}
/* Telefona sipariş bildirimi. Sunucu tarafı bildirim/ klasöründedir; kurulmadan önce kutu hiç görünmez */
var PUSH={key:"",on:false,busy:false,at:0},PUSH_LS="altin-kizlar-bildirim",PUSH_URL="https://europe-west1-altin-kizlar.cloudfunctions.net/bildirimKayit";
function pushCan(){return "serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window}
function pushApi(b){var ac=window.AbortController?new AbortController():null,t=setTimeout(function(){if(ac)ac.abort()},20000);return FA().currentUser.getIdToken().then(function(tk){return fetch(PUSH_URL,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+tk},body:JSON.stringify(b),signal:ac?ac.signal:undefined})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw {code:j.error||r.status};return j})}).then(function(j){clearTimeout(t);return j},function(e){clearTimeout(t);throw e})}
function pushLS(v){try{if(v===undefined)return localStorage.getItem(PUSH_LS)==="1";if(v)localStorage.setItem(PUSH_LS,"1");else localStorage.removeItem(PUSH_LS)}catch(e){}return false}
function pushReg(){return navigator.serviceWorker.register("/yonetici/bildirim-sw.js",{scope:"/yonetici/"}).then(function(r){if(r.active)return r;var w=r.installing||r.waiting;return new Promise(function(res){if(!w)return res(r);w.addEventListener("statechange",function(){if(w.state==="activated")res(r)})})})}
function pushKeyBytes(){var s=atob(PUSH.key.replace(/-/g,"+").replace(/_/g,"/")),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
function pushSub(){return pushReg().then(function(r){var mk=function(){return r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:pushKeyBytes()})};return mk().catch(function(e){if(!e||e.name!=="InvalidStateError")throw e;return r.pushManager.getSubscription().then(function(s){return s&&s.unsubscribe()}).then(mk)})}).then(function(s){return pushApi({islem:"ac",abonelik:s.toJSON()}).then(function(){return s})})}
/* Panel her açılışta kaydı tazeler: tarayıcı aboneliği yenilemişse bildirimler sessizce kesilmesin */
function pushStart(){if(ROLE!=="owner"||!pushCan()||PUSH.key||Date.now()-PUSH.at<60000)return;PUSH.at=Date.now();pushApi({islem:"anahtar"}).then(function(j){PUSH.key=j.anahtar;if(!pushLS()||Notification.permission!=="granted")return;return pushSub().then(function(){PUSH.on=true})}).catch(function(e){try{console.warn("bildirim",e)}catch(_){}}).then(function(){if(PUSH.key&&adminTab==="ayar")softRender()})}
function pushRun(p,ok){PUSH.busy=true;render();p.then(function(){toast(ok)},function(e){toast(e&&e.m||"Bildirim ayarlanamadı ("+(e&&(e.code||e.name)||"hata")+"). Biraz sonra tekrar deneyin.")}).then(function(){PUSH.busy=false;render()})}
function pushOn(){pushRun(Notification.requestPermission().then(function(p){if(p!=="granted")throw {m:"Bildirim izni verilmedi. Tarayıcının site ayarlarından bildirimlere izin verip tekrar deneyin."};return pushSub()}).then(function(){PUSH.on=true;pushLS(true);return pushTest()}),"Bildirimler açıldı. Birazdan bir deneme bildirimi gelecek.")}
function pushCur(){return navigator.serviceWorker.getRegistration("/yonetici/").then(function(r){return r?r.pushManager.getSubscription():null})}
function pushTest(){return pushCur().then(function(s){if(!s)throw {code:"kayit"};return pushApi({islem:"deneme",abonelik:s.toJSON()})})}
function pushOff(){return pushCur().then(function(s){if(!s)return;return pushApi({islem:"kapat",abonelik:s.toJSON()}).catch(function(){}).then(function(){return s.unsubscribe()})}).then(function(){PUSH.on=false;pushLS(false)})}
function pushBox(){if(ROLE!=="owner"||!pushCan())return "";if(!PUSH.key){pushStart();return ""}var dis=PUSH.busy?" disabled":"";
 return '<div class="box"><h2>Sipariş bildirimleri</h2><p class="sub">Yeni sipariş, abonelik ve iptaller, panel kapalıyken de bu cihaza bildirim olarak gelir. Siparişin işlenmesi için paneli açmanız gerekir.</p><div class="row" style="gap:8px;flex-wrap:wrap">'+(PUSH.on?'<span class="chip c-ok">Bu cihazda açık</span><button class="btn ghost small" data-act="push-test"'+dis+'>Deneme gönder</button><button class="btn ghost small" data-act="push-off"'+dis+'>Kapat</button>':'<button class="btn" data-act="push-on"'+dis+'>'+(PUSH.busy?'Açılıyor…':'Bu cihazda bildirimleri aç')+'</button>')+'</div></div>'}
function staffBox(){if(ROLE!=="owner")return "";return '<div class="box"><h2>Personel hesapları</h2><p class="sub">Dağıtıcılar <a href="/personel/" target="_blank" rel="noopener">'+location.host+'/personel</a> adresinden, telefon numarası ve şifreyle girer; yönetici panelini göremez.</p>'+(STAFF.length?'<div class="tw"><table class="xl"><thead><tr><th>Telefon / e-posta</th><th></th></tr></thead><tbody>'+STAFF.map(function(e){var ph=crewPhoneOf(e);return '<tr><td class="num">'+esc(ph?"0"+fmtPhone(ph):e)+'</td><td><button class="btn ghost small" data-act="staff-rm" data-id="'+esc(e)+'">Erişimi kaldır</button></td></tr>'}).join("")+'</tbody></table></div>':'<p class="note" style="margin:0">Henüz personel yok.</p>')+
 '<form id="staff-add" class="grid2" style="align-items:end"><label class="f">Telefon numarası<input class="inp" id="st-ph" inputmode="tel" placeholder="532 111 22 33"></label><label class="f">Şifre (en az 6 karakter)<input class="inp" id="st-pw" type="text" autocomplete="off"></label><button class="btn" type="submit">Personel ekle</button></form><div id="st-err" class="err"></div></div>'}
function staffAdd(ph,pw){var p10=phDigits(ph),err=document.getElementById("st-err");if(p10.length!==10){err.textContent="Telefon numarası 10 hane olmalı.";return}if(String(pw).length<6){err.textContent="Şifre en az 6 karakter olmalı.";return}
 var em=p10+CREW_DOMAIN,sec=firebase.apps.filter(function(a){return a.name==="sec"})[0]||firebase.initializeApp(FB_CFG,"sec");err.textContent="Hesap açılıyor…";
 sec.auth().createUserWithEmailAndPassword(em,pw).catch(function(e){if(e&&e.code==="auth/email-already-in-use")return null;throw e}).then(function(){return sec.auth().signOut()}).then(function(){return DB.doc("access/staff").set({emails:firebase.firestore.FieldValue.arrayUnion(em)},{merge:true})}).then(function(){err.textContent="";["st-ph","st-pw"].forEach(function(i){var x=document.getElementById(i);if(x)x.value=""});toast("Personel eklendi: 0"+fmtPhone(p10)+". Bu numara ve şifreyle "+location.host+"/personel adresinden girebilir.")},function(e){err.textContent="Eklenemedi ("+(e&&e.code||"hata")+")."})}
function changedBox(){var L3=S.customers.filter(function(c){return c.changed&&!c.changed.seen});if(!L3.length)return "";return '<div class="box" style="border:1.5px solid var(--info)"><h2>Bilgilerini değiştiren müşteriler</h2><div class="tw"><table class="xl"><thead><tr><th>Ad soyad</th><th>Eski adres</th><th>Yeni adres</th><th></th></tr></thead><tbody>'+L3.map(function(c){var o=c.changed.old||{};return '<tr><td><b>'+esc(c.name)+'</b><div class="note num">'+esc(c.phone)+'</div></td><td class="note">'+esc([o.zone,o.street,o.bina?"No "+o.bina:"",o.blok||"",o.daire?"D "+o.daire:""].filter(Boolean).join(", "))+'</td><td>'+esc([c.zone,c.street,c.bina?"No "+c.bina:"",c.blok||"",c.daire?"D "+c.daire:""].filter(Boolean).join(", "))+'</td><td><button class="btn small" data-act="chg-seen" data-id="'+c.id+'">Gördüm</button></td></tr>'}).join("")+'</tbody></table></div></div>'}
/* ===== HARİTA (OpenStreetMap + Leaflet) ===== */
var OSM="https://tile.openstreetmap.org/{z}/{x}/{y}.png",OSM_ATT='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>';
function tiles(m){L.tileLayer(OSM,{maxZoom:19,attribution:OSM_ATT}).addTo(m)}
var GEO={run:false,cache:{}};
function geoClean(a){return String(a||"").replace(/,?\s*T(ü|u)rkiye\s*$/i,"").replace(/,\s*\d{5}\b/g,"").replace(/\s+/g," ").trim()}
function geoQuery(q,lim){return fetch("https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit="+(lim||1)+"&countrycodes=tr&accept-language=tr&viewbox=29.90,41.15,31.00,40.50&bounded=1&q="+encodeURIComponent(q)).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
function geoProg(t){var el=document.getElementById("geo-prog");if(el)el.textContent=t}
/* adres parçaları: sokak, kapı no, mahalle, ilçe */
function roadKey(r){var t=rtNorm(r||"").replace(/[.,:;'"()]/g," ").replace(/\b(sokagi|sokak|sok|sk|caddesi|cadde|cad|cd|bulvari|bulvar|blv|nolu|no|yolu|kume evleri|evleri|meydani)\b/g," ").replace(/\s+/g," ").trim();var n=t.match(/^\d+$/);return n?"#"+n[0]:t}
function roadSame(a,b){var x=roadKey(a),y=roadKey(b);if(!x||!y)return false;if(x.charAt(0)==="#"||y.charAt(0)==="#")return x===y;return x===y||(x.length>=5&&y.length>=5&&(x.indexOf(y)===0||y.indexOf(x)===0))}
function mahSame(a,b){var k=function(m){return mahKey(String(m||"").replace(/\bmah(allesi|\.)?\b/ig,""))};return !!a&&!!b&&k(a)===k(b)}
function addrParts(c){var addr=geoClean(c.street),parts=addr.split(",").map(function(x){return x.trim()}).filter(Boolean),mh=c.mahalle||mahOf(c.street)||"",ilce="",road="";
 var si=-1;parts.forEach(function(x,k){if(/^sakarya$/i.test(x))si=k});if(si>0)ilce=parts[si-1];if(/mahalle/i.test(ilce))ilce="";
 var r0=parts[0]||"";if(r0&&!/mahalle/i.test(r0)&&parts.length>1&&rtNorm(r0)!==rtNorm(ilce))road=r0;else if(parts.length===1&&!/mahalle/i.test(r0))road=r0;
 var no=String(c.bina||"").match(/\d+/);no=no?no[0]:"";if(!no){var m=String(c.note||"").match(/\bno\s*[:.]?\s*(\d{1,4})\b/i);if(m)no=m[1]}
 if(!no){var m2=road.match(/^(.*\D)\s+(\d{1,4})$/);if(m2&&!/sokak|cadde|bulvar/i.test(m2[2])&&/[a-zçğıöşü]/i.test(m2[1])&&/(sokak|cadde|caddesi|bulvar|sk|cd)\s*$/i.test(m2[1])){road=m2[1].trim();no=m2[2]}}
 return {road:road,no:no,mah:mh,ilce:ilce}}
function adrOf(x){var a=x.address||{};return {road:a.road||a.pedestrian||a.footway||a.residential||"",mah:a.suburb||a.quarter||a.neighbourhood||a.village||a.hamlet||"",no:a.house_number||"",ilce:a.town||a.city_district||a.county||a.city||""}}
function kmD(a,b,c,d){var R=6371,x=(c-a)*Math.PI/180,y=(d-b)*Math.PI/180,h=Math.sin(x/2)*Math.sin(x/2)+Math.cos(a*Math.PI/180)*Math.cos(c*Math.PI/180)*Math.sin(y/2)*Math.sin(y/2);return 2*R*Math.asin(Math.sqrt(h))}
function geoOk(x,P,cen,numbered){var a=adrOf(x);if(mahSame(a.mah,P.mah))return 3;var d=cen?kmD(cen.lat,cen.lng,+x.lat,+x.lon):null;if(d!=null&&d<1.5)return 2;var il=!P.ilce||rtNorm(a.ilce).indexOf(rtNorm(P.ilce))>=0;if(numbered&&il&&(d==null||d<5))return 1;if(!P.mah&&il)return 1;return 0}
function pickRoad(j,P,cen){var best=null,num=roadKey(P.road).charAt(0)==="#";j.forEach(function(x){if(!roadSame(adrOf(x).road,P.road))return;var sc=geoOk(x,P,cen,num);if(sc>0&&(!best||sc>best.sc))best={sc:sc,x:x}});return best?{lat:+best.x.lat,lng:+best.x.lon,lv:"sokak"}:null}
function roadVariants(r){var n=String(r).match(/^(\d{1,5})\.?\s*(nolu\s*)?(sokak|sk\.?|sokağı)$/i);if(n)return [n[1]+". Sokak",n[1]+" Nolu Sokak"];var c=String(r).match(/^(\d{1,5})\.?\s*(caddesi|cadde|cd\.?)$/i);if(c)return [c[1]+". Cadde",c[1]+" Nolu Cadde"];return [r]}
function isPoi(r){return !!r&&!/(sokak|sokağı|sok\.?$|cadde|caddesi|bulvar|yolu|\bsk\b|\bcd\b|küme evleri|meydan)/i.test(r)&&!/^\d+$/.test(r)}
function pickPoi(j,P,cen){var h=null;j.forEach(function(x){if(h)return;if(!roadSame(x.name||"",P.road))return;if(geoOk(x,P,cen,false)>=2)h={lat:+x.lat,lng:+x.lon,lv:"kapi"}});return h}
function mahCenter(P){var mk="m|"+mahKey(P.mah)+"|"+P.ilce;if(!P.mah)return Promise.resolve(null);if(GEO.cache[mk]!==undefined)return Promise.resolve(GEO.cache[mk]);
 return geoQuery(P.mah.replace(/\s*mahallesi$/i,"")+" Mahallesi, "+(P.ilce?P.ilce+", ":"")+"Sakarya",3).then(function(j){var v=null;j.forEach(function(x){if(!v)v={lat:+x.lat,lng:+x.lon,lv:"mahalle",q:1}});GEO.cache[mk]=v;return v})}
function geoFind(P){var where=(P.mah?P.mah.replace(/\s*mahallesi$/i,"")+" Mahallesi, ":"")+(P.ilce?P.ilce+", ":"")+"Sakarya",ck="r|"+roadKey(P.road)+"|"+mahKey(P.mah)+"|"+P.ilce,cen=null,asked=false;
 function q(t,l){var w=asked?sleep(1100):Promise.resolve();asked=true;return w.then(function(){return geoQuery(t,l)})}
 var mk="m|"+mahKey(P.mah)+"|"+P.ilce,had=GEO.cache[mk]!==undefined;
 return mahCenter(P).then(function(c){cen=c;if(P.mah&&!had)asked=true;
  var steps=[];
  if(P.road&&P.no)steps.push(function(){return q(roadVariants(P.road)[0]+" "+P.no+", "+where,3).then(function(j){var h=null;j.forEach(function(x){var a=adrOf(x);if(!h&&a.no&&a.no.replace(/\D/g,"")===P.no&&roadSame(a.road,P.road)&&geoOk(x,P,cen,true)>0)h={lat:+x.lat,lng:+x.lon,lv:"kapi"}});return h})});
  if(P.road&&isPoi(P.road))steps.push(function(){return q(P.road+", "+where,5).then(function(j){return pickPoi(j,P,cen)||pickRoad(j,P,cen)})});
  else if(P.road){if(GEO.cache[ck]!==undefined)steps.push(function(){return Promise.resolve(GEO.cache[ck])});else{var V=roadVariants(P.road);V.forEach(function(v,k){steps.push(function(){return q(v+", "+where,5).then(function(j){var r=pickRoad(j,P,cen);if(r||k===V.length-1)GEO.cache[ck]=r;return r})})})}}
  var k=0;return (function nx(){if(k>=steps.length)return cen?{lat:cen.lat,lng:cen.lng,lv:"mahalle"}:null;return steps[k++]().then(function(r){return r||nx()})})()})}
function geoRun(mode){if(GEO.run){GEO.run=false;softRender();return}
 var list=S.customers.filter(function(c){return c.street&&(mode==="tekrar"?!c.posManual:c.noPos||c.geoApprox==="mahalle")});
 if(!list.length){toast("Aranacak kimse yok.");return}
 if(mode==="tekrar"&&!confirm(list.length+" kişinin konumu adresinden yeniden aranacak (yaklaşık "+Math.ceil(list.length*2.5/60)+" dakika).\n\nBugünden sonra haritada elle işaretlediğiniz kişilere dokunulmaz. Daha önce elle işaretlediğiniz kişiler varsa onlar da yeniden aranır.\n\nDevam edilsin mi?"))return;
 GEO.run=true;softRender();var i=0,okK=0,okS=0,okM=0,fail=0,moved=0,movedSum=0;
 (function next(){if(!GEO.run||i>=list.length){GEO.run=false;save();softRender();toast("Bitti: "+(okK?okK+" kapı numarasıyla, ":"")+okS+" sokak düzeyinde, "+okM+" mahalle düzeyinde (yaklaşık) bulundu"+(fail?", "+fail+" bulunamadı":"")+"."+(moved?" "+moved+" kişinin konumu değişti (ortalama "+Math.round(movedSum/moved)+" m).":""));return}
  var c=list[i++],P=addrParts(c);geoProg(i+" / "+list.length+" · "+c.name);
  (GM.ok?gFind(P).then(function(r){return r&&r.lv!=="mahalle"?r:geoFind(P).then(function(r2){return r2||r})},function(){return geoFind(P)}):geoFind(P)).then(function(r){if(r){if(c.lat!=null&&!c.noPos){var dm=Math.round(kmD(c.lat,c.lng,r.lat,r.lng)*1000);if(dm>=5){c.posPrev={lat:c.lat,lng:c.lng};moved++;movedSum+=dm}}setCustPos(c,{lat:r.lat,lng:r.lng});c.geoLv=r.lv;c.geoSrc=GM.ok?"google":"oto";if(r.lv==="mahalle"){c.geoApprox="mahalle";okM++}else if(r.lv==="kapi")okK++;else okS++}else fail++;if(i%10===0)save()},function(){fail++})
  .then(function(){return sleep(GM.ok?350:1100)}).then(next)})()}
/* konum işaretleme penceresi */
var PIN=null;
function openPin(cid){var c=S.customers.filter(function(x){return x.id===cid})[0];if(!c)return;if(!(window.L||GM.ok)){toast("Harita henüz yüklenmedi, birkaç saniye sonra tekrar deneyin.");return}closePin();
 var z=zoneBy(c.zone)||{},start=(!c.noPos&&c.lat!=null)?[c.lat,c.lng]:[z.lat||40.77,z.lng||30.40];
 var w=document.createElement("div");w.className="pinmodal";w.innerHTML='<div class="pinbox"><div class="pinhead"><div><b>'+esc(c.name)+'</b><span class="note">'+esc(c.street||c.zone||"")+'</span></div><button class="btn ghost small" data-pin="close">✕</button></div><div id="pinmap"></div><div class="pinfoot"><span class="note" id="pin-msg">Haritada evin üstüne dokunun (iğneyi sürükleyerek de taşıyabilirsiniz).</span><div class="row"><button class="btn ghost small" data-pin="search">🔎 Adresi haritada ara</button><button class="btn ghost small" data-pin="gps">📍 Bulunduğum yer</button><button class="btn" data-pin="save">Kaydet</button></div></div></div>';
 document.body.appendChild(w);
 if(GM.ok){var h=gHost("pin",document.getElementById("pinmap"));gClear(h);var gm=h.map,gk=null;gm.setCenter({lat:start[0],lng:start[1]});gm.setZoom(c.noPos?15:18);
  function gput(ll){if(gk)gk.setPosition(ll);else{gk=new google.maps.Marker({position:ll,map:gm,draggable:true});h.ov.push(gk)}}if(!c.noPos)gput({lat:start[0],lng:start[1]});
  if(h.clk)google.maps.event.removeListener(h.clk);h.clk=gm.addListener("click",function(e){gput({lat:e.latLng.lat(),lng:e.latLng.lng()})});
  PIN={c:c,g:h,get:function(){if(!gk)return null;var p=gk.getPosition();return {lat:p.lat(),lng:p.lng()}},put:gput,view:function(ll,z){gm.setCenter({lat:ll[0],lng:ll[1]});gm.setZoom(z)},w:w};return}
 var m=L.map("pinmap").setView(start,c.noPos?15:17);tiles(m);var mk=c.noPos?null:L.marker(start,{draggable:true}).addTo(m);
 function put(ll){if(mk)mk.setLatLng(ll);else mk=L.marker(ll,{draggable:true}).addTo(m)}
 m.on("click",function(e){put(e.latlng)});PIN={c:c,m:m,get:function(){return mk&&mk.getLatLng()},put:function(ll){put(L.latLng(ll.lat,ll.lng))},view:function(ll,z){m.setView(ll,z)},w:w};setTimeout(function(){m.invalidateSize()},50)}
function closePin(){if(PIN){if(PIN.g){gClear(PIN.g);document.body.appendChild(PIN.g.el);PIN.g.el.style.display="none";setTimeout(function(){},0)}else{try{PIN.m.remove()}catch(e){}}PIN.w.remove();PIN=null}}
document.addEventListener("click",function(e){var b=e.target.closest("[data-pin]");if(!b||!PIN)return;var a=b.dataset.pin,msg=document.getElementById("pin-msg");
 if(a==="close")closePin();
 else if(a==="save"){var ll=PIN.get();if(!ll){msg.textContent="Önce haritada bir yere dokunun.";return}setCustPos(PIN.c,{lat:ll.lat,lng:ll.lng},true);var nm=PIN.c.name,pf=document.getElementById("ce-pos");if(pf&&pf.closest(".cmpf")&&pf.closest(".cmpf").getAttribute("data-cid")===PIN.c.id)pf.value=ll.lat.toFixed(6)+", "+ll.lng.toFixed(6);var pc0=PIN.c;closePin();save();softRender();toast(nm+": konum kaydedildi. Adres aranıyor…");
  revCands(ll.lat,ll.lng).then(function(r){if(!r){toast(nm+": konum kaydedildi, ama bu konum için adres bulunamadı. Adresi elle yazın.");return}var mm=mahMatch(r.ilces,r.mahs),mh=(mm&&mm.m)||(r.mahs[0]?mahStrip(r.mahs[0]):""),zn=zoneFromPoint(ll.lat,ll.lng)||(mm&&mm.m&&zoneOfIM(mm.il,mm.m))||"",got=[];
   if(mh){pc0.mahalle=mh;got.push("mahalle")}if(r.road){pc0.street=r.road;got.push("sokak")}if(zn){pc0.zone=zn;got.push("bölge")}
   if(!got.length){toast(nm+": konum kaydedildi, ama adres bulunamadı. Adresi elle yazın.");return}
   try{custPropagate(pc0)}catch(x){}save();
   var f0=document.getElementById("ce-pos"),bx=f0&&f0.closest(".cmpf");if(bx&&bx.getAttribute("data-cid")===pc0.id){var sv=function(i,v){var e=document.getElementById("ce-"+i);if(e)e.value=v};if(mh)sv("mahalle",mh);if(r.road)sv("street",r.road);var zs0=document.getElementById("ce-zone");if(zn&&zs0&&[].some.call(zs0.options,function(o){return o.value===zn})){zs0.value=zn;try{ceZoneRefresh()}catch(x){}}}else softRender();
   toast(nm+": konum ve adres güncellendi ("+got.join(", ")+"). Bina ve daire numarasını kontrol edin.")})}
 else if(a==="search"){msg.textContent="Aranıyor…";var AP=addrParts(PIN.c);(GM.ok?gFind(AP).then(function(r){return r&&r.lv!=="mahalle"?r:geoFind(AP).then(function(r2){return r2||r})},function(){return geoFind(AP)}):geoFind(AP)).then(function(r){if(!PIN)return;if(r){var ll=[r.lat,r.lng];PIN.view(ll,r.lv==="mahalle"?15:18);PIN.put({lat:r.lat,lng:r.lng});msg.textContent=r.lv==="kapi"?"Kapı numarasıyla bulundu. Kontrol edip Kaydet deyin.":r.lv==="sokak"?"Sokak bulundu (kapı numarası haritada yok). Evin üstüne dokunup Kaydet deyin.":"Sadece mahalle bulundu. Evin üstüne dokunup Kaydet deyin."}else msg.textContent="Adres bulunamadı; haritada kendiniz işaretleyin."},function(){msg.textContent="Arama yapılamadı."})}
 else if(a==="gps"){if(!navigator.geolocation){msg.textContent="Konum desteklenmiyor.";return}msg.textContent="Konum alınıyor…";navigator.geolocation.getCurrentPosition(function(p){if(!PIN)return;var ll=[p.coords.latitude,p.coords.longitude];PIN.view(ll,18);PIN.put({lat:ll[0],lng:ll[1]});msg.textContent="Bulunduğunuz yer işaretlendi. Kaydet'e basın."},function(){msg.textContent="Konum alınamadı; konum iznini açın."},{enableHighAccuracy:true,timeout:15000})}});
/* bölge haritası */
var ZMAP=null,ZVIEW=null,ZDRAW=null;
function pip(pt,poly){var x=pt[0],y=pt[1],ins=false;for(var i=0,j=poly.length-1;i<poly.length;j=i++){var xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))ins=!ins}return ins}
function polyInside(poly){return S.customers.filter(function(c){return !c.noPos&&c.lat!=null&&pip([c.lat,c.lng],poly)})}
function zmapPanel(){var onMap=S.customers.filter(function(c){return !c.noPos&&c.lat!=null}).length,no=S.customers.length-onMap,P=S.draft.poly||[],br=S.draft.brush||"";
 return '<div class="zmapwrap"><div class="row" style="justify-content:space-between;align-items:center"><b>🗺️ Haritada bölge çiz</b><span class="note">Haritada '+onMap+' kişi'+(no?' · '+no+' kişinin konumu yok (Kişiler → "konumunu bul")':'')+'</span></div>'+
  '<div id="zmap"></div><div class="row zctl" id="zctl">'+(S.draft.drawing?'<span class="note" id="poly-info">'+(P.length<3?'Bölgenin köşelerine sırayla dokunun ('+P.length+' nokta)':P.length+' nokta · içinde <b>'+polyInside(P).length+'</b> kişi')+'</span><button class="btn ghost small" data-act="poly-undo">Son noktayı sil</button><button class="btn ghost small" data-act="poly-cancel">Vazgeç</button><button class="btn small" data-act="poly-apply"'+(P.length<3?' disabled':'')+'>Bitir: içindekileri '+esc(br)+' bölgesine ata</button>':(br?'<button class="btn small" data-act="poly-start">✏️ '+esc(br)+' bölgesini haritada çiz</button>'+((S.zonePoly||{})[br]?'<button class="btn ghost small" data-act="poly-del">Bu bölgenin çizimini sil</button>':''):'<span class="note">Çizmek için önce yukarıdan bir bölge seçin.</span>'))+'</div></div>'}
function drawZLayer(){if(GH.zone&&GM.ok&&document.getElementById("zmap")){var h=GH.zone;gClear(h,"dr");var P=S.draft.poly||[];if(!P.length)return;var path=P.map(function(q){return {lat:q[0],lng:q[1]}});
  h.dr.push(P.length>2?new google.maps.Polygon({paths:path,map:h.map,strokeColor:"#111111",strokeWeight:2,fillColor:"#111111",fillOpacity:.08,clickable:false}):new google.maps.Polyline({path:path,map:h.map,strokeColor:"#111111",strokeWeight:2,clickable:false}));
  path.forEach(function(q){h.dr.push(gDot(h.map,q.lat,q.lng,"#ffffff",5,"",1))});return}
 if(!ZMAP)return;if(ZDRAW){ZDRAW.remove();ZDRAW=null}var P=S.draft.poly||[];if(!P.length)return;ZDRAW=L.layerGroup().addTo(ZMAP);if(P.length>2)L.polygon(P,{color:"#111",weight:2,dashArray:"5 5",fillOpacity:.08}).addTo(ZDRAW);else L.polyline(P,{color:"#111",dashArray:"5 5"}).addTo(ZDRAW);P.forEach(function(q){L.circleMarker(q,{radius:5,color:"#111",fillColor:"#fff",fillOpacity:1,weight:2}).addTo(ZDRAW)})}
/* ===== Google Haritalar (müşteri adres bölümü) ===== */
var GM_KEY="AIzaSyALmghsoGSmTEQWjI3T01-RsHTDehrV2aI",GM={ok:false,loading:false,fail:false,tok:null,acT:null,acSeq:0,geo:null};
var LFLOAD=0;function leafletLoad(){if(LFLOAD||window.L)return;LFLOAD=1;var l=document.createElement("link");l.rel="stylesheet";l.href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";document.head.appendChild(l);var sc=document.createElement("script");sc.async=true;sc.src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";sc.onload=function(){if(typeof softRender==="function")softRender()};document.head.appendChild(sc)}
window.addEventListener("load",function(){setTimeout(function(){if(!GM.ok)leafletLoad()},2500)});
function gmLoad(){if(GM.ok||GM.loading||GM.fail)return;GM.loading=true;window.__gmReady=function(){GM.loading=false;GM.ok=!!(window.google&&google.maps);if(!GM.ok)return;if(document.getElementById("lpick"))rerenderForm();else if(view!=="musteri"){var y=window.scrollY;render();window.scrollTo(0,y)}};
 window.gm_authFailure=function(){GM.ok=false;GM.fail=true;GH={};if(document.getElementById("lpick"))rerenderForm();else if(view!=="musteri")render()};
 var sc=document.createElement("script");sc.async=true;sc.src="https://maps.googleapis.com/maps/api/js?key="+GM_KEY+"&v=weekly&libraries=places&language=tr&region=TR&loading=async&callback=__gmReady";sc.onerror=function(){GM.loading=false;GM.fail=true};document.head.appendChild(sc)}
var GH={};
function gHost(key,el,opt){var h=GH[key];if(!h){var d=document.createElement("div");d.style.cssText="width:100%;height:100%";el.appendChild(d);h=GH[key]={el:d,map:new google.maps.Map(d,Object.assign({center:{lat:40.77,lng:30.40},zoom:11,mapTypeControl:true,mapTypeControlOptions:{mapTypeIds:["roadmap","hybrid"]},streetViewControl:false,fullscreenControl:true,clickableIcons:false,gestureHandling:"greedy"},opt||{})),ov:[],sig:""};h.fresh=true}else{h.el.style.display="";el.appendChild(h.el);h.fresh=false}return h}
function gClear(h,k){(h[k||"ov"]||[]).forEach(function(o){try{o.setMap(null)}catch(e){}});h[k||"ov"]=[]}
function gDot(map,lat,lng,fill,r,title,op){return new google.maps.Marker({position:{lat:lat,lng:lng},map:map,title:title||"",icon:{path:google.maps.SymbolPath.CIRCLE,scale:r||5,fillColor:fill,fillOpacity:op==null?.95:op,strokeColor:"#ffffff",strokeWeight:1}})}
function gBadge(map,lat,lng,txt,fill,title,z){return new google.maps.Marker({position:{lat:lat,lng:lng},map:map,title:title||"",zIndex:z||1,label:{text:String(txt),color:"#ffffff",fontSize:"12px",fontWeight:"700"},icon:{path:google.maps.SymbolPath.CIRCLE,scale:11,fillColor:fill,fillOpacity:1,strokeColor:"#ffffff",strokeWeight:2}})}
function gEmoji(map,lat,lng,em,title,z){return new google.maps.Marker({position:{lat:lat,lng:lng},map:map,title:title||"",zIndex:z||5,label:{text:em,fontSize:"24px"},icon:{path:google.maps.SymbolPath.CIRCLE,scale:0,strokeOpacity:0,fillOpacity:0}})}
function gmComp(comps,type){var c=(comps||[]).filter(function(x){return (x.types||[]).indexOf(type)>=0})[0];return c?(c.longText||c.long_name||""):""}
function gFind(P){return new Promise(function(res,rej){if(!GM.ok){rej("yok");return}GM.geo=GM.geo||new google.maps.Geocoder();
 var q=[P.road?(P.road+(P.no?" No:"+P.no:"")):"",P.mah?P.mah.replace(/\s*mahallesi$/i,"")+" Mahallesi":"",P.ilce||"","Sakarya","Türkiye"].filter(Boolean).join(", ");
 GM.geo.geocode({address:q,region:"tr",componentRestrictions:{country:"TR"}},function(r,st){if(st!=="OK"||!r||!r[0]){res(null);return}var x=r[0],c=x.address_components,ty=x.types||[],loc=x.geometry.location;
  if(gmComp(c,"administrative_area_level_1").toLocaleLowerCase("tr").indexOf("sakarya")<0){res(null);return}
  var rt=gmComp(c,"route"),no=gmComp(c,"street_number").replace(/\D/g,""),lv="mahalle";
  if(P.road&&rt&&roadSame(rt,P.road)){lv=(P.no&&no===P.no)?"kapi":"sokak"}else if(P.road&&ty.indexOf("route")<0&&ty.indexOf("street_address")<0&&ty.indexOf("premise")<0){lv="mahalle"}else if(P.road){lv="mahalle"}
  res({lat:loc.lat(),lng:loc.lng(),lv:lv})})})}
function acHide(){var el=document.getElementById("ac-list");if(el){el.hidden=true;el.innerHTML=""}}
function acRun(){if(!GM.ok||!google.maps.places||!google.maps.places.AutocompleteSuggestion)return;var d=S.draft,txt=String(d.street||"").trim();if(txt.length<3){acHide();return}
 var mh=d.mah&&d.mah!=="__yok"?d.mah:"",seq=++GM.acSeq;if(!GM.tok)GM.tok=new google.maps.places.AutocompleteSessionToken();
 google.maps.places.AutocompleteSuggestion.fetchAutocompleteSuggestions({input:txt+(d.bina?" "+d.bina:"")+(mh?", "+mh:"")+", Sakarya",includedRegionCodes:["tr"],language:"tr",region:"tr",sessionToken:GM.tok,locationBias:{center:{lat:40.77,lng:30.40},radius:40000}}).then(function(r){if(seq!==GM.acSeq)return;var el=document.getElementById("ac-list");if(!el)return;
  var L=(r.suggestions||[]).map(function(x){return x.placePrediction}).filter(Boolean).slice(0,5);GM.sug=L;if(!L.length){acHide();return}
  el.innerHTML=L.map(function(p,i){return '<button type="button" class="acitem" data-act="ac-pick" data-id="'+i+'"><b>'+esc(p.mainText?p.mainText.text:p.text.text)+'</b><span>'+esc(p.secondaryText?p.secondaryText.text:"")+'</span></button>'}).join("")+'<div class="acfoot">Google tarafından</div>';el.hidden=false},function(){})}
function acPick(i){var p=(GM.sug||[])[+i];if(!p)return;acHide();var pl=p.toPlace();GM.tok=null;setFindMsg("Seçtiğiniz adres haritada işaretleniyor…");
 pl.fetchFields({fields:["location","addressComponents","types"]}).then(function(){var d=S.draft,c=pl.addressComponents||[],rt=gmComp(c,"route"),no=gmComp(c,"street_number");
  if(rt)d.street=rt;else if(p.mainText)d.street=p.mainText.text;if(no)d.bina=no;var loc=pl.location;d.lat=+loc.lat().toFixed(6);d.lng=+loc.lng().toFixed(6);d.pinSrc=no?"oto-kapi":"oto-sokak";d.pinZoom=18;d.view=null;d.foundKey=addrKey();
  d.findMsg=no?"Adresiniz işaretlendi. İşaret binanızın üstünde değilse haritada doğru yere dokunun.":"Sokağınız işaretlendi. Lütfen haritada tam binanızın üstüne dokunun.";autoZone();rerenderForm();var bi=document.getElementById(no?"f-daire":"f-bina");if(bi)bi.focus()},function(){setFindMsg("Adres alınamadı; haritada binanızın üstüne dokunun.")})}
var LPICK=null,LPMK=null,GMAP=null,GMK=null,GMEL=null;
function pickMark(lat,lng,zoom){if(GMAP){var ll={lat:lat,lng:lng};if(GMK)GMK.setPosition(ll);else{GMK=new google.maps.Marker({position:ll,map:GMAP,draggable:true});GMK.addListener("dragend",function(e){pickSetManual({lat:e.latLng.lat(),lng:e.latLng.lng()})})}GMAP.setCenter(ll);GMAP.setZoom(zoom||18);var hn0=document.getElementById("pin-ok");if(hn0)hn0.hidden=false;return}if(!LPICK)return;var ll=[lat,lng];if(LPMK)LPMK.setLatLng(ll);else{LPMK=L.marker(ll,{draggable:true}).addTo(LPICK);LPMK.on("dragend",function(){pickSetManual(LPMK.getLatLng())})}LPICK.setView(ll,zoom||17);var hn=document.getElementById("pin-ok");if(hn)hn.hidden=false}
function pickClear(view){if(GMAP){if(GMK){GMK.setMap(null);GMK=null}if(view){GMAP.setCenter({lat:view.lat,lng:view.lng});GMAP.setZoom(view.z||15)}var hn0=document.getElementById("pin-ok");if(hn0)hn0.hidden=true;return}if(!LPICK)return;if(LPMK){try{LPMK.remove()}catch(e){}LPMK=null}if(view)LPICK.setView([view.lat,view.lng],view.z||15);var hn=document.getElementById("pin-ok");if(hn)hn.hidden=true}
function pickSetManual(ll){var d=S.draft;d.lat=+ll.lat.toFixed(6);d.lng=+ll.lng.toFixed(6);d.pinSrc="elle";var zm=GMAP?GMAP.getZoom():(LPICK?LPICK.getZoom():17);d.pinZoom=zm<16?17:zm;var before=d.zone;autoZone();setFindMsg("Evinizin yeri işaretlendi ✓ Mahalle ve sokak aranıyor…");revFill(d.lat,d.lng);if(d.zone!==before){rerenderForm();return}pickMark(d.lat,d.lng,zm);save()}
function mountPick(){var el=document.getElementById("lpick");if(LPICK){try{LPICK.remove()}catch(e){}LPICK=null;LPMK=null}if(!el)return;var d=S.draft,z=d.zone&&zoneBy(d.zone),has=!!d.lat,v=d.view;
 if(GM.ok){var c0=has?{lat:+d.lat,lng:+d.lng}:(v?{lat:v.lat,lng:v.lng}:(z?{lat:z.lat,lng:z.lng}:{lat:40.77,lng:30.40})),z0=has?(d.pinZoom||18):(v?(v.z||15):(z?15:12));
  if(GMAP&&GMEL){el.appendChild(GMEL);GMAP.setCenter(c0);GMAP.setZoom(z0);if(has)pickMark(+d.lat,+d.lng,z0);else if(GMK){GMK.setMap(null);GMK=null}return}
  GMEL=document.createElement("div");GMEL.style.cssText="width:100%;height:100%";el.appendChild(GMEL);GMAP=new google.maps.Map(GMEL,{center:c0,zoom:z0,mapTypeControl:true,mapTypeControlOptions:{mapTypeIds:["roadmap","hybrid"]},streetViewControl:false,fullscreenControl:false,clickableIcons:false,gestureHandling:"greedy"});
  if(has)pickMark(+d.lat,+d.lng,d.pinZoom||18);GMAP.addListener("click",function(e){pickSetManual({lat:e.latLng.lat(),lng:e.latLng.lng()})});return}
 if(!window.L)return;
 var c=has?[+d.lat,+d.lng]:(v?[v.lat,v.lng]:(z?[z.lat,z.lng]:[40.77,30.40]));LPICK=L.map(el).setView(c,has?(d.pinZoom||17):(v?(v.z||15):(z?15:12)));tiles(LPICK);if(has)pickMark(+d.lat,+d.lng,d.pinZoom||17);
 LPICK.on("click",function(e){pickSetManual(e.latlng)});setTimeout(function(){if(LPICK)LPICK.invalidateSize()},60)}
/* yazılan adresi kendiliğinden haritada bulma */
var AF={t:null,tok:0};
function setFindMsg(t){S.draft.findMsg=t;var el=document.getElementById("addr-find-msg");if(el)el.textContent=t}
function binaFull(d){return String(d.bina||"").trim()}
var REV={tok:0};
function revCands(lat,lng){if(GM.ok)return new Promise(function(res){GM.geo=GM.geo||new google.maps.Geocoder();GM.geo.geocode({location:{lat:lat,lng:lng}},function(r,st){if(st!=="OK"||!r){res(null);return}var road="",ms=[],ils=[];
  r.forEach(function(x){var c=x.address_components||[];if(!road)road=gmComp(c,"route");var il=gmComp(c,"administrative_area_level_2");if(il)ils.push(il);["administrative_area_level_4","neighborhood","sublocality_level_1","sublocality","administrative_area_level_5"].forEach(function(t){var v=gmComp(c,t);if(v)ms.push(v)})});res({road:road,mahs:ms,ilces:ils})})});
 return fetch("https://nominatim.openstreetmap.org/reverse?format=json&addressdetails=1&zoom=18&accept-language=tr&lat="+lat+"&lon="+lng).then(function(r){return r.json()}).then(function(x){var a=x.address||{};return {road:a.road||a.pedestrian||a.residential||"",mahs:[a.suburb,a.quarter,a.neighbourhood,a.village,a.hamlet].filter(Boolean),ilces:[a.town,a.county,a.city_district,a.city].filter(Boolean)}})}
function mahMatch(ilces,names){var IL=delivIlce(),cand=IL.filter(function(il){return (ilces||[]).some(function(x){return rtNorm(mahStrip(x))===rtNorm(il)})});if(!cand.length)cand=IL;var hit=null,ilHit=cand.length===1?cand[0]:"";
 (names||[]).some(function(n){var k=mahKey(mahStrip(n));if(!k)return false;cand.some(function(il){var m=delivMah(il).filter(function(x){return mahKey(x)===k})[0];if(m){hit={il:il,m:m};return true}return false});return !!hit});return hit||(ilHit?{il:ilHit,m:""}:null)}
function revFill(lat,lng){var d=S.draft,tok=++REV.tok;
 revCands(lat,lng).then(function(r){if(tok!==REV.tok||!r)return;var m=mahMatch(r.ilces,r.mahs),re=false,parts=[];
  if(m&&m.m){if(d.ilce!==m.il||d.mah!==m.m){d.ilce=m.il;d.mah=m.m;d.mahq="";d.zone=(d.lat&&zoneFromPoint(+d.lat,+d.lng))||zoneOfIM(m.il,m.m)||d.zone;re=true}parts.push("mahalle")}
  else if(m&&m.il&&d.ilce!==m.il){d.ilce=m.il;d.mah="";d.mahq="";re=true}
  var road=String(r.road||"").trim();d.revSug="";
  if(road){if(!String(d.street||"").trim()||d.streetAuto){if(d.street!==road){d.street=road;re=true}d.streetAuto=true;parts.push("sokak")}else if(!roadSame(d.street,road)){d.revSug=road;re=true}}
  d.foundKey=addrKey();
  var msg=parts.length?"Evinizin yeri işaretlendi ✓ "+(parts.length===2?"İlçe, mahalle ve sokak":parts[0]==="mahalle"?"İlçe ve mahalle":"Sokak")+" haritadan yazıldı. Şimdi kapı, blok ve daire numaranızı yazın.":"Evinizin yeri işaretlendi ✓ "+(d.mah?"":"İlçenizi ve mahallenizi listeden seçin. ")+(String(d.street||"").trim()?"Kapı, blok ve daire numaranızı yazın.":"Bu nokta için sokak adı bulunamadı; sokağınızı kendiniz yazın.");
  d.findMsg=msg;save();if(re)rerenderForm();else setFindMsg(msg)},function(){})}
function addrKey(){var d=S.draft;return [d.mah||"",String(d.street||"").trim().toLocaleLowerCase("tr"),String(d.bina||"").trim()].join("|")}
function schedAddrFind(ms){clearTimeout(AF.t);AF.t=setTimeout(function(){addrFindRun(false)},ms==null?1300:ms)}
function addrFindRun(force){var d=S.draft,key=addrKey(),mhn=d.mah&&d.mah!=="__yok"?mahStrip(d.mah):"";if(!mhn&&!String(d.street||"").trim())return;if(!force&&d.foundKey===key)return;if(!force&&d.lat&&(d.pinSrc==="elle"||d.pinSrc==="gps")){d.foundKey=key;return}
 var tok=++AF.tok;setFindMsg("Yazdığınız adres haritada aranıyor…");
 var zz=zoneBy(d.zone),PQ={road:String(d.street||"").trim(),no:String(d.bina||"").replace(/\D/g,""),mah:mhn,ilce:d.ilce||(zz&&zz.ilce)||""};(GM.ok?gFind(PQ).catch(function(){return geoFind(PQ)}):geoFind(PQ)).then(function(r){if(tok!==AF.tok)return;d.foundKey=key;
  if(r&&r.lv!=="mahalle"){d.lat=+r.lat.toFixed(6);d.lng=+r.lng.toFixed(6);d.pinSrc="oto-"+r.lv;d.pinZoom=18;d.view=null;pickMark(d.lat,d.lng,18);
   setFindMsg(r.lv==="kapi"?"Adresiniz bulundu ve işaretlendi. İşaret binanızın üstünde değilse haritada doğru yere dokunun.":"Sokağınız bulundu ve işaretlendi. Lütfen işaretin tam binanızın üstünde olduğunu kontrol edin; değilse haritada binanıza dokunun.")}
  else{if(d.pinSrc&&d.pinSrc.indexOf("oto")===0||d.pinSrc==="elle"){d.lat=null;d.lng=null;d.pinSrc=""}var v=r?{lat:r.lat,lng:r.lng,z:16}:(zz?{lat:zz.lat,lng:zz.lng,z:15}:null);d.view=v;pickClear(v);
   setFindMsg(String(d.street||"").trim()?"Sokağınız haritada kayıtlı değil. Harita mahallenizi gösteriyor; lütfen binanızın üstüne dokunun.":"Harita mahallenizi gösteriyor. Sokağınızı ve bina numaranızı yazın veya binanızın üstüne dokunun.")}
  save()},function(){if(tok!==AF.tok)return;setFindMsg("Adres aranamadı. Lütfen haritada binanızın üstüne dokunun.")})}
var TMAP=null,TMK=null,TV=null;
function truckMark(){if(GH.track&&GM.ok&&document.getElementById("tmap")){var h=GH.track;gClear(h,"tk");var lv0=liveFresh();if(lv0)h.tk=[gEmoji(h.map,lv0.lat,lv0.lng,"🚚","Dağıtım aracı · "+agoTxt(lv0.at),99)];return}if(!TMAP)return;var lv=liveFresh();if(TMK){try{TMK.remove()}catch(e){}TMK=null}if(lv)TMK=L.marker([lv.lat,lv.lng],{icon:L.divIcon({className:"tm-truck",html:"🚚",iconSize:[30,30]}),zIndexOffset:1000}).addTo(TMAP).bindTooltip("Dağıtım aracı · "+agoTxt(lv.at))}
function mountTrackG(el){return pvWith(function(){return mountTrackG0(el)})}
function mountTrackG0(el){var h=gHost("track",el),route=getRoute().map(byId).filter(Boolean),cw=S.crew[S.demo.abs]||{},cur=route.filter(function(o){return o.status!=="teslim"})[0],b=new google.maps.LatLngBounds(),n=0,rich=el.classList.contains("rtmap");gClear(h);try{rtcEnsure(route)}catch(e){}var rk=RTC.ok&&RTC.key===rtcKeyOf(route)?RTC:null;
 h.map.setOptions({mapTypeControl:!rich,fullscreenControl:!rich,zoomControl:rich,gestureHandling:"greedy"});h.mk={};h.pts={};
 var f=S.settings.farm,line=[],lineDone=[];if(f&&f.lat){h.ov.push(gEmoji(h.map,f.lat,f.lng,"🏠","Çiftlik",3));b.extend({lat:f.lat,lng:f.lng});n++;line.push({lat:f.lat,lng:f.lng});lineDone.push({lat:f.lat,lng:f.lng})}
 var PIN="M0,0 C-2,-12 -13,-17 -13,-29 A13,13 0 1,1 13,-29 C13,-17 2,-12 0,0 Z";
 route.forEach(function(o,i){var q=posOf(o);if(!q)return;var done=o.status==="teslim",isC=cur&&o.id===cur.id;
  var mk;if(rich){var col=done?"#8a94a3":(isC?"#1d4ed8":"#1b6b3f");mk=new google.maps.Marker({position:{lat:q.lat,lng:q.lng},map:h.map,title:(i+1)+". "+o.name+(q.ok?"":" (yaklaşık konum)"),zIndex:done?2:(isC?30:10+(100-i)),label:{text:done?"✓":String(i+1),color:"#ffffff",fontSize:"13px",fontWeight:"800"},icon:{path:PIN,fillColor:col,fillOpacity:done?.9:1,strokeColor:"#ffffff",strokeWeight:2,scale:isC?1.3:1,labelOrigin:new google.maps.Point(0,-29)}});
   if(!done)mk.addListener("click",function(){crewPin(o.id)})}
  else{var col2=done?"#2f7d4f":(cw.started&&isC?"#b0412e":"#3a2a1e");mk=gBadge(h.map,q.lat,q.lng,done?"✓":i+1,col2,(i+1)+". "+o.name+(q.ok?"":" (yaklaşık konum)"),10)}
  h.ov.push(mk);h.mk[o.id]=mk;h.pts[o.id]=q;b.extend(q);n++;var lp=rk&&rk.paths[o.id];if(lp&&lp.length){lp.forEach(function(z){var pt={lat:z[0],lng:z[1]};line.push(pt);if(done)lineDone.push(pt);if(rk)b.extend(pt)})}else{line.push({lat:q.lat,lng:q.lng});if(done)lineDone.push({lat:q.lat,lng:q.lng})}});
 if(rich){var arrow={path:google.maps.SymbolPath.FORWARD_CLOSED_ARROW,scale:2.6,strokeColor:"#ffffff",strokeWeight:1,fillColor:"#1d4ed8",fillOpacity:1};
  if(line.length>1){h.ov.push(new google.maps.Polyline({path:line,map:h.map,strokeColor:"#1d4ed8",strokeOpacity:.8,strokeWeight:5,zIndex:1,clickable:false,icons:[{icon:arrow,offset:"50%",repeat:"110px"}]}));
   if(lineDone.length>1)h.ov.push(new google.maps.Polyline({path:lineDone,map:h.map,strokeColor:"#8a94a3",strokeOpacity:1,strokeWeight:5,zIndex:2,clickable:false}))}}
 else if(line.length>1)h.ov.push(rk?new google.maps.Polyline({path:line,map:h.map,strokeColor:"#3a2a1e",strokeOpacity:.65,strokeWeight:3,clickable:false}):new google.maps.Polyline({path:line,map:h.map,strokeColor:"#3a2a1e",strokeOpacity:0,icons:[{icon:{path:"M 0,-1 0,1",strokeOpacity:.5,scale:3},offset:"0",repeat:"12px"}],clickable:false}));
 var lv=liveFresh();truckMark();if(lv){b.extend({lat:lv.lat,lng:lv.lng});n++}
 h.bounds=b;h.n=n;var sz=el.clientWidth+"x"+el.clientHeight,key=S.demo.abs+"|"+route.length+"|"+sz;
 var fit=function(){try{if(google.maps.event&&google.maps.event.trigger)google.maps.event.trigger(h.map,"resize")}catch(e){}if(h.fitKey!==key){h.fitKey=key;if(n>1)h.map.fitBounds(b,rich?{top:30,left:24,right:24,bottom:24}:40);else if(n){h.map.setCenter(b.getCenter());h.map.setZoom(13)}}};
 fit();setTimeout(fit,350)}
function crewPin(id){var c=document.getElementById("rc-"+id);Array.prototype.forEach.call(document.querySelectorAll(".rcard"),function(x){x.classList.toggle("sel",x===c)});if(c)c.scrollIntoView({behavior:"smooth",block:"start"});
 var h=GH.track;if(h&&h.mk&&h.mk[id]&&window.google){try{h.map.panTo(h.mk[id].getPosition());if(h.map.getZoom()<14)h.map.setZoom(14);var m=h.mk[id];m.setAnimation(google.maps.Animation.BOUNCE);setTimeout(function(){try{m.setAnimation(null)}catch(e){}},1300)}catch(e){}}
 else if(TMAP&&TMK&&0){}}

function mountTrack(){return pvWith(mountTrack0)}
function mountTrack0(){var el=document.getElementById("tmap");if(GM.ok){if(el)mountTrackG(el);return}if(TMAP){try{TV={c:TMAP.getCenter(),z:TMAP.getZoom(),a:S.demo.abs}}catch(e){}try{TMAP.remove()}catch(e){}TMAP=null;TMK=null}if(!el||!window.L)return;var route=getRoute().map(byId).filter(Boolean),cw=S.crew[S.demo.abs]||{},cur=route.filter(function(o){return o.status!=="teslim"})[0],pts=[];
 TMAP=L.map(el);tiles(TMAP);var f=S.settings.farm;if(f&&f.lat){L.marker([f.lat,f.lng],{icon:L.divIcon({className:"tm-farm",html:"🏠",iconSize:[26,26]})}).addTo(TMAP).bindTooltip("Çiftlik");pts.push([f.lat,f.lng])}
 var line=[];if(f&&f.lat)line.push([f.lat,f.lng]);
 route.forEach(function(o,i){var q=posOf(o);if(!q)return;var cls=o.status==="teslim"?"done":(cw.started&&cur&&o.id===cur.id?"cur":"");var lm=L.marker([q.lat,q.lng],{icon:L.divIcon({className:"tm-n "+cls,html:o.status==="teslim"?"✓":String(i+1),iconSize:[26,26]})}).addTo(TMAP).bindTooltip((i+1)+". "+o.name+(q.ok?"":" (yaklaşık konum)"));if(el.classList.contains("rtmap")&&o.status!=="teslim")lm.on("click",function(){crewPin(o.id)});pts.push([q.lat,q.lng]);line.push([q.lat,q.lng])});
 if(line.length>1)L.polyline(line,{color:"#3a2a1e",weight:2,opacity:.45,dashArray:"5 6"}).addTo(TMAP);
 var lv=liveFresh();truckMark();if(lv)pts.push([lv.lat,lv.lng]);
 if(TV&&TV.a===S.demo.abs)TMAP.setView(TV.c,TV.z);else if(pts.length>1)TMAP.fitBounds(pts,{padding:[24,24]});else if(pts.length)TMAP.setView(pts[0],13);else TMAP.setView([40.77,30.40],11);setTimeout(function(){if(TMAP)TMAP.invalidateSize()},60)}
function mountZoneG(el){var h=gHost("zone",el);if(h.fresh){h.dr=[];h.map.addListener("click",function(e){if(!S.draft.drawing)return;S.draft.poly=(S.draft.poly||[]).concat([[e.latLng.lat(),e.latLng.lng()]]);drawZLayer();var ctl=document.getElementById("zctl");if(ctl){var tmp=document.createElement("div");tmp.innerHTML=zmapPanel();var nc=tmp.querySelector("#zctl");if(nc)ctl.innerHTML=nc.innerHTML}})}
 var sig=JSON.stringify(S.zonePoly||{})+"|"+S.customers.map(function(c){return c.noPos||c.lat==null?"":c.id+c.lat+c.lng+c.zone+(c.geoApprox?1:0)}).join(",");
 if(sig!==h.sig){h.sig=sig;gClear(h);Object.keys(S.zonePoly||{}).forEach(function(z){if(zoneBy(z))h.ov.push(new google.maps.Polygon({paths:S.zonePoly[z].map(function(q){return {lat:q[0],lng:q[1]}}),map:h.map,strokeColor:zColor(z),strokeWeight:2,fillColor:zColor(z),fillOpacity:.15,clickable:false}))});
  S.customers.forEach(function(c){if(c.noPos||c.lat==null)return;h.ov.push(gDot(h.map,+c.lat,+c.lng,zColor(c.zone),c.geoApprox?4:6,c.name+" · "+c.zone+(c.geoApprox?" (yaklaşık)":""),c.geoApprox?.6:.95))})}
 h.map.setOptions({draggableCursor:S.draft.drawing?"crosshair":null});drawZLayer()}
function mountMaps(){mountPick();mountTrack();mountNA();var zsel=document.getElementById("zsmap");if(zsel&&GM.ok)mountZS(zsel);var el=document.getElementById("zmap");if(GM.ok){if(el)mountZoneG(el);return}if(ZMAP){try{ZVIEW={c:ZMAP.getCenter(),z:ZMAP.getZoom()};ZMAP.remove()}catch(e){}ZMAP=null;ZDRAW=null}if(!el||!window.L)return;
 ZMAP=L.map(el,{preferCanvas:true}).setView(ZVIEW?ZVIEW.c:[40.77,30.40],ZVIEW?ZVIEW.z:11);tiles(ZMAP);
 Object.keys(S.zonePoly||{}).forEach(function(z){if(zoneBy(z))L.polygon(S.zonePoly[z],{color:zColor(z),weight:2,fillOpacity:.15}).addTo(ZMAP).bindTooltip(z,{sticky:true})});
 S.customers.forEach(function(c){if(c.noPos||c.lat==null)return;L.circleMarker([c.lat,c.lng],{radius:c.geoApprox?4:6,color:"#fff",weight:1,fillColor:zColor(c.zone),fillOpacity:c.geoApprox?.6:.95}).addTo(ZMAP).bindTooltip(esc(c.name)+" · "+esc(c.zone)+(c.geoApprox?" (yaklaşık)":""))});
 drawZLayer();ZMAP.on("moveend",function(){ZVIEW={c:ZMAP.getCenter(),z:ZMAP.getZoom()}});
 ZMAP.on("click",function(e){if(!S.draft.drawing)return;S.draft.poly=(S.draft.poly||[]).concat([[e.latlng.lat,e.latlng.lng]]);drawZLayer();var ctl=document.getElementById("zctl");if(ctl){var tmp=document.createElement("div");tmp.innerHTML=zmapPanel();var nc=tmp.querySelector("#zctl");if(nc)ctl.innerHTML=nc.innerHTML}})}
var MP={run:false,i:0,n:0};
function mpProg(){var el=document.getElementById("mp-prog");if(!el)return;if(!MP.run&&document.getElementById("zs-side")){setTimeout(zsRefresh,50)}el.hidden=!MP.run;el.innerHTML='⏳ Mahallelerin haritadaki yerleri hazırlanıyor: <b>'+MP.i+' / '+MP.n+'</b>. Bu işlem sadece bir kez yapılır; sayfayı kapatmayın.'}
function ringArea(r){var a=0;for(var i=0,j=r.length-1;i<r.length;j=i++)a+=(r[j][0]*r[i][1]-r[i][0]*r[j][1]);return a/2}
function ringCentroid(r){var a=0,cx=0,cy=0;for(var i=0,j=r.length-1;i<r.length;j=i++){var f=r[j][0]*r[i][1]-r[i][0]*r[j][1];a+=f;cx+=(r[j][0]+r[i][0])*f;cy+=(r[j][1]+r[i][1])*f}a/=2;if(!a)return null;return [cx/(6*a),cy/(6*a)]}
/* GeoJSON (lon,lat) çokgeninin gerçek merkezi: en büyük halkanın ağırlık merkezi; çokgenin dışında kalırsa içindeki en yakın nokta */
function geoPolyCenter(g){if(!g||!g.coordinates)return null;var rings=g.type==="Polygon"?[g.coordinates[0]]:g.type==="MultiPolygon"?g.coordinates.map(function(x){return x[0]}):null;if(!rings||!rings.length)return null;
 var best=null,ba=0;rings.forEach(function(r){var A=Math.abs(ringArea(r));if(A>ba){ba=A;best=r}});if(!best||best.length<4)return null;
 var c=ringCentroid(best);if(!c)return null;var P=best.map(function(q){return [q[1],q[0]]}),pt=[c[1],c[0]];
 if(!pip(pt,P)){var lo0=1e9,hi0=-1e9,lo1=1e9,hi1=-1e9;P.forEach(function(q){lo0=Math.min(lo0,q[0]);hi0=Math.max(hi0,q[0]);lo1=Math.min(lo1,q[1]);hi1=Math.max(hi1,q[1])});var bd=1e18,bp=null;for(var gi=1;gi<30;gi++)for(var gj=1;gj<30;gj++){var g=[lo0+(hi0-lo0)*gi/30,lo1+(hi1-lo1)*gj/30];if(pip(g,P)){var d=(g[0]-pt[0])*(g[0]-pt[0])+(g[1]-pt[1])*(g[1]-pt[1]);if(d<bd){bd=d;bp=g}}}pt=bp||P[0]}
 return [+pt[0].toFixed(5),+pt[1].toFixed(5)]}
function osmPoly(q){return fetch("https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&polygon_geojson=1&limit=4&countrycodes=tr&accept-language=tr&viewbox=29.90,41.15,31.00,40.50&bounded=1&q="+encodeURIComponent(q)).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(j){var out=null;(j||[]).some(function(x){var la=+x.lat,lo=+x.lon;if(la<40.3||la>41.3||lo<29.8||lo>31.0)return false;var c=geoPolyCenter(x.geojson);if(c&&(x.class==="boundary"||x.class==="place")){out=c;return true}return false});return out},function(){return null})}
function mpGeo(il,m){var q=m+" Mahallesi, "+il+", Sakarya",nk=rtNorm(m),ik=rtNorm(il);
 function osm(){return osmPoly(m+" Mahallesi, "+il+", Sakarya").then(function(pc){if(pc)return pc;return geoQuery(m+", "+il+", Sakarya",1).then(function(j){var x=j&&j[0];if(!x)return 0;var la=+x.lat,lo=+x.lon;if(la<40.3||la>41.3||lo<29.8||lo>31.0)return 0;if(x.boundingbox&&x.boundingbox.length===4&&(x.class==="boundary"||x.class==="place")){var bs=+x.boundingbox[0],bn=+x.boundingbox[1],bw=+x.boundingbox[2],be=+x.boundingbox[3];if(isFinite(bs+bn+bw+be)){la=(bs+bn)/2;lo=(bw+be)/2}}return [+la.toFixed(5),+lo.toFixed(5)]},function(){return 0})},function(){return 0})}
 if(!GM.ok)return osm();
 return new Promise(function(res){GM.geo=GM.geo||new google.maps.Geocoder();GM.geo.geocode({address:q+", Türkiye",region:"tr",componentRestrictions:{country:"TR"}},function(r,st){if(st==="OVER_QUERY_LIMIT"){res(null);return}if(st!=="OK"||!r||!r[0]){osm().then(res);return}
  var hit=null;r.some(function(x){var c=x.address_components||[],ty=x.types||[];if(gmComp(c,"administrative_area_level_1").toLocaleLowerCase("tr").indexOf("sakarya")<0)return false;
   var l2=gmComp(c,"administrative_area_level_2");if(l2&&rtNorm(l2)!==ik)return false;
   var fine=ty.some(function(t){return ["neighborhood","administrative_area_level_4","administrative_area_level_5","sublocality","sublocality_level_1","route","premise","street_address","point_of_interest"].indexOf(t)>=0});
   var nameOk=c.some(function(k){var t=k.types||[];return (t.indexOf("locality")>=0||t.indexOf("neighborhood")>=0||t.indexOf("administrative_area_level_4")>=0||t.indexOf("sublocality")>=0)&&rtNorm(mahStrip(k.longText||k.long_name||"")).indexOf(nk)===0});
   var village=ty.indexOf("locality")>=0&&nameOk;
   if(fine||village){hit=x;return true}return false});
  if(!hit){osm().then(res);return}var l=hit.geometry.location,ty=hit.types||[],area=ty.some(function(t){return ["neighborhood","administrative_area_level_4","administrative_area_level_5","sublocality","sublocality_level_1","locality"].indexOf(t)>=0}),bb=hit.geometry.bounds||hit.geometry.viewport;
  if(area&&bb){var cc=bb.getCenter();res([+cc.lat().toFixed(5),+cc.lng().toFixed(5)]);return}
  osm().then(function(r){res(r&&r.length===2?r:[+l.lat().toFixed(5),+l.lng().toFixed(5)])})})})}
function mpRun(then){S.mahPos=S.mahPos||{};if(MP.run){MP.after=(MP.after||[]).concat([then]);return}
  var retry=S.mahPosV!==2&&S.mahPosV!==3,L=[];ILCELER().forEach(function(il){sak()[il].forEach(function(m){var v=S.mahPos[imKey(il,m)];if(v===undefined||(retry&&v===0))L.push([il,m])})});if(retry&&!L.length)S.mahPosV=3;
 if(!L.length){then&&then();return}
 if(!GM.ok&&GM.loading){setTimeout(function(){mpRun(then)},800);return}
 MP.run=true;MP.i=0;MP.n=L.length;MP.after=[then];mpProg();var gap=GM.ok?120:1100,tries=0;
 (function nx(){if(MP.i>=L.length){MP.run=false;S.mahPosV=3;save();mpProg();var A=MP.after||[];MP.after=[];A.forEach(function(f){f&&f()});return}
  var it=L[MP.i];mpGeo(it[0],it[1]).then(function(r){if(r===null&&tries<3){tries++;setTimeout(nx,2000);return}tries=0;S.mahPos[imKey(it[0],it[1])]=r||0;MP.i++;if(MP.i%40===0)save();mpProg();setTimeout(nx,gap)})})()}
function zMan(z){S.zoneMan=S.zoneMan||{};var o=S.zoneMan[z]=S.zoneMan[z]||{add:[],rem:[]};o.add=o.add||[];o.rem=o.rem||[];return o}
function zoneMahSync(z){var P=(S.zonePoly||{})[z];if(!P||P.length<3)return 0;S.ilMah=S.ilMah||{};S.ilceZone=S.ilceZone||{};var n=0;
 Object.keys(S.ilMah).forEach(function(k){if(S.ilMah[k]===z)delete S.ilMah[k]});Object.keys(S.ilceZone).forEach(function(k){if(S.ilceZone[k]===z)delete S.ilceZone[k]});
 Object.keys(S.mahPos||{}).forEach(function(k){var q=S.mahPos[k];if(q&&q.length===2&&pip(q,P)){var own=Object.keys(S.zoneMan||{}).some(function(o){return o!==z&&zoneBy(o)&&(S.zoneMan[o].add||[]).indexOf(k)>=0});if(!own){S.ilMah[k]=z;n++}}});
 var M=zMan(z);M.rem.forEach(function(k){if(S.ilMah[k]===z){delete S.ilMah[k];n--}});M.add.forEach(function(k){if(S.ilMah[k]!==z)n++;S.ilMah[k]=z});return Math.max(0,n)}
function zsManAdd(z,k){Object.keys(S.zoneMan||{}).forEach(function(o){if(o===z)return;var O=zMan(o);O.add=O.add.filter(function(x){return x!==k});if(O.rem.indexOf(k)<0&&S.ilMah[k]===o)O.rem.push(k)});var M=zMan(z);M.rem=M.rem.filter(function(x){return x!==k});if(M.add.indexOf(k)<0)M.add.push(k);S.ilMah[k]=z}
function zsManRem(z,k){var M=zMan(z);M.add=M.add.filter(function(x){return x!==k});if(M.rem.indexOf(k)<0)M.rem.push(k);if(S.ilMah[k]===z)delete S.ilMah[k]}
function zoneMahNames(z){var out=[];ILCELER().forEach(function(il){var A=sak()[il].filter(function(m){return zoneOfIM(il,m)===z});if(A.length)out.push([il,A])});return out}
function polyApply(){var br=S.draft.brush,P=S.draft.poly||[];if(!br||P.length<3)return;var ins=polyInside(P),mv=0,mz={};S.zonePoly=S.zonePoly||{};S.zonePoly[br]=P.map(function(q){return [+q[0].toFixed(5),+q[1].toFixed(5)]});
 ins.forEach(function(c){if(c.zone!==br){c.zone=br;mv++;S.orders.forEach(function(o){if(o.cid===c.id&&o.status==="bekliyor")o.zone=br})}var mn=c.mahalle||mahOf(c.street);if(mn){var k=mahKey(mn);mz[k]=mz[k]||{n:0,name:mn};mz[k].n++}});
 S.draft.poly=[];S.draft.drawing=false;save();softRender();toast(br+": "+ins.length+" kişi bölgede"+(mv?", "+mv+" kişi bu bölgeye taşındı":"")+". İçindeki mahalleler bulunuyor…");
 mpRun(function(){var n=zoneMahSync(br);save();softRender();toast(br+" bölgesi kaydedildi: "+n+" mahalle bu bölgeye bağlandı"+(mv?", "+mv+" kişi bu bölgeye taşındı":"")+".")})}
/* eski sistemden aktarma */
function migBox(){return '<details class="box migbox" open><summary><b>Eski sistemden (Claude ön izlemesinden) aktar</b></summary><p class="sub" style="margin-top:8px">Size gönderilen <b>altin-kizlar-aktarim.json</b> dosyasını seçin. Kişiler, siparişler ve ayarlar bu siteye taşınır. Aynı kişi ikinci kez eklenmez.</p><label class="btn rtfile">📂 Aktarım dosyasını seç<input type="file" id="mig-file" accept=".json,application/json" hidden></label></details>'}
function migRun(f){var r=new FileReader();r.onload=function(){var j;try{j=JSON.parse(r.result)}catch(e){toast("Dosya okunamadı.");return}if(!j||j.kind!=="altin-kizlar-aktarim"){toast("Bu bir aktarım dosyası değil.");return}
 var st=j.state||{};Object.keys(st).forEach(function(k){if(LOCAL_KEYS.indexOf(k)<0)S[k]=st[k]});var have={},n=0;S.customers.forEach(function(c){have[c.id]=1});(j.customers||[]).forEach(function(c){if(c&&c.id&&!have[c.id]){S.customers.push(c);n++}});
 var ho={};S.orders.forEach(function(o){ho[o.id]=1});(j.orders||[]).forEach(function(o){if(o&&o.id&&!ho[o.id])S.orders.push(o)});save();softRender();toast(n+" kişi aktarıldı. Kayıtlar gönderiliyor…")};r.readAsText(f)}
function rtBox(){var h='<div class="box rtbox"><h2>Routin\'den aktar (yedek dosyası)</h2><p class="sub">Routin\'in yedek dosyasını (.rtnb) veya dışa aktardığınız listeyi seçin. Excel, CSV, JSON, KML, GPX, sıkıştırılmış ve veritabanı biçimindeki dosyalar okunur. İsim, konum, not ve renk bilgileri kendiliğinden bulunur; yanlış eşleşen olursa aşağıdan düzeltebilirsiniz.</p>';
 if(!rtImp)return h+'<label class="btn rtfile">📂 Dosya seç<input type="file" id="rt-file" accept=".rtnb,.csv,.txt,.json,.xlsx,.xls,.kml,.gpx,.xml,.zip,.db,.sqlite,*/*" hidden></label></div>';
 var R=rtRows(),M=rtImp.map,opts=function(f){return '<option value="">— yok —</option>'+rtImp.cols.map(function(c){return '<option'+(M[f]===c?' selected':'')+'>'+esc(c)+'</option>'}).join("")};
 h+='<div class="row" style="justify-content:space-between"><b>'+esc(rtImp.file)+' · '+rtImp.rows.length+' kayıt</b><button class="btn ghost small" data-act="rt-cancel">Vazgeç</button></div>';
 if(rtImp.sets&&rtImp.sets.length>1)h+='<label class="f" style="max-width:520px">Dosyada birden fazla liste var; kişilerin olduğu listeyi seçin<select class="inp" data-rtset="1">'+rtImp.sets.map(function(x,k){return '<option value="'+k+'"'+(k===rtImp.setIdx?' selected':'')+'>'+esc(x.label)+' · '+x.rows.length+' kayıt</option>'}).join("")+'</select></label>';
 h+='<div class="rtmap">'+RT_F.map(function(f){return '<label class="f">'+f[1]+'<select class="inp" data-rtmap="'+f[0]+'">'+opts(f[0])+'</select></label>'}).join("")+'</div>';
 if(M.color){var cc={};R.forEach(function(r){if(r.color)cc[r.color]=(cc[r.color]||0)+1});var ks=Object.keys(cc).sort(function(a,b){return cc[b]-cc[a]});
  h+='<div class="rtcolors"><b>Renkler</b><span class="note">Routin\'de aboneleri hangi renkle işaretlediyseniz o renk için "Abone" seçin.</span>'+(ks.length?ks.map(function(k){return '<div class="rtc">'+rtSwatch(k)+'<span><b>'+esc(k)+'</b> · '+cc[k]+' kişi</span><select class="inp" data-rtcol="'+esc(k)+'"><option value="">Abone değil</option><option value="abone"'+(rtImp.colors[k]==="abone"?' selected':'')+'>Abone (günü sonra)</option>'+[1,2,3,4,5,6,0].map(function(d){return '<option value="abone:'+d+'"'+(rtImp.colors[k]==="abone:"+d?' selected':'')+'>Abone · '+GUN[d]+'</option>'}).join("")+'</select></div>'}).join(""):'<span class="note">Seçilen sütunda renk bulunamadı.</span>')+'</div>'}
 else h+='<p class="note" style="margin:0">Dosyada renk bilgisi bulunamadı. Aboneleri sonra Abonelikler sekmesinden elle ekleyebilirsiniz.</p>';
 var nOld=R.filter(function(r){return r.old}).length;R=R.filter(function(r){return !r.old});
 if(rtImp.routin)h+='<div class="rtinfo"><b>Routin yedeği tanındı.</b> İsim, adres, not ve renk okundu. Aboneler yalnızca renklere göre belirlenir; renklerin günlerini aşağıdan kontrol edin. Routin kişi konumlarını şifrelediği için doğrudan okunamıyor. Bunun yerine rotaların yol çizgilerinden ve bitiş noktalarından her durağın konumu hesaplanıyor (ortalama 10 metre sapma). Hesaplanamayanlar adresiyle aktarılır; personel ilk teslimatta kapıda "Konumu kaydet"e basınca konum kalıcı olur.</div>'+
  '<label class="f" style="max-width:420px">Hangi kişiler alınsın?<select class="inp" data-rtage="1">'+[[30,"Son 30 günde teslimat yapılanlar"],[60,"Son 60 günde teslimat yapılanlar"],[90,"Son 90 günde teslimat yapılanlar"],[180,"Son 6 ayda teslimat yapılanlar"],[0,"Hepsi (eski kayıtlar dahil)"],[-1,"Yalnızca aboneler"]].map(function(o){return '<option value="'+o[0]+'"'+(rtImp.maxAge===o[0]?' selected':'')+'>'+o[1]+'</option>'}).join("")+'</select><span class="h">Aboneler her durumda alınır.'+(nOld?' '+nOld+' eski kayıt alınmayacak.':'')+'</span></label>';
 var mzc={};R.forEach(function(r){if(r.pos)return;var k=r.mah||"?";var o=mzc[k]=mzc[k]||{n:0,z:r.zone};o.n++});var mk=Object.keys(mzc).sort(function(a,b){return mzc[b].n-mzc[a].n});
 if(mk.length&&(rtImp.routin||R.some(function(r){return r.mah})))h+='<details class="rtmz"'+(R.some(function(r){return !r.zone})?' open':'')+'><summary><b>Mahalle → teslimat bölgesi</b> · '+mk.length+' mahalle'+(R.filter(function(r){return !r.zone}).length?' · <span style="color:var(--bad)">'+R.filter(function(r){return !r.zone}).length+' kişinin bölgesi seçilmedi</span>':'')+'</summary><div class="rtmzl">'+mk.map(function(k){return '<label><span>'+esc(k==="?"?"(mahalle yazmıyor)":k)+' <span class="note">· '+mzc[k].n+' kişi</span></span><select class="inp" data-rtmz="'+esc(k)+'"><option value="">— bölge seçin —</option>'+S.zones.map(function(z){return '<option'+(z.name===mzc[k].z?' selected':'')+'>'+esc(z.name)+'</option>'}).join("")+'</select></label>'}).join("")+'</div></details>';
 var nNew=R.filter(function(r){return r.name&&!r.ex}).length,nEx=R.filter(function(r){return r.name&&r.ex}).length,nNoPos=R.filter(function(r){return r.name&&!r.pos}).length;
 h+='<div class="tw rtprev"><table class="xl"><thead><tr><th class="n">#</th><th>Ad soyad</th><th>Telefon</th><th>Konum / adres</th><th>Bölge</th><th>Not</th><th>Renk</th><th>Abonelik</th><th>Son teslimat</th><th>Durum</th></tr></thead><tbody>'+groupRows(R,function(r){return{day:r.sub?(r.day>=0?r.day:-1):null,age:r.age,color:r.color}},function(r){return '<tr><td class="n">'+(r.i+1)+'</td><td><b style="white-space:nowrap">'+(esc(r.name)||'<span style="color:var(--bad)">isim yok</span>')+'</b></td><td class="num" style="white-space:nowrap">'+esc(r.phone)+'</td><td>'+(r.pos?'<span style="color:var(--ok)">✓</span> <span class="note num">'+r.pos.lat.toFixed(6)+', '+r.pos.lng.toFixed(6)+'</span>':'<span class="note rtaddr">'+esc(r.addr||"konum yok")+'</span>')+'</td><td><select class="inp rtz" data-rtzone="'+r.i+'"><option value="">— seçin —</option>'+S.zones.map(function(z){return '<option'+(z.name===r.zone?' selected':'')+'>'+esc(z.name)+'</option>'}).join("")+'</select></td><td class="note">'+esc(r.note)+'</td><td>'+(r.color?rtSwatch(r.color):'')+'</td><td>'+(r.sub?'<span class="chip c-ok">Abone'+(r.day>=0?' · '+GUNK[r.day]:'')+'</span>':'')+'</td><td class="num" style="white-space:nowrap">'+(r.age==null?'<span class="note">–</span>':r.age===0?'bugün':r.age+' gün önce')+'</td><td>'+(!r.name?'<span class="chip c-mute">Atlanacak</span>':!r.zone?'<span class="chip c-bad">Bölge seçin</span>':r.ex?'<span class="chip c-info">Kayıtlı: güncellenecek</span>':'<span class="chip c-ok">Yeni</span>')+'</td></tr>'},10)+'</tbody></table></div>';
 h+='<label class="switch"><input type="checkbox" data-rtopt="skipPos"'+(rtImp.skipPos?' checked':'')+'> Rotalardan hesaplanan konumları alma (konumları kendim yapıştıracağım)</label><label class="switch"><input type="checkbox" data-rtopt="upd"'+(rtImp.upd?' checked':'')+'> Zaten kayıtlı kişilerin eksik bilgilerini (konum, not, renk) tamamla</label><label class="switch"><input type="checkbox" data-rtopt="posUpd"'+(rtImp.posUpd?' checked':'')+'> Kayıtlı kişilerin konumunu Routin\'deki konumla değiştir</label>';
 h+='<div class="row" style="justify-content:space-between"><span class="note">'+nNew+' yeni · '+nEx+' kayıtlı'+(nNoPos?' · <b style="color:var(--warn)">'+nNoPos+' kişinin konumu yok</b> (sonra eklenebilir)':'')+'</span><button class="btn" data-act="rt-import">'+R.filter(function(r){return r.name&&r.zone&&(!r.ex||rtImp.upd)}).length+' kişiyi aktar</button></div>';
 return h+'</div>'}
function nearestZone(p){var best=null,bd=1e9;S.zones.forEach(function(z){var d=dist(p,z);if(d<bd){bd=d;best=z}});return best?best.name:""}

document.addEventListener("click",function(e){
 var el=e.target.closest("[data-act]");if(!el)return;
 var act=el.dataset.act,id=el.dataset.id;
 if(act==="pick"){
  var svg=document.getElementById(el.dataset.map||"pick-map");if(!svg)return;
  var r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;
  var x=vb.x+(e.clientX-r.left)/r.width*vb.width,y=vb.y+(e.clientY-r.top)/r.height*vb.height;
  var ll=unpx(x,y);
  if(el.dataset.target==="info"){var ic=acctCustomer();if(!ic)return;var idr=infoDraftOf(ic);idr.lat=+ll.lat.toFixed(6);idr.lng=+ll.lng.toFixed(6);var sy=window.scrollY;render();window.scrollTo(0,sy);return}
  S.draft.lat=+ll.lat.toFixed(6);S.draft.lng=+ll.lng.toFixed(6);rerenderForm();return;
 }
 if(act==="notify"){var o=byId(id);if(o){o.notified=true;notifyCooldown=Date.now()+3000;setTimeout(render,3100)}setTimeout(render,50);return}
 e.preventDefault();
 switch(act){
  case "inc":if(!cartCount()&&!S.cartTracked){track("cart");S.cartTracked=true}var pv0=S.cart[id]||0,pp0=S.products.filter(function(x){return x.id===id})[0];if(pp0&&pv0>=stockInfo(pp0).max){toast("Stokta bu kadar var.");break}S.cart[id]=pv0+1;if(!SMODE()&&!ctxDays().some(cartFits)){if(pv0)S.cart[id]=pv0;else delete S.cart[id];toast("Stokta bu kadar var.");break}updateCart();if(!pv0&&pp0){toast(pp0.name+" ("+pp0.size+") sepete eklendi"+(cartCount()===1?". Sağ üstteki sepetten bakabilirsiniz.":""));var cb=document.querySelector(".cartbtn");if(cb){cb.classList.remove("bump");void cb.offsetWidth;cb.classList.add("bump")}}break;
  case "dec":if(S.cart[id]){S.cart[id]--;if(!S.cart[id])delete S.cart[id]}updateCart();break;
  case "checkout":if(S.draft.adrEd)adrClear();if(SMODE()&&!cartCount()){toast("Önce her hafta gelmesini istediğiniz ürünü seçin.");break}track("step2");custScreen="checkout";S.co={step:1,editWeb:S.co&&S.co.editWeb||"",subMode:!!(S.co&&S.co.subMode)};if(!S.co.editWeb)S.draft.delAbs="";dayReset(S.draft.delAbs);S.draft.calM=0;S.draft.justOrdered="";if(!S.draft.phone&&S.acct.phone)S.draft.phone=S.acct.phone;var kc0=knownCust();S.draft._kc=kc0?kc0.id:"";if(kc0&&S.draft.note==null)S.draft.note=kc0.note||"";render();window.scrollTo(0,0);break;
  case "co-back":if(S.co&&S.co.step===2){S.co.step=1}else{if(S.co&&S.co.surplus){S.cart=S.savedCart||{};S.savedCart=null;S.co={step:1}}custScreen="shop"}render();window.scrollTo(0,0);break;
  case "co-alt":var kc1=knownCust();if(!S.draft.alt&&kc1){Object.assign(S.draft,{zone:kc1.zone,street:kc1.street,bina:kc1.bina,blok:kc1.blok||"",daire:kc1.daire,tarif:kc1.tarif||"",lat:kc1.lat,lng:kc1.lng,saveAlt:false});S.draft.alt=true}else S.draft.alt=false;rerenderForm();break;
  case "mah-pick":var dq=S.draft;dq.mah=id;dq.mahq="";dq.zone=(dq.lat&&zoneFromPoint(+dq.lat,+dq.lng))||zoneOfIM(dq.ilce,id);var zq=zoneBy(dq.zone);if(zq&&!dq.lat)dq.view={lat:zq.lat,lng:zq.lng,z:15};save();rerenderForm();if(!dq.lat||!(dq.pinSrc==="elle"||dq.pinSrc==="gps"))setTimeout(function(){addrFindRun(true)},50);break;
  case "mah-clear":S.draft.mah="";S.draft.mahq="";S.draft.zone=zoneOfIM(S.draft.ilce,"");rerenderForm();var fq=document.getElementById("f-mahq");if(fq)fq.focus();break;
  case "mah-none":S.draft.mah="__yok";S.draft.zone="";rerenderForm();break;
  case "mah-il":S.draft.mahIl=S.draft.mahIl===id?"":id;S.draft.mahq="";var y31=window.scrollY;render();window.scrollTo(0,y31);break;
  case "il-all":var ilx=S.draft.mahIl;if(!ilx)break;if(!S.draft.brush){toast("Önce yukarıdan bir bölge seçin.");break}S.ilceZone=S.ilceZone||{};if(S.ilceZone[ilx]===S.draft.brush){delete S.ilceZone[ilx];toast(ilx+": ilçe bağlantısı kaldırıldı")}else{S.ilceZone[ilx]=S.draft.brush;toast(ilx+" ilçesinin tamamı → "+S.draft.brush)}save();var y32=window.scrollY;render();window.scrollTo(0,y32);break;
  case "rev-use":if(S.draft.revSug){S.draft.street=S.draft.revSug;S.draft.streetAuto=true;S.draft.revSug="";S.draft.foundKey=addrKey();setFindMsg("Sokak haritaya göre yazıldı. Şimdi kapı, blok ve daire numaranızı yazın.");save();rerenderForm()}break;
  case "geo":if(navigator.geolocation&&window.L){toast("Konumunuz alınıyor…");navigator.geolocation.getCurrentPosition(function(pp){S.draft.lat=+pp.coords.latitude.toFixed(6);S.draft.lng=+pp.coords.longitude.toFixed(6);S.draft.pinZoom=18;S.draft.pinSrc="gps";S.draft.findMsg="Bulunduğunuz yer işaretlendi.";autoZone();rerenderForm();revFill(S.draft.lat,S.draft.lng);toast("Konumunuz işaretlendi. Doğru değilse haritada evinizin üstüne dokunun.")},function(){toast("Konum alınamadı. Telefonun konum iznini açın veya haritada işaretleyin.")},{enableHighAccuracy:true,timeout:15000});break}var z=S.draft.zone&&zoneBy(S.draft.zone);var base=z||{lat:40.775,lng:30.40};S.draft.lat=+(base.lat+(Math.random()-.5)*0.004).toFixed(6);S.draft.lng=+(base.lng+(Math.random()-.5)*0.004).toFixed(6);rerenderForm();toast("Ön izlemede tahmini konum kondu. Gerçek sürümde telefonunuzun konumu alınır.");break;
  case "emoji":S.draft.remoji=el.dataset.e;document.querySelectorAll('[data-act="emoji"]').forEach(function(b){b.setAttribute("aria-pressed",b.dataset.e===el.dataset.e)});break;
  case "note-open":S.draft.noteOpen=id;S.draft.noteText=null;rerenderForm();var ni=document.getElementById("note-in");break;
  case "note-cancel":S.draft.noteOpen="";S.draft.noteText=null;rerenderForm();break;
  case "note-quick":S.draft.noteText=el.dataset.v;rerenderForm();break;
  case "ord-note-clear":{var onc=S.orders.filter(function(x){return x.id===id})[0];if(onc){onc.note="";onc.noteNew=false;render();toast("Sipariş notu silindi.")}break}
  case "note-save":case "note-clear":var no=byId(id);if(no&&no.status==="bekliyor"){var nt=act==="note-clear"?"":String(S.draft.noteText!=null?S.draft.noteText:no.note||"").trim();no.note=nt;no.noteAt=S.demo.min;no.noteNew=!!nt;S.draft.noteOpen="";S.draft.noteText=null;rerenderForm();toast(nt?"Notunuz dağıtıcıya iletildi.":"Not silindi.")}break;
  case "note-seen":var ns2=byId(id);if(ns2)ns2.noteNew=false;render();break;
  case "cal-pick":S.draft.delAbs=+el.dataset.v;dayReset(el.dataset.v);rerenderForm();break;
  case "cal-nav":S.draft.calM=Math.max(0,(S.draft.calM||0)+(+el.dataset.v));rerenderForm();break;
  case "ord-edit":var oe=byId(id);if(oe){S.draft.editOrd=id;S.draft.editItems=Object.assign({},oe.items)}rerenderForm();break;
  case "ord-edit-cancel":S.draft.editOrd="";S.draft.editItems=null;rerenderForm();break;
  case "ed-inc":case "ed-dec":var ei=S.draft.editItems=S.draft.editItems||{},cq=(ei[id]||0)+(act==="ed-inc"?1:-1);if(cq<=0)delete ei[id];else ei[id]=cq;rerenderForm();break;
  case "ord-save":var os=byId(id);if(os&&saveOrderEdit(os)){S.draft.editOrd="";S.draft.editItems=null;rerenderForm()}break;
  case "em-open":S.draft.emOpen=id;S.draft.emReason="";rerenderForm();break;
  case "em-close":S.draft.emOpen="";rerenderForm();break;
  case "em-reason":S.draft.emReason=el.dataset.v;rerenderForm();break;
  case "em-door":var od2=byId(id);if(od2&&od2.status==="bekliyor"){od2.note="Evde yok: kapıya veya komşuya bırakın";od2.noteAt=S.demo.min;od2.noteNew=true;S.draft.emOpen="";rerenderForm();toast("Dağıtıcımıza iletildi: kapıya veya komşuya bırakılacak.")}break;
  case "em-cancel":var oc=byId(id);if(oc&&S.draft.emReason){lateCancel(oc,S.draft.emReason);S.draft.emOpen="";S.draft.emReason="";rerenderForm();toast("Siparişiniz iptal edildi. Geçmiş olsun.")}break;
  case "sur-open":S.draft.sur={};S.draft.sheet={t:"sur"};updateCart();break;
  case "sur-inc":case "sur-dec":var sr=S.draft.sur=S.draft.sur||{},spx=surplusToday(),nq=(sr[id]||0)+(act==="sur-inc"?1:-1);nq=Math.max(0,Math.min(nq,spx[id]||0));if(nq)sr[id]=nq;else delete sr[id];updateCart();break;
  case "sur-checkout":S.savedCart=Object.assign({},S.cart);S.cart=Object.assign({},S.draft.sur||{});S.draft.sheet=null;custScreen="checkout";S.co={step:1,surplus:true};if(!S.draft.phone&&S.acct.phone)S.draft.phone=S.acct.phone;render();window.scrollTo(0,0);break;
  case "crew-seen":var cs2=byId(id);if(cs2)cs2.crewSeen=true;var sy29=window.scrollY;render();window.scrollTo(0,sy29);break;
  case "sur-adm-inc":case "sur-adm-dec":var sa2=S.draft.surAdm=S.draft.surAdm||{},sp2=surplusToday(),aq=(sa2[id]||0)+(act==="sur-adm-inc"?1:-1);aq=Math.max(0,Math.min(aq,sp2[id]||0));if(aq)sa2[id]=aq;else delete sa2[id];var sy30=window.scrollY;render();window.scrollTo(0,sy30);break;
  case "sur-add":var cu3=S.customers.filter(function(x){return x.id===id})[0],it3=Object.assign({},S.draft.surAdm||{});if(cu3&&Object.keys(it3).length){var o3=addOrder(S,cu3,it3,"kapida",S.demo.abs,{min:S.demo.min});var sd3=+S.settings.surDisc||0;if(sd3){o3.discount=Math.round(orderTotal(S,it3)*sd3/100);o3.total-=o3.discount}o3.paid=false;applyStock(S,it3,-1);o3.fromSurplus=true;o3.crewSeen=false;S.draft.surAdm={};var sy31=window.scrollY;render();window.scrollTo(0,sy31);toast(cu3.name+" için bugünkü rotaya eklendi.")}break;
  case "track-open":S.draft.homeOrd=id;custScreen="shop";render();window.scrollTo(0,0);break;
  case "home-ord":S.draft.homeOrd=id;S.draft.editOrd="";rerenderForm();break;
  case "ok-dismiss":S.draft.justOrdered="";rerenderForm();break;
  case "info-tab":S.draft.infoTab=id;var ib=document.querySelector(".info2");if(ib){ib.dataset.tab=id;ib.querySelectorAll(".info-tabs button").forEach(function(b){b.setAttribute("aria-selected",b.dataset.id===id)})}save();break;
  case "all-rev":S.draft.allRev=!S.draft.allRev;rerenderForm();break;
  case "show-rf":S.draft.showRF=true;rerenderForm();break;
  case "start-order":scrollToProducts();break;
  case "goto":if(custScreen!=="shop"){custScreen="shop";render()}var tg=document.getElementById(id);if(tg){var tb2=document.querySelector(".topbar"),off=(tb2?tb2.offsetHeight:0)+12;window.scrollTo({top:tg.getBoundingClientRect().top+window.scrollY-off,behavior:"smooth"})}break;
  case "w-cancel":webCancel(id);break;
  case "addr-find":addrFindRun(true);break;
  case "ac-pick":clearTimeout(AF.t);acPick(id);break;
  case "login-open":S.acct=Object.assign({},S.acct,{lstate:"",lmode:"in"});S.draft.lphone="";custScreen="login";render();window.scrollTo(0,0);break;
  case "forgot-open":smsOpen("forgot");break;
  case "sms-verify":smsOpen("verify");break;
  case "sms-again":smsSend();break;
  case "sms-phone":SMS.st="phone";SMS.err="";render();break;
  case "tey-open":custScreen="teyit";render();window.scrollTo(0,0);break;
  case "tey-ok":teySend(id);break;
  case "tey-adr":{var ta=(CI&&CI.addr)||{},td=S.draft;adrClear();td.adrEd=true;td.alt=true;td.phone=fmtPhone(CUSTPH);["ilce","zone","street","bina","blok","daire","tarif","lat","lng"].forEach(function(k){if(ta[k])td[k]=ta[k]});if(ta.mahalle&&ta.ilce)td.mah=ta.mahalle;S.acct=Object.assign({},S.acct,{tab:"adr"});custScreen="account";render();window.scrollTo(0,0);break}
  case "tey-abo":{var tw=mySubs()[0];if(!tw||tw.cd){toast("Aboneliğiniz hesabınıza bağlanıyor. Birkaç saniye sonra tekrar deneyin.");break}S.draft.subEd={id:tw.id,items:Object.assign({},tw.items),day:+tw.day};S.acct=Object.assign({},S.acct,{tab:"abo"});custScreen="account";render();window.scrollTo(0,0);break}
  case "login-reset":S.acct=Object.assign({},S.acct,{lstate:""});S.draft.lphone="";render();break;
  case "login-up":if(SMS_ON){smsOpen("up");break}S.acct=Object.assign({},S.acct,{lmode:"up"});S.draft.lphone="";custScreen="login";render();window.scrollTo(0,0);break;
  case "login-mode":if(SMS_ON&&id==="up"){smsOpen("up");break}S.acct=Object.assign({},S.acct,{lmode:id});render();break;
  case "account":if(PUBLIC&&!loggedIn()&&!MYWEB.length){custScreen="login";S.draft.lphone="";render();window.scrollTo(0,0);break}custScreen="account";S.acct.tab="menu";render();window.scrollTo(0,0);break;
  case "acc-tab":S.acct.tab=id;render();window.scrollTo(0,0);break;
  case "cart-open":S.draft.sheet={t:"cart"};updateCart();break;
  case "prod-open":S.draft.sheet={t:"prod",id:id};updateCart();break;
  case "sheet-close":S.draft.sheet=null;updateCart();break;
  case "cart-clear":S.cart={};S.draft.sheet=null;updateCart();toast("Sepet boşaltıldı.");break;
   case "rate-e":S.draft.rateE=el.dataset.v;rerenderForm();break;
  case "rate-send":var ro2=byId(id);if(ro2&&S.draft.rateE){var cu2=S.customers.filter(function(x){return x.id===ro2.cid})[0]||{name:ro2.name,zone:ro2.zone};S.reviews.push({id:uid(),name:cu2.name.split(" ")[0]+" "+((cu2.name.split(" ")[1]||"").charAt(0))+".",zone:ro2.zone,emoji:S.draft.rateE,text:(S.draft.rateT||"").trim()||"Yorum yazılmadı",ok:false});ro2.rated=S.draft.rateE;S.draft.rateE="";S.draft.rateT="";rerenderForm();toast("Teşekkürler! Değerlendirmeniz alındı.")}break;
  case "camp-new":S.draft.campF={type:id,title:"",unit:"yuzde",value:id==="yanina"?50:10,all:true,prods:[],buy:"",buyQty:1,get:"",min:1000,start:"",end:"",active:true};campShow();break;
  case "camp-ed":{var ke=S.campaigns.filter(function(k){return k.id===id})[0];if(ke){S.draft.campF=clone(ke);campShow()}break}
  case "camp-unit":if(S.draft.campF){S.draft.campF.unit=id;rerenderForm()}break;
  case "camp-cancel":delete S.draft.campF;rerenderForm();break;
  case "stock-day":S.draft.stockDay=id==="def"?"def":+id;var sy26=window.scrollY;render();window.scrollTo(0,sy26);break;
  case "stock-reset":delete S.dayStock[+id];var sy27=window.scrollY;render();window.scrollTo(0,sy27);toast("Varsayılan stoğa döndürüldü.");break;
  case "stock-copy":var src=stockFor(+id).milk,cnt=0;for(var kk=7;kk<=28;kk+=7){var tg=+id+kk;if(serviceDay(tg)){S.dayStock[tg]={milk:src};cnt++}}var sy28=window.scrollY;render();window.scrollTo(0,sy28);toast("Sonraki "+cnt+" "+GUN[wd(+id)]+" gününe uygulandı.");break;
  case "faq-add":S.faq.push({q:"",a:""});render();break;
  case "faq-del":S.faq.splice(+id,1);render();break;
  case "pub-logout":if(!confirm("Hesabınızdan çıkış yapılsın mı? Bu telefonda siparişleriniz ve kayıtlı bilgileriniz görünmez olur; sonra tekrar sipariş verebilirsiniz."))break;LOGGINGOUT=true;try{localStorage.removeItem(KEY)}catch(e){}var fin=function(){try{localStorage.removeItem(KEY)}catch(e){}location.href=location.pathname+location.search};try{FA().signOut().then(fin,fin);setTimeout(fin,2500)}catch(e){fin()}break;
  case "acc-logout":S.acct={tab:"menu"};trackId=null;render();break;
  case "sub-save":var sv=S.subs.filter(function(x){return x.id===id})[0],dd=S.subDraft[id];if(sv&&dd){sv.day=dd.day;sv.items=Object.assign({},dd.items);sv.skip=dd.skip.slice();sv.active=dd.active;delete S.subDraft[id];syncSubOrder(sv);genSubs(S.demo.abs);render();toast("Aboneliğiniz kaydedildi.")}break;
  case "sub-discard":delete S.subDraft[id];render();toast("Değişiklikler geri alındı.");break;
  case "info-discard":var ic2=acctCustomer();if(ic2)delete S.infoDraft[ic2.id];render();break;
  case "start-sub":if(S.co&&S.co.editWeb)webEditCancel();if(hasActiveSub()){S.acct.tab="abo";custScreen="account";toast("Zaten bir aboneliğiniz var. Buradan güncelleyebilir veya iptal edebilirsiniz.");render();window.scrollTo(0,0);break}if(!(S.co&&S.co.subMode))S.savedCart=Object.assign({},S.cart);S.cart={};S.co={step:1,subMode:true};S.draft.justWeb="";S.draft.justSub=false;custScreen="shop";save();render();setTimeout(function(){var e=document.getElementById("urunler");if(e)e.scrollIntoView({block:"start"})},60);toast("Her hafta gelmesini istediğiniz ürünleri seçin.");break;
  case "geo-undo":var un=0;S.customers.forEach(function(c){if(c.posPrev){setCustPos(c,c.posPrev);delete c.posPrev;c.geoSrc="";un++}});save();render();toast(un+" kişinin konumu eski haline döndü.");break;
  case "w-sub-cancel":webSubCancel();break;
  case "ws-skip":webSubSkip(id,+el.dataset.abs);break;
  case "ws-pause":webSubPause(id);break;
  case "ws-edit":{var ew=MYWEB.filter(function(x){return x.id===id})[0];if(!ew){toast("Aboneliğiniz hesabınıza bağlanıyor. Birkaç saniye sonra tekrar deneyin.");break}S.draft.subEd={id:id,items:Object.assign({},ew.items),day:+ew.day};if(custScreen!=="account"){custScreen="account";S.acct=Object.assign({},S.acct,{tab:"abo"});render();window.scrollTo(0,0)}else rerenderForm();break}
  case "ws-stop":webSubStop(id);break;
  case "se-inc":{var E1=S.draft.subEd;if(E1){E1.items[id]=Math.min(20,(E1.items[id]||0)+1);rerenderForm()}break}
  case "se-dec":{var E2=S.draft.subEd;if(E2){E2.items[id]=Math.max(0,(E2.items[id]||0)-1);rerenderForm()}break}
  case "se-day":{var E3=S.draft.subEd;if(E3){E3.day=+el.dataset.v;rerenderForm()}break}
  case "se-cancel":delete S.draft.subEd;rerenderForm();break;
  case "se-save":webSubSave();break;
  case "ac-tab":S.acct.tab=id;delete S.draft.subEd;adrClear();render();window.scrollTo(0,0);break;
  case "adr-edit":{var d9=S.draft;adrClear();d9.adrEd=true;d9.alt=true;d9.phone=fmtPhone(S.acct.phone);rerenderForm();break}
  case "adr-cancel":adrClear();rerenderForm();break;
  case "w-edit":webEdit(id);break;
  case "w-edit-cancel":webEditCancel();break;
  case "w-dismiss":webDismiss();break;
  case "back-shop":if(S.draft.adrEd)adrClear();delete S.draft.subEd;if(S.co&&S.co.surplus){S.cart=S.savedCart||{};S.savedCart=null;S.co={step:1}}custScreen="shop";S.draft.justOrdered="";render();window.scrollTo(0,0);break;
  case "track":trackId=id;render();var tt=document.querySelector(".site h3");if(tt)tt.scrollIntoView({behavior:"smooth",block:"start"});break;
  case "cust-cancel":cancelOrder(byId(id),"cust");render();break;
  case "reorder":var ro=byId(id);if(ro){S.cart={};S.products.forEach(function(p){var q=Math.min(ro.items[p.id]||0,stockInfo(p).max);if(q)S.cart[p.id]=q});S.draft.phone=S.draft.phone||S.acct.phone;custScreen="checkout";S.co={step:1};render();window.scrollTo(0,0);toast("Sepetiniz geçen siparişle dolduruldu.")}break;
  case "skip-week":var s0=S.subs.filter(function(x){return x.id===id})[0];if(s0){var dk=subDraftOf(s0),na=nextSubAbs(dk),si=dk.skip.indexOf(na);if(si>=0)dk.skip.splice(si,1);else dk.skip.push(na);render()}break;
  case "sub-inc":case "sub-dec":var sb=S.subs.filter(function(x){return x.id===id})[0],pp=el.dataset.p;if(sb){var di=subDraftOf(sb),cq=(di.items[pp]||0)+(act==="sub-inc"?1:-1);if(cq<=0)delete di.items[pp];else di.items[pp]=cq;render()}break;
  case "sub-pause":var sp=S.subs.filter(function(x){return x.id===id})[0];if(sp){var dp=subDraftOf(sp);dp.active=!dp.active;render()}break;
  case "sub-from-open":S.draft.sfOrder=id;S.draft.sfDay="";rerenderForm();break;
  case "sub-from-cancel":S.draft.sfOrder="";rerenderForm();break;
  case "sub-from-order":var fo=byId(id);if(fo&&S.draft.sfDay!==""&&S.draft.sfDay!=null){S.draft.sfOrder="";var ns={id:"s"+uid(),cid:fo.cid,day:+S.draft.sfDay,items:Object.assign({},fo.items),active:true,skip:[]};S.subs.push(ns);fo.subId=ns.id;fo.sub=true;S.acct.tab="abonelik";render();toast("Abone oldunuz: her "+GUN[ns.day]+".")}break;
  case "sub-edit":S.draft.subFocus=id;S.draft.sday="";S.draft.cedit="";adminTab="abone";view="yonetici";render();setTimeout(function(){var r=document.getElementById("subrow-"+id);if(r){r.scrollIntoView({block:"center"});var q=r.querySelector("[data-admsubq]");if(q){q.focus();q.select&&q.select()}}},60);break;
  case "tab":TABANIM=1;if(id!=="abone")S.draft.subFocus="";adminTab=id;view="yonetici";render();window.scrollTo(0,0);break;
  case "admin-cancel":cancelOrder(byId(id),"admin");render();break;
  case "rm-zone":if(S.zones[+id]&&confirm("“"+S.zones[+id].name+"” bölgesi silinsin mi?")){S.zones.splice(+id,1);render()}break;
  case "edit-photo":var ep=+id;var eph=S.products[ep]&&S.products[ep].photo||"";if(eph)photoEdit(eph.indexOf("m:")===0?(MEDIA[eph.slice(2)]||""):eph,function(v){storeImg(v,function(m){S.products[ep].photo=m;render()})});break;
  case "rm-photo":S.products[+id].photo="";render();break;
  case "np-open":S.draft.newProd={};render();break;
  case "np-cancel":delete S.draft.newProd;render();break;
  case "np-save":{var g=function(k){var e=document.getElementById(k);return e?e.value.trim():""},nm=g("np-name"),er=document.getElementById("np-err");S.draft.newProd={name:nm,size:g("np-size"),price:g("np-price"),stock:g("np-stock"),desc:g("np-desc")};
   if(!nm){if(er)er.textContent="Ürün adını yazın.";break}if(!(+g("np-price")>0)){if(er)er.textContent="Fiyatı yazın.";break}
   var nid="u"+Date.now().toString(36),np={id:nid,name:nm,size:g("np-size"),price:Math.round(+g("np-price")),stock:nid,use:1,photo:"",desc:g("np-desc"),store:""};
   S.products.push(np);S.stock[nid]=Math.max(0,Math.floor(+g("np-stock")||0));delete S.draft.newProd;save();render();toast("Ürün eklendi.");break}
  case "prod-del":{var dp=S.products.filter(function(x){return x.id===id})[0];if(dp&&confirm(dp.name+" "+dp.size+" silinsin mi? Geçmiş siparişlerde adı görünmeyebilir."))   {S.products=S.products.filter(function(x){return x.id!==id});delete S.stock[id];save();render();toast("Ürün silindi.")}break}
  case "rm-cust":var rc=S.customers.filter(function(c){return c.id===id})[0];if(rc){var rsn=S.subs.filter(function(x){return x.cid===rc.id}).length,rpo=S.orders.filter(function(o){return o.cid===rc.id&&o.status==="bekliyor"}).length,rx=[];if(rsn)rx.push(rsn+" abonelik");if(rpo)rx.push(rpo+" bekleyen sipariş");if(!confirm(rc.name+" kaydı silinsin mi?"+(rx.length?"\n\nBu kişiyle birlikte şunlar da silinecek: "+rx.join(", ")+".":"")+"\n\nİsterseniz Kişiler sayfasındaki temizleme aracından \"Silinenleri geri getir\" ile kişiyi geri alabilirsiniz (abonelik ve siparişler geri gelmez)."))break;custDelete([id],true);if(S.draft.cedit===id)S.draft.cedit="";render();toast("Kişi silindi.")}break;
  case "clean-tog":S.draft.cleanSel=S.draft.cleanSel||{};if(S.draft.cleanSel[id])delete S.draft.cleanSel[id];else S.draft.cleanSel[id]=1;var y1=window.scrollY;render();window.scrollTo(0,y1);break;
  case "clean-all":var dd0=+S.draft.cleanDays||180;S.draft.cleanSel={};S.customers.forEach(function(c){if((c.lastDaysAgo==null||isNaN(c.lastDaysAgo)?0:c.lastDaysAgo)>=dd0&&!custBlock(c))S.draft.cleanSel[c.id]=1});var y2=window.scrollY;render();window.scrollTo(0,y2);break;
  case "cust-open":{var co=S.customers.filter(function(x){return x.id===id})[0];if(!co){var dp=phDigits(el.dataset.ph||"");co=dp.length===10?S.customers.filter(function(x){return phDigits(x.phone)===dp})[0]:null}if(!co){toast("Bu kişi kayıtlı kişiler arasında bulunamadı.");break}S.draft.cedit=co.id;S.draft.ctool="__none";S.draft.csearch="";adminTab="musteri";view="yonetici";render();window.scrollTo(0,0);break}
  case "cust-edit":S.draft.cedit=id;S.draft.ceSub="";S.draft.ctool="__none";render();setTimeout(function(){var fm=document.querySelector(".cmpf");if(fm){var hb=headH();var y=fm.getBoundingClientRect().top+window.pageYOffset-hb-8;window.scrollTo(0,Math.max(0,y))}else window.scrollTo(0,0)},30);break;
  case "cust-edit-close":S.draft.cedit="";render();break;
  case "ce-rev":var cp=posFromText(document.getElementById("ce-pos").value),rm0=document.getElementById("ce-revmsg");if(!cp||cp==="short"){rm0.textContent="Önce konumu yazın: 40.123456, 30.123456";break}rm0.textContent="Adres aranıyor…";
   revCands(cp.lat,cp.lng).then(function(r){if(!r){rm0.textContent="Bu konum için adres bulunamadı. Adresi elle yazın.";return}var mm=mahMatch(r.ilces,r.mahs),mh=(mm&&mm.m)||(r.mahs[0]?mahStrip(r.mahs[0]):""),zn=zoneFromPoint(cp.lat,cp.lng)||(mm&&mm.m&&zoneOfIM(mm.il,mm.m))||"",got=[];
    if(mh){document.getElementById("ce-mahalle").value=mh;got.push("mahalle")}if(r.road){document.getElementById("ce-street").value=r.road;got.push("sokak")}
    var zs=document.getElementById("ce-zone");if(zn&&[].some.call(zs.options,function(o){return o.value===zn})){zs.value=zn;ceZoneRefresh();got.push("bölge")}
    rm0.textContent=got.length?"Bulundu ("+got.join(", ")+"). Bina ve daire numarasını kendiniz yazın, sonra Kaydet'e basın.":"Bu konum için adres bulunamadı. Adresi elle yazın."});break;
  case "ce-subnew":S.draft.ceSub=id;render();setTimeout(function(){var q0=document.querySelector(".cesp input");if(q0){q0.focus({preventScroll:true});q0.select();document.getElementById("ce-subs").scrollIntoView({block:"center"})}},30);break;
  case "ce-subcancel":S.draft.ceSub="";render();break;
  case "ce-subsave":case "cust-edit-save":var ec=S.customers.filter(function(x){return x.id===S.draft.cedit})[0];if(!ec)break;var gv=function(i){return (document.getElementById("ce-"+i).value||"").trim()},er=document.getElementById("ce-err"),nm9=gv("name"),np=phDigits(gv("phone"));
   if(!nm9){er.textContent="Ad soyad boş olamaz.";break}if(gv("phone")&&np.length!==10){er.textContent="Telefon 10 haneli olmalı (örnek: 0532 111 22 33).";break}
   var dup=np.length===10&&S.customers.filter(function(x){return x.id!==ec.id&&phDigits(x.phone)===np})[0];if(dup){er.textContent="Bu numara zaten kayıtlı: "+dup.name+".";break}
   var sbm=act==="ce-subsave",sbe=ceSubCheck(ec,sbm),sbx=document.getElementById("ce-serr");if(sbe){if(sbx)sbx.textContent=sbe;if(!sbm)er.textContent=sbe;break}
   var op=phDigits(ec.phone);if(op.length===10&&op!==np&&DB){DB.doc("phonebook/"+op).delete().catch(function(){});if(synced.p)delete synced.p[op]}
   var ps9=posFromText(document.getElementById("ce-pos").value);if(ps9&&ps9!=="short"&&(ec.noPos||ec.lat==null||Math.abs(+ec.lat-ps9.lat)>1e-6||Math.abs(+ec.lng-ps9.lng)>1e-6))setCustPos(ec,ps9,true);
   var oldNote=ec.note||"";ec.name=nm9;ec.phone=np.length===10?"0"+fmtPhone(np):"";ec.zone=document.getElementById("ce-zone").value;ec.mahalle=gv("mahalle");ec.street=gv("street");ec.bina=gv("bina");ec.blok=gv("blok");ec.daire=gv("daire");ec.note=gv("note");if(oldNote!==ec.note)S.orders.forEach(function(o){if(o.cid===ec.id&&o.status==="bekliyor"&&o.abs>=S.demo.abs&&(o.note||"")===oldNote)o.note=ec.note});if(sbe==="")ceSubWrite(ec);custPropagate(ec);
   var phf=document.getElementById("ce-phone");if(phf)phf.value=ec.phone;var pof=document.getElementById("ce-pos");if(pof&&ec.lat!=null&&!ec.noPos)pof.value=(+ec.lat).toFixed(6)+", "+(+ec.lng).toFixed(6);save();FCES=sbe==="";render();FCES=false;toast(ec.name+(sbe===""?": bilgiler ve abonelik kaydedildi.":": bilgiler kaydedildi."));break;
  case "cday":case "sday":S.draft[act]=id;var y7=window.scrollY;render();window.scrollTo(0,y7);break;
  case "ctools":var to=!!(S.draft.toolsOpen||el.getAttribute("aria-expanded")==="true");S.draft.toolsOpen=!to;if(to)S.draft.ctool="__none";var y8=window.scrollY;render();window.scrollTo(0,y8);break;
  case "cfilter":S.draft.cfilter=id;S.draft.cday="";var y5=window.scrollY;render();window.scrollTo(0,y5);break;
  case "ctool":var cur=S.draft.ctool||(rtImp?"rt":(typeof pasteRows!=="undefined"&&pasteRows.length)?"paste":"");S.draft.ctool=cur===id?"__none":id;S.draft.toolsOpen=true;var y6=window.scrollY;render();window.scrollTo(0,y6);var tp=document.getElementById("tool-panel");if(tp)window.scrollTo({top:Math.max(0,tp.getBoundingClientRect().top+window.scrollY-headH()-10),behavior:"smooth"});break;
  case "clean-force":S.draft.cleanForce=!S.draft.cleanForce;S.draft.cleanSel={};var y4=window.scrollY;render();window.scrollTo(0,y4);break;
  case "clean-none":S.draft.cleanSel={};var y3=window.scrollY;render();window.scrollTo(0,y3);break;
  case "clean-del":var ids=Object.keys(S.draft.cleanSel||{});if(!ids.length)break;if(!confirm(ids.length+" müşteri silinecek.\n\nSilinenleri sonradan \"Silinenleri geri getir\" ile kurtarabilirsiniz (son 120 kişi). Devam edilsin mi?"))break;var dn=custDelete(ids);S.draft.cleanSel={};render();toast(dn+" müşteri silindi.");break;
  case "clean-undo":var tr=S.custTrash||[];if(!tr.length)break;if(!confirm(tr.length+" müşteri geri getirilsin mi?"))break;tr.forEach(function(c){var o=Object.assign({},c);delete o.delAt;if(!S.customers.some(function(x){return x.id===o.id}))S.customers.push(o)});S.custTrash=[];save();render();toast(tr.length+" müşteri geri getirildi.");break;
  case "archive":var ac=S.customers.filter(function(c){return c.id===id})[0];if(!ac)break;var ab=custBlock(ac);if(ab){toast(ac.name+" silinemez: "+ab+".");break}if(!confirm(ac.name+" kişi listesinden silinsin mi?\n\nYanlışlıkla silerseniz Araçlar → Temizle içindeki \"Silinenleri geri getir\" ile kurtarabilirsiniz."))break;custDelete([id]);var y9=window.scrollY;render();window.scrollTo(0,y9);toast(ac.name+" silindi.");break;
  case "save-pos":var op3=byId(id),cp3=op3&&custOf(op3);if(!op3)break;if(!navigator.geolocation){toast("Bu telefonda konum alınamıyor.");break}toast("Konum alınıyor…");navigator.geolocation.getCurrentPosition(function(pp){var la=pp.coords.latitude,lo=pp.coords.longitude;op3.lat=la;op3.lng=lo;if(cp3){setCustPos(cp3,{lat:la,lng:lo},true)}S.orders.forEach(function(o4){if(o4.cid===op3.cid&&o4.status==="bekliyor"){o4.lat=la;o4.lng=lo}});save();render();toast("Konum kaydedildi.")},function(){toast("Konum alınamadı. Telefonun konum izni açık olmalı.")},{enableHighAccuracy:true,timeout:15000});break;
  case "push-on":pushOn();break;
  case "push-test":pushRun(pushTest(),"Deneme bildirimi gönderildi.");break;
  case "push-off":pushRun(pushOff(),"Bu cihazda bildirimler kapatıldı.");break;
  case "staff-rm":if(ROLE==="owner"&&confirm("Bu kişinin erişimi kaldırılsın mı?"))DB.doc("access/staff").set({emails:firebase.firestore.FieldValue.arrayRemove(id)},{merge:true}).then(function(){toast("Erişim kaldırıldı.")});break;
  case "na-gps":if(!navigator.geolocation){naMsg("Bu cihaz konum vermiyor.",true);break}naMsg("Konum alınıyor…");navigator.geolocation.getCurrentPosition(function(q){if(naEl("map"))naSet({lat:q.coords.latitude,lng:q.coords.longitude},"gps")},function(){naMsg("Konum alınamadı; konum iznini açın ya da haritaya dokunun.",true)},{enableHighAccuracy:true,timeout:15000});break;
  case "na-clr":NA.tok++;clearTimeout(NA.t);["lat","lng","link"].forEach(function(k){naEl(k).value=""});naLinkInfo();naMark(null);naMsg("Konum silindi. Haritaya dokunarak yeniden işaretleyebilirsiniz.");break;
  case "na-open":naReset();S.draft.naOpen=true;render();setTimeout(function(){var b0=document.getElementById("na-box");if(b0)b0.scrollIntoView({behavior:"smooth",block:"start"});var l0=document.getElementById("na-link");if(l0)l0.focus()},50);break;
  case "na-close":S.draft.naOpen=false;FSUB="cust-add";render();FSUB="";break;
  case "chg-seen":var cg=S.customers.filter(function(x){return x.id===id})[0];if(cg&&cg.changed){cg.changed.seen=true;softRender()}break;
  case "pin-open":openPin(id);break;
  case "geo-run":geoRun(id);break;
  case "ao-edit":if(AOE.id===id&&AOE.a===+el.dataset.a)aoeClose();else aoeOpen(id,+el.dataset.a);rerenderForm();break;
  case "ao-close":aoeClose();rerenderForm();break;
  case "ao-inc":case "ao-dec":if(AOE.items){var aq=(AOE.items[id]||0)+(act==="ao-inc"?1:-1);if(aq<=0)delete AOE.items[id];else AOE.items[id]=aq;rerenderForm()}break;
  case "ao-pay":AOE.pay=id;rerenderForm();break;
  case "ao-save":if(aoeSave())rerenderForm();break;
  case "ao-del":aoDel(id,+el.dataset.a);rerenderForm();break;
  case "ao-back":aoBack(id,+el.dataset.a);rerenderForm();break;
  case "ao-gone":e.preventDefault();S.draft.aoGone=!S.draft.aoGone;rerenderForm();break;
  case "ord-day":{aoeClose();var cur=ordSel();S.draft.ordDay=id==="today"?S.demo.abs:(id==="-1"||id==="1")?cur+(+id):+id;PVABS=S.draft.ordDay===S.demo.abs?null:S.draft.ordDay;render();break}
  case "ao-toggle":S.draft.aoOpen=!S.draft.aoOpen;render();break;
  case "cl-add":{var cdv=S.draft.clDate||"",cm=/^(\d{4})-(\d{2})-(\d{2})$/.exec(cdv);if(!cm){toast("Önce kapatılacak günü seçin.");break}var ca=absOf(new Date(+cm[1],+cm[2]-1,+cm[3]));if(ca<S.demo.abs){toast("Geçmiş bir günü kapatamazsınız.");break}S.closed=S.closed||{};S.closed[ca]=(S.draft.clNote||"").trim()||"Kapalı";S.draft.clDate="";S.draft.clNote="";save();render();toast(dayLabel(ca)+" kapatıldı.");break}
  case "cl-del":if(S.closed){delete S.closed[id];save();render();toast("Gün yeniden açıldı.")}break;
  case "mb-tog":S.draft.mbOpen=!S.draft.mbOpen;render();break;
  case "zs-madd":var zm=ZS();if(!zoneBy(zm.sel))break;var nmk=id;zsManAdd(zm.sel,nmk);zm.addq="";save();zsRefresh();toast("Mahalle "+zm.sel+" bölgesine eklendi.");break;
  case "zs-mrem":var zm2=ZS();if(!zoneBy(zm2.sel))break;zsManRem(zm2.sel,id);save();zsRefresh();toast("Mahalle "+zm2.sel+" bölgesinden çıkarıldı.");break;
  case "zs-new":var zn=ZS();zn.mode="draw";zn.poly=[];zn.name="";zn.days=[];zn.sel="";zsRefresh();break;
  case "zs-undo":ZS().poly.pop();zsDraw();zsSide();break;
  case "zs-close":zsCloseShape();break;
  case "zs-cancel":var zc=ZS();zc.mode=zc.sel&&zoneBy(zc.sel)?"sel":"idle";zc.poly=[];zsRefresh();break;
  case "zs-nday":var zd=ZS(),dn=+id,ix=zd.days.indexOf(dn);if(ix>=0)zd.days.splice(ix,1);else zd.days.push(dn);zsSide();break;
  case "zs-sday":var Zs=zoneBy(ZS().sel);if(Zs){var dn2=+id,ix2=Zs.days.indexOf(dn2);if(ix2>=0)Zs.days.splice(ix2,1);else Zs.days.push(dn2);save();zsSide();toast(Zs.name+": "+(Zs.days.length?sortDays(Zs.days).map(function(d){return GUN[d]}).join(", "):"teslimat günü yok"))}break;
  case "zs-save":var zv=ZS(),nm=String(zv.name||"").trim(),er=document.getElementById("zs-err");if(!nm){if(er)er.textContent="Bölgeye bir ad verin.";break}if(zoneBy(nm)){if(er)er.textContent="Bu adda bir bölge zaten var.";break}if(!zv.days.length){if(er)er.textContent="En az bir teslimat günü seçin.";break}
   var cz=zsCenter(zv.poly);S.zones.push({name:nm,days:zv.days.slice(),lat:cz.lat,lng:cz.lng});var rs=zsApplyPoly(nm,zv.poly);zv.mode="sel";zv.sel=nm;zv.poly=[];zv.name="";zv.days=[];zsRefresh();var y51=window.scrollY;render();window.scrollTo(0,y51);toast(nm+" kaydedildi: "+rs.n+" mahalle"+(rs.mv?", "+rs.mv+" kişi":"")+" bu bölgeye bağlandı.");break;
  case "zs-pick":var zp=ZS();zp.mode="sel";zp.sel=id;zsRefresh();break;
  case "zs-back":var zb=ZS();zb.mode="idle";zb.sel="";zsRefresh();break;
  case "zs-edit":var ze=ZS();ze.mode="edit";ze.poly=JSON.parse(JSON.stringify((S.zonePoly||{})[ze.sel]||[]));zsRefresh();break;
  case "zs-redraw":var zr=ZS();zr.mode="redraw";zr.poly=[];zsRefresh();break;
  case "zs-edit-cancel":var zx=ZS();zx.mode="sel";zx.poly=[];zsRefresh();break;
  case "zs-edit-save":var zy=ZS();if((zy.poly||[]).length<3)break;var rs2=zsApplyPoly(zy.sel,zy.poly);zy.mode="sel";zy.poly=[];zsRefresh();var y52=window.scrollY;render();window.scrollTo(0,y52);toast(zy.sel+" sınırı kaydedildi: "+rs2.n+" mahalle"+(rs2.mv?", "+rs2.mv+" kişi bu bölgeye taşındı":"")+".");break;
  case "zs-del":var zw=ZS(),Zd=zoneBy(zw.sel);if(!Zd)break;var nc=S.customers.filter(function(c){return c.zone===Zd.name}).length;if(!confirm("“"+Zd.name+"” bölgesi silinsin mi?\n\nBağlı mahalleler bölgesiz kalır"+(nc?" ve "+nc+" kişi yeni bir bölgeye bağlanana kadar teslimat günü göremez":"")+". Bu işlem geri alınamaz."))break;
   var zi=S.zones.indexOf(Zd);S.zones.splice(zi,1);if(S.zonePoly)delete S.zonePoly[Zd.name];if(S.zoneMan)delete S.zoneMan[Zd.name];Object.keys(S.ilMah||{}).forEach(function(k){if(S.ilMah[k]===Zd.name)delete S.ilMah[k]});Object.keys(S.ilceZone||{}).forEach(function(k){if(S.ilceZone[k]===Zd.name)delete S.ilceZone[k]});zw.mode="idle";zw.sel="";save();var y53=window.scrollY;render();window.scrollTo(0,y53);toast(Zd.name+" silindi.");break;
  case "poly-start":S.draft.drawing=true;S.draft.poly=[];softRender();break;
  case "poly-undo":(S.draft.poly||[]).pop();softRender();break;
  case "poly-cancel":S.draft.drawing=false;S.draft.poly=[];softRender();break;
  case "poly-apply":polyApply();break;
  case "mp-redo":if(MP.run){toast("Hesaplama zaten sürüyor.");break}if(!confirm("Bütün mahalle merkezleri yeniden hesaplanacak. Bu birkaç dakika sürer, sayfayı kapatmayın. Başlayalım mı?"))break;S.mahPos={};S.mahPosV=3;save();mpRun(function(){var t8=0;Object.keys(S.zonePoly||{}).forEach(function(z){if(zoneBy(z))t8+=zoneMahSync(z)});save();softRender();toast("Mahalle merkezleri yenilendi. "+t8+" mahalle çizdiğiniz bölgelere bağlandı.")});break;
  case "mp-sync-all":mpRun(function(){var t9=0;Object.keys(S.zonePoly||{}).forEach(function(z){if(zoneBy(z))t9+=zoneMahSync(z)});save();softRender();toast("Çizdiğiniz bölgelere göre "+t9+" mahalle bağlandı.")});softRender();break;
  case "poly-del":if(S.zonePoly&&S.draft.brush){delete S.zonePoly[S.draft.brush];save();softRender()}break;
  case "brush":S.draft.brush=S.draft.brush===id?"":id;var y21=window.scrollY;render();window.scrollTo(0,y21);break;
  case "mah-un":S.draft.mahUn=el.checked;var y22=window.scrollY;render();window.scrollTo(0,y22);break;
  case "mah-tap":if(!S.draft.brush){toast("Önce yukarıdan bir bölge seçin.");break}var il9=S.draft.mahIl;if(!il9)break;S.ilMah=S.ilMah||{};var k9=imKey(il9,id),cur9=S.ilMah[k9]||"",nz=cur9===S.draft.brush?"":S.draft.brush,moved=0;if(nz)S.ilMah[k9]=nz;else delete S.ilMah[k9];var ez=zoneOfIM(il9,id);if(ez)S.customers.forEach(function(c){if(mahKey(mahStrip(c.mahalle||mahOf(c.street)))===mahKey(id)&&(!c.ilce||c.ilce===il9)&&c.zone!==ez){c.zone=ez;moved++;S.orders.forEach(function(o){if(o.cid===c.id&&o.status==="bekliyor")o.zone=ez})}});save();var y23=window.scrollY;render();window.scrollTo(0,y23);toast(nz?id+" → "+nz+(moved?" · "+moved+" kişi taşındı":""):id+" bağlantısı kaldırıldı");break;
  case "routin-dl":routinDownload(+id);break;
  case "rt-cancel":rtImp=null;var y12=window.scrollY;render();window.scrollTo(0,y12);break;
  case "rt-import":rtImport();break;
  case "rt-subs-all":var an=routinAutoSubs();save();render();toast(an+" kişi abone olarak kaydedildi. Ürünlerini aşağıdaki tablodan girin.");break;
  case "sub-pick":S.draft.subPick=id;render();setTimeout(function(){var f2=document.getElementById("sub-add");if(f2)f2.scrollIntoView({behavior:"smooth",block:"center"})},30);break;
  case "paste-parse":var pts=parseLinks(document.getElementById("paste-in").value);if(!pts.length){toast("Metinde konum bağlantısı bulunamadı.");break}pasteRows=pts.map(function(p){return{lat:p.lat,lng:p.lng,name:"",phone:"",zone:nearestZone(p),street:"",bina:"",daire:""}});render();break;
  case "paste-save":var n=0;pasteRows=pasteRows.filter(function(r){if(!r.name)return true;S.customers.push({id:"c"+uid(),name:r.name,phone:r.phone,zone:r.zone,street:r.street,bina:r.bina,daire:r.daire,note:"",lat:r.lat,lng:r.lng,member:false,lastDaysAgo:0});n++;return false});render();toast(n+" müşteri kaydedildi."+(pasteRows.length?" "+pasteRows.length+" satır duruyor.":""));break;
  case "sub-skip":var ss=S.subs.filter(function(x){return x.id===id})[0],aa=+el.dataset.a;if(!ss)break;if(ss.skip.indexOf(aa)>=0){var ex0=S.orders.filter(function(o){return o.subId===ss.id&&o.abs===aa&&o.status==="iptal"&&o.admDel})[0];if(ex0)aoBack(ex0.id,aa);if(ss.skip.indexOf(aa)>=0)subSkipSet(ss,aa,false)}else{var ex=S.orders.filter(function(o){return o.subId===ss.id&&o.abs===aa&&o.status==="bekliyor"})[0];if(ex)ordDrop(ex);if(ss.skip.indexOf(aa)<0)subSkipSet(ss,aa,true)}render();break;
  case "sub-toggle":var st=S.subs.filter(function(x){return x.id===id})[0];st.active=!st.active;syncSubOrder(st);if(st.active)genSubs(S.demo.abs);save();render();break;
  case "sub-del":var sd=S.subs.filter(function(x){return x.id===id})[0];if(!sd)break;var sdc=S.customers.filter(function(x){return x.id===sd.cid})[0];if(!confirm((sdc?sdc.name:"Bu kişi")+" aboneliğinden çıkarılsın mı?\n\nKişi kaydı silinmez, sadece haftalık abonelik kalkar. Bu haftaki henüz kesinleşmemiş abonelik siparişi iptal edilir ve stok serbest kalır."))break;sd.active=false;syncSubOrder(sd);S.subs=S.subs.filter(function(x){return x.id!==id});if(sdc){sdc.routinSub=false;sdc.subDay=null}save();render();toast("Abonelikten çıkarıldı.");break;
  case "rm-camp":{var kd=S.campaigns.filter(function(k){return k.id===id})[0];if(!kd||!confirm("“"+campTitle(kd)+"” kampanyası silinsin mi?\n\nVerilmiş siparişlerdeki indirimler değişmez."))break;S.campaigns=S.campaigns.filter(function(k){return k.id!==id});if(S.draft.campF&&S.draft.campF.id===id)delete S.draft.campF;rerenderForm();toast("Kampanya silindi.");break}
  case "ts-align":S.tstyle=S.tstyle||{};var sa=S.tstyle[id]=S.tstyle[id]||{};sa.align=sa.align===el.dataset.v?"":el.dataset.v;var sy7=window.scrollY;render();window.scrollTo(0,sy7);break;
  case "ts-up":case "ts-down":S.layout=S.layout||{};var ord=heroOrder(),ix=ord.indexOf(id),jx=ix+(act==="ts-up"?-1:1);if(jx>=0&&jx<ord.length){ord.splice(ix,1);ord.splice(jx,0,id);S.layout.hero=ord}var sy8=window.scrollY;render();window.scrollTo(0,sy8);break;
  case "sel":S.draft.selTk=id;S.draft.focusInsp=true;var sy16=window.scrollY;render();window.scrollTo(0,sy16);focusInsp();break;
  case "ts-set":S.tstyle=S.tstyle||{};var o2=S.tstyle[id]=S.tstyle[id]||{},fk=el.dataset.k,fv=el.dataset.v;if(String(o2[fk]==null?"":o2[fk])===fv&&fv!==""&&fk!=="show")delete o2[fk];else if(fv==="")delete o2[fk];else o2[fk]=fv;if(!Object.keys(o2).length)delete S.tstyle[id];var sy17=window.scrollY;render();window.scrollTo(0,sy17);break;
  case "ts-pos":if(S.tstyle&&S.tstyle[id]){if(DVM()){delete S.tstyle[id].dxM;delete S.tstyle[id].dyM}else{delete S.tstyle[id].dx;delete S.tstyle[id].dy}}var sy18=window.scrollY;render();window.scrollTo(0,sy18);break;
  case "ts-reset":if(S.tstyle)delete S.tstyle[id];var sy9=window.scrollY;render();window.scrollTo(0,sy9);break;
  case "ts-reset-all":S.tstyle={};S.layout={};render();toast("Düzen ön izlemede ilk haline döndü. Sitede uygulanması için \"Yayınla\" deyin.");break;
  case "text-reset":S.texts[id]="";render();toast("Varsayılan yazıya dönüldü.");break;
  case "vp":S.draft.visP=id;render();break;
  case "rp":reportPeriod=id;render();break;
  case "rper":rSet().per=id;var y1=window.scrollY;render();window.scrollTo(0,y1);break;
  case "rtab":rSet().tab=id;var y2=window.scrollY;render();window.scrollTo(0,y2);break;
  case "rsort":var rs3=rSet(),cur3=rs3.sort[id]||{};rs3.sort[id]=cur3.k===el.dataset.v?(cur3.d?{}:{k:el.dataset.v,d:1}):{k:el.dataset.v,d:0};if(rs3.sort[id].k==null)delete rs3.sort[id];var y3=window.scrollY;render();window.scrollTo(0,y3);break;
  case "rcsv":var X=lastXL&&lastXL[id];if(X){var strip=function(v){return String(v==null?"":v).replace(/<[^>]*>/g,"").replace(/[▲▼]/g,"")};var cell=function(c,v){if(c.n&&typeof v==="number")return String(v).replace(".",",");return strip(v)};X={cols:X.cols.filter(function(c){return !c.x}),rows:X.rows,foot:X.foot};var lines=[X.cols.map(function(c){return c.l}).join(";")].concat(X.rows.map(function(r){return X.cols.map(function(c){return '"'+cell(c,r[c.k]).replace(/"/g,'""')+'"'}).join(";")}));if(X.foot)lines.push(X.cols.map(function(c){return '"'+cell(c,X.foot[c.k])+'"'}).join(";"));var csv="\ufeff"+lines.join("\r\n"),fn="altin-kizlar-"+id+".csv";
   if(window.claude&&window.claude.use){window.claude.use("downloads").then(function(dl){if(!dl){toast("Bu görünümde indirme yapılamıyor.");return}dl.save({filename:fn,data:csv}).then(function(){toast("Excel dosyası indirildi.")},function(e){if(e&&e.code==="declined")return;toast("İndirme yapılamadı.")})})}
   else{try{var bl=new Blob([csv],{type:"text/csv;charset=utf-8"}),au=document.createElement("a");au.href=URL.createObjectURL(bl);au.download=fn;document.body.appendChild(au);au.click();au.remove();toast("Excel dosyası indirildi.")}catch(e){toast("İndirme yapılamadı.")}}}break;
  case "rv-ok":S.reviews.forEach(function(r){if(r.id===id)r.ok=true});render();break;
  case "rv-hide":S.reviews.forEach(function(r){if(r.id===id)r.ok=false});render();break;
  case "rv-del":S.reviews=S.reviews.filter(function(r){return r.id!==id});render();break;
  case "preset":var tp=edT();tp.preset=id;tp.accent="";TCOL.forEach(function(q){if(q[0]!=="accent")delete tp[q[0]]});var syp=window.scrollY;render();window.scrollTo(0,syp);break;
  case "dz-open":dzOpen();break;
  case "ed-sec":S.draft.edSec=id;render();var ebx=document.getElementById("ed-body");if(ebx&&ebx.getBoundingClientRect().top<0)ebx.scrollIntoView({block:"start"});var pvm={logo:"logo",ust:"ust",urun:"urunler",bolum:"guven",iletisim:"altbilgi",yazilar:"guven"}[id];if(pvm)setTimeout(function(){var f=document.getElementById("pvframe");try{f.contentWindow.__pvScroll(pvm)}catch(e){}},300);break;
  case "ed-set":var te=edT();te[id]=el.dataset.v;if(id==="font"||id==="fontBody")ensureFont(el.dataset.v);var sye=window.scrollY;render();window.scrollTo(0,sye);break;
  case "ed-unset":delete edT()[id];var syu=window.scrollY;render();window.scrollTo(0,syu);break;
  case "pd-mv":var tm=edT(),Lm=prodsDraft(tm).map(function(p){return p.id}),im=Lm.indexOf(id),jm=im+(+el.dataset.v);if(im>=0&&jm>=0&&jm<Lm.length){Lm[im]=Lm[jm];Lm[jm]=id;tm.prodOrder=Lm}var sym=window.scrollY;render();window.scrollTo(0,sym);break;
  case "pd-imgrm":var tr=edT();tr.prod=tr.prod||{};tr.prod[id]=Object.assign({},tr.prod[id],{photo:""});var syr=window.scrollY;render();window.scrollTo(0,syr);break;
  case "sec-mv":var ts=edT(),Os=secOrder(ts),is=Os.indexOf(id),js=is+(+el.dataset.v);if(is>=0&&js>=0&&js<Os.length){Os[is]=Os[js];Os[js]=id;ts.secOrder=Os}var sys=window.scrollY;render();window.scrollTo(0,sys);break;
  case "look-mode":S.draft.lookMode=id;if(id!=="yazi")S.draft.selTk="";var sy11=window.scrollY;render();window.scrollTo(0,sy11);break;
  case "sel-clear":S.draft.selTk="";var sy12=window.scrollY;render();window.scrollTo(0,sy12);break;
  case "look-prev":S.draft.lookPrev=id;render();break;
  case "bgimg-rm":S.theme.draft.bgImg="";var sy22=window.scrollY;render();window.scrollTo(0,sy22);break;
  case "bg-reset":["bgDim","bgBlur","bgZoom","bgX","bgY","bgDimM","bgBlurM","bgZoomM","bgXM","bgYM"].forEach(function(k){delete S.theme.draft[k]});var sy23=window.scrollY;render();window.scrollTo(0,sy23);break;
  case "pos-set":S.theme.draft.posX=+el.dataset.x;S.theme.draft.posY=+el.dataset.y;render();break;
  case "dev-set":PV.pc=el.dataset.v==="pc";if(PV.el){PV.el.classList.toggle("pc",PV.pc);document.body.classList.toggle("pv-pc",PV.pc);PV.el.querySelectorAll("#pv-dev button").forEach(function(x){var on=x.dataset.pv===el.dataset.v;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)})}var syd=window.scrollY;render();window.scrollTo(0,syd);break;
  case "hb-rm":S.theme.draft.hbImg="";var syh=window.scrollY;render();window.scrollTo(0,syh);break;
  case "hb-toggle":S.theme.draft.hbOff=!S.theme.draft.hbOff;var syt=window.scrollY;render();window.scrollTo(0,syt);break;
  case "hb-reset":["hbVis","zoom","posX","posY","hbVisM","zoomM","posXM","posYM"].forEach(function(k){delete S.theme.draft[k]});var syr=window.scrollY;render();window.scrollTo(0,syr);break;
  case "pos-reset":S.theme.draft.posX=50;S.theme.draft.posY=50;S.theme.draft.zoom=100;render();break;
  case "hero-rm":S.theme.draft.heroImg="";render();break;
  case "look-pub":S.theme.prev=S.theme.pub;S.theme.prevText=clone(S.pubText);if(S.theme.draft){applyProdDraft(S.theme.draft);S.theme.pub=JSON.parse(JSON.stringify(S.theme.draft))}S.pubText=clone(draftText());try{histAfterPub()}catch(e){}save();var sy13=window.scrollY;render();window.scrollTo(0,sy13);toast("Değişiklikler yayınlandı. Müşteriler artık yeni hali görüyor.");if(DZ.open){DZ.hist=[];DZ.fut=[];dzPanel();dzTop()}break;
  case "look-cancel":S.theme.draft=null;var pt=clone(S.pubText);S.texts=pt.texts||{};S.tstyle=pt.tstyle||{};S.layout=pt.layout||{};S.draft.selTk="";var sy14=window.scrollY;render();window.scrollTo(0,sy14);toast("Yayınlanmamış değişiklikler bırakıldı.");if(DZ.open){DZ.sel=null;DZ.info=null;DZ.hist=[];DZ.fut=[];dzPanel();dzTop()}break;
  case "look-undo":var pv=S.theme.prev;S.theme.prev=S.theme.pub;if(pv)S.theme.pub=pv;if(S.theme.prevText){var cur=clone(S.pubText);S.pubText=clone(S.theme.prevText);S.theme.prevText=cur;var pt2=clone(S.pubText);S.texts=pt2.texts||{};S.tstyle=pt2.tstyle||{};S.layout=pt2.layout||{}}S.theme.draft=null;render();toast("Önceki görünüme dönüldü.");break;
  case "farm-save":var fl=parseLinks(document.getElementById("farm-link").value)[0];if(fl){S.settings.farm=fl;S.routes={};toast("Çiftlik konumu kaydedildi.")}else toast("Bağlantıda konum bulunamadı.");render();break;
  case "acc-toggle":document.body.classList.toggle("accopen");var ab=document.querySelector(".acctog");if(ab)ab.setAttribute("aria-expanded",document.body.classList.contains("accopen")?"true":"false");break;
  case "crew-edit":var ceo=byId(id);if(ceo){S.draft.crewEdit=id;S.draft.crewItems=Object.assign({},ceo.items)}var syce=window.scrollY;render();window.scrollTo(0,syce);break;
  case "crew-ed-inc":case "crew-ed-dec":var cei=S.draft.crewItems=S.draft.crewItems||{},cqq=(cei[id]||0)+(act==="crew-ed-inc"?1:-1);if(cqq<=0)delete cei[id];else cei[id]=Math.min(99,cqq);var syc2=window.scrollY;render();window.scrollTo(0,syc2);break;
  case "crew-ed-cancel":S.draft.crewEdit="";S.draft.crewItems=null;var syc3=window.scrollY;render();window.scrollTo(0,syc3);break;
  case "crew-ed-save":var cso=byId(id),cni=normItems(S.draft.crewItems||{});if(!cso||!Object.keys(cni).length)break;
   var sn3=takeSnap([id]),cold=cso.items,cnsub=orderTotal(S,cni),cwasP=cso.pay==="havale"&&cso.paid;if(cwasP&&cso.paidAmt==null)cso.paidAmt=cso.total;
   cso.discount=scaledDisc(cso,cnsub);applyStock(S,cold,1);applyStock(S,cni,-1);cso.items=cni;cso.total=cnsub-cso.discount;
   cso.crewEdit={at:S.demo.min,from:JSON.stringify(normItems(cold))};S.draft.crewEdit="";S.draft.crewItems=null;render();showUndo("Sipariş güncellendi · yeni toplam "+tl(cso.total),sn3);break;
  case "load":var cwl=S.crew[S.demo.abs];cwl.loaded=cwl.loaded||{};cwl.loaded[id]=!cwl.loaded[id];var sy15=window.scrollY;render();window.scrollTo(0,sy15);break;
  case "crew-start":S.crew[S.demo.abs].started=true;S.crew[S.demo.abs].startedAt=BETA?S.demo.min:Math.max(S.demo.min,toMin(S.settings.depart));if(!BETA&&S.demo.min<toMin(S.settings.depart)){S.demo.min=toMin(S.settings.depart)}render();liveSync();break;
  case "notify-skip":todayOrders().forEach(function(o){var e2=etas()[o.id];if(o.status!=="teslim"&&!o.notified&&e2<=S.settings.notifyWin)o.skipNotify=true});S.crew[S.demo.abs].atStop=false;render();break;
  case "deliver":var od=byId(id);var undoSnap={secs:8,id:id,o:JSON.parse(JSON.stringify(od)),crew:JSON.parse(JSON.stringify(S.crew[S.demo.abs]||{})),min:S.demo.min,cl:(S.customers.filter(function(c){return c.id===od.cid})[0]||{}).lastDaysAgo};
   var pv=el.dataset.v,pamt=0;if(pv==="part"){var pin=document.getElementById("crew-part-amt");pamt=Math.round(+(pin&&pin.value)||0);if(!(pamt>0)){toast("Alınan tutarı yazın.");break}if(pamt>=od.total){toast("Tamamını aldıysanız \"Nakit aldım\"a basın.");break}}
   if(pv==="part"){od.paidPart=pamt;od.unpaid=true;od.paid=false;od.unpaidReason="Kısmi ödeme: "+tl(pamt)+" alındı";S.draft.partOpen=""}else if(pv==="nakit"){if(od.pay==="havale")od.hvSwitched=true;od.pay="kapida";od.paid=true}else if(pv==="havale"){if(od.pay==="kapida")od.crewHv=true;od.pay="havale";od.paid=false;var dbo=debtOf(od.cid||od.phone);od.unpaid=true;od.unpaidReason=dbo&&dbo.bal>0?"Havale yapacak (önceki bakiyesi de vardı)":"Havale yapacak"}else if(pv==="fark"){od.extraCash=od.total-od.paidAmt;od.paidAmt=od.total}else if(pv==="farkyok"){od.unpaid=true;od.paid=false;od.paidPart=od.paidAmt;od.unpaidReason="Havale sonrası eklenen fark ödenmedi"}else if(od.pay==="kapida")od.paid=true;
   od.status="teslim";od.deliveredAt=S.demo.min;S.draft.unpaidFor="";S.crew[S.demo.abs].atStop=true;var cu=S.customers.filter(function(c){return c.id===od.cid})[0];if(cu)cu.lastDaysAgo=0;
   // zaman ilerlesin
   S.demo.min=Math.min(18*60,S.demo.min+8);render();window.scrollTo(0,0);showUndo(od.name+(pv==="part"?": teslim edildi, "+tl(pamt)+" alındı, kalan "+tl(od.total-pamt)+" borca yazıldı":pv==="fark"?": teslim edildi, fark nakit alındı":pv==="farkyok"?": teslim edildi, fark alınamadı (borca yazıldı)":pv==="nakit"?": teslim edildi, nakit alındı":pv==="havale"?": teslim edildi, "+tl(od.total)+" alacak olarak kaydedildi":": teslim edildi"),undoSnap);break;
  case "part-open":S.draft.partOpen=id;var yp1=window.scrollY;render();window.scrollTo(0,yp1);break;
  case "part-cancel":S.draft.partOpen="";var yp2=window.scrollY;render();window.scrollTo(0,yp2);break;
  case "crew-go":crewGo(id);break;
  case "ctab":S.draft.ctab=el.dataset.v==="harita"?"harita":"liste";S.draft.rsel="";render();window.scrollTo(0,0);break;
  case "rmap-pin":crewPin(id);break;
  case "rmap-deliver":S.draft.ctab="liste";if(!crewGo(id)){render();window.scrollTo(0,0)}break;
  case "rmap-fit":var hf=GH.track;if(hf&&hf.bounds&&hf.n>1)hf.map.fitBounds(hf.bounds,{top:30,left:24,right:24,bottom:24});break;
  case "rmap-cur":var hc=GH.track,rc0=getRoute().map(byId).filter(function(x){return x&&x.status!=="teslim"})[0];if(hc&&rc0&&hc.pts&&hc.pts[rc0.id]){hc.map.panTo(hc.pts[rc0.id]);hc.map.setZoom(15);crewPin(rc0.id)}break;
  case "undo-route":var UR=window._undo;if(UR&&UR.act==="undo-route"){S.routes[UR.abs]=UR.route;hideUndo();render();window.scrollTo(0,0);toast("Sıra eski haline döndü.")}break;
  case "undo-gen":var UG=window._undo;if(UG&&UG.act==="undo-gen"){Object.keys(UG.orders).forEach(function(k){var ox=byId(k);if(ox){Object.keys(ox).forEach(function(q){delete ox[q]});Object.assign(ox,UG.orders[k])}});S.payments.splice(0,S.payments.length);UG.pay.forEach(function(p){S.payments.push(p)});Object.keys(UG.stock).forEach(function(k){S.stock[k]=UG.stock[k]});hideUndo();var yug=window.scrollY;render();window.scrollTo(0,yug);toast("Geri alındı.")}break;
  case "undo-deliver":var U=window._undo;if(U){var ou2=byId(U.id);if(ou2){Object.keys(ou2).forEach(function(k){delete ou2[k]});Object.assign(ou2,U.o)}S.crew[S.demo.abs]=U.crew;S.demo.min=U.min;var cu9=S.customers.filter(function(c){return c.id===U.o.cid})[0];if(cu9&&U.cl!=null)cu9.lastDaysAgo=U.cl;hideUndo();render();window.scrollTo(0,0);toast("Geri alındı. "+U.o.name+" yeniden sırada.")}break;
  case "unpaid-open":S.draft.unpaidFor=id;var sy19=window.scrollY;render();window.scrollTo(0,sy19);break;
  case "unpaid-cancel":S.draft.unpaidFor="";var sy20=window.scrollY;render();window.scrollTo(0,sy20);break;
  case "deliver-unpaid":var ou=byId(id);ou.status="teslim";ou.deliveredAt=S.demo.min;ou.paid=false;ou.unpaid=true;ou.unpaidReason=el.dataset.v;S.draft.unpaidFor="";S.crew[S.demo.abs].atStop=true;S.demo.min=Math.min(18*60,S.demo.min+8);render();window.scrollTo(0,0);toast("Teslim edildi, ödeme alınamadı olarak kaydedildi.");break;
  case "hv-cash":var oh=byId(id);if(oh){oh.pay="kapida";oh.paid=true;oh.hvSwitched=true;var y8=window.scrollY;render();window.scrollTo(0,y8);toast("Nakit alındı olarak kaydedildi. Şimdi teslim edildi deyin.")}break;
  case "hv-ok":var ok2=byId(id);if(ok2){ok2.paid=true;ok2.hvOk=true;ok2.hvAt=S.demo.min;ok2.hvAbs=S.demo.abs;if(ok2.unpaid){ok2.paidPart=ok2.total}var y9=window.scrollY;render();window.scrollTo(0,y9);toast(ok2.name+": havale geldi olarak işaretlendi.")}break;
  case "hv-debt":var ob=byId(id);if(ob){ob.unpaid=true;ob.unpaidReason="Havale gelmedi";var y10=window.scrollY;render();window.scrollTo(0,y10);toast(ob.name+" borçlulara eklendi.")}break;
  case "debt-open":S.draft.debtSel=id;render();setTimeout(function(){var e2=document.getElementById("debt-detail");if(e2)e2.scrollIntoView({behavior:"smooth",block:"start"})},30);break;
  case "debt-close":S.draft.debtSel="";var y5=window.scrollY;render();window.scrollTo(0,y5);break;
  case "debt-pay":var am=+(document.getElementById("dp-amt")||{}).value,mt=(document.getElementById("dp-m")||{}).value;if(!(am>0)){toast("Alınan tutarı yazın.");break}var used=payDebt(id,am,mt);if(!debtOf(id))S.draft.debtSel="";var y6=window.scrollY;render();window.scrollTo(0,y6);toast(tl(used)+" ödeme kaydedildi."+(am>used?" Fazla yazılan "+tl(am-used)+" dikkate alınmadı.":""));break;
  case "crew-debt-open":S.draft.debtPart=id;var yd1=window.scrollY;render();window.scrollTo(0,yd1);break;
  case "crew-debt-cancel":S.draft.debtPart="";var yd2=window.scrollY;render();window.scrollTo(0,yd2);break;
  case "crew-debt-part":var dai=document.getElementById("crew-debt-amt"),dav=Math.round(+(dai&&dai.value)||0),dmax=+el.dataset.v;if(!(dav>0)){toast("Alınan tutarı yazın.");break}if(dav>dmax){toast("Bakiyeden fazla olamaz: en fazla "+tl(dmax));break}var sn2=takeSnap((debtOf(id)||{list:[]}).list.map(function(o){return o.id}));var du=payDebt(id,dav,"nakit");S.draft.debtPart="";var yd3=window.scrollY;render();window.scrollTo(0,yd3);showUndo(tl(du)+" alındı · kalan bakiye "+tl(dmax-du),sn2);break;
  case "crew-debt":var sn1=takeSnap((debtOf(id)||{list:[]}).list.map(function(o){return o.id}));var used2=payDebt(id,+el.dataset.v,"nakit");var y7=window.scrollY;render();window.scrollTo(0,y7);showUndo("Bakiye kapandı: "+tl(used2)+" alındı",sn1);break;
  case "paid-mark":var op=byId(id);if(op){payDebt(op.cid||op.phone,0,"nakit");var r9=debtLeft(op);op.paidPart=op.total;op.paid=true;op.paidLater=S.demo.min;S.payments.push({id:uid(),key:op.cid||op.phone,name:op.name,amt:r9,method:"nakit",abs:S.demo.abs,min:S.demo.min})}var sy21=window.scrollY;render();window.scrollTo(0,sy21);toast("Ödendi olarak işaretlendi.");break;
  case "rt-mv":moveStop(id,+el.dataset.v);var y31=window.scrollY;render();window.scrollTo(0,y31);break;
  case "rt-calc":var lvp=view==="personel"&&LW.last?LW.last:null;reRoute(lvp);var y32=window.scrollY;render();window.scrollTo(0,y32);toast("Sıra en kısa yola göre yeniden dizildi.");break;
  case "later":var rt=getRoute(),i2=rt.indexOf(id);rt.splice(i2,1);rt.push(id);render();toast("Adres listenin sonuna alındı.");break;
 }
});
function livePos(){var t=S.theme.draft;if(!t)return;var p=imgPos(t);document.querySelectorAll(".mini .hero-img").forEach(function(el){el.style.backgroundPosition=p.x+"% "+p.y+"%";el.style.transform="scale("+(p.z/100)+")";el.style.transformOrigin=p.x+"% "+p.y+"%"});
 [["zoom",p.z],["posX",p.x],["posY",p.y]].forEach(function(q){var l=document.getElementById("lbl-"+q[0]);if(l)l.textContent="%"+q[1];var r=document.querySelector('input[data-look="'+q[0]+'"]');if(r&&+r.value!==q[1])r.value=q[1]})}
var tdrag=null;
document.addEventListener("pointerdown",function(e){var it=e.target.closest("[data-tdrag]");if(!it)return;var k=it.dataset.tdrag,st=tsOf(k);tdrag={k:k,x:e.clientX,y:e.clientY,dx:dget(st,"dx",0),dy:dget(st,"dy",0),el:it};it.classList.add("dragging");try{it.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();e.stopPropagation()},true);
document.addEventListener("pointermove",function(e){if(!tdrag)return;var nx=Math.max(-400,Math.min(400,Math.round(tdrag.dx+e.clientX-tdrag.x))),ny=Math.max(-400,Math.min(400,Math.round(tdrag.dy+e.clientY-tdrag.y)));tdrag.nx=nx;tdrag.ny=ny;tdrag.el.style.transform="translate("+nx+"px,"+ny+"px)"},true);
document.addEventListener("pointerup",function(){if(!tdrag)return;var moved=tdrag.nx!=null&&(Math.abs(tdrag.nx-tdrag.dx)>3||Math.abs(tdrag.ny-tdrag.dy)>3);S.draft.selTk=tdrag.k;if(!moved)S.draft.focusInsp=true;if(moved){S.tstyle=S.tstyle||{};var o=S.tstyle[tdrag.k]=S.tstyle[tdrag.k]||{};dset(o,"dx",tdrag.nx,0);dset(o,"dy",tdrag.ny,0)}tdrag=null;var sy=window.scrollY;render();window.scrollTo(0,sy);focusInsp()},true);
function focusInsp(){if(!S.draft.focusInsp)return;S.draft.focusInsp=false;var ins=document.getElementById("insp");if(ins&&window.innerWidth<900)ins.scrollIntoView({behavior:"smooth",block:"start"})}
var drag=null;
document.addEventListener("pointerdown",function(e){var h=e.target.closest('[data-drag="hero"]');if(!h||!S.theme.draft||!(bgImg(S.theme.draft)||hbActive(S.theme.draft)))return;var p=imgPos(S.theme.draft);drag={x:e.clientX,y:e.clientY,px:p.x,py:p.y,w:h.clientWidth,h:h.clientHeight,el:h};try{h.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
document.addEventListener("pointermove",function(e){if(!drag)return;var z=(S.theme.draft.zoom||100)/100,k=1.6/z;S.theme.draft.posX=Math.round(Math.max(0,Math.min(100,drag.px-(e.clientX-drag.x)/drag.w*100*k)));S.theme.draft.posY=Math.round(Math.max(0,Math.min(100,drag.py-(e.clientY-drag.y)/drag.h*100*k)));livePos()});
document.addEventListener("pointerup",function(){if(drag){drag=null;render()}});
function scrollToProducts(){
 var sec=document.getElementById("urunler"),list=document.getElementById("c-products");if(!sec)return;
 var demo=document.querySelector(".demo"),off=(demo?demo.offsetHeight:0)+12;
 var start=window.scrollY,end=Math.max(0,sec.getBoundingClientRect().top+start-off),dist2=end-start;
 function reveal(){if(list){list.classList.remove("reveal");void list.offsetWidth;list.classList.add("reveal")}sec.classList.remove("flash");void sec.offsetWidth;sec.classList.add("flash");var b=list&&list.querySelector(".qty .plus");if(b)b.focus({preventScroll:true})}
 if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){window.scrollTo(0,end);reveal();return}
 var dur=Math.min(1100,Math.max(650,Math.abs(dist2)*.9)),t0=null;
 function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
 function step(ts){if(t0===null)t0=ts;var k=Math.min(1,(ts-t0)/dur);window.scrollTo(0,start+dist2*ease(k));if(k<1)requestAnimationFrame(step);else reveal()}
 requestAnimationFrame(step);
}
function rerenderForm(){var y=window.scrollY;render();window.scrollTo(0,y)}
function updateCart(){var tc=document.getElementById("tb-cart");if(tc){var on=tc.querySelector("i"),old=on?+on.textContent:0;tc.innerHTML=topCartInner();if(cartCount()>old){tc.classList.remove("bump");void tc.offsetWidth;tc.classList.add("bump")}}var p=document.getElementById("c-products");if(p){p.innerHTML=productCards();try{if(view==="musteri")dzApply()}catch(e){}}var b=document.getElementById("c-bar");if(b)b.innerHTML=barInner();var shv=document.getElementById("c-sheet");if(shv){var st2=shv.querySelector(".sheet");var sc=st2?st2.scrollTop:0;shv.innerHTML=sheetHTML();var st3=shv.querySelector(".sheet");if(st3){st3.classList.add("noanim");st3.scrollTop=sc}}var s=document.getElementById("c-summary");if(s)s.innerHTML=summaryInner();save()}

document.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target&&e.target.id==="f-mahq"){e.preventDefault();var fb=document.querySelector("#mah-res [data-act=mah-pick]");if(fb)fb.click()}});
document.addEventListener("input",function(e){var t0=e.target;if(t0&&t0.id==="zs-name"){ZS().name=t0.value;return}if(t0&&t0.id==="zs-addq"){ZS().addq=t0.value;var ar=document.getElementById("zs-addres");if(ar)ar.innerHTML=zsAddRes();return}
 if(t0.dataset&&t0.dataset.text){var tk0=t0.dataset.text,tv0=t0.value;S.texts[tk0]=(tv0.trim()===TEXT_DEF[tk0]||!tv0.trim())?"":tv0;pvKick();if(adminTab==="gorunum")refreshPub();return}
 if(t0.dataset&&t0.dataset.pd&&t0.type!=="checkbox"){var tp0=edT();tp0.prod=tp0.prod||{};var o0=Object.assign({},tp0.prod[t0.dataset.pd]);o0[t0.dataset.pk]=t0.value;tp0.prod[t0.dataset.pd]=o0;pvKick();refreshPub();return}
 if(t0.dataset&&t0.dataset.look&&t0.type==="range"&&t0.dataset.look.indexOf("bg")!==0){var lk0=t0.dataset.look,tt0=edT();if(DEVTK.indexOf(lk0)>=0)devSetTheme(tt0,lk0,+t0.value);else tt0[lk0]=+t0.value;var lb0=document.getElementById("edv-"+t0.dataset.look);if(lb0)lb0.textContent=t0.value+(t0.dataset.unit||"");pvKick(120);return}
 var t=e.target;if(t.dataset&&t.dataset.sms){SMS[t.dataset.sms]=t.value;return}if(t.dataset&&t.dataset.cf&&t.tagName==="INPUT"&&t.type!=="checkbox"){campRead(t);return}
 if(t.id==="f-phone"||t.id==="al-phone"){var f=fmtPhone(t.value);if(t.value!==f){t.value=f;try{t.setSelectionRange(f.length,f.length)}catch(_){}}}
 if(t.dataset.draft){S.draft[t.dataset.draft]=t.type==="checkbox"?t.checked:t.value;
  if(t.dataset.rerender==="admin"&&/^(search|text|)$/.test(t.type)){liveRender(t);return}
  if(t.dataset.draft==="phone"){var kc=knownCust(),prev=S.draft._kc||"",pv=phValid(t.value),ppv=!!S.draft._phv;S.draft._kc=kc?kc.id:"";S.draft._phv=pv;
   if(prev!==S.draft._kc||pv!==ppv){if(kc){S.draft.alt=false;S.draft.note=kc.note||""}rerenderForm();var ph=document.getElementById("f-phone");if(ph){ph.focus();ph.setSelectionRange(ph.value.length,ph.value.length)}return}}
  if(t.dataset.draft==="street"){S.draft.streetAuto=false;S.draft.revSug=""}if((t.dataset.draft==="street"||t.dataset.draft==="bina")&&document.getElementById("lpick")){schedAddrFind(GM.ok?1800:1300);if(t.dataset.draft==="street"&&GM.ok){clearTimeout(GM.acT);GM.acT=setTimeout(acRun,350)}}
  save();return}
 if(t.dataset.paste!==undefined){pasteRows[+t.dataset.paste][t.dataset.k]=t.value;return}
 if(/^ce-sq-/.test(t.id||"")){var ct=document.getElementById("ce-stot"),ce0=document.getElementById("ce-serr");if(ct)ct.innerHTML=ceSubTot(ceSubRead());if(ce0)ce0.textContent="";return}if(t.id==="na-link"){var np=naLinkInfo();if(np)naSet(np,"link");return}if(t.id==="na-lat"||t.id==="na-lng"){naBoxInput(t);return}
 if(t.id==="na-phone"){var fp=fmtPhone(t.value);if(t.value!==fp)t.value=fp;return}
 if(t.dataset.info&&t.tagName==="INPUT"&&t.type!=="checkbox"&&t.type!=="radio"){var ic5=acctCustomer();if(ic5){infoDraftOf(ic5)[t.dataset.info]=t.value;var dy=infoDirty(ic5),sb2=document.getElementById("info-save"),dc=document.getElementById("info-discard");if(sb2){sb2.disabled=!dy;sb2.textContent=dy?"Bilgilerimi kaydet":"Kaydedilecek değişiklik yok"}if(dc)dc.hidden=!dy;save()}return}
 if(t.dataset.ts&&t.type==="range"){var kk=t.dataset.ts,fk2=t.dataset.tsk,lv=document.getElementById("tsv-"+kk+"-"+fk2);if(lv)lv.textContent=(fk2==="bsize"?t.value+"px":(fk2==="cr"?t.value:"%"+t.value));
  if(fk2==="size")document.querySelectorAll('.hero-edit [data-tk="'+kk+'"]').forEach(function(e2){e2.style.setProperty("--fs",t.value/100)});
  if(fk2==="op")document.querySelectorAll('.hero-edit [data-tk="'+kk+'"]').forEach(function(e2){e2.style.opacity=t.value/100});
  if(fk2==="bsize")document.querySelectorAll('.hero-edit .hbadge-wrap').forEach(function(e2){e2.style.setProperty("--bs",t.value+"px")});
  return}
 if(t.id==="f-mahq"){S.draft.mahq=t.value;var mr=document.getElementById("mah-res");if(mr)mr.innerHTML=mahResHtml(S.draft);return}
 if(t.id==="mah-search"){S.draft.mahq=t.value;var mp4=t.selectionStart;render();var ms4=document.getElementById("mah-search");if(ms4){ms4.focus();try{ms4.setSelectionRange(mp4,mp4)}catch(e){}}return}
 if(t.id==="pos-search"){S.draft.possearch=t.value;var pp4=t.selectionStart;render();var ps4=document.getElementById("pos-search");if(ps4){ps4.focus();try{ps4.setSelectionRange(pp4,pp4)}catch(e){}}return}
 if(t.dataset.cmpcid){var pv6=posFromText(t.value);if(pv6&&pv6!=="short"){var c6=S.customers.filter(function(x){return x.id===t.dataset.cmpcid})[0];if(c6){var old6=c6.noPos||c6.lat==null?null:{lat:+c6.lat,lng:+c6.lng};if(!c6.cmpPrev&&old6)c6.cmpPrev=old6;c6.cmpDiff=old6?Math.round(kmD(old6.lat,old6.lng,pv6.lat,pv6.lng)*1000):0;setCustPos(c6,pv6,true);save();toast(c6.name+": konum kaydedildi"+(old6?" ("+c6.cmpDiff+" m fark).":"."));var y21=window.scrollY;setTimeout(function(){render();window.scrollTo(0,y21)},250)}}else if(t.value.trim())toast("Konum okunamadı. Enlem ve boylamı birlikte yapıştırın: 40.123456, 30.123456");return}
 if(t.dataset.poscid){var pv5=posFromText(t.value);if(pv5&&pv5!=="short"){var c5=S.customers.filter(function(x){return x.id===t.dataset.poscid})[0];if(c5){setCustPos(c5,pv5,true);save();toast(c5.name+": konum kaydedildi.");var y20=window.scrollY;setTimeout(function(){render();window.scrollTo(0,y20)},250)}}else if(pv5==="short")toast("Kısa bağlantıdan konum okunamıyor. Haritada koordinatları kopyalayıp yapıştırın.");return}
 if(t.id==="hv-search"){S.draft.hvsearch=t.value;var hp2=t.selectionStart;render();var hs=document.getElementById("hv-search");if(hs){hs.focus();try{hs.setSelectionRange(hp2,hp2)}catch(e){}}return}
 if(t.id==="d-search"){S.draft.dsearch=t.value;var pos=t.selectionStart;render();var ds=document.getElementById("d-search");if(ds){ds.focus();try{ds.setSelectionRange(pos,pos)}catch(e){}}return}
 if(t.dataset.look&&t.dataset.look.indexOf("bg")===0&&t.type==="range"){devSetTheme(S.theme.draft,t.dataset.look,+t.value);var lb=document.getElementById("bgv-"+t.dataset.look);if(lb)lb.textContent=t.dataset.unit==="%"?"%"+t.value:t.value+t.dataset.unit;applyBg();return}
 if(t.dataset.look==="zoom"||t.dataset.look==="posX"||t.dataset.look==="posY"){devSetTheme(S.theme.draft,t.dataset.look,+t.value);livePos();return}
 if(t.dataset.look==="overlay"){S.theme.draft.overlay=+t.value;var pv=document.querySelector(".mini .hero-ov");if(pv)pv.style.background="rgba(0,0,0,"+(t.value/100)+")";var lb=t.closest("label");if(lb&&lb.firstChild)lb.firstChild.nodeValue="Fotoğraf üzerindeki gölge: %"+t.value+" ";return}
});
document.addEventListener("change",function(e){if(e.target&&e.target.id==="ord-date"){var mm=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.target.value||"");if(mm){pvDay(absOf(new Date(+mm[1],+mm[2]-1,+mm[3])))}return}if(e.target&&e.target.id==="ce-zone"){ceZoneRefresh();return}
 var t=e.target;if(t.id==="zs-rename"){var on=ZS().sel,nn=t.value.trim();if(nn&&nn!==on){if(zoneBy(nn)){toast("Bu adda bir bölge zaten var.");t.value=on;return}var zq0=S.draft.zs;zoneRename(on,nn);zq0.sel=nn;save();zsRefresh();toast("Bölge adı değişti: "+nn)}return}
 if(t.dataset&&t.dataset.act==="zs-mah"){ZS().showMah=t.checked;zsRefresh();return}
 if(t.id==="na-mah"||t.id==="na-zone"){var zw=document.getElementById("na-zwrap");if(zw)zw.style.display=naEl("mah").value==="__z"?"":"none";if(!naPos()){var ns=naStart();if(ns){if(GM.ok&&GH.na){GH.na.map.setCenter({lat:ns.lat,lng:ns.lng});GH.na.map.setZoom(ns.z)}else if(NA.lm)NA.lm.setView([ns.lat,ns.lng],ns.z)}}return}
 if(t.dataset.draft){S.draft[t.dataset.draft]=t.type==="checkbox"?t.checked:t.value;
  if(t.dataset.draft==="ilce"){S.draft.mah="";S.draft.mahq="";S.draft.zone=zoneOfIM(t.value,"")}
  if(t.dataset.draft==="mah"){S.draft.zone=t.value==="__yok"?"":mahZoneOf(t.value);var zm=zoneBy(S.draft.zone);if(window.L){if(zm&&!S.draft.lat)S.draft.view={lat:zm.lat,lng:zm.lng,z:15};setTimeout(function(){addrFindRun(true)},50)}else if(zm&&(!S.draft.lat||dist(S.draft,zm)>2.5)){S.draft.lat=zm.lat;S.draft.lng=zm.lng}}
  if(t.dataset.draft==="zone"){var z=zoneBy(t.value);if(window.L){if(z&&!S.draft.lat)S.draft.view={lat:z.lat,lng:z.lng,z:15}}else if(z&&!S.draft.lat){S.draft.lat=z.lat;S.draft.lng=z.lng}else if(z){if(dist(S.draft,z)>2.5){S.draft.lat=z.lat;S.draft.lng=z.lng}}}
  if(t.dataset.rerender==="form")rerenderForm();
  else if(t.dataset.rerender==="admin")render();
  else if(t.dataset.draft==="pay")updateCart();
  save();return}
 if(t.dataset.stock){var k=t.dataset.stock,v=Math.max(0,+t.value||0),sd=S.draft.stockDay,T2;
  if(k!=="milk"){sd="def";T2=S.stock}else if(sd==null||sd==="def")T2=S.stock;else{sd=+sd;S.dayStock[sd]={milk:S.stock.milk};T2=S.dayStock[sd]}
  if(k==="egg30")T2.egg=v*2+(T2.egg%2);else if(k==="eggHalf")T2.egg=Math.floor(T2.egg/2)*2+(t.checked?1:0);else T2[k]=v;var sy=window.scrollY;render();window.scrollTo(0,sy);toast(k!=="milk"?"Stok güncellendi.":(sd==null||sd==="def"?"Varsayılan süt stoğu güncellendi.":dayLabel(sd)+" süt stoğu güncellendi."));return}
 if(t.id==="sa-c"){var sc=S.customers.filter(function(x){return x.id===t.value})[0];var sdd=document.getElementById("sa-d");if(sc&&sdd)sdd.innerHTML=admDayOptions(sc.zone,null);return}
 if(t.dataset.admsubq){var sq=S.subs.filter(function(x){return x.id===t.dataset.admsubq})[0];if(sq){var nq=Math.max(0,Math.floor(+t.value||0));if(nq)sq.items[t.dataset.p]=nq;else delete sq.items[t.dataset.p];delete S.subDraft[sq.id];syncSubOrder(sq);genSubs(S.demo.abs);save();setTimeout(function(){keepSubView(function(){render()})},0);toast("Abonelik güncellendi.")}return}
 if(t.dataset.admsubday){var as=S.subs.filter(function(x){return x.id===t.dataset.admsubday})[0];if(as){as.day=+t.value;delete S.subDraft[as.id];syncSubOrder(as);genSubs(S.demo.abs);render();toast("Abonelik günü her "+GUN[as.day]+" oldu.")}return}
 if(t.dataset.subday){var sd=S.subs.filter(function(x){return x.id===t.dataset.subday})[0];if(sd){var dd2=subDraftOf(sd);dd2.day=+t.value;dd2.skip=dd2.skip.filter(function(a){return a<S.demo.abs});render()}return}
 if(t.dataset.info&&t.tagName==="INPUT"&&t.type!=="checkbox"&&t.type!=="radio")return;
 if(t.dataset.info){var ic3=acctCustomer();if(ic3){var dr=infoDraftOf(ic3);dr[t.dataset.info]=t.type==="checkbox"?t.checked:t.value;if(t.dataset.info==="zone"){var nz=zoneBy(t.value);if(nz){dr.lat=nz.lat;dr.lng=nz.lng}}var sy3=window.scrollY;render();window.scrollTo(0,sy3)}return}
 if(t.dataset.ts){S.tstyle=S.tstyle||{};var so=S.tstyle[t.dataset.ts]=S.tstyle[t.dataset.ts]||{};var tv=t.dataset.cb?(t.checked?"1":"0"):((t.type==="range"||t.type==="number")?+t.value:t.value);if(t.dataset.tsk==="size")dset(so,"size",tv,100);else so[t.dataset.tsk]=tv;var sy10=window.scrollY;render();window.scrollTo(0,sy10);return}
 if(t.dataset.text){var tk=t.dataset.text,tv=t.value;S.texts[tk]=(tv.trim()===TEXT_DEF[tk]||!tv.trim())?"":tv;if(adminTab==="gorunum"&&view==="yonetici"){refreshPub();return}var syt=window.scrollY;render();window.scrollTo(0,syt);if(!S.draft.txtToast){S.draft.txtToast=1;toast("Ön izlemeye eklendi. Sitede görünmesi için \"Yayınla\" deyin.")}return}
 if(t.dataset.low){S.low[t.dataset.low]=+t.value||0;save();return}
 if(t.dataset.ostock){S.stock[t.dataset.ostock]=Math.max(0,Math.floor(+t.value||0));save();toast("Stok kaydedildi.");return}
 if(t.dataset.prod!==undefined){var p=S.products[+t.dataset.prod];p[t.dataset.k]=t.dataset.k==="price"?Math.max(0,+t.value||0):t.dataset.k==="warn"?Math.max(0,Math.floor(+t.value||0)):t.value;save();savedToast();return}
 if(t.id==="mig-file"&&t.files&&t.files[0]){migRun(t.files[0]);t.value="";return}
 if(t.id==="rt-file"&&t.files&&t.files[0]){rtReadFile(t.files[0]);t.value="";return}
 if(t.dataset.rtset&&rtImp){var sets=rtImp.sets,k2=+t.value;rtLoad(sets[k2].rows,rtImp.file,sets[k2].routin);if(rtImp){rtImp.sets=sets;rtImp.setIdx=k2;var y16=window.scrollY;render();window.scrollTo(0,y16)}return}
 if(t.dataset.rtmap&&rtImp){rtImp.map[t.dataset.rtmap]=t.value;var y13=window.scrollY;render();window.scrollTo(0,y13);return}
 if(t.dataset.rtcol!=null&&rtImp){rtImp.colors[t.dataset.rtcol]=t.value;var y14=window.scrollY;render();window.scrollTo(0,y14);return}
 if(t.dataset.rtzone!=null&&rtImp){rtImp.zones[+t.dataset.rtzone]=t.value;var y17=window.scrollY;render();window.scrollTo(0,y17);return}
 if(t.dataset.rtmz!=null&&rtImp){rtImp.mz[t.dataset.rtmz]=t.value;if(t.dataset.rtmz!=="?"&&t.value)setMahZone(t.dataset.rtmz,t.value);var y18=window.scrollY;render();window.scrollTo(0,y18);return}
 if(t.dataset.rtage&&rtImp){rtImp.maxAge=+t.value;var y19=window.scrollY;render();window.scrollTo(0,y19);return}
 if(t.dataset.rtopt&&rtImp){rtImp[t.dataset.rtopt]=t.checked;var y15=window.scrollY;render();window.scrollTo(0,y15);return}
 if(t.dataset.photo!==undefined&&t.files&&t.files[0]){var pi=+t.dataset.photo;readRaw(t.files[0],function(u){photoEdit(u,function(v){storeImg(v,function(m){S.products[pi].photo=m;render()})})});t.value="";return}
 if(t.dataset.zone!==undefined){var zz=S.zones[+t.dataset.zone],d=+t.dataset.day,i=zz.days.indexOf(d);if(t.checked&&i<0)zz.days.push(d);if(!t.checked&&i>=0)zz.days.splice(i,1);save();return}
 if(t.dataset.cf||t.dataset.cfp){campRead(t);if(t.tagName==="SELECT"||t.type==="checkbox")rerenderForm();else save();return}
 if(t.dataset.camp){S.campaigns.forEach(function(k){if(k.id===t.dataset.camp)k.active=t.checked});rerenderForm();savedToast();return}
 if(t.dataset.faq!==undefined){S.faq[+t.dataset.faq][t.dataset.k]=t.value;save();savedToast();return}
 if(t.dataset.contact){S.contact[t.dataset.contact]=t.type==="checkbox"?t.checked:t.value;save();savedToast();return}
 if(t.dataset.pdimg){var pid=t.dataset.pdimg;if(t.files&&t.files[0])readRaw(t.files[0],function(u0){photoEdit(u0,function(v0){storeImg(v0,function(u){var tq=edT();tq.prod=tq.prod||{};tq.prod[pid]=Object.assign({},tq.prod[pid],{photo:u});var syq=window.scrollY;render();window.scrollTo(0,syq)})})});t.value="";return}
 if(t.dataset.pd&&t.type==="checkbox"){var tk=edT();tk.prod=tk.prod||{};tk.prod[t.dataset.pd]=Object.assign({},tk.prod[t.dataset.pd],{hide:!t.checked});var syk=window.scrollY;render();window.scrollTo(0,syk);return}
 if(t.dataset.pd)return;
 if(t.dataset.sec){var tsc=edT();tsc.secs=Object.assign({},tsc.secs);tsc.secs[t.dataset.sec]=t.checked;var syc=window.scrollY;render();window.scrollTo(0,syc);return}
 if(t.dataset.look==="logo"){if(t.files&&t.files[0])readImg(t.files[0],function(u){edT().logo=u;var syl=window.scrollY;render();window.scrollTo(0,syl)});return}
 if(t.dataset.look&&t.type==="range"&&t.dataset.look.indexOf("bg")!==0){var lk1=t.dataset.look,tt1=edT();if(DEVTK.indexOf(lk1)>=0)devSetTheme(tt1,lk1,+t.value);else tt1[lk1]=+t.value;var syg=window.scrollY;render();window.scrollTo(0,syg);return}
 if(t.dataset.look){var L=t.dataset.look;if(L==="bgImg"){if(t.files&&t.files[0])readImg(t.files[0],function(u){S.theme.draft.bgImg=u;var sy=window.scrollY;render();window.scrollTo(0,sy)});return}if(t.type==="checkbox"){S.theme.draft[L]=t.checked;var sy0=window.scrollY;render();window.scrollTo(0,sy0);return}if(L.indexOf("bg")===0){if(DEVTK.indexOf(L)>=0)devSetTheme(S.theme.draft,L,+t.value);else S.theme.draft[L]=+t.value;var sy1=window.scrollY;render();window.scrollTo(0,sy1);return}if(L==="hbImg"){if(t.files&&t.files[0])readImg(t.files[0],function(u){S.theme.draft.hbImg=u;delete S.theme.draft.posX;delete S.theme.draft.posY;delete S.theme.draft.zoom;var sy2=window.scrollY;render();window.scrollTo(0,sy2)});return}if(L==="hbVis"){devSetTheme(S.theme.draft,"hbVis",+t.value);var sy3=window.scrollY;render();window.scrollTo(0,sy3);return}if(L==="heroImg"){if(t.files&&t.files[0])readImg(t.files[0],function(u){S.theme.draft.heroImg=u;render()});return}if(DEVTK.indexOf(L)>=0){devSetTheme(S.theme.draft,L,+t.value)}else S.theme.draft[L]=(L==="pageDim")?+t.value:t.value;var sy5=window.scrollY;render();window.scrollTo(0,sy5);return}
 if(t.dataset.rzone){rSet().zone=t.value;var y4=window.scrollY;render();window.scrollTo(0,y4);return}
 if(t.dataset.set){var key=t.dataset.set;S.settings[key]=t.type==="checkbox"?t.checked:(t.type==="number"?+t.value:t.value);save();if(key==="navApp"){var y11=window.scrollY;render();window.scrollTo(0,y11);toast("Yol tarifi artık "+(NAV_APPS.filter(function(x){return x[0]===t.value})[0]||["",""])[1]+" ile açılacak.");return}savedToast();return}
 if(t.dataset.paste!==undefined){pasteRows[+t.dataset.paste][t.dataset.k]=t.value;return}
});
var PRATIOS=[["1/1","Kare"],["4/3","Yatay"],["3/4","Dikey"],["16/9","Geniş"]];
function pRatio(){var r=S.settings&&S.settings.pRatio;return PRATIOS.some(function(x){return x[0]===r})?r:"1/1"}
function whitenBg(im0){var W=im0.naturalWidth||im0.width,H=im0.naturalHeight||im0.height,c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d");g.drawImage(im0,0,0);var id=g.getImageData(0,0,W,H),d=id.data,T=70,seen=new Uint8Array(W*H),st=new Int32Array(W*H),sp=0;
 function dark(i){var o=i*4;return Math.max(d[o],d[o+1],d[o+2])<T}
 function push(i){if(!seen[i]&&dark(i)){seen[i]=1;st[sp++]=i}}
 for(var x=0;x<W;x++){push(x);push((H-1)*W+x)}for(var y=0;y<H;y++){push(y*W);push(y*W+W-1)}
 while(sp){var i=st[--sp],x=i%W;if(x>0)push(i-1);if(x<W-1)push(i+1);if(i>=W)push(i-W);if(i<W*(H-1))push(i+W)}
 var out=new Uint8ClampedArray(d);
 for(var i2=0;i2<W*H;i2++){var o=i2*4;if(seen[i2]){out[o]=out[o+1]=out[o+2]=255;continue}
  var x2=i2%W,nb=(x2>0&&seen[i2-1])||(x2<W-1&&seen[i2+1])||(i2>=W&&seen[i2-W])||(i2<W*(H-1)&&seen[i2+W]);
  if(nb){var m=Math.max(d[o],d[o+1],d[o+2]);if(m<150){var t=Math.max(0,Math.min(1,1-(m-T)/(150-T)));out[o]=d[o]+(255-d[o])*t;out[o+1]=d[o+1]+(255-d[o+1])*t;out[o+2]=d[o+2]+(255-d[o+2])*t}}}
 id.data.set(out);g.putImageData(id,0,0);return c.toDataURL("image/jpeg",.92)}
function photoEdit(src,cb){var old=document.getElementById("pe-wrap");if(old)old.remove();
 var w=document.createElement("div");w.id="pe-wrap";w.className="pe-wrap";
 w.innerHTML='<div class="pe-box" role="dialog" aria-label="Fotoğrafı yerleştir"><b style="font-size:calc(17px*var(--s-fz,1))">Fotoğrafı yerleştir</b><p class="sub" style="margin:4px 0 10px">Fotoğrafı sürükleyerek kaydırın, alttaki çubukla yakınlaştırın. Çerçevenin içinde ne görüyorsanız sitede tam olarak o görünür.</p><div class="pe-lbl">Çerçeve şekli <span class="h">Sitedeki bütün ürün kartları bu şekilde görünür</span></div><div class="seg pe-rat">'+PRATIOS.map(function(x){return '<button type="button" data-pr="'+x[0]+'"><i class="pe-ico" style="aspect-ratio:'+x[0]+'"></i>'+x[1]+'</button>'}).join("")+'</div><div class="pe-stage"><div class="pe-frame"><img alt="" draggable="false"></div></div><div class="pe-zoom"><span>－</span><input type="range" min="0" max="100" step="1" value="0" aria-label="Yakınlaştır"><span>＋</span></div><div class="row" style="justify-content:space-between;margin-top:12px;gap:8px;flex-wrap:wrap"><div class="row" style="gap:8px"><button class="btn ghost small" data-pe="fill">Ortala</button><button class="btn ghost small" data-pe="bg" aria-pressed="false">Siyah zemini beyaz yap</button></div><div class="row" style="gap:8px"><button class="btn ghost small" data-pe="cancel">Vazgeç</button><button class="btn small" data-pe="ok">Kaydet</button></div></div></div>';
 document.body.appendChild(w);var fr=w.querySelector(".pe-frame"),im=fr.querySelector("img"),rg=w.querySelector("input[type=range]"),img=new Image(),R=pRatio(),FW=0,FH=0,sMin=0,sMax=0,sc=0,ox=0,oy=0,orig=null;
 function rnum(r){var q=r.split("/");return +q[0]/+q[1]}
 function setR(r){R=r;fr.style.aspectRatio=r;var mx=Math.min(w.querySelector(".pe-stage").clientWidth,Math.round(Math.min(innerHeight*0.46,420)*rnum(r)));fr.style.width=mx+"px";
  [].forEach.call(w.querySelectorAll("[data-pr]"),function(b){b.setAttribute("aria-pressed",b.getAttribute("data-pr")===r)});
  if(!img.width)return;var cx=FW?(FW/2-ox)/sc:img.width/2,cy=FH?(FH/2-oy)/sc:img.height/2,rel=sMin?sc/sMin:1;
  FW=fr.clientWidth;FH=fr.clientHeight;sMin=Math.max(FW/img.width,FH/img.height);sMax=sMin*5;sc=sMin*rel;ox=FW/2-cx*sc;oy=FH/2-cy*sc;draw()}
 function clamp(){sc=Math.max(sMin,Math.min(sMax,sc));ox=Math.min(0,Math.max(FW-img.width*sc,ox));oy=Math.min(0,Math.max(FH-img.height*sc,oy))}
 function draw(){clamp();im.style.width=(img.width*sc)+"px";im.style.height=(img.height*sc)+"px";im.style.transform="translate("+ox+"px,"+oy+"px)";rg.value=Math.round((Math.log(sc/sMin)/Math.log(sMax/sMin))*100)}
 function zoomTo(ns,cx,cy){ns=Math.max(sMin,Math.min(sMax,ns));if(cx==null){cx=FW/2;cy=FH/2}ox=cx-(cx-ox)*ns/sc;oy=cy-(cy-oy)*ns/sc;sc=ns;draw()}
 function center(){sc=sMin;ox=(FW-img.width*sc)/2;oy=(FH-img.height*sc)/2;draw()}
 img.onload=function(){im.src=src;setR(R);center()};img.src=src;setR(R);
 rg.addEventListener("input",function(){zoomTo(sMin*Math.pow(sMax/sMin,rg.value/100))});
 fr.addEventListener("wheel",function(e){e.preventDefault();var r=fr.getBoundingClientRect();zoomTo(sc*(e.deltaY<0?1.08:1/1.08),e.clientX-r.left,e.clientY-r.top)},{passive:false});
 var pts={},last=null;
 function pinch(){var k=Object.keys(pts);if(k.length<2)return null;var a=pts[k[0]],b=pts[k[1]];return {d:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2}}
 fr.addEventListener("pointerdown",function(e){fr.setPointerCapture(e.pointerId);pts[e.pointerId]={x:e.clientX,y:e.clientY};last=pinch()||{x:e.clientX,y:e.clientY}});
 fr.addEventListener("pointermove",function(e){if(!pts[e.pointerId])return;pts[e.pointerId]={x:e.clientX,y:e.clientY};var p=pinch(),r=fr.getBoundingClientRect();
  if(p&&last&&last.d){zoomTo(sc*p.d/last.d,p.x-r.left,p.y-r.top);ox+=p.x-last.x;oy+=p.y-last.y;draw();last=p;return}
  if(!p&&last&&last.d==null){ox+=e.clientX-last.x;oy+=e.clientY-last.y;draw();last={x:e.clientX,y:e.clientY}}});
 function up(e){delete pts[e.pointerId];var k=Object.keys(pts);last=k.length?{x:pts[k[0]].x,y:pts[k[0]].y}:null}
 fr.addEventListener("pointerup",up);fr.addEventListener("pointercancel",up);
 function close(){w.remove();document.removeEventListener("keydown",kd);removeEventListener("resize",rs)}
 function kd(e){if(e.key==="Escape")close()}document.addEventListener("keydown",kd);
 function rs(){setR(R)}addEventListener("resize",rs);
 w.addEventListener("click",function(e){var pr=e.target.closest("[data-pr]");if(pr){setR(pr.getAttribute("data-pr"));return}var b=e.target.closest("[data-pe]");if(!b){if(e.target===w)close();return}var a=b.getAttribute("data-pe");
  if(a==="cancel")return close();if(a==="fill")return center();
  if(a==="bg"){var on=b.getAttribute("aria-pressed")!=="true";if(on){orig=img;try{var nu=whitenBg(img),ni=new Image();ni.onload=function(){img=ni;im.src=nu;draw()};ni.src=nu;b.setAttribute("aria-pressed","true");b.textContent="Siyah zemini geri getir"}catch(er){toast("Zemin değiştirilemedi.")}}else{img=orig;im.src=orig.src;draw();b.setAttribute("aria-pressed","false");b.textContent="Siyah zemini beyaz yap"}return}
  if(a==="ok"){var OW=1200,OH=Math.round(OW/rnum(R)),k=OW/FW,c=document.createElement("canvas");c.width=OW;c.height=OH;var g=c.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(img,ox*k,oy*k,img.width*sc*k,img.height*sc*k);
   var ch=R!==pRatio();if(ch){S.settings=S.settings||{};S.settings.pRatio=R;if(typeof save==="function")save()}close();cb(c.toDataURL("image/jpeg",.85));if(ch)setTimeout(function(){toast("Çerçeve şekli değişti. Diğer ürünlerin fotoğraflarını da “Yerleşimi düzenle” ile yeni şekle oturtabilirsiniz.")},1800)}})}
function imgAlpha(c){try{var d=c.getContext("2d").getImageData(0,0,c.width,c.height).data;for(var i=3;i<d.length;i+=16)if(d[i]<250)return true}catch(e){}return false}
function readImg(f,cb,raw){var r=new FileReader();r.onload=function(){var img=new Image();img.onload=function(){var m=1400,sc=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=img.width*sc;c.height=img.height*sc;c.getContext("2d").drawImage(img,0,0,c.width,c.height);var du=imgAlpha(c)?c.toDataURL("image/webp",.88):c.toDataURL("image/jpeg",.8);if(raw){cb(du);return}storeImg(du,cb)};img.src=r.result};r.readAsDataURL(f)}
function readRaw(f,cb){readImg(f,cb,1)}
function storeImg(du,cb){
 if(!DB){cb(du);return}
 function put(d){var id=uid()+uid();toast("Fotoğraf yükleniyor…");DB.collection("media").doc(id).set({d:d}).then(function(){MEDIA[id]=d;cb("m:"+id);save();toast("Fotoğraf yüklendi.")},function(e){toast("Fotoğraf yüklenemedi ("+(e&&e.code||"hata")+").")})}
 if(du.length>900000){var im=new Image();im.onload=function(){var k2=Math.sqrt(900000/du.length),c2=document.createElement("canvas");c2.width=Math.round(im.width*k2);c2.height=Math.round(im.height*k2);c2.getContext("2d").drawImage(im,0,0,c2.width,c2.height);put(c2.toDataURL(/^data:image\/(webp|png)/.test(du)?"image/webp":"image/jpeg",.75))};im.onerror=function(){put(du)};im.src=du;return}
 put(du)}

document.addEventListener("submit",function(e){
 var f=e.target;e.preventDefault();FSUB=f.id||"";setTimeout(function(){FSUB=""},0);
 if(f.id==="adr-form"){webAddrSave();return}
 if(f.id==="addr-form"){var er=validateAddr(),bx=document.getElementById("form-err");if(er.length){bx.textContent=er.join(" ");return}track("step3");S.co.step=2;dayReset(S.co.editWeb?S.draft.delAbs:null);render();window.scrollTo(0,0);return}
 if(f.id==="pay-form"){placeOrder();return}
 if(f.id==="sms-form"){smsSubmit();return}
 if(f.id==="login-form"){var lp0=phDigits(S.draft.lphone||(document.getElementById("f-lphone")||{}).value||""),lb=document.getElementById("form-err"),pw=(document.getElementById("f-lpass")||{}).value||"",pw2=(document.getElementById("f-lpass2")||{}).value,up=S.acct&&S.acct.lmode==="up",E=function(t){if(lb)lb.textContent=t};
  if(!phValid(lp0)){E("Telefon numaranızı başında 0 olmadan, 10 haneli yazın.");return}
  if(pw.length<6){E("Şifreniz en az 6 karakter olmalı.");return}
  if(up&&pw!==pw2){E("İki şifre aynı değil. Tekrar yazın.");return}
  var au=FA(),em=lp0+CUSTDOM,cu=au.currentUser,btn=f.querySelector("button[type=submit]");if(btn)btn.disabled=true;E(up?"Kayıt yapılıyor…":"Giriş yapılıyor…");
  var pr=up?((cu&&cu.isAnonymous)?cu.linkWithCredential(firebase.auth.EmailAuthProvider.credential(em,pw)):au.createUserWithEmailAndPassword(em,pw)):au.signInWithEmailAndPassword(em,pw);
  pr.then(function(){var u=au.currentUser;CUSTPH="";custAuthSet(u);S.draft.phone=fmtPhone(lp0);S.draft.lphone="";S.acct=Object.assign({},S.acct,{phone:lp0,tab:"menu",lmode:"in"});custScreen="shop";save();render();window.scrollTo(0,0);toast(up?"Kayıt tamamlandı. Hoş geldiniz!":"Hoş geldiniz!")}).catch(function(e){var c=(e&&e.code)||"",b2=document.getElementById("login-form"),bt=b2&&b2.querySelector("button[type=submit]");if(bt)bt.disabled=false;
   E(c==="auth/email-already-in-use"||c==="auth/credential-already-in-use"?"Bu numara zaten kayıtlı. Üstten Giriş yap sekmesini seçin.":c==="auth/weak-password"?"Şifre çok kolay; en az 6 karakter yazın.":c==="auth/too-many-requests"?"Çok fazla deneme yapıldı. Birkaç dakika sonra tekrar deneyin.":c==="auth/network-request-failed"?"İnternet bağlantısı yok. Bağlantınızı kontrol edin.":"Numara veya şifre hatalı. İlk kez geliyorsanız Kayıt ol sekmesini seçin.")});return}
 if(f.id==="acc-login"){var ph=document.getElementById("al-phone").value.trim();var keepTab="menu";S.acct={phone:ph,tried:ph,tab:keepTab};if(!acctCustomer())S.acct={tried:ph,tab:keepTab};render();return}
 if(f.id==="info-form"){var ic4=acctCustomer();if(ic4)saveInfo(ic4);return}
 if(f.id==="review-form"){sendReview();return}
 if(f.id==="adm-order"){var c=S.customers.filter(function(x){return x.id===document.getElementById("ao-c").value})[0],it={},bad=false;var ndc=nextDelivery(c.zone);S.products.forEach(function(p){var q=+document.getElementById("ao-"+p.id).value||0;if(ndc!=null&&q>availDay(p,ndc))bad=true;if(q)it[p.id]=q});
  if(bad){toast("Müşterinin teslimat günü ("+dayLabel(ndc)+") için stok yetmiyor.");return}if(!Object.keys(it).length){toast("En az bir ürün girin.");return}
  var nd=nextDelivery(c.zone);if(nd===null){toast("Bu mahalleye teslimat günü tanımlı değil.");return}
  var o=addOrder(S,c,it,document.getElementById("ao-pay").value,nd,{min:S.demo.min});o.paid=false;applyStock(S,it,-1);c.lastDaysAgo=0;S.draft.ordDay=nd;S.draft.aoOpen=false;render();toast("Sipariş kaydedildi: "+dayLabel(nd));return}
 if(f.id==="staff-add"){staffAdd(document.getElementById("st-ph").value,document.getElementById("st-pw").value);return}
 if(f.id==="mah-add"){var mn=document.getElementById("mah-new").value.trim();if(!mn)return;S.mahNames=S.mahNames||{};S.mahNames[mahKey(mn)]=mn;if(S.draft.brush)setMahZone(mn,S.draft.brush);render();toast(mn+" eklendi"+(S.draft.brush?" ve "+S.draft.brush+" bölgesine bağlandı.":". Bir bölgeye bağlamak için üstünde bir bölge seçip dokunun."));return}
 if(f.id==="zone-add"){var n=document.getElementById("z-name").value.trim();if(!n)return;S.zones.push({name:n,days:[],lat:40.775,lng:30.40});render();toast(n+" eklendi. Teslimat günlerini işaretleyin.");return}
 if(f.id==="cust-add"){var g=function(i){return (document.getElementById(i).value||"").trim()},err=document.getElementById("na-err"),name=g("na-name"),p10=phDigits(g("na-phone")),pv=naPos(),mah=g("na-mah"),zn="";
  if(!name){err.textContent="Ad soyad yazın.";return}if(p10.length!==10){err.textContent="Telefon numarası 10 haneli olmalı (başında 0 olmadan da yazabilirsiniz).";return}
  var dup=S.customers.filter(function(c){return phDigits(c.phone)===p10})[0];if(dup){err.textContent="Bu numara zaten kayıtlı: "+dup.name+". Kişiler listesinde arayıp bilgilerini oradan güncelleyin.";return}
  if(!pv&&(g("na-lat")||g("na-lng"))){err.textContent="Enlem ve boylam geçerli değil. Düzeltin ya da \"Konumu sil\" deyin.";return}
  var nil="";if(mah==="__z"){mah="";zn=g("na-zone")}else if(mah){var mp=mah.split("|");nil=mp[0];mah=mp[1]||"";zn=zoneOfIM(nil,mah)}else{err.textContent="Mahalle seçin.";return}
  var ok=!!pv,c={id:"c"+uid(),name:name,phone:"0"+fmtPhone(p10),zone:zn,ilce:nil,mahalle:mah,street:g("na-street"),bina:g("na-bina"),blok:g("na-blok"),daire:g("na-daire"),tarif:g("na-tarif"),note:g("na-note"),lat:ok?pv.lat:null,lng:ok?pv.lng:null,noPos:!ok,posManual:ok,geoLv:ok?"elle":"",member:false,lastDaysAgo:0,addedAt:Date.now()};
  S.customers.push(c);S.draft.naOpen=false;save();render();toast(name+" kaydedildi"+(ok?", konumu işaretlendi.":". Konumu henüz yok."));return}
 if(f.id==="sub-add"){var it2={};S.products.forEach(function(p){var q=+document.getElementById("sa-"+p.id).value||0;if(q)it2[p.id]=q});if(!Object.keys(it2).length){toast("En az bir ürün girin.");return}if(document.getElementById("sa-d").value===""){toast("Bu müşterinin mahallesine teslimat günü tanımlı değil.");return}S.subs.push({id:"s"+uid(),cid:document.getElementById("sa-c").value,day:+document.getElementById("sa-d").value,items:it2,active:true,skip:[]});render();toast("Abonelik eklendi.");return}
 if(f.id==="camp-form"){campSave();return}
});

/* Gösterilen gün: üstteki gün kutusu */
document.getElementById("demo-day").addEventListener("change",function(){pvDay(+this.value)});
document.getElementById("pv-prev").addEventListener("click",function(){pvDay(pvCur()-1)});
document.getElementById("pv-next").addEventListener("click",function(){pvDay(pvCur()+1)});
document.getElementById("pv-today").addEventListener("click",function(){pvDay(S.demo.abs)});
document.addEventListener("click",function(e){if(!pvOn())return;var b=e.target.closest&&e.target.closest("#app [data-act]");if(!b)return;var a=b.dataset.act;if(a==="pv-back"){e.preventDefault();e.stopPropagation();pvDay(S.demo.abs);return}
 if(["tab","ctab","routin-dl","acc-toggle"].indexOf(a)>=0)return;e.preventDefault();e.stopPropagation();toast("Başka bir güne bakıyorsunuz. İşlem yapmak için önce Bugün\'e dönün.")},true);
pvFill();

function route(){if(PREVIEW)return;if(!PUBLIC){setView(PAGE);return}var m=/^#(yonetici|personel)/.exec(location.hash||"");if(m){location.replace("/"+m[1]+"/");return}if(PUBREADY)setView("musteri")}
window.addEventListener("hashchange",route);
route();
startSite();
})();
/* Yeni sürüm kontrolü: sayfa eskiyse alt tarafta düğme çıkarır; kullanıcının yazdığı bir şeyi kendiliğinden yenilemez. */
(function(){var cur=(document.querySelector('meta[name=build]')||{}).content,shown=false;if(!cur||location.protocol==="file:")return;
function bar(){if(shown)return;shown=true;var d=document.createElement("div");d.setAttribute("role","status");d.style.cssText="position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99999;background:#1f2a24;color:#fff;padding:10px 14px;border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.3);display:flex;gap:12px;align-items:center;font:600 14px system-ui,sans-serif;max-width:92vw";d.innerHTML='<span>Sitenin yeni sürümü hazır.</span><button type="button" style="background:#f0b429;color:#1f2a24;border:0;border-radius:10px;padding:7px 12px;font:700 14px system-ui,sans-serif;cursor:pointer">Yenile</button><button type="button" aria-label="Kapat" style="background:none;border:0;color:#fff;font-size:calc(18px*var(--s-fz,1));cursor:pointer">×</button>';var b=d.querySelectorAll("button");b[0].onclick=function(){location.reload()};b[1].onclick=function(){d.remove()};document.body.appendChild(d)}
function chk(){if(document.hidden)return;fetch(location.pathname+"?nc="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.text():""}).then(function(t){var m=/<meta name="build" content="(\d+)"/.exec(t);if(m&&+m[1]>+cur)bar()}).catch(function(){})}
setTimeout(chk,4000);setInterval(chk,60000);document.addEventListener("visibilitychange",function(){if(!document.hidden)chk()});})();
