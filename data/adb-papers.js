import { bank } from "./adb-bank";
import { oldPapers } from "./old-papers";

const ans = (...ids) => (ids.every((i) => bank[i]) ? ids.map((i) => bank[i]).join("\n\n") : undefined);
const mk = (title, qs) => ({ title, sections: [
  { name: "Section A", rule: "Attempt any two questions.", marks: 10, questions: qs.slice(0, 3).map((text) => ({ text })) },
  { name: "Section B", rule: "Attempt any eight questions.", marks: 5, questions: qs.slice(3).map((text) => ({ text })) },
] });

export const adbPapers = {
  "advanced-database/2082": mk("Advanced Database 2082", [
    "Discuss the reasons for converting SQL queries into relational algebra. What is meant by the term heuristic optimization? Discuss the main heuristics that are applied during query optimization with an example.",
    "List the types of transparency in distributed database. Explain the distributed database architecture.",
    "How do spatial databases differ from regular databases? What are deductive databases? How do you apply trigger in active database? Illustrate with an example.",
    "Discuss the replication and allocation techniques for distributed database design.",
    "State CAP theorem. What is meant by cost based query optimization?",
    "Explain the features of NOSQL system.",
    "Discuss the two main types of constraints on specializations and generalizations.",
    "Discuss about super type and sub type with an example.",
    "Distinguish between dis-jointness and overlap constraints.",
    "Describe about the different graphical notations for representing ODL schemas.",
    "How do you map EER to relation? Illustrate with an example.",
    "How do you specify object persistence via naming and reachability?",
  ]),
  "advanced-database/2081": mk("Advanced Database 2081", [
    "Explain different object database concepts in brief. What are type constructors?",
    "Why do we need query optimization in databases? Explain heuristic query optimization with examples.",
    "Explain different distributed database architectures. What is data fragmentation?",
    "Explain different constraints of specialization and generalization.",
    "What is hashing? How does hashing improve database efficiency?",
    "Explain ODMG object model.",
    "What are the uses of query trees in query processing? Explain.",
    "What is the CAP theorem? Explain.",
    "What is Big Data? What are its 3 V's?",
    "What are triggers? What are the uses of triggers?",
    "Why do we need spatial databases? What are common types of analysis for spatial data?",
    "Write short notes on: a) Map Reduce b) Multimedia database",
  ]),
  "advanced-database/2080": mk("Advanced Database 2080", [
    "Explain different features of enhanced ER(EER) model. Compare specialization with generalization.",
    "Compare object oriented database with object relational database. What are different object database features that have been included in SQL ?",
    "Why distributed database is important? What is transparency? Explain different types of transparencies in distributed databases.",
    "Why hashing is important to store data in databases? What is primary file organization?",
    "Explain aggregation with suitable example.",
    "What is ODMG object model? What is object definition language?",
    "Explain different steps in query processing",
    "Why query optimization is essential in databases? What is heuristic optimization?",
    "Define fragmentation. Explain horizontal fragmentation with an example.",
    "What are the characteristics of NOSQL Systems?",
    "What is the concept of active database? What are triggers?",
    "Write short notes on: a) Big data b) Information retrieval",
  ]),
  "advanced-database/2079": mk("Advanced Database 2079", [
    "Design an EER model for library management system having generalization and specialization hierarchies. The EER model should have disjoint and overlapping constraints with at least one of the entities having total participation. Use your own assumption for other concepts. Now convert the EER diagram into its equivalent relational model.",
    "What are different concepts and features of object oriented databases? What is object relational model?",
    "Define distributed database. What are the benefits of using distributed databases over centralized database? Explain availability, reliability, and scalability features of distributed databases.",
    "Why indexing is important to store data in database? What's multilevel index?",
    "What is aggregation? Explain with example.",
    "Define ODMG Object model? What is Object Query Language(OQL)?",
    "What is query processing? Differentiate query processing with query optimization.",
    "Why query optimization is necessary? Illustrate on the choices of query execution plans.",
    "Why fragmentation is carried out? Difference between horizontal and vertical fragmentation.",
    "Why NOSQL system is essential? What are the different characteristics of this system?",
    "What is spatial database? Explain the concept of trigger with an example.",
    "Write short notes on a. CAP Theorem b. Deductive database",
  ]),
  "advanced-database/model": mk("Advanced Database Model Set", [
    "Explain enhanced entity relationship model in detail. What is aggregation?",
    "What is distributed database? Explain data fragmentation techniques in detail with suitable example.",
    "Why do we need query optimization in databases? Compare heuristic query optimization with cost-based query optimization.",
    "Explain specialization and generalization with example.",
    "What are the benefits of object-oriented database? What is object identity?",
    "Explain object query language (OQL) with suitable example.",
    "What is query tree? Why do we need this tree in query processing?",
    "Explain different techniques for distributed database design.",
    "Explain document-based NOSQL system with example.",
    "Explain multimedia database in brief. What are the different applications of multimedia database?",
    "Why do we need temporal database? Explain different time dimensions in this database.",
    "Write short notes on: a) Indexing b) MapReduce",
  ]),
  "advanced-database/2075": oldPapers["advanced-database/2075"],
};

