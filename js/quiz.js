const tests = [
  {
    topic: "Daily Life",
    question: "I ___ up at 7 a.m.",
    options: ["wake", "wakes"],
    answer: 0
  },
  {
    topic: "Family & Friends",
    question: "This is ___ brother.",
    options: ["my","his"],
    answer: 0
  },
  {
    topic: "Education",
    question: "Students ___ to study English.",
    options: ["have","have to"],
    answer: 1
  },
  {
    topic: "Work & Career",
    question: "She ___ in an office.",
    options: ["work","works"],
    answer: 1
  },
  {
    topic: "Travel",
    question: "We ___ abroad last summer.",
    options: ["go","went"],
    answer: 1
  },
  {
    topic: "Food & Drinks",
    question: "I want ___ water.",
    options: ["some","any"],
    answer: 0
  },
  {
    topic: "Health",
    question: "You ___ rest more.",
    options: ["should","must"],
    answer: 0
  },
  {
    topic: "Emotions",
    question: "I feel ___ today.",
    options: ["happy","angry"],
    answer: 0
  },
  {
    topic: "Technology",
    question: "She ___ coding now.",
    options: ["is","are"],
    answer: 0
  },
  {
    topic: "Internet & Social Media",
    question: "They ___ online now.",
    options: ["is chatting","are chatting"],
    answer: 1
  },
  {
    topic: "Shopping",
    question: "How ___ shops?",
    options: ["much","many"],
    answer: 1
  },
  {
    topic: "Money",
    question: "This phone is ___ than that one.",
    options: ["expensive","more expensive"],
    answer: 1
  },
  {
    topic: "Weather & Nature",
    question: "___ raining today.",
    options: ["It is","There is"],
    answer: 0
  },
  {
    topic: "Hobbies",
    question: "I like ___ in my free time.",
    options: ["reading","read"],
    answer: 0
  },
  {
    topic: "Dreams & Future",
    question: "I am ___ to move abroad.",
    options: ["going","going to"],
    answer: 1
  }
];

const container = document.getElementById("testsContainer");

tests.forEach((test, index) => {
  const block = document.createElement("div");
  block.className = "block";
  block.innerHTML = `
    <h3>${test.topic}</h3>
    <p>${test.question}</p>
    ${test.options.map((opt,i)=>`<button onclick="checkAnswer(${index},${i})">${opt}</button>`).join("")}
    <p id="result${index}"></p>
  `;
  container.appendChild(block);
});

function checkAnswer(testIndex, optionIndex){
  const result = document.getElementById(`result${testIndex}`);
  result.innerText = (optionIndex === tests[testIndex].answer) ? "Correct ✅" : "Wrong ❌";
}