import { bank } from "./dss-bank";

// Question wording from the HamroCSIT question bank for CSC469:
<<<<<<< HEAD
// 2076, 2079-2082 papers and the model set. Answers are original (see dss-bank.js).
=======
// 2080 paper and the 2079 model set. Answers are original (see dss-bank.js).
>>>>>>> origin/main
const ans = (...ids) => (ids.every((i) => bank[i]) ? ids.map((i) => bank[i]).join("\n\n") : undefined);
const q = (text, ...ids) => ({ text, answer: ids.length ? ans(...ids) : undefined });
const mk = (title, a, b, note) => ({
  title,
  ...(note ? { note } : {}),
  sections: [
    { name: "Group A", rule: "Attempt any two questions.", marks: 10, questions: a },
    { name: "Group B", rule: "Attempt any eight questions.", marks: 5, questions: b },
  ],
});

export const dssPapers = {
<<<<<<< HEAD
  "decision-support-system-and-expert-system/2082": mk(
    "Decision Support System and Expert System 2082",
    [
      q("List the features of good decision. How do you make good decision? Describe about decision making process. [2+3+5]", "gooddecision", "decprocess"),
      q("What are the guidelines of dialog and UI design? Explain the architecture of DSS. [4+6]", "uiguide", "dssarch"),
      q("How do you evaluate DSS project? Differentiate between knowledge driven and model driven decision support system. [3+7]", "evaluation", "kdvsmd"),
    ],
    [
      q("Describe the features of expert system.", "esfeatures"),
      q("Why do we need fuzzy expert system? Explain.", "needfuzzy"),
      q("Distinguish between decision support system and transaction processing system.", "dssvstps"),
      q("Explain the process for improving security for decision support systems.", "security"),
      q("How do you build web based decision support system?", "webdss"),
      q("What are the advantages and disadvantages of expert system? Explain.", "esproscons"),
      q("List some characteristics of fuzzy inference system. Define fuzzification and defuzzification.", "fis"),
      q("How to avoid common errors in expert systems?", "eserrors"),
      q("Describe the process of generating fuzzy rules.", "rulegen"),
    ],
  ),
  "decision-support-system-and-expert-system/2081": mk(
    "Decision Support System and Expert System 2081",
    [
      q("Discuss the concept of strategic impact grid. How can DSS provide strategic advantages? Discuss any two cases related to companies that have gained strategic advantages with DSS. [3+2+5]", "strategicgrid", "strategiccases"),
      q("List out elements of user interface. Discuss the guidelines of designing dialog and user interface design. [2+8]", "uiguide", "uidesign"),
      q("Discuss the concept of fuzzification, defuzzification, and fuzzy inferencing with suitable examples.", "fis", "fuzzyinfer"),
    ],
    [
      q("Discuss categories of organizational decisions briefly. In what situation DSS helps in decision making? Explain with suitable diagram.", "dectypes"),
      q("List out the activities of decision process diagnosis. Describe the steps involved in Decision Process Audit plan.", "diagnosis"),
      q("What is meant by DSS architecture? Explain DSS IT infrastructure.", "dssarch"),
      q("How GDSS differs from groupware? Explain communication driven DSS architecture with suitable diagram.", "commdriven"),
      q("Differentiate between DSS data and operating data with brief description of each difference.", "dssdata"),
      q("How rules can be used in developing knowledge driven DSS? Explain advantages and limitations of rules.", "rules"),
      q("When simulation models are used? Explain characteristics, advantages and limitations of simulation models.", "simulation"),
      q("Compare and contrast between web based and inter organizational DSS. Discuss advantages and drawbacks of web based DSS.", "interorg"),
      q("Discuss the roles of the individuals who interact with the expert systems.", "espeople"),
    ],
  ),
  "decision-support-system-and-expert-system/2079": mk(
    "Decision Support System and Expert System 2079",
    [
      q("Discuss Alter's taxonomy of DSS system.", "alter", "dssdef"),
      q("Discuss DSS architecture in detail.", "dssarch", "framework"),
      q("Describe approach of managing knowledge driven DSS projects.", "knowledgedriven", "devapproach", "participants"),
    ],
    [
      q("Explain expanded DSS framework briefly.", "framework"),
      q("What is strategic DSS? Discuss any two examples of strategic DSS.", "strategiccases"),
      q("Discuss solutions to security issues related to DSS.", "security"),
      q("What is model driven DSS? Explain general types of models used in model driven DSS.", "modeldriven", "simulation"),
      q("Discuss advantages and disadvantages of expert systems.", "esproscons"),
      q("Discuss fuzzy inference process in detail.", "fuzzyinfer"),
      q("Why fuzzy expert system is needed? Explain fuzzy rules.", "needfuzzy", "fuzzyrule"),
      q("Discuss various components of expert systems.", "esarch"),
      q("Write short notes on: a. DSS project evaluation b. Groupware", "evaluation", "commdriven"),
    ],
  ),
  "decision-support-system-and-expert-system/2076": {
    title: "Decision Support System 2076",
    note: "Old course (CSc.460).",
    sections: [{ name: "Questions", rule: "Attempt any ten questions.", marks: 6, questions: [
      q("Explain the Computer decision support system with example.", "dssdef"),
      q("What are the phases of decision making process? Explain.", "decprocess"),
      q("List down the major components of DSS and briefly explain each of them.", "framework"),
      q("Briefly explain static and dynamic models."),
      q("Differentiate between OLAP and data mining."),
      q("How can a knowledge-based component help each of the other DSS components? Explain."),
      q("What do you mean by intelligent agent? What is the role of a knowledge repository in knowledge management?"),
      q("Explain the major categories of knowledge management tools."),
      q("Explain the fuzzy logic and its applications.", "needfuzzy"),
      q("Explain the web-based recommendation system with suitable example."),
      q("Explain with example about Internet-based Software Agents."),
      q("Which AI methods are used in KMS? Explain."),
    ] }],
  },
=======
>>>>>>> origin/main
  "decision-support-system-and-expert-system/2080": mk(
    "Decision Support System and Expert System 2080",
    [
      q("Discuss the concept of data driven, model driven, knowledge driven, and document driven DSS.", "datadriven", "modeldriven", "knowledgedriven", "documentdriven"),
      q("Explain networking issues involved in enterprise-wide DSS.", "networking", "dssarch"),
      q("Discuss architecture of web based DSS.", "webdss", "dssarch"),
    ],
    [
      q("Why DSS is important? Discuss the characteristics of DSS?", "dssdef"),
      q("Differentiate between structured and unstructured decisions. How DSS helps in decision making? Explain briefly.", "dectypes"),
      q("Discuss the factors of DSS UI design process.", "uidesign"),
      q("List various data mining tools and technique. Explain case base reasoning technique.", "datamining"),
      q("Describe the source of errors in expert system development.", "eserrors"),
      q("What is fuzzy rule? How fuzzy reasoning is done in expert system?", "fuzzyrule"),
      q("Explain types of fuzzy expert systems in detail.", "fuzzytypes"),
      q("Discuss the types of persons interacting with expert systems.", "espeople"),
      q("Write short notes on: a. ROMC Design Approach b. Group Decision Support System", "romc", "gdss"),
    ],
  ),
  "decision-support-system-and-expert-system/model": mk(
    "Decision Support System and Expert System Model Set",
    [
      q("Explain DSS framework in detail.", "framework", "dssarch"),
      q("Discuss decision oriented diagnosis to DSS development.", "diagnosis", "devapproach"),
      q("Why GDSS is important? Explain various group decision support systems.", "gdss", "commdriven"),
    ],
    [
      q("How DSS differs from TPS? Explain.", "dssvstps"),
      q("Explain various DSS project participants.", "participants"),
      q("Differentiate between DSS data and operating data.", "dssdata"),
      q("Explain the architecture of expert systems in detail.", "esarch"),
      q("Discuss fuzzy reasoning process.", "fuzzyinfer", "fuzzyrule"),
      q("Discuss strategic impact grid.", "strategicgrid"),
      q("Discuss expert system development life cycle.", "eslifecycle"),
      q("Discuss various types of fuzzy expert systems.", "fuzzytypes"),
      q("Write short notes on: a. Cost-Effectiveness Analysis b. Executive DSS", "costbenefit", "execdss"),
    ],
    "Model question set (2079) from the HamroCSIT question bank for CSC469. Question wording only is taken from there; every answer is original.",
  ),
};