// Block ids per question number (see ADB_BLOCK_SPEC.md). A question shows an answer only when all its blocks exist in adb-bank.js.
export const adbRefs = {"2082": {"1": ["qproc", "heur"], "2": ["transp", "ddbarch"], "3": ["spatial", "deductive", "active"], "4": ["replalloc"], "5": ["cap", "costopt"], "6": ["nosql"], "7": ["speccons"], "8": ["supsub"], "9": ["speccons"], "10": ["odlnot"], "11": ["eer2rel"], "12": ["persist"]}, "2081": {"1": ["oodb", "typecons"], "2": ["qopt", "heur"], "3": ["ddbarch", "frag"], "4": ["speccons"], "5": ["hashing"], "6": ["odmg"], "7": ["qtree"], "8": ["cap"], "9": ["bigdata"], "10": ["active"], "11": ["spatial"], "12": ["mapred", "multimedia"]}, "2080": {"1": ["eer", "specgen"], "2": ["oodb", "ordb"], "3": ["ddb", "transp"], "4": ["hashing"], "5": ["aggr"], "6": ["odmg"], "7": ["qproc"], "8": ["qopt", "heur"], "9": ["frag"], "10": ["nosql"], "11": ["active"], "12": ["bigdata", "ir"]}, "2079": {"1": ["libeer", "eer2rel"], "2": ["oodb", "ordb"], "3": ["ddb"], "4": ["indexing"], "5": ["aggr"], "6": ["odmg", "oql"], "7": ["qproc"], "8": ["qopt"], "9": ["frag"], "10": ["nosql"], "11": ["spatial", "active"], "12": ["cap", "deductive"]}, "model": {"1": ["eer", "aggr"], "2": ["ddb", "frag"], "3": ["qopt", "heur", "costopt"], "4": ["specgen"], "5": ["oid"], "6": ["oql"], "7": ["qtree"], "8": ["ddbdesign"], "9": ["docdb"], "10": ["multimedia"], "11": ["temporal"], "12": ["indexing", "mapred"]}, "2075": {"1": ["shortnotes75"], "2": ["mobile"], "3": ["eer2rel", "specgen"], "4": ["encap"], "5": ["complexobj"], "6": ["temporal"], "7": ["dw"], "8": ["multimedia"], "9": ["datamining"], "10": ["gisops"]}};

for (const [k, m] of Object.entries(adbRefs)) {
  let n = 0;
  adbPapers[`advanced-database/${k}`].sections.forEach((s) => s.questions.forEach((x) => { n++; if (m[n]) x.answer = ans(...m[n]); }));
}
