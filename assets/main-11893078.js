(function(){const p=document.createElement("link").relList;if(p&&p.supports&&p.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))k(t);new MutationObserver(t=>{for(const r of t)if(r.type==="childList")for(const f of r.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&k(f)}).observe(document,{childList:!0,subtree:!0});function q(t){const r={};return t.integrity&&(r.integrity=t.integrity),t.referrerPolicy&&(r.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?r.credentials="include":t.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function k(t){if(t.ep)return;t.ep=!0;const r=q(t);fetch(t.href,r)}})();function R($,p,q,k){var i;const t={uk:["Контактні дані","Ім’я та прізвище","Андрій Тестовий","Телефон","за бажанням","Доставка","Місто","Львів","Служба доставки","Нова пошта","Відділення або адреса","Наприклад, відділення №12","Коментар","Побажання до замовлення","Ваш кошик","До сплати","Закрити","Тестовий режим. Використовуйте лише вигадані дані.","Оформлення замовлення","Замовити дзвінок","Надіслати тест","Надіслати","Перевірте телефон та обов’язкові поля.","Надсилаємо…","Ціна або наявність змінилася. Оновіть сторінку та перевірте кошик.","Тест успішний. Запит отримано.","Тест успішний. № ","Замовлення отримано. № ","Запит отримано.","Підтвердження не отримано. Перевірте зв’язок або зверніться до менеджера."],ru:["Контактные данные","Имя и фамилия","Андрей Тестовый","Телефон","необязательно","Доставка","Город","Львов","Служба доставки","Новая почта","Отделение или адрес","Например, отделение №12","Комментарий","Пожелания к заказу","Ваша корзина","К оплате","Закрыть","Тестовый режим. Используйте только вымышленные данные.","Оформление заказа","Заказать звонок","Отправить тест","Отправить","Проверьте телефон и обязательные поля.","Отправляем…","Цена или наличие изменились. Обновите страницу и проверьте корзину.","Тест успешный. Запрос получен.","Тест успешный. № ","Заказ получен. № ","Запрос получен.","Подтверждение не получено. Проверьте соединение или свяжитесь с менеджером."]}[k],r=location.origin==="https://tate-t.github.io"?"https://malins.app.n8n.cloud/webhook/beehappy-orders":"https://malins.app.n8n.cloud/webhook-test/beehappy-orders",f=r.includes("/webhook-test/"),b=document.createElement("dialog");b.className="bh-check",b.setAttribute("aria-labelledby","bh-title"),b.innerHTML=`<form>
  <div class="bh-head"><svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true"><path fill="#ffbd17" d="M20 0 38 10V30L20 40 2 30V10Z"/><g stroke="#2c2418" stroke-width="2" fill="white"><ellipse cx="14" cy="17" rx="5" ry="4"/><ellipse cx="26" cy="17" rx="5" ry="4"/><rect x="15" y="13" width="10" height="16" rx="5" fill="#ffd54a"/><path d="M15 19h10m-10 5h10M20 13l-4-5m4 5 4-5"/></g></svg>
  <div><b>BeeHappy</b><h2 id="bh-title"></h2></div><button type="button" aria-label="${t[16]}">×</button></div>
  <div class="bh-body"><div class="bh-left">
  <h3><i>1</i>${t[0]}</h3>
  <label>${t[1]}<input required name="client_name" autocomplete="name" placeholder="${t[2]}" maxlength="90"></label>
  <div class="bh-pair"><label>${t[3]}<input required type="tel" name="phone" autocomplete="tel" placeholder="+380 XX XXX XX XX" maxlength="24"></label>
  <label>Email <span>${t[4]}</span><input type="email" name="email" placeholder="name@example.com" maxlength="150"></label></div>
  <fieldset><h3><i>2</i>${t[5]}</h3><div class="bh-pair"><label>${t[6]}<input name="city" placeholder="${t[7]}" maxlength="90"></label>
  <label>${t[8]}<input name="delivery_service" value="${t[9]}" maxlength="60"></label></div>
  <label>${t[10]}<input name="delivery_address" placeholder="${t[11]}" maxlength="180"></label></fieldset>
  <label>${t[12]} <span>${t[4]}</span><textarea name="comment" placeholder="${t[13]}" maxlength="350"></textarea></label></div>
  <div class="bh-right"><div class="bh-basket"><h3>${t[14]}</h3><div class="bh-lines"></div><div class="bh-sum">${t[15]}<strong></strong></div></div>
  <small></small><output role="status"></output><button type="submit">${t[21]}</button></div></div></form>`,document.body.append(b);const d=b.querySelector("form"),h=d.querySelector("[type=submit]"),a=d.querySelector("output");d.querySelector("button").onclick=()=>b.close(),d.querySelector("small").textContent=f?t[17]:"";let l,s,v,B,w=!1,e=!1;function o(){if(w)return;l=$.filter(n=>p[n.id]).map(n=>({product_code:n.model,count:p[n.id]})),s=$.reduce((n,u)=>n+u.price*p[u.id],0),d.querySelector("h2").textContent=s?t[18]:t[19],d.querySelector(".bh-basket").hidden=!s,d.querySelector(".bh-lines").replaceChildren(...$.filter(n=>p[n.id]).map(n=>{const u=document.createElement("div");return u.innerHTML='<img alt=""><div><b></b><br><span></span></div><em></em>',u.querySelector("img").src=n.img,u.querySelector("b").textContent=n.model,u.querySelector("span").textContent=p[n.id]+" × "+n.price.toLocaleString(k)+" грн",u.querySelector("em").textContent=(p[n.id]*n.price).toLocaleString(k)+" грн",u})),d.querySelector("strong").textContent=s?s.toLocaleString(k)+" грн":"";const c=d.querySelector("fieldset");c.disabled=c.hidden=!l.length,c.querySelectorAll("input").forEach(n=>n.required=!!l.length),a.textContent="",e=!1,h.textContent=f?t[20]:t[21],b.showModal(),b.scrollTop=0}for(const c of["checkoutBtn","openQuickOrderBtn"])(i=document.getElementById(c))==null||i.addEventListener("click",o);b.oncancel=c=>{w&&c.preventDefault()},d.onsubmit=async c=>{if(c.preventDefault(),e)return b.close();if(w)return;const n=Object.fromEntries(new FormData(d));for(const E in n)n[E]=n[E].trim();if(n.phone=n.phone.replace(/[ ()-]/g,""),!/^\+?\d{9,15}$/.test(n.phone)||!n.client_name||l.length&&(!n.city||!n.delivery_address||!n.delivery_service)){a.textContent=t[22];return}const u={...n,lang:k,items:l,kind:l.length?"order":"callback",expected_total:s},x=JSON.stringify(u);x!==v&&(B=crypto.randomUUID(),v=x),w=!0;for(const E of d.elements)E.tagName!=="FIELDSET"&&(E.disabled=!0);a.textContent=t[23];try{const E=await fetch(r,{method:"POST",body:JSON.stringify({...u,request_id:B}),signal:AbortSignal.timeout(25e3)}),L=await E.json();if(L.error==="catalog_or_price"){a.textContent=t[24];return}if(!E.ok||L.ok!==!0||L.request_id!==B||L.total_price!==s||L.test_mode!==f)throw Error();a.textContent=f?L.order_id?t[26]+L.order_id:t[25]:L.order_id?t[27]+L.order_id:t[28],e=!0,h.textContent=t[16],(!f||L.order_id||!l.length)&&(v=null,d.reset(),$.forEach(S=>q(S.id,0)))}catch{a.textContent=t[29]}finally{w=!1;for(const E of d.elements)E.tagName!=="FIELDSET"&&(E.disabled=!1)}}}const X="/bee-in-ua/assets/bh1-33a33373.webp",z="/bee-in-ua/assets/bh4-ebc6ce21.webp",U="/bee-in-ua/assets/datchik-temperatury-vlazhnost-0f6254f2.webp",G="/bee-in-ua/assets/datchik-temperatury-66799e8d.webp",Y="/bee-in-ua/assets/platforma-5e86a49e.webp",V="/bee-in-ua/assets/tenzo-sensor-ffea00c8.webp",Q="/bee-in-ua/assets/solar-panel-169185f9.webp",g=document.documentElement.lang.startsWith("ru")?"ru":"uk",J={uk:{price:"Ціна:",total:"Разом:",order:"Ваше замовлення:",thanks:"Дякуємо",items:"шт.",sum:"Сума:",call:"Ми зателефонуємо на",backTop:"Повернутися нагору"},ru:{price:"Цена:",total:"Итого:",order:"Ваш заказ:",thanks:"Спасибо",items:"шт.",sum:"Сумма:",call:"Мы позвоним на номер",backTop:"Вернуться наверх"}},D=J[g],T=[{id:1,model:"BH_01",title:{uk:"Монітор медозбору на 1 вулик",ru:"Монитор медосбора на 1 улей"},desc:{uk:"Комплект: прилад, зарядний пристрій, антена, SIM-карта. Можна підключити 1 внутрішній, 1 зовнішній датчик та 1 датчик ваги.",ru:"Комплект: прибор, зарядное устройство, антенна, SIM-карта. Можно подключить 1 внутренний, 1 внешний датчик и 1 датчик веса."},price:6450,img:X},{id:2,model:"BH-04",title:{uk:"Монітор медозбору на 4 вулики",ru:"Монитор медосбора на 4 улья"},desc:{uk:"Комплект: прилад, зарядний пристрій, антена, SIM-карта. Можна підключити 1 внутрішній, 1 зовнішній датчик та 4 датчики ваги.",ru:"Комплект: прибор, зарядное устройство, антенна, SIM-карта. Можно подключить 1 внутренний, 1 внешний датчик и 4 датчика веса."},price:7250,img:z},{id:3,model:"BH-STH1",title:{uk:"Датчик температури та вологості всередині вулика",ru:"Датчик температуры и влажности внутри улья"},desc:{uk:"Довжина кабелю 1,5 м.",ru:"Длина кабеля 1,5 м."},price:350,img:U},{id:4,model:"BH-ST1",title:{uk:"Датчик температури зовні",ru:"Датчик температуры снаружи"},desc:{uk:"Довжина кабелю 1 м.",ru:"Длина кабеля 1 м."},price:220,img:G},{id:5,model:"BH-SM1",title:{uk:"Вагова платформа з тензодатчиком 200 кг",ru:"Весовая платформа с тензодатчиком 200 кг"},desc:{uk:"Габаритні розміри 440×500×125 мм. Довжина кабелю 1,5 м.",ru:"Габаритные размеры 440×500×125 мм. Длина кабеля 1,5 м."},price:4750,img:Y},{id:6,model:"BH-SM3",title:{uk:"Тензодатчик 200 кг з кріпленням та регульованими ніжками",ru:"Тензодатчик 200 кг с креплением и регулируемыми ножками"},desc:{uk:"Довжина кабелю 1,5 м.",ru:"Длина кабеля 1,5 м."},price:2750,img:V},{id:8,model:"AX-10P",title:{uk:"Сонячна батарея 4,2 Вт 120×200 мм",ru:"Солнечная батарея 4,2 Вт 120×200 мм"},desc:{uk:"Автономне живлення для монітора медозбору.",ru:"Автономное питание для монитора медосбора."},price:600,img:Q}],K={"bh01-platform":{title:{uk:"Купити пасічні ваги BH-01 + платформа",ru:"Купить пасечные весы BH-01 + платформа"},quantities:{1:1,3:1,4:1,5:1,8:1}},"bh04-platforms":{title:{uk:"Купити пасічні ваги BH-04 + платформи",ru:"Купить пасечные весы BH-04 + платформы"},quantities:{2:1,3:1,4:1,5:4,8:1}},"bh01-sensor":{title:{uk:"Купити пасічні ваги BH-01 + датчик",ru:"Купить пасечные весы BH-01 + датчик"},quantities:{1:1,3:1,4:1,6:1,8:1}},"bh04-sensors":{title:{uk:"Купити пасічні ваги BH-04 + датчики",ru:"Купить пасечные весы BH-04 + датчики"},quantities:{2:1,3:1,4:1,6:4,8:1}}};function Z(){var w;const $=document.getElementById("productList");if(!$)return;const p=document.getElementById("grandTotal"),q=document.getElementById("totalItems"),k=document.getElementById("checkoutBtn"),t=document.querySelector(".price-title"),r={};T.forEach(e=>{r[e.id]=0});const f=e=>e.toLocaleString(g),b=new URLSearchParams(window.location.search),d=b.get("set"),h=K[d];$.innerHTML=T.map(e=>`
    <div class="price-product-card" data-id="${e.id}">
      <div class="price-img-wrap">
        <img src="${e.img}" alt="${e.title[g]}" loading="lazy">
      </div>

      <div class="price-product-info">
        <div class="price-product-text-col">
          <div class="price-product-title">${e.title[g]}</div>
          <div class="price-product-desc">${e.desc[g]}</div>
        </div>

        <span class="price-product-model">${e.model}</span>
      </div>

      <div class="price-product-controls">
        <div class="price-unit">
          <span>${D.price}</span>
          <strong>${f(e.price)} грн.</strong>
        </div>

        <div class="price-qty-control">
          <button type="button" class="price-qty-btn"
            data-action="dec" data-id="${e.id}">−</button>

          <input type="number"
            class="price-qty-input"
            id="qty-${e.id}"
            data-id="${e.id}"
            value="0"
            min="0"
            max="999">

          <button type="button" class="price-qty-btn"
            data-action="inc" data-id="${e.id}">+</button>
        </div>

        <div class="price-row-subtotal">
          <span>${D.total}</span>
          <span id="sub-${e.id}">0 грн.</span>
        </div>
      </div>
    </div>
  `).join(""),h&&(t&&(t.textContent=h.title[g]),Object.entries(h.quantities).forEach(([e,o])=>{r[Number(e)]=o;const i=document.getElementById(`qty-${e}`);i&&(i.value=o)}));function a(e,o){let i=parseInt(o,10);(isNaN(i)||i<0)&&(i=0),i>999&&(i=999),r[e]=i;const c=document.getElementById(`qty-${e}`);c&&(c.value=i),l()}function l(){let e=0,o=0;T.forEach(i=>{const c=r[i.id]||0,n=c*i.price;e+=n,o+=c;const u=document.getElementById(`sub-${i.id}`);u&&(u.textContent=`${f(n)} грн.`)}),p&&(p.textContent=f(e)),q&&(q.textContent=o),k&&(k.disabled=o===0)}l(),$.addEventListener("click",e=>{const o=e.target.closest(".price-qty-btn");if(!o)return;const i=Number(o.dataset.id),c=o.dataset.action==="inc"?1:-1;a(i,Math.max(0,(r[i]||0)+c))}),$.addEventListener("input",e=>{if(!e.target.classList.contains("price-qty-input"))return;const o=Number(e.target.dataset.id);a(o,e.target.value)});const s=()=>T.forEach(e=>{var o;return a(e.id,((o=document.getElementById("qty-"+e.id))==null?void 0:o.value)||0)});window.addEventListener("pageshow",s),(w=document.getElementById("checkoutBtn"))==null||w.addEventListener("click",s,!0),R(T,r,a,g);const v=b.get("qty");if(v&&/^\d{1,3}(,\d{1,3}){6}$/.test(v)){v.split(",").forEach((o,i)=>a(T[i].id,o));const e=new URL(location.href);e.searchParams.delete("qty"),history.replaceState(null,"",e)}const B=()=>{const e=location.pathname.endsWith("/ru/price-ru.html"),o=new URL(e?"../":"./",location.href);document.documentElement.lang=g,document.querySelectorAll(".lang-btn[data-lang]").forEach(i=>{var n;if(i.dataset.lang==="en"){(n=i.closest("li"))==null||n.remove();return}i.disabled=!1,i.removeAttribute("title");const c=i.dataset.lang==="ua"?"uk":i.dataset.lang;i.classList.toggle("active",c===g),i.addEventListener("click",u=>{if(u.preventDefault(),u.stopImmediatePropagation(),c===g)return;s();const x=new URL(c==="ru"?"ru/price-ru.html":"price.html",o);d&&x.searchParams.set("set",d),x.searchParams.set("qty",T.map(E=>r[E.id]).join(",")),location.assign(x)},!0)})};document.readyState==="complete"?B():window.addEventListener("load",B,{once:!0})}function ee(){const $=document.querySelector(".main-header"),p=window.location.pathname;document.querySelectorAll(".main-header .main-link").forEach(a=>{const l=a.getAttribute("href");if(!l)return;const s=l.replace(/^(\.\.\/|\.\/)+/,"");if(p.includes("/articles-pages/")&&s==="articles.html"){a.classList.add("active");return}if(p.endsWith("demo-hive.html")&&s==="demo.html"){a.classList.add("active");return}const v=p.endsWith("/")||p.endsWith("/index.html")||p.endsWith("/bee-in-ua");(s==="index.html"&&v||s!=="index.html"&&p.endsWith(s))&&a.classList.add("active")});const k=document.querySelectorAll(".main-header .lang-btn");k.forEach(a=>{a.addEventListener("click",()=>{k.forEach(l=>l.classList.remove("active")),a.classList.add("active")})});let t=document.querySelector(".progress-bar");t||(t=document.createElement("div"),t.className="progress-bar",document.body.appendChild(t));let r=document.querySelector(".back-top");const f=document.querySelector(".price-page, .sms-page, .bh-sms-wrapper, .stats-list, .articles-list, .article-page, .demo-dashboard");!r&&f&&(r=document.createElement("button"),r.type="button",r.className="back-top",r.setAttribute("aria-label",D.backTop),r.textContent="↑",document.body.appendChild(r));const b=()=>{const a=window.scrollY||document.documentElement.scrollTop,l=document.documentElement.scrollHeight-document.documentElement.clientHeight,s=l>0?Math.min(100,a/l*100):0;t&&(t.style.width=`${s}%`),$&&$.classList.toggle("is-scrolled",a>20),r&&r.classList.toggle("visible",a>300)};window.addEventListener("scroll",b,{passive:!0}),b(),r&&r.addEventListener("click",()=>{window.scrollTo({top:0,behavior:"smooth"})}),document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener("click",l=>{const s=a.getAttribute("href");if(!s||s==="#")return;const v=document.querySelector(s);if(v){l.preventDefault();const B=80,w=v.getBoundingClientRect().top+window.scrollY;window.scrollTo({top:w-B,behavior:"smooth"})}})});const d=document.querySelector(".main-header .burger-btn"),h=document.querySelector(".main-header .header-menu-wrapper");if(d&&h){const a=(l=!1)=>{const s=l?!1:!h.classList.contains("is-open");h.classList.toggle("is-open",s),h.classList.toggle("active",s),h.classList.toggle("open",s),d.classList.toggle("is-open",s),d.classList.toggle("active",s),d.classList.toggle("open",s),d.setAttribute("aria-expanded",String(s)),document.body.style.overflow=s?"hidden":""};d.addEventListener("click",l=>{l.stopPropagation(),a()}),h.querySelectorAll("a").forEach(l=>{l.addEventListener("click",()=>a(!0))}),document.addEventListener("click",l=>{h.classList.contains("is-open")&&!h.contains(l.target)&&!d.contains(l.target)&&a(!0)}),document.addEventListener("keydown",l=>{l.key==="Escape"&&h.classList.contains("is-open")&&a(!0)}),window.addEventListener("resize",()=>{window.innerWidth>=1200&&h.classList.contains("is-open")&&a(!0)})}}function te(){const $=document.getElementById("weightChartBox"),p=document.getElementById("climateChartBox");if(!$&&!p)return;const q={"24h":{labels:["23:16","02:16","05:16","08:16","11:16","14:16","17:16","20:16","23:16"],values:[61.88,61.82,61.75,62.1,62.65,63.2,63.78,64.12,64.28],min:61.5,max:64.6},"7d":{labels:g==="ru"?["Пн","Вт","Ср","Чт","Пт","Сб","Вс"]:["Пн","Вт","Ср","Чт","Пт","Сб","Нд"],values:[53.4,55.1,56.8,58.2,60.1,61.9,64.28],min:52,max:66},"30d":{labels:g==="ru"?["1 нед","2 нед","3 нед","4 нед","Сейчас"]:["1 тиж","2 тиж","3 тиж","4 тиж","Зараз"],values:[38.5,44.2,51,57.6,64.28],min:35,max:67}},k={"24h":{labels:["23:16","03:16","07:16","11:16","15:16","19:16","23:16"],indoor:[34.2,34,34.3,34.7,35.1,34.8,34.6],outdoor:[16.5,14.2,17.8,24.5,28.4,25.1,23.5],humidity:[64,68,61,49,44,50,53]},"7d":{labels:g==="ru"?["Пн","Вт","Ср","Чт","Пт","Сб","Вс"]:["Пн","Вт","Ср","Чт","Пт","Сб","Нд"],indoor:[34.4,34.5,34.3,34.6,34.8,34.7,34.6],outdoor:[21,22.4,19.8,23.1,25.6,24.2,23.5],humidity:[58,55,62,54,48,51,53]},"30d":{labels:g==="ru"?["1 нед","2 нед","3 нед","4 нед","Сейчас"]:["1 тиж","2 тиж","3 тиж","4 тиж","Зараз"],indoor:[34.1,34.3,34.5,34.7,34.6],outdoor:[18.5,20.2,22.8,24.9,23.5],humidity:[60,57,52,50,53]}};function t(e="24h"){const o=q[e];if(!$||!o)return;const i=500,c=215,n=42,u=16,x=16,E=28,L=i-n-u,S=c-x-E,C=m=>n+m/(o.values.length-1)*L,F=m=>x+S-(m-o.min)/(o.max-o.min)*S,H=o.values.map((m,y)=>`${C(y).toFixed(1)},${F(m).toFixed(1)}`).join(" "),_=`${n},${x+S} ${H} ${n+L},${x+S}`,N=[0,.25,.5,.75,1].map(m=>{const y=(o.min+m*(o.max-o.min)).toFixed(1),I=(x+S-m*S).toFixed(1);return`
          <line x1="${n}" y1="${I}" x2="${i-u}" y2="${I}"
            stroke="#F1E6D0" stroke-dasharray="3 3" />
          <text x="${n-8}" y="${Number(I)+4}"
            text-anchor="end" font-size="11" fill="#806C52">${y}</text>
        `}).join(""),P=o.labels.map((m,y)=>`
        <text x="${C(y).toFixed(1)}" y="${c-6}"
          text-anchor="middle" font-size="11" fill="#806C52">${m}</text>
      `).join(""),M=o.values.map((m,y)=>`
        <g>
          <circle cx="${C(y).toFixed(1)}" cy="${F(m).toFixed(1)}"
            r="4.5" fill="#FFC21A" stroke="#57432B" stroke-width="2">
            <title>${o.labels[y]}: ${m.toFixed(2)} кг</title>
          </circle>
        </g>
      `).join("");$.innerHTML=`
      <svg viewBox="0 0 ${i} ${c}" role="img"
        aria-label="${g==="ru"?"График динамики веса":"Графік динаміки ваги"}">
        <defs>
          <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFC21A" stop-opacity="0.35" />
            <stop offset="100%" stop-color="#FFC21A" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        ${N}
        <polygon points="${_}" fill="url(#weightGrad)" />
        <polyline points="${H}" fill="none" stroke="#E9A900"
          stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        ${M}
        ${P}
      </svg>
    `}function r(e="24h"){const o=k[e];if(!p||!o)return;const i=500,c=215,n=36,u=36,x=16,E=28,L=i-n-u,S=c-x-E,C=m=>n+m/(o.labels.length-1)*L,F=m=>x+S-(m-10)/32*S,H=m=>x+S-m/100*S,_=(m,y)=>m.map((I,A)=>`${C(A).toFixed(1)},${y(I).toFixed(1)}`).join(" "),N=[0,.25,.5,.75,1].map(m=>{const y=(x+S-m*S).toFixed(1),I=Math.round(10+m*32),A=Math.round(m*100);return`
          <line x1="${n}" y1="${y}" x2="${i-u}" y2="${y}"
            stroke="#F1E6D0" stroke-dasharray="3 3" />
          <text x="${n-6}" y="${Number(y)+4}"
            text-anchor="end" font-size="10.5" fill="#806C52">${I}°</text>
          <text x="${i-u+6}" y="${Number(y)+4}"
            text-anchor="start" font-size="10.5" fill="#3B82F6">${A}%</text>
        `}).join(""),P=o.labels.map((m,y)=>`
        <text x="${C(y).toFixed(1)}" y="${c-6}"
          text-anchor="middle" font-size="11" fill="#806C52">${m}</text>
      `).join(""),M=(m,y,I,A)=>m.map((O,j)=>`
        <circle cx="${C(j).toFixed(1)}" cy="${y(O).toFixed(1)}"
          r="3.5" fill="${I}">
          <title>${o.labels[j]}: ${O}${A}</title>
        </circle>
      `).join("");p.innerHTML=`
      <svg viewBox="0 0 ${i} ${c}" role="img"
        aria-label="${g==="ru"?"График микроклимата":"Графік мікроклімату"}">
        ${N}
        <polyline points="${_(o.humidity,H)}"
          fill="none" stroke="#3B82F6" stroke-width="2.5" stroke-dasharray="5 3" />
        <polyline points="${_(o.outdoor,F)}"
          fill="none" stroke="#F59E0B" stroke-width="2.5" />
        <polyline points="${_(o.indoor,F)}"
          fill="none" stroke="#EF4444" stroke-width="3" />
        ${M(o.humidity,H,"#3B82F6","%")}
        ${M(o.outdoor,F,"#F59E0B","°C")}
        ${M(o.indoor,F,"#EF4444","°C")}
        ${P}
      </svg>
    `}t("24h"),r("24h"),document.querySelectorAll(".demo-period-tabs").forEach(e=>{e.addEventListener("click",o=>{const i=o.target.closest(".period-btn");if(!i)return;e.querySelectorAll(".period-btn").forEach(n=>{n.classList.remove("active")}),i.classList.add("active");const c=i.dataset.period;e.dataset.chart==="weight"&&t(c),e.dataset.chart==="climate"&&r(c)})});const f=document.getElementById("demoSyncBtn"),b=document.getElementById("demoSyncTime"),d=document.getElementById("demoEventsList");let h=64.28,a=2.4;f==null||f.addEventListener("click",()=>{f.classList.add("is-syncing"),setTimeout(()=>{f.classList.remove("is-syncing");const e=+(Math.random()*.14+.02).toFixed(2);h=+(h+e).toFixed(2),a=+(a+e).toFixed(2);const o=document.getElementById("metricWeight"),i=document.getElementById("metricDaily");o&&(o.innerHTML=`${h.toFixed(2).replace(".",",")} <small>кг</small>`),i&&(i.innerHTML=`+${a.toFixed(2).replace(".",",")} <small>кг</small>`);const n=new Date().toLocaleTimeString(g,{hour:"2-digit",minute:"2-digit"});if(b&&(b.textContent=g==="ru"?`Обновлено в ${n}`:`Оновлено о ${n}`),d){const u=document.createElement("li");u.className="event-item",u.innerHTML=`
          <span class="event-badge ok">✓</span>
          <div class="event-body">
            <strong>
              ${g==="ru"?"Синхронизировано: вес":"Синхронізовано: вага"}
              ${h.toFixed(2).replace(".",",")} кг
              (+${e.toFixed(2).replace(".",",")} кг)
            </strong>
            <span>${g==="ru"?"Только что":"Щойно"} (${n})</span>
          </div>
        `,d.prepend(u)}},550)});const l=document.getElementById("demoIntervalSelect"),s=document.getElementById("demoAlertsToggle"),v=document.getElementById("demoReportToggle"),B=document.getElementById("demoSystemStatus"),w=document.getElementById("dailyReportEvent");if(l){const e=localStorage.getItem("bh_demo_interval");e&&(l.value=e),l.addEventListener("change",()=>{localStorage.setItem("bh_demo_interval",l.value)})}if(s&&B){const e=localStorage.getItem("bh_demo_alerts");e!==null&&(s.checked=e==="true");const o=()=>{localStorage.setItem("bh_demo_alerts",String(s.checked)),B.classList.toggle("is-alert",!s.checked),B.innerHTML=s.checked?g==="ru"?"Все системы в норме":"Усі системи в нормі":g==="ru"?"Аварийные уведомления отключены":"Аварійні сповіщення вимкнено"};s.addEventListener("change",o),o()}if(v&&w){const e=localStorage.getItem("bh_demo_report");e!==null&&(v.checked=e==="true");const o=()=>{localStorage.setItem("bh_demo_report",String(v.checked)),w.classList.toggle("is-hidden",!v.checked)};v.addEventListener("change",o),o()}}function W(){Z(),ee(),te()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",W):W();
