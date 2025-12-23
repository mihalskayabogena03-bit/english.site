const vocabulary = {
  "Daily Life": ["wake up","brush","shower","breakfast","routine","busy","relax","evening","sleep","tired"],
  "Family & Friends": ["parents","siblings","support","care","trust","relationship","close","childhood","meet","miss"],
  "Education": ["school","college","lesson","homework","exam","grade","subject","teacher","student","knowledge"],
  "Work & Career": ["job","career","salary","experience","skills","office","boss","team","success","goal"],
  "Travel": ["travel","trip","airport","ticket","hotel","journey","map","explore","foreign","abroad"],
  "Food & Drinks": ["meal","breakfast","lunch","dinner","delicious","hungry","cook","restaurant","drink","sweet"],
  "Health": ["health","doctor","medicine","pain","rest","exercise","stress","strong","weak","tired"],
  "Emotions": ["happy","sad","angry","calm","fear","love","hate","excited","nervous","proud"],
  "Technology": ["technology","computer","phone","software","program","code","developer","update","system","data"],
  "Internet": ["internet","website","social","network","account","post","message","followers","online","content"],
  "Shopping": ["shop","buy","price","cheap","expensive","quality","clothes","size","sale","cash"],
  "Money": ["money","bank","card","save","spend","income","budget","rich","poor","finance"],
  "Weather & Nature": ["weather","sun","rain","snow","wind","storm","nature","forest","river","mountain"],
  "Hobbies": ["hobby","music","sport","reading","drawing","gaming","traveling","dancing","singing","photography"],
  "Dreams & Future": ["dream","future","plan","goal","hope","success","career","freedom","move","believe"]
};

const container = document.getElementById("vocabContainer");

// Проверка, что контейнер существует
if(container){
  for (let topic in vocabulary) {
    const block = document.createElement("div");
    block.className = "block";
    block.innerHTML = `<h3>${topic}</h3>`;
    vocabulary[topic].forEach(word => {
      const wordDiv = document.createElement("div");
      wordDiv.className = "word";
      wordDiv.innerText = word;
      block.appendChild(wordDiv);
    });
    container.appendChild(block);
  }
} else {
  console.error("vocabContainer not found! Check your HTML.");
}