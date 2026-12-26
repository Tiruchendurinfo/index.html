
<!DOCTYPE html>
<html lang="ta">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Tiruchendur Info | திருச்செந்தூர் தகவல் மையம்</title>
<meta name="description" content="திருச்செந்தூர் கோவில், சுற்றுலா தலங்கள், ஹோட்டல்கள் மற்றும் உள்ளூர் வணிகத் தகவல்கள்.">
<style>
*{box-sizing:border-box}
body{margin:0;font-family:Arial,sans-serif;background:#faf8f4;color:#28221d}
header{background:#651d2d;color:white;padding:15px 5%;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}
.logo{font-size:23px;font-weight:bold;color:#f3cf78}
.logo small{display:block;font-size:12px;color:#fff}
nav{display:flex;gap:18px;flex-wrap:wrap}
nav a{color:white;text-decoration:none;font-size:14px}
button{cursor:pointer}
.lang{background:#d5ad5b;color:#35151d;border:0;padding:9px 14px;border-radius:20px;font-weight:bold}
.hero{padding:75px 7%;color:white;text-align:center;background:linear-gradient(120deg,#451322,#8b3d37,#c08b43)}
.hero h1{font-size:clamp(30px,6vw,54px);margin:0 0 15px}
.hero p{font-size:17px;line-height:1.7;max-width:650px;margin:10px auto 25px}
.hero button,.primary{background:#e8c16e;color:#3c2020;border:0;padding:13px 23px;border-radius:7px;font-weight:bold}
.search{max-width:580px;margin:25px auto 0;display:flex;background:white;border-radius:8px;overflow:hidden}
.search input{flex:1;min-width:0;padding:14px;border:0;outline:none;font-size:15px}
.search button{border:0;background:#e8c16e;padding:0 20px}
.container{padding:45px 6%;max-width:1200px;margin:auto}
.heading{text-align:center;margin-bottom:28px}
.heading h2{color:#76283a;font-size:28px;margin:0 0 8px}
.heading p{color:#777}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:17px}
.card{background:white;padding:22px 15px;border-radius:12px;text-align:center;box-shadow:0 3px 15px #0000000b;border:1px solid #eee}
.card .emoji{font-size:35px}
.card h3{font-size:16px;margin:12px 0 5px;color:#632536}
.card p{font-size:13px;color:#777;line-height:1.5}
.card a{color:#9b6b22;font-size:13px;text-decoration:none;font-weight:bold}
.feature{background:#f1e9dc}
.temple{display:grid;grid-template-columns:1.1fr 1fr;gap:30px;align-items:center}
.temple-art{min-height:260px;border-radius:15px;background:linear-gradient(145deg,#6c1e31,#bd8844);display:flex;align-items:center;justify-content:center;color:#ffe3a0;text-align:center;padding:25px}
.temple-art span{font-size:85px;display:block}
.temple h2{color:#70283b;font-size:28px}
.temple p{line-height:1.8;color:#625a55}
.register{background:#642035;color:white;text-align:center;padding:45px 20px}
.register h2{font-size:28px}
.register p{line-height:1.7}
.register button{background:#eac16c;color:#3c2020;border:0;padding:14px 25px;border-radius:7px;font-weight:bold}
footer{background:#241c20;color:#eee;padding:35px 6%;text-align:center}
footer a{color:#edc875;text-decoration:none}
footer p{font-size:13px;color:#bbb;line-height:1.8}
.notice{font-size:12px;color:#8b6b37;margin-top:15px}
@media(max-width:650px){
 header{justify-content:center;text-align:center}
 nav{justify-content:center;gap:12px}
 .temple{grid-template-columns:1fr}
 .hero{padding:55px 5%}
 .container{padding:35px 5%}
}
</style>
</head>
<body>

<header>
 <div class="logo">TIRUCHENDUR INFO
  <small>திருச்செந்தூர் தகவல் மையம்</small>
 </div>
 <nav>
  <a href="#home" data-ta="முகப்பு" data-en="Home">முகப்பு</a>
  <a href="#temple" data-ta="கோவில்" data-en="Temple">கோவில்</a>
  <a href="#places" data-ta="சுற்றுலா" data-en="Tourism">சுற்றுலா</a>
  <a href="#business" data-ta="வணிகங்கள்" data-en="Businesses">வணிகங்கள்</a>
  <a href="#register" data-ta="பதிவு" data-en="Register">பதிவு</a>
 </nav>
 <button class="lang" onclick="toggleLanguage()">English</button>
</header>

<section class="hero" id="home">
 <h1 data-ta="திருச்செந்தூருக்கு வரவேற்கிறோம்!" data-en="Welcome to Tiruchendur!">திருச்செந்தூருக்கு வரவேற்கிறோம்!</h1>
 <p data-ta="திருச்செந்தூர் கோவில் முதல் உள்ளூர் வணிகங்கள் வரை. உங்களுக்குத் தேவையான அனைத்து தகவல்களும் ஒரே இடத்தில்." data-en="From the famous temple to local businesses. Discover everything you need in one place.">திருச்செந்தூர் கோவில் முதல் உள்ளூர் வணிகங்கள் வரை. உங்களுக்குத் தேவையான அனைத்து தகவல்களும் ஒரே இடத்தில்.</p>
 <button onclick="document.getElementById('places').scrollIntoView({behavior:'smooth'})" data-ta="திருச்செந்தூரை ஆராயுங்கள்" data-en="Explore Tiruchendur">திருச்செந்தூரை ஆராயுங்கள்</button>
 <div class="search">
  <input id="searchBox" placeholder="எதைத் தேடுகிறீர்கள்? / What are you looking for?">
  <button onclick="searchCards()">🔍</button>
 </div>
</section>

<section class="container" id="temple">
 <div class="temple">
  <div class="temple-art">
   <div><span>🛕</span><h2 style="color:#ffe3a0">திருச்செந்தூர்</h2>அருள்மிகு சுப்பிரமணிய சுவாமி திருக்கோவில்</div>
  </div>
  <div>
   <h2 data-ta="திருச்செந்தூர் முருகன் கோவில்" data-en="Tiruchendur Murugan Temple">திருச்செந்தூர் முருகன் கோவில்</h2>
   <p data-ta="தமிழகத்தின் புகழ்பெற்ற அறுபடை வீடுகளில் ஒன்றான திருச்செந்தூர், கடற்கரையோரத்தில் அமைந்துள்ள புனிதத் தலமாகும். கோவில் வரலாறு, வழிபாட்டு தகவல்கள் மற்றும் பயண வழிகாட்டியை இங்கு அறியலாம்." data-en="One of the six sacred abodes of Lord Murugan, Tiruchendur is a famous coastal pilgrimage destination. Explore temple history, worship information and travel guidance here.">தமிழகத்தின் புகழ்பெற்ற அறுபடை வீடுகளில் ஒன்றான திருச்செந்தூர், கடற்கரையோரத்தில் அமைந்துள்ள புனிதத் தலமாகும். கோவில் வரலாறு, வழிபாட்டு தகவல்கள் மற்றும் பயண வழிகாட்டியை இங்கு அறியலாம்.</p>
   <a href="#places" style="color:#95651e;font-weight:bold" data-ta="மேலும் அறிய →" data-en="Explore more →">மேலும் அறிய →</a>
  </div>
 </div>
</section>

<section class="container feature" id="places">
 <div class="heading">
  <h2 data-ta="சுற்றுலா மற்றும் முக்கிய இடங்கள்" data-en="Tourism & Places">சுற்றுலா மற்றும் முக்கிய இடங்கள்</h2>
  <p data-ta="திருச்செந்தூரில் பார்க்க வேண்டிய இடங்கள்" data-en="Places to explore in Tiruchendur">திருச்செந்தூரில் பார்க்க வேண்டிய இடங்கள்</p>
 </div>
 <div class="grid">
  <div class="card"><div class="emoji">🛕</div><h3 data-ta="முருகன் கோவில்" data-en="Murugan Temple">முருகன் கோவில்</h3><p data-ta="புனித வழிபாட்டுத் தலம்" data-en="Sacred pilgrimage site">புனித வழிபாட்டுத் தலம்</p></div>
  <div class="card"><div class="emoji">🌊</div><h3 data-ta="திருச்செந்தூர் கடற்கரை" data-en="Tiruchendur Beach">திருச்செந்தூர் கடற்கரை</h3><p data-ta="அழகிய கடற்கரை" data-en="Beautiful coastline">அழகிய கடற்கரை</p></div>
  <div class="card"><div class="emoji">🏝️</div><h3 data-ta="மணப்பாடு" data-en="Manapad">மணப்பாடு</h3><p data-ta="கடற்கரை சுற்றுலாத் தலம்" data-en="Coastal destination">கடற்கரை சுற்றுலாத் தலம்</p></div>
  <div class="card"><div class="emoji">🚶</div><h3 data-ta="பயண வழிகாட்டி" data-en="Travel Guide">பயண வழிகாட்டி</h3><p data-ta="பயணத் தகவல்கள்" data-en="Travel information">பயணத் தகவல்கள்</p></div>
 </div>
</section>

<section class="container" id="business">
 <div class="heading">
  <h2 data-ta="உள்ளூர் வணிகங்கள்" data-en="Local Business Directory">உள்ளூர் வணிகங்கள்</h2>
  <p data-ta="திருச்செந்தூரில் உங்களுக்குத் தேவையான சேவைகளைக் கண்டறியுங்கள்" data-en="Find the services you need in Tiruchendur">திருச்செந்தூரில் உங்களுக்குத் தேவையான சேவைகளைக் கண்டறியுங்கள்</p>
 </div>
 <div class="grid" id="businessGrid">
  <div class="card"><div class="emoji">💍</div><h3 data-ta="நகைக்கடைகள்" data-en="Jewellery Shops">நகைக்கடைகள்</h3><p data-ta="தங்கம் மற்றும் வெள்ளி" data-en="Gold & Silver">தங்கம் மற்றும் வெள்ளி</p></div>
  <div class="card"><div class="emoji">🏨</div><h3 data-ta="ஹோட்டல்கள்" data-en="Hotels">ஹோட்டல்கள்</h3><p data-ta="தங்கும் வசதிகள்" data-en="Accommodation">தங்கும் வசதிகள்</p></div>
  <div class="card"><div class="emoji">🍽️</div><h3 data-ta="உணவகங்கள்" data-en="Restaurants">உணவகங்கள்</h3><p data-ta="உணவு மற்றும் சிற்றுண்டி" data-en="Food & Dining">உணவு மற்றும் சிற்றுண்டி</p></div>
  <div class="card"><div class="emoji">💊</div><h3 data-ta="மருந்தகங்கள்" data-en="Medical Shops">மருந்தகங்கள்</h3><p data-ta="மருத்துவ சேவைகள்" data-en="Medical services">மருத்துவ சேவைகள்</p></div>
  <div class="card"><div class="emoji">🚕</div><h3 data-ta="டாக்ஸி மற்றும் பயணம்" data-en="Taxi & Travel">டாக்ஸி மற்றும் பயணம்</h3><p data-ta="போக்குவரத்து சேவைகள்" data-en="Transport services">போக்குவரத்து சேவைகள்</p></div>
  <div class="card"><div class="emoji">👕</div><h3 data-ta="ஜவுளிக்கடைகள்" data-en="Textile Shops">ஜவுளிக்கடைகள்</h3><p data-ta="ஆடை மற்றும் துணிகள்" data-en="Clothing & Textiles">ஆடை மற்றும் துணிகள்</p></div>
 </div>
 <p class="notice" data-ta="வணிகப் பட்டியல்கள் விரைவில் உரிமையாளர்களின் சரிபார்ப்புக்குப் பிறகு சேர்க்கப்படும்." data-en="Business listings will be added after owner verification.">வணிகப் பட்டியல்கள் விரைவில் உரிமையாளர்களின் சரிபார்ப்புக்குப் பிறகு சேர்க்கப்படும்.</p>
</section>

<section class="register" id="register">
 <h2 data-ta="உங்கள் வணிகத்தை இங்கே பதிவு செய்யுங்கள்!" data-en="Register Your Business Here!">உங்கள் வணிகத்தை இங்கே பதிவு செய்யுங்கள்!</h2>
 <p data-ta="திருச்செந்தூரில் கடை அல்லது தொழில் நடத்துகிறீர்களா? உங்கள் வணிகத்தை ஆயிரக்கணக்கான மக்களிடம் கொண்டு செல்லுங்கள்." data-en="Own a shop or business in Tiruchendur? Help more people discover your business.">திருச்செந்தூரில் கடை அல்லது தொழில் நடத்துகிறீர்களா? உங்கள் வணிகத்தை ஆயிரக்கணக்கான மக்களிடம் கொண்டு செல்லுங்கள்.</p>
 <button onclick="alert(language==='ta'?'வணிகப் பதிவு வசதி விரைவில் தொடங்கப்படும்!':'Business registration will be available soon!')" data-ta="வணிகத்தை பதிவு செய்யுங்கள்" data-en="Register Your Business">வணிகத்தை பதிவு செய்யுங்கள்</button>
</section>

<footer>
 <h2 style="color:#e8c16e">TIRUCHENDUR INFO</h2>
 <p data-ta="திருச்செந்தூரின் உள்ளூர் தகவல் மற்றும் வணிக வழிகாட்டி." data-en="Your local information and business guide to Tiruchendur.">திருச்செந்தூரின் உள்ளூர் தகவல் மற்றும் வணிக வழிகாட்டி.</p>
 <p><a href="#home">Home</a> | <a href="#temple">Temple</a> | <a href="#business">Business</a></p>
 <p>© 2026 TiruchendurInfo.in</p>
 <p>About Us | Contact Us | Privacy Policy | Disclaimer</p>
</footer>

<script>
let language="ta";
function toggleLanguage(){
 language=language==="ta"?"en":"ta";
 document.querySelectorAll("[data-ta]").forEach(el=>{
  el.textContent=el.getAttribute("data-"+language);
 });
 document.querySelector(".lang").textContent=language==="ta"?"English":"தமிழ்";
 document.documentElement.lang=language;
}
function searchCards(){
 const q=document.getElementById("searchBox").value.toLowerCase().trim();
 const cards=document.querySelectorAll("#businessGrid .card");
 cards.forEach(card=>{
  card.style.display=card.innerText.toLowerCase().includes(q)?"block":"none";
 });
 if(!q) cards.forEach(card=>card.style.display="block");
}
</script>
</body>
</html>
