import { questions } from './questions.mjs';
const root = document.querySelector('#app-screen');
const themePicker = document.querySelector('#theme');
const key = 'svaha-v47-public-demo-2027-01';
const initial = () => ({route:'intro',introSeen:false,theme:'day',profile:'anna',age:false,phone:false,email:false,photo:false,video:false,
  answers:[],q:0,confirmed:false,selected:null,interested:false,mutual:false,ownActivation:false,otherActivation:false,
  messages:[],paused:false,blocked:false,report:false,photoConsent:false,videoConsent:false});
let S=initial();
try { const previous=JSON.parse(sessionStorage.getItem(key)); if(previous&&typeof previous==='object') S={...initial(),...previous}; } catch {}
if(S.route==='welcome'&&!S.introSeen)S.route='intro';
const save=()=>{try{sessionStorage.setItem(key,JSON.stringify(S))}catch{}};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const btn=(label,action,primary=false,extra='')=>`<button type="button" class="${primary?'primary-btn wine':'secondary-btn'}" data-action="${action}" ${extra}>${label}</button>`;
const goBtn=(label,route,primary=false)=>`<button type="button" class="${primary?'primary-btn wine':'secondary-btn'}" data-go="${route}">${label}</button>`;
const submit=label=>`<button type="submit" class="primary-btn wine">${label}</button>`;
const card=(title,body)=>`<section class="demo-card"><strong>${title}</strong><p>${body}</p></section>`;
const guide='<details class="qa-application-guide"><summary>ЛЮБОВЬ · подсказка</summary><p>В этой демонстрации я объясняю шаги и возможности СВАХИ. Это встроенный справочник, не разговор с ИИ. Подбор, платёж и общение моделируются.</p></details>';
const people = {
  anna:[['dmitry','Дмитрий',36,'Москва','Люблю бег, книги и неспешные прогулки. Хочу создать семью.'],['igor','Игорь',42,'Красногорск','Готовлю для друзей, выбираюсь на природу, ценю надёжность.'],['alexey','Алексей',47,'Одинцово','Увлекаюсь архитектурой и люблю путешествовать по России.']],
  andrey:[['anna','Анна',36,'Москва','Рисую, катаюсь на велосипеде и хочу серьёзных отношений.'],['elena','Елена',42,'Химки','Люблю театр и домашние вечера. Мне важны доброта и разговор.'],['ekaterina','Екатерина',47,'Видное','Занимаюсь садом, хожу в походы. Ищу надёжного партнёра.']]
};
const current=()=> (people[S.profile]||people.anna).find(p=>p[0]===S.selected);
const unlocked=()=>S.mutual&&S.ownActivation&&S.otherActivation&&!S.blocked;
const nav=()=>`<nav class="demo-route-nav" aria-label="Личные разделы">${goBtn('Подбор','matching')}${goBtn('Личный кабинет','account')}${goBtn('Чат','chat')}${goBtn('Безопасность','safety')}</nav>`;
const routeLabels={phone:'1 · Регистрация',otp:'1 · Регистрация',email:'1 · Регистрация',emailotp:'1 · Регистрация',profile:'2 · Профиль',photo:'2 · Профиль',video:'2 · Профиль',qintro:'3 · Анкета',question:'3 · Анкета',review:'3 · Анкета',matching:'4 · Знакомство',recommendations:'4 · Знакомство',candidate:'4 · Знакомство',waiting:'4 · Знакомство',mutual:'5 · Взаимный выбор',activation:'5 · Взаимный выбор',chat:'6 · Общение',media:'6 · Общение',meeting:'6 · Общение',safety:'6 · Безопасность',account:'Личный кабинет',trust:'О проекте',done:'Демонстрация завершена'};
function applyTheme(v){S.theme=['day','evening','comfort'].includes(v)?v:'day';document.documentElement.dataset.theme=S.theme;themePicker.value=S.theme;const homeTheme=document.querySelector('#home-theme');if(homeTheme)homeTheme.value=S.theme;save()}
themePicker.addEventListener('change',()=>applyTheme(themePicker.value));
function goto(route) {
  const available = ['intro','welcome','trust','phone','otp','email','emailotp','profile','photo','video','qintro','question','review','matching','recommendations','candidate','waiting','mutual','activation','chat','media','meeting','safety','account','done'];
  if(!available.includes(route))route='welcome';
  S.route=route;if(route==='welcome')S.introSeen=true;save();render();root.focus({preventScroll:true});window.scrollTo(0,0);
}
function panel(title,content,{navigation=false,help=true}={}){
  root.className='app-screen';
  root.innerHTML=`<section class="qa-panel"><div class="demo-badge"><img src="svaha-logo.svg" alt=""> СВАХА · ${routeLabels[S.route]||'ДЕМО'}</div>
  <p class="demo-step">Демонстрационная среда · только вымышленные данные</p><h1>${title}</h1><p role="status" class="demo-error" id="qa-error"></p>${content}${help?guide:''}${navigation?nav():''}</section>`;
}
function showError(t){const e=document.querySelector('#qa-error');if(e)e.textContent=t}
function intro(){
  root.className='app-screen welcome-screen';
  root.innerHTML=`<section class="v47-home demo-intro" aria-label="Вступительный фильм СВАХИ">
    <div class="demo-home-label">СВАХА · ВСТУПИТЕЛЬНЫЙ ФИЛЬМ · 18+</div>
    <h1 class="v47-sr-only">Вступительный фильм СВАХИ. Сначала человек. Потом внешность.</h1>
    <video id="intro-video" class="demo-intro-video" controls muted playsinline preload="metadata" poster="svaha-intro-poster.jpg" aria-label="Вступительный фильм без звука">
      <source src="svaha-intro.mp4" type="video/mp4">Ваш браузер не поддерживает видео.
    </video>
    <div class="demo-intro-actions"><button type="button" class="primary-btn" data-action="intro-play">Смотреть фильм</button><button type="button" class="secondary-btn" data-action="intro-skip">Пропустить</button></div>
    <p id="intro-status" class="v47-note" role="status">11 секунд · демонстрационная версия без звука</p>
  </section>`;
  const v=document.querySelector('#intro-video');
  v.addEventListener('ended',()=>{S.introSeen=true;goto('welcome')});
  v.addEventListener('error',()=>{document.querySelector('#intro-status').textContent='Видео не загрузилось. Нажмите «Пропустить», чтобы открыть СВАХУ.'});
}
function home(){
  root.className='app-screen welcome-screen';
  root.innerHTML=`<section class="v47-home" aria-label="СВАХА — знакомства для серьёзных отношений">
    <div class="demo-home-label">ИНТЕРАКТИВНАЯ ДЕМОНСТРАЦИЯ · V4.7 · 18+</div>
    <div class="v47-cover"><h1 class="v47-sr-only">СВАХА. Сначала человек. Потом внешность.</h1>
    <img class="v47-poster" src="svaha-v47-approved-home.png" width="941" height="1672" alt="Утверждённая обложка СВАХИ. Мужчина и женщина без масок, золотой фирменный знак на глубоком синем фоне." fetchpriority="high">
    <button class="v47-start" type="button" data-action="start">Начать знакомство<span aria-hidden="true">→</span></button>
    <button class="v47-login" type="button" data-action="resume">У меня уже есть аккаунт</button></div>
    <nav class="v47-links" aria-label="Дополнительные действия"><button type="button" data-go="trust">Почему СВАХА</button><button type="button" data-go="intro">Смотреть вступительный фильм</button></nav>
    <p class="v47-note">Вымышленные анкеты. Никаких настоящих SMS, фото, платежей или контактов. Не вводите реальные личные данные.</p>
    <div class="demo-home-tools"><label>Режим <select id="home-theme" class="v47-theme"><option value="day">День</option><option value="evening">Вечер</option><option value="comfort">Комфорт</option></select></label><button type="button" data-action="reset">Начать демо заново</button></div>
  </section>`;document.querySelector('#home-theme').value=S.theme;
  document.querySelector('#home-theme').addEventListener('change',e=>applyTheme(e.target.value));
}
function qinput(q,i){
  const v=S.answers[i];
  if(q.type==='number_range') return `<fieldset><legend>${esc(q.label)}</legend><label>Минимальный возраст<input type="number" name="min" min="18" max="120" value="${esc(v?.[0]??35)}" required></label><label>Максимальный возраст<input type="number" name="max" min="18" max="120" value="${esc(v?.[1]??50)}" required></label></fieldset>`;
  const name='answer';
  if(q.type==='single_choice')return `<label>${esc(q.label)}<select name="${name}" required><option value="">Выберите ответ</option>${q.options.map((o,j)=>`<option value="${j}" ${v===j?'selected':''}>${esc(o)}</option>`).join('')}</select></label>`;
  return `<fieldset><legend>${esc(q.label)}</legend>${q.options.map((o,j)=>`<label class="qa-check"><input type="checkbox" name="${name}" value="${j}" ${Array.isArray(v)&&v.includes(j)?'checked':''}><span>${esc(o)}</span></label>`).join('')}</fieldset>`;
}
function selectedText(q,v){
  if(q.type==='number_range')return Array.isArray(v)?v.join('–')+' лет':'Не заполнено';
  if(q.type==='single_choice')return q.options[v]??'Не заполнено';
  return Array.isArray(v)?v.map(j=>q.options[j]).filter(Boolean).join(', '):'Не заполнено';
}
function demoAnswers(){const preferred=[null,0,2,0,1,2,0,0,0,1,0,0];return questions.map((q,i)=>q.type==='number_range'?[35,50]:q.type==='single_choice'?Math.min(preferred[i]??0,q.options.length-1):[Math.min(preferred[i]??0,q.options.length-1)])}
function ready(){return S.phone&&S.email&&S.photo&&S.video&&S.confirmed}
function personCard(p){return `<article class="qa-candidate-card"><div class="demo-profile"><div class="demo-avatar" aria-hidden="true">${esc(p[1][0])}</div><div><h2>${esc(p[1])}, ${p[2]}</h2><p>${esc(p[3])} · вымышленный профиль</p><small>Фотография скрыта</small></div></div><p>${esc(p[4])}</p><p class="demo-step">Условная рекомендация, не результат алгоритма.</p>${btn('Узнать человека','candidate',true,`data-id="${p[0]}"`)}</article>`;}
function render(){
  const p=current();
  if(S.route==='intro'){intro();return}if(S.route==='welcome'){home();return}
  if(['qintro','question','review'].includes(S.route)&&!S.video){S.route='profile'}
  if(['matching','recommendations','candidate','waiting','mutual','activation','chat','media','meeting','safety','done'].includes(S.route)&&!ready()){S.route='qintro'; if(!S.video)S.route='profile'}
  switch(S.route){
  case 'trust':
    panel('Сначала человек. Потом внешность.', `<p>СВАХА — пространство знакомства для серьёзных отношений. Вместо бесконечной ленты анкет — содержательные вопросы о ценностях, намерениях и границах, личные рекомендации и взаимный выбор.</p>${card('1. Подготовка','Подтверждение контактов и личности, личный профиль и анкета.')}${card('2. Взаимное знакомство','Общение открывается только после согласия обоих. Фото показывается по отдельному разрешению.')}${card('3. Прозрачные условия','Один тариф 1 990 ₽ на 30 дней для каждого участника. Без автопродления; отказ, блокировка и жалоба бесплатны.')}${card('4. Приватность','Ответы анкеты не показываются другим участникам. В демо нет реальных пользователей или оценки совместимости.')}${btn('Начать знакомство','start',true)}`,{help:false});break;
  case 'phone':
    panel('Подтверждение телефона',`<p>Для демонстрации используем взрослого вымышленного участника. Реальный номер не нужен.</p><form data-form="phone"><label>Дата рождения<input type="date" name="birth" value="1988-03-12" readonly required></label><label>Тестовый телефон<input name="phone" type="tel" value="+70000000001" readonly required></label>
      <label class="qa-check"><input name="adult" type="checkbox" required><span>Подтверждаю, что тестовому участнику исполнилось 18 лет</span></label><label class="qa-check"><input name="consent" type="checkbox" required><span>Согласие на обработку вымышленных данных в демо</span></label><label class="qa-check"><input name="matching" type="checkbox" required><span>Согласие на использование ответов для демонстрации подбора</span></label>${submit('Получить код')}</form>`,{help:false});break;
  case 'otp':case 'emailotp': {
    const phone=S.route==='otp';panel(phone?'Код подтверждения телефона':'Код подтверждения электронной почты',`<p>Только для демонстрации. Код: <strong>284100</strong>. Сообщения не отправляются.</p><form data-form="${phone?'otp':'emailotp'}"><label>Шестизначный код<input name="code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required autocomplete="off"></label>${submit('Подтвердить')}</form>${goBtn('Изменить контакт',phone?'phone':'email')}`,{help:false});break}
  case 'email':
    panel('Подтверждение электронной почты',`<p>Используется зарезервированный вымышленный адрес.</p><form data-form="email"><label>Тестовая электронная почта<input name="email" type="email" value="anna@example.invalid" readonly required></label>${submit('Получить код')}</form>`);break;
  case 'profile':
    if(!S.phone){goto('phone');return}if(!S.email){goto('email');return}
    panel('Закрытый черновик профиля',`<p>Выберите вымышленного участника. В демо нельзя вводить настоящие контакты.</p><form data-form="profile"><label>Имя<select name="profile"><option value="anna" ${S.profile==='anna'?'selected':''}>Анна, 38 лет</option><option value="andrey" ${S.profile==='andrey'?'selected':''}>Андрей, 38 лет</option></select></label><label>Город<input value="Москва" readonly></label><label>О себе<textarea readonly>Ценю близость, уважение и общие планы.</textarea></label>${submit('Сохранить профиль')}</form>${S.video?goBtn('Продолжить анкету','qintro'):''}`);break;
  case 'photo':
    panel('Подтверждение личности · фото',`<div class="demo-mock-media">Кадр для проверки личности<br>Демонстрация · камера не включается</div><p>В основном приложении фотография помогает подтвердить живого человека. Здесь используются только условные тестовые материалы.</p>${btn('Смоделировать успешную проверку фотографии','photo-ok',true)}${goBtn('Вернуться к профилю','profile')}`);break;
  case 'video':
    if(!S.photo){goto('photo');return}
    panel('Видеовизитка',`<div class="demo-mock-media">30–60 секунд<br>Демонстрационная видеовизитка</div><p>В основной СВАХЕ видеовизитка записывается самим участником. В демо мы моделируем успешную проверку; камера и микрофон не запрашиваются.</p>${btn('Подтвердить тестовую видеовизитку','video-ok',true)}${goBtn('Назад к фотографии','photo')}`);break;
  case 'qintro':
    panel('Начало анкеты V5',`<p>Ответьте на вопросы, чтобы познакомиться с тем, как СВАХА учитывает ценности, ожидания и личные границы.</p><p>Для публичного просмотра здесь 12 полей из V5. Полная анкета и вычисление совместимости остаются в рабочей версии. Ответы хранятся только в этой вкладке.</p>${btn('Пройти 12 вопросов самостоятельно','question-start',true)}${btn('Заполнить вымышленными ответами','question-fill')}${S.answers.some(x=>x!==null&&x!==undefined)?btn('Продолжить сохранённую анкету','question-resume'):''}`);break;
  case 'question': {
    const i=Math.min(Math.max(S.q,0),questions.length-1), q=questions[i];S.q=i;
    panel('Анкета V5 · пример',`<p>Поле ${i+1} из ${questions.length}</p><progress class="demo-progress" value="${i+1}" max="${questions.length}"></progress><h2>${esc(q.prompt)}</h2><form data-form="answer">${qinput(q,i)}${submit('Сохранить ответ')}</form><div class="demo-row">${i>0?btn('Назад','question-prev'):''}${goBtn('Продолжить позже','qintro')}</div>`);break}
  case 'review':
    panel('Проверьте ответы анкеты',`<p>В демонстрации нет расчёта совместимости. Проверьте пример ответов перед продолжением.</p>${questions.map((q,i)=>`<section class="demo-card"><strong>${esc(q.prompt)}</strong><p>${esc(selectedText(q,S.answers[i]))}</p>${btn('Изменить ответ','question-edit',false,`data-index="${i}"`)}</section>`).join('')}${btn('Подтвердить анкету V5','question-confirm',true)}`);break;
  case 'matching':
    panel(S.paused?'Подбор приостановлен':'Готовность к подбору',`<ul class="qa-readiness"><li><strong>✓ Телефон и почта</strong><p>Подтверждены в демо</p></li><li><strong>✓ Личность</strong><p>Условная проверка фото и видео</p></li><li><strong>✓ Анкета</strong><p>Пример ответов подтверждён</p></li></ul>${S.paused?btn('Возобновить подбор','pause',true):goBtn('Посмотреть рекомендации','recommendations',true)}${S.paused?'':btn('Приостановить подбор','pause')}`,{navigation:true});break;
  case 'recommendations':
    if(S.paused){goto('matching');return}
    panel('Ваши рекомендации',`<p>До трёх карточек. Они вымышлены и нужны, чтобы показать путь пользователя. Математический подбор и реальные люди не подключены.</p>${S.blocked?'<p>Контакт заблокирован. Сбросьте демо, чтобы пройти новый маршрут.</p>':(people[S.profile]||people.anna).map(personCard).join('')}`,{navigation:true});break;
  case 'candidate':
    if(!p||S.blocked){goto('recommendations');return}
    panel(`${esc(p[1])}, ${p[2]}`,`<div class="demo-profile"><div class="demo-avatar" aria-hidden="true">${esc(p[1][0])}</div><div>${esc(p[3])}<p>Скрытая фотография</p><small>Вымышленный профиль</small></div></div>${card('О человеке',esc(p[4]))}${card('Почему такое знакомство показано','Пример пояснений: интерес к серьёзным отношениям, ценность доверия и взаимная поддержка. Это иллюстрация, а не результат оценки V5.')}${card('О чём поговорить','Какими вы видите обычные выходные вдвоём? Что делает отношения надёжными для вас?')}${btn('Хочу познакомиться','interest',true)}${goBtn('Вернуться к рекомендациям','recommendations')}${btn('Не подходит','decline')}`,{navigation:true});break;
  case 'waiting':
    panel('Ждём независимого решения',`<p>Ваш интерес сохранён. До согласия второго участника чат закрыт.</p>${btn('Смоделировать встречный интерес','other-interest',true)}${goBtn('Вернуться к рекомендациям','recommendations')}`,{navigation:true});break;
  case 'mutual':
    panel('Вы выбрали друг друга',`<p>Взаимный интерес получен в демонстрации. Каждый участник принимает условия доступа отдельно.</p>${goBtn('Посмотреть условия общения','activation',true)}`,{navigation:true});break;
  case 'activation':
    if(!S.mutual||S.blocked){goto('matching');return}
    panel('Личный круг · доступ к общению',`<div class="demo-card"><strong>1 990 ₽ · 30 дней</strong><p>Единый тариф с каждого участника. Без автопродления. В настоящем приложении чат открывается после двух подтверждённых активаций.</p><p>Это симуляция: реальные платежи и банковские реквизиты не подключены.</p></div>
      <div class="demo-result"><strong>Ваша активация: ${S.ownActivation?'✓ Подтверждена':'Ожидает подтверждения'}</strong>${S.ownActivation?'':btn('Смоделировать мою активацию','own-activate',true)}
      <strong>Активация собеседника: ${S.otherActivation?'✓ Подтверждена':'Ожидает подтверждения'}</strong>${S.otherActivation?'':btn('Смоделировать активацию собеседника','other-activate')}
      <p>${unlocked()?'Обе активации подтверждены. Чат открыт.':'Чат пока закрыт.'}</p></div>${unlocked()?goBtn('Начать общение','chat',true):''}`,{navigation:true});break;
  case 'chat':
    if(!unlocked()){panel('Чат пока закрыт',`<p>${S.blocked?'Контакт заблокирован.': 'Для общения необходимо взаимное согласие и две отдельные активации.'}</p>${goBtn('К подбору','matching',true)}${S.mutual&&!S.blocked?goBtn('К условиям доступа','activation'):''}`,{navigation:true});break}
    panel('Личный разговор',`<p>${esc(p?.[1]||'Собеседник')} · вымышленный участник. Сообщения не отправляются другому человеку.</p><div class="demo-chat" aria-live="polite">${S.messages.length?S.messages.map(m=>`<div class="demo-bubble ${m.from==='me'?'own':''}"><p>${esc(m.text)}</p><small>${m.from==='me'?'Вы':'Смоделированный ответ'}</small></div>`).join(''):'<p>Начните с простого вопроса.</p>'}</div>${btn('Отправить: «Как вы любите проводить выходные?»','send-message',true)}${S.messages.some(m=>m.from==='me')?btn('Получить тестовый ответ','reply'):''}${goBtn('Обмен фото и видео','media')}${goBtn('Предложить встречу','meeting')}${goBtn('Заблокировать или пожаловаться','safety')}${goBtn('Завершить демонстрацию','done')}`,{navigation:true});break;
  case 'media':
    if(!unlocked()){goto('chat');return}
    panel('Обмен фотографиями и видеовстреча',`<p>Фото не раскрывается без отдельного согласия. В этой версии нет доступа к камере или файлам.</p>${card('Обмен фотографиями',S.photoConsent?'Согласие в демо получено. Фотография не загружается.':'Фото пока скрыто.')}${btn(S.photoConsent?'Отозвать согласие на фото':'Смоделировать отдельное согласие на фото','photo-consent',!S.photoConsent)}${card('Видеовстреча',S.videoConsent?'Согласие на тестовую видеовстречу смоделировано.':'Видеовстречу нужно согласовать отдельно.')}${btn(S.videoConsent?'Отозвать согласие на видеовстречу':'Смоделировать согласие на видеовстречу','video-consent')}${goBtn('Вернуться в чат','chat',true)}`,{navigation:true});break;
  case 'meeting':
    if(!unlocked()){goto('chat');return}
    panel('Предложить встречу',`<p>В реальном приложении решение принимает второй человек. Здесь ничего не отправляется.</p>${card('Деловой пример','Прогулка в общественном месте · суббота, 15:00')}${S.meeting?'<p>✓ Тестовое предложение принято.</p>':btn('Смоделировать предложение и принятие','meeting-accept',true)}${goBtn('Вернуться в чат','chat')}`,{navigation:true});break;
  case 'safety':
    panel('Безопасность',`<p>Блокировка прекращает контакт сразу. Жалоба подаётся отдельно и не требует оплаты. В демо обращение никуда не отправляется.</p>${S.blocked?'<p>✓ Тестовый контакт заблокирован.</p>':btn('Заблокировать контакт','block',true)}${S.report?'<p>✓ Жалоба зарегистрирована в демонстрации.</p>':btn('Смоделировать жалобу','report')}${goBtn('В личный кабинет','account')}`,{navigation:true});break;
  case 'account':
    panel('Личный кабинет',`<div class="demo-card"><strong>${S.profile==='anna'?'Анна':'Андрей'} · вымышленный участник</strong><p>Подтверждение: ${S.phone&&S.email?'✓ контакты':'не завершено'} · ${S.video?'✓ личность':'не завершено'}</p><p>Анкета: ${S.confirmed?'подтверждена':'черновик'}</p><p>Доступ: ${unlocked()?'две тестовые активации':'не активирован'}</p></div>${S.phone?goBtn('Редактировать профиль','profile'):goBtn('Начать регистрацию','phone',true)}${S.video?goBtn('Анкета V5','qintro'):''}${ready()?goBtn('Подбор','matching',true):''}${btn('Удалить вымышленные данные и начать заново','reset')}`,{navigation:ready()});break;
  case 'done':
    panel('Вы прошли пользовательский путь',`<div class="demo-result"><strong>✓ Регистрация · профиль · анкета</strong><strong>✓ Рекомендация · взаимный интерес</strong><strong>✓ Две отдельные активации</strong><strong>✓ Переписка и управление приватностью</strong></div><p>Это интерактивная демонстрация утверждённой концепции СВАХА V4.7. Рабочий сервер, расчёт V5, реальные аккаунты, оплата и модерация сюда не подключены.</p>${goBtn('В личный кабинет','account',true)}${btn('Начать демонстрацию сначала','reset')}`,{help:false});break;
  default:home();
  }
  save();
}
function action(a,b){
  switch(a){
    case 'intro-play':{const v=document.querySelector('#intro-video');if(v){v.play().catch(()=>{document.querySelector('#intro-status').textContent='Не удалось запустить фильм. Можно нажать воспроизведение на видео или пропустить.'});}break}
    case 'intro-skip':S.introSeen=true;goto('welcome');break;
    case 'start':S={...initial(),introSeen:true,theme:S.theme};goto('phone');break;
    case 'resume':goto(ready()?'account':S.video?'qintro':S.photo?'video':S.email?'profile':S.phone?'email':'phone');break;
    case 'reset':S={...initial(),introSeen:true,theme:S.theme};save();goto('welcome');break;
    case 'photo-ok':S.photo=true;goto('video');break;
    case 'video-ok':S.video=true;goto('qintro');break;
    case 'question-start':S.q=0;goto('question');break;
    case 'question-resume':S.q=questions.findIndex((_,i)=>S.answers[i]===null||S.answers[i]===undefined);if(S.q<0)goto('review');else goto('question');break;
    case 'question-fill':S.answers=demoAnswers();S.confirmed=false;goto('review');break;
    case 'question-prev':S.q=Math.max(0,S.q-1);goto('question');break;
    case 'question-edit':S.q=Number(b.dataset.index);goto('question');break;
    case 'question-confirm':if(!questions.every((_,i)=>S.answers[i]!==undefined&&S.answers[i]!==null)){showError('Завершите ответы на все поля.');return}S.confirmed=true;goto('matching');break;
    case 'candidate':if(S.selected!==b.dataset.id){S.selected=b.dataset.id;S.interested=false;S.mutual=false;S.ownActivation=false;S.otherActivation=false;S.messages=[];S.photoConsent=false;S.videoConsent=false}goto(S.mutual?'activation':S.interested?'waiting':'candidate');break;
    case 'interest':if(current()&&!S.blocked){S.interested=true;goto('waiting')}break;
    case 'other-interest':if(S.interested&&!S.blocked){S.mutual=true;goto('mutual')}break;
    case 'decline':S.selected=null;goto('recommendations');break;
    case 'own-activate':if(S.mutual&&!S.blocked){S.ownActivation=true;goto('activation')}break;
    case 'other-activate':if(S.mutual&&!S.blocked){S.otherActivation=true;goto('activation')}break;
    case 'send-message':if(unlocked()){S.messages.push({from:'me',text:'Как вы любите проводить выходные?'});goto('chat')}break;
    case 'reply':if(unlocked()){S.messages.push({from:'other',text:'Люблю прогулки, спокойный разговор и совместные планы. А вы?'});goto('chat')}break;
    case 'photo-consent':if(unlocked()){S.photoConsent=!S.photoConsent;goto('media')}break;
    case 'video-consent':if(unlocked()){S.videoConsent=!S.videoConsent;goto('media')}break;
    case 'meeting-accept':if(unlocked()){S.meeting=true;goto('meeting')}break;
    case 'pause':S.paused=!S.paused;goto('matching');break;
    case 'block':S.blocked=true;S.messages=[];S.photoConsent=false;S.videoConsent=false;goto('safety');break;
    case 'report':S.report=true;goto('safety');break;
  }
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.go){goto(b.dataset.go)}else if(b.dataset.action){action(b.dataset.action,b)}});
document.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target, data=new FormData(f);
  switch(f.dataset.form){
    case 'phone':if(f.checkValidity()){S.age=true;goto('otp')}break;
    case 'otp':case 'emailotp':if(data.get('code')!=='284100'){showError('Неверный тестовый код. Используйте 284100.');return}
      if(f.dataset.form==='otp'){S.phone=true;goto('email')}else{S.email=true;goto('profile')}break;
    case 'email':goto('emailotp');break;
    case 'profile':S.profile=data.get('profile')==='andrey'?'andrey':'anna';goto('photo');break;
    case 'answer':{
      const q=questions[S.q];let val;
      if(q.type==='number_range'){val=[Number(data.get('min')),Number(data.get('max'))];if(val[0]<18||val[1]>120||val[0]>val[1]){showError('Укажите корректный диапазон возраста.');return}}
      else if(q.type==='single_choice'){if(data.get('answer')===''){showError('Выберите ответ.');return}val=Number(data.get('answer'))}
      else{val=data.getAll('answer').map(Number);if(!val.length||(q.limit&&val.length>q.limit)){showError('Выберите допустимое количество ответов.');return}}
      S.answers[S.q]=val;S.confirmed=false;
      if(S.q+1<questions.length){S.q++;goto('question')}else goto('review');break;
    }
  }
});
applyTheme(S.theme);render();
