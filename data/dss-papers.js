import { bank } from "./dss-bank";

// Question wording from the HamroCSIT question bank for CSC469:
// 2080 paper and the 2079 model set. Answers are original (see dss-bank.js).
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
