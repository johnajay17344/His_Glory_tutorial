/* ==========================================================
   HIS GLORY TUTORIAL CENTER - TEACHER SETTINGS & QUESTIONS
   This is the only file you need to edit each week.
   ========================================================== */

var CONFIG = {
  centerName: "His Glory Tutorial Center",

  // CHANGE THIS to the title of this week's assignment
  assignmentTitle: "Mathematics Assignment 1",

  // CHANGE THIS to your real email address (results are sent here)
  teacherEmail: "teacher@example.com",

  // true = the email app opens by itself when the student finishes
  // false = it opens only when the student taps the "Send" button
  autoOpenEmail: true,

  // Grading: the first band whose "min" the student's percentage reaches wins.
  // Keep the bands in order from highest to lowest.
  gradeBands: [
    {
      min: 70,
      grade: "Excellent",
      remark: "Outstanding work!",
      message: "You clearly studied hard and it shows. Keep shining and keep this standard high."
    },
    {
      min: 60,
      grade: "Good",
      remark: "Very good job!",
      message: "You are on the right track. A little more practice will take you to the top."
    },
    {
      min: 46,
      grade: "Pass",
      remark: "Well done for passing.",
      message: "You have a solid base. Read the workings for the ones you missed and you will go higher next time."
    },
    {
      min: 0,
      grade: "Fail",
      remark: "Do not be discouraged.",
      message: "Every great student started somewhere. Go through the workings again, ask your teacher about anything unclear, and try again. You can do better."
    }
  ]
};

/* ----------------------------------------------------------
   QUESTIONS  (the 3 below are SAMPLES - replace with yours)

   Each question has:
     question : the question text
     options  : exactly 4 answers, in order A, B, C, D
     answer   : the correct letter - "A", "B", "C" or "D"
     workings : the step-by-step solution shown after they answer

   Tips:
     - Copy one whole block { ... }, paste it after a comma to add a question.
     - Use <sup>2</sup> for powers, <br> for a new line.
     - Do not forget the comma between blocks.
   ---------------------------------------------------------- */
var QUESTIONS = [
  {
    question: "Solve for x: 2x + 6 = 14",
    options: ["x = 3", "x = 4", "x = 5", "x = 8"],
    answer: "B",
    workings: "2x + 6 = 14<br>2x = 14 &minus; 6 = 8<br>x = 8 &divide; 2 = 4"
  },
  {
    question: "Simplify: 3<sup>2</sup> &times; 3<sup>3</sup>",
    options: ["3<sup>5</sup>", "9<sup>5</sup>", "3<sup>6</sup>", "9<sup>6</sup>"],
    answer: "A",
    workings: "Same base, so add the powers.<br>3<sup>2</sup> &times; 3<sup>3</sup> = 3<sup>2+3</sup> = 3<sup>5</sup> = 243"
  },
  {
    question: "A student scores 18 out of 20. What is the score as a percentage?",
    options: ["80%", "85%", "90%", "95%"],
    answer: "C",
    workings: "Percentage = (18 &divide; 20) &times; 100<br>= 0.9 &times; 100 = 90%"
  }
];
