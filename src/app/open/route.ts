import { APP_STORE_URL } from "@/lib/appDistribution";

// The link target stays in the URL fragment. Never fetch a profile, route or invite here.
const page = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#08080c"><title>Open NOXA · Car &amp; Moto</title>
<meta name="description" content="Open a Drive Together invitation or vehicle profile in the NOXA app.">
<meta property="og:type" content="website"><meta property="og:title" content="NOXA · Car &amp; Moto">
<meta property="og:description" content="Drive Together · Vehicle profiles">
<meta property="og:image" content="https://noxastreetapp.com/brand/noxa-og-preview.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/icon.png">
<style>
*{box-sizing:border-box}body{margin:0;min-height:100svh;display:grid;place-items:center;padding:24px;
font:16px/1.5 system-ui,sans-serif;color:#f8f8fb;background:radial-gradient(ellipse at 85% 0%,#360b16,transparent 58%),#08080c}
main{width:min(100%,400px)}strong{display:inline-block;font:italic 1000 26px/1 Arial,sans-serif;letter-spacing:-1px}
strong:before{content:"";display:inline-block;transform:skewX(-22deg);width:10px;height:20px;margin-right:8px;background:#ff2546}
h1{font-size:clamp(34px,8vw,48px);line-height:1.04;letter-spacing:-1.6px;margin:48px 0 16px}
p{color:#bbbcc7;margin:0 0 28px}a{display:block;color:inherit;text-decoration:none;padding:15px;
text-align:center;font-weight:650;border:1px solid #ffffff30;border-radius:16px;margin-top:12px}
#launch{background:#c8102e;border-color:#ee2645}small{display:block;color:#a6a6b0;margin-top:24px}a[hidden]{display:none}
</style></head>
<body><main><strong>NOXA</strong><h1>Open NOXA</h1><p>Use your browser to open this link.</p>
<a id="launch" hidden>Open NOXA</a>
<a id="store" href="${APP_STORE_URL}">App Store</a>
<a id="android" href="/app#android">Android beta</a><small></small></main>
<script>
const lang=navigator.language.slice(0,2);
if(lang==='el')document.getElementById('android').href='/el/app#android';
const strings=({
 ru:['Совместная поездка','Профиль машины','Ссылка недействительна','Войди в аккаунт, на который пришло приглашение. Участие нужно подтвердить в NOXA.','Профиль откроется в приложении, если владелец разрешил просмотр.','Попроси отправителя прислать ссылку ещё раз.','Открыть в NOXA','Если кнопка не сработала, открой ссылку в Safari или Chrome. После установки вернись сюда и нажми ещё раз.'],
 el:['Κοινή διαδρομή','Προφίλ οχήματος','Μη έγκυρος σύνδεσμος','Συνδέσου στον λογαριασμό που έλαβε την πρόσκληση. Επιβεβαίωσε τη συμμετοχή σου στο NOXA.','Το προφίλ ανοίγει στην εφαρμογή εφόσον το επιτρέπει ο ιδιοκτήτης.','Ζήτησε έναν νέο σύνδεσμο.','Άνοιγμα στο NOXA','Αν δεν ανοίξει, δοκίμασε το Safari ή το Chrome. Μετά την εγκατάσταση, γύρισε εδώ και πάτησε ξανά.'],
 en:['Drive Together','Vehicle profile','Invalid link','Sign in with the account that received the invitation. Confirm participation inside NOXA.','This profile opens in the app if the owner allows access.','Ask the sender for a new link.','Open in NOXA','If nothing happens, open this link in Safari or Chrome. After installing, come back and tap again.']
})[['el','ru'].includes(lang)?lang:'en'];
document.documentElement.lang=['el','ru'].includes(lang)?lang:'en';
function render(){
 const target=/^#(drive|vehicle)\\/([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})$/.exec(location.hash);
 const i=target?(target[1]==='drive'?0:1):2;
 document.querySelector('h1').textContent=strings[i];
 document.querySelector('p').textContent=strings[i+3];
 const button=document.getElementById('launch');
 button.hidden=!target;
 button.removeAttribute('href');
 if(target)button.href='noxa://open?kind='+target[1]+'&id='+target[2];
 button.textContent=strings[6];
 document.querySelector('small').textContent=target?strings[7]:'';
}
window.addEventListener('hashchange',render);
render();
</script></body></html>`;

export function GET() {
  return new Response(page, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
