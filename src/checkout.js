import './checkout.css'
export function checkout(products,cart,setQty,lang){
  const copy={"uk": ["Контактні дані", "Ім’я та прізвище", "Андрій Тестовий", "Телефон", "за бажанням", "Доставка", "Місто", "Львів", "Служба доставки", "Нова пошта", "Відділення або адреса", "Наприклад, відділення №12", "Коментар", "Побажання до замовлення", "Ваш кошик", "До сплати", "Закрити", "Тестовий режим. Використовуйте лише вигадані дані.", "Оформлення замовлення", "Замовити дзвінок", "Надіслати тест", "Надіслати", "Перевірте телефон та обов’язкові поля.", "Надсилаємо…", "Ціна або наявність змінилася. Оновіть сторінку та перевірте кошик.", "Тест успішний. Запит отримано.", "Тест успішний. № ", "Замовлення отримано. № ", "Запит отримано.", "Підтвердження не отримано. Перевірте зв’язок або зверніться до менеджера."], "ru": ["Контактные данные", "Имя и фамилия", "Андрей Тестовый", "Телефон", "необязательно", "Доставка", "Город", "Львов", "Служба доставки", "Новая почта", "Отделение или адрес", "Например, отделение №12", "Комментарий", "Пожелания к заказу", "Ваша корзина", "К оплате", "Закрыть", "Тестовый режим. Используйте только вымышленные данные.", "Оформление заказа", "Заказать звонок", "Отправить тест", "Отправить", "Проверьте телефон и обязательные поля.", "Отправляем…", "Цена или наличие изменились. Обновите страницу и проверьте корзину.", "Тест успешный. Запрос получен.", "Тест успешный. № ", "Заказ получен. № ", "Запрос получен.", "Подтверждение не получено. Проверьте соединение или свяжитесь с менеджером."]}[lang]
  const url = location.origin==='https://tate-t.github.io' ? 'https://malins.app.n8n.cloud/webhook/beehappy-orders' : 'https://malins.app.n8n.cloud/webhook-test/beehappy-orders'
  const test=url.includes('/webhook-test/')
  const d=document.createElement('dialog')
  d.className='bh-check'
  d.setAttribute('aria-labelledby','bh-title')
  d.innerHTML=`<form>
  <div class="bh-head"><svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true"><path fill="#ffbd17" d="M20 0 38 10V30L20 40 2 30V10Z"/><g stroke="#2c2418" stroke-width="2" fill="white"><ellipse cx="14" cy="17" rx="5" ry="4"/><ellipse cx="26" cy="17" rx="5" ry="4"/><rect x="15" y="13" width="10" height="16" rx="5" fill="#ffd54a"/><path d="M15 19h10m-10 5h10M20 13l-4-5m4 5 4-5"/></g></svg>
  <div><b>BeeHappy</b><h2 id="bh-title"></h2></div><button type="button" aria-label="${copy[16]}">×</button></div>
  <div class="bh-body"><div class="bh-left">
  <h3><i>1</i>${copy[0]}</h3>
  <label>${copy[1]}<input required name="client_name" autocomplete="name" placeholder="${copy[2]}" maxlength="90"></label>
  <div class="bh-pair"><label>${copy[3]}<input required type="tel" name="phone" autocomplete="tel" placeholder="+380 XX XXX XX XX" maxlength="24"></label>
  <label>Email <span>${copy[4]}</span><input type="email" name="email" placeholder="name@example.com" maxlength="150"></label></div>
  <fieldset><h3><i>2</i>${copy[5]}</h3><div class="bh-pair"><label>${copy[6]}<input name="city" placeholder="${copy[7]}" maxlength="90"></label>
  <label>${copy[8]}<input name="delivery_service" value="${copy[9]}" maxlength="60"></label></div>
  <label>${copy[10]}<input name="delivery_address" placeholder="${copy[11]}" maxlength="180"></label></fieldset>
  <label>${copy[12]} <span>${copy[4]}</span><textarea name="comment" placeholder="${copy[13]}" maxlength="350"></textarea></label></div>
  <div class="bh-right"><div class="bh-basket"><h3>${copy[14]}</h3><div class="bh-lines"></div><div class="bh-sum">${copy[15]}<strong></strong></div></div>
  <small></small><output role="status"></output><button type="submit">${copy[21]}</button></div></div></form>`
  document.body.append(d)
  const f=d.querySelector('form'), send=f.querySelector('[type=submit]'), out=f.querySelector('output')
  f.querySelector('button').onclick=()=>d.close()
  f.querySelector('small').textContent=test?copy[17]:''
  let items,total,last,id,busy=false,done=false
  function open(){
    if(busy)return
    items=products.filter(p=>cart[p.id]).map(p=>({product_code:p.model,count:cart[p.id]}))
    total=products.reduce((a,p)=>a+p.price*cart[p.id],0)
    f.querySelector('h2').textContent=total?copy[18]:copy[19]
    f.querySelector('.bh-basket').hidden=!total
    f.querySelector('.bh-lines').replaceChildren(...products.filter(p=>cart[p.id]).map(p=>{
      const line=document.createElement('div')
      line.innerHTML='<img alt=""><div><b></b><br><span></span></div><em></em>'
      line.querySelector('img').src=p.img
      line.querySelector('b').textContent=p.model
      line.querySelector('span').textContent=cart[p.id]+' × '+p.price.toLocaleString(lang)+' грн'
      line.querySelector('em').textContent=(cart[p.id]*p.price).toLocaleString(lang)+' грн'
      return line
    }))
    f.querySelector('strong').textContent=total?total.toLocaleString(lang)+' грн':''
    const fields=f.querySelector('fieldset')
    fields.disabled=fields.hidden=!items.length
    fields.querySelectorAll('input').forEach(el=>el.required=!!items.length)
    out.textContent=''
    done=false
    send.textContent=test?copy[20]:copy[21]
    d.showModal();d.scrollTop=0
  }
  for(const key of ['checkoutBtn','openQuickOrderBtn'])document.getElementById(key)?.addEventListener('click',open)
  d.oncancel=e=>{if(busy)e.preventDefault()}
  f.onsubmit=async e=>{
    e.preventDefault()
    if(done)return d.close()
    if(busy)return
    const data=Object.fromEntries(new FormData(f))
    for(const k in data)data[k]=data[k].trim()
    data.phone=data.phone.replace(/[ ()-]/g,'')
    if(!/^\+?\d{9,15}$/.test(data.phone)||!data.client_name||(items.length&&(!data.city||!data.delivery_address||!data.delivery_service))){
      out.textContent=copy[22];return
    }
    const body={...data,lang,items,kind:items.length?'order':'callback',expected_total:total}
    const signature=JSON.stringify(body)
    if(signature!==last){id=crypto.randomUUID();last=signature}
    busy=true
    for(const el of f.elements)if(el.tagName!=='FIELDSET')el.disabled=true
    out.textContent=copy[23]
    try{
      const response=await fetch(url,{method:'POST',body:JSON.stringify({...body,request_id:id}),signal:AbortSignal.timeout(25000)})
      const r=await response.json()
      if(r.error==='catalog_or_price'){out.textContent=copy[24];return}
      if(!response.ok||r.ok!==true||r.request_id!==id||r.total_price!==total||r.test_mode!==test)throw Error()
      out.textContent=test?(r.order_id?copy[26]+r.order_id:copy[25]):(r.order_id?copy[27]+r.order_id:copy[28])
      done=true;send.textContent=copy[16]
      if(!test||r.order_id||!items.length){last=null;f.reset();products.forEach(p=>setQty(p.id,0))}
    }catch{out.textContent=copy[29]}
    finally{busy=false;for(const el of f.elements)if(el.tagName!=='FIELDSET')el.disabled=false}
  }
}
