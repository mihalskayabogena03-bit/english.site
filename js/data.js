const vocabulary = {
  "Daily Life": [
    ["wake up","просыпаться"],["shower","душ"],["routine","рутина"],
    ["busy","занятый"],["relax","отдыхать"],["evening","вечер"],
    ["sleep","спать"],["tired","уставший"],["breakfast","завтрак"],["day","день"]
  ],
  "Family & Friends": [
    ["parents","родители"],["siblings","братья и сёстры"],["trust","доверие"],
    ["care","забота"],["support","поддержка"],["close","близкий"],
    ["childhood","детство"],["relationship","отношения"],["meet","встречать"],["miss","скучать"]
  ],
  "Education": [
    ["school","школа"],["college","колледж"],["lesson","урок"],
    ["exam","экзамен"],["homework","домашка"],["grade","оценка"],
    ["teacher","учитель"],["student","студент"],["subject","предмет"],["knowledge","знания"]
  ],
  "Work & Career": [
    ["job","работа"],["career","карьера"],["salary","зарплата"],
    ["skills","навыки"],["experience","опыт"],["office","офис"],
    ["boss","начальник"],["team","команда"],["success","успех"],["goal","цель"]
  ],
  "Travel": [
    ["travel","путешествовать"],["trip","поездка"],["airport","аэропорт"],
    ["ticket","билет"],["hotel","отель"],["journey","путешествие"],
    ["map","карта"],["explore","исследовать"],["abroad","за границей"],["foreign","иностранный"]
  ],
  "Food & Drinks": [
    ["meal","еда"],["breakfast","завтрак"],["lunch","обед"],
    ["dinner","ужин"],["delicious","вкусный"],["hungry","голодный"],
    ["cook","готовить"],["restaurant","ресторан"],["drink","напиток"],["sweet","сладкий"]
  ],
  "Health": [
    ["health","здоровье"],["doctor","врач"],["medicine","лекарство"],
    ["pain","боль"],["rest","отдых"],["exercise","упражнение"],
    ["stress","стресс"],["strong","сильный"],["weak","слабый"],["tired","уставший"]
  ],
  "Emotions": [
    ["happy","счастливый"],["sad","грустный"],["angry","злой"],
    ["calm","спокойный"],["fear","страх"],["love","любовь"],
    ["hate","ненависть"],["excited","взволнованный"],["nervous","нервный"],["proud","гордый"]
  ],
  "Technology": [
    ["computer","компьютер"],["phone","телефон"],["software","софт"],
    ["program","программа"],["code","код"],["developer","разработчик"],
    ["update","обновление"],["system","система"],["data","данные"],["technology","технологии"]
  ],
  "Internet": [
    ["internet","интернет"],["website","сайт"],["social","социальный"],
    ["network","сеть"],["account","аккаунт"],["post","пост"],
    ["message","сообщение"],["followers","подписчики"],["online","онлайн"],["content","контент"]
  ],
  "Shopping": [
    ["shop","магазин"],["buy","покупать"],["price","цена"],
    ["cheap","дешёвый"],["expensive","дорогой"],["quality","качество"],
    ["clothes","одежда"],["size","размер"],["sale","скидка"],["cash","наличные"]
  ],
  "Money": [
    ["money","деньги"],["bank","банк"],["card","карта"],
    ["save","копить"],["spend","тратить"],["income","доход"],
    ["budget","бюджет"],["rich","богатый"],["poor","бедный"],["finance","финансы"]
  ],
  "Weather & Nature": [
    ["weather","погода"],["sun","солнце"],["rain","дождь"],
    ["snow","снег"],["wind","ветер"],["storm","шторм"],
    ["forest","лес"],["river","река"],["mountain","гора"],["nature","природа"]
  ],
  "Hobbies": [
    ["music","музыка"],["sport","спорт"],["reading","чтение"],
    ["drawing","рисование"],["gaming","игры"],["traveling","путешествия"],
    ["dancing","танцы"],["singing","пение"],["photography","фото"],["hobby","хобби"]
  ],
  "Dreams & Future": [
    ["dream","мечта"],["future","будущее"],["plan","план"],
    ["goal","цель"],["hope","надежда"],["success","успех"],
    ["career","карьера"],["freedom","свобода"],["move","переехать"],["believe","верить"]
  ]
};

const container = document.getElementById("vocab");

for (let topic in vocabulary) {
  container.innerHTML += `<h2>${topic}</h2>`;
  vocabulary[topic].forEach(word => {
    container.innerHTML += `<div class="word">${word[0]} — ${word[1]}</div>`;
  });
}