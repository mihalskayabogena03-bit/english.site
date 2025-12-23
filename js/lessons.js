const lessons = [
  {
    id: "lesson1",
    title: "Daily Life",
    text: `Present Simple is used for daily routines and habits.

Form:
I / you / we / they + verb
He / she / it + verb + s

Examples:
I wake up at 7 a.m.
She goes to college every day.`
  },
  {
    id: "lesson2",
    title: "Family & Friends",
    text: `We use possessive adjectives to talk about family.

my, your, his, her, our, their

Examples:
This is my brother.
Her parents live in another city.`
  },
  {
    id: "lesson3",
    title: "Education",
    text: `We use "have to" to talk about rules.

Form:
have to + verb

Examples:
I have to study English.
Students have to do homework.`
  },
  {
    id: "lesson4",
    title: "Work & Career",
    text: `Present Simple is used for work and jobs.

Examples:
I work in an office.
She earns a good salary.`
  },
  {
    id: "lesson5",
    title: "Travel",
    text: `We use Past Simple to talk about finished trips.

Examples:
I visited London last year.
We went abroad in summer.`
  },
  {
    id: "lesson6",
    title: "Food & Drinks",
    text: `We use "some" and "any" with food.

Some — positive sentences
Any — questions and negatives

Examples:
I want some water.
Do you have any coffee?`
  },
  {
    id: "lesson7",
    title: "Health",
    text: `We use "should" to give advice.

Form:
should + verb

Examples:
You should rest.
You should see a doctor.`
  },
  {
    id: "lesson8",
    title: "Emotions",
    text: `Adjectives describe feelings.

Examples:
I feel happy today.
She is nervous before exams.`
  },
  {
    id: "lesson9",
    title: "Technology",
    text: `We use Present Continuous for actions happening now.

Form:
am / is / are + verb + ing

Examples:
I am using my phone.
She is learning to code.`
  },
  {
    id: "lesson10",
    title: "Internet & Social Media",
    text: `We use Present Continuous for online actions.

Examples:
I am posting a photo.
They are chatting online.`
  },
  {
    id: "lesson11",
    title: "Shopping",
    text: `We use "much" and "many".

Much — uncountable nouns
Many — countable nouns

Examples:
How much money?
How many shops?`
  },
  {
    id: "lesson12",
    title: "Money",
    text: `We use comparatives to compare things.

cheap → cheaper
expensive → more expensive

Examples:
This phone is cheaper.
Bank cards are more convenient.`
  },
  {
    id: "lesson13",
    title: "Weather & Nature",
    text: `We use "It is" to talk about weather.

Examples:
It is raining.
It is cold today.`
  },
  {
    id: "lesson14",
    title: "Hobbies",
    text: `We use verbs + ing for hobbies.

Examples:
I like reading.
She enjoys dancing.`
  },
  {
    id: "lesson15",
    title: "Dreams & Future",
    text: `We use "going to" for future plans.

Form:
am / is / are + going to + verb

Examples:
I am going to move abroad.
She is going to study programming.`
  }
];

const topicsContainer = document.getElementById("topics");
const lessonsContainer = document.getElementById("lessonsContainer");

lessons.forEach(lesson => {
  // TOPICS GRID
  const topicLink = document.createElement("a");
  topicLink.href = `#${lesson.id}`;
  topicLink.className = "card";
  topicLink.textContent = lesson.title;
  topicsContainer.appendChild(topicLink);

  // LESSON CONTENT
  const lessonBlock = document.createElement("section");
  lessonBlock.className = "block";
  lessonBlock.id = lesson.id;
  lessonBlock.innerHTML = `<h2>${lesson.title}</h2><pre>${lesson.text}</pre>`;
  lessonsContainer.appendChild(lessonBlock);
});