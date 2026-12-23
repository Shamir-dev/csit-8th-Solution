import { bank as bank1 } from "./cloud-bank";
import { bank2 } from "./cloud-bank2";
import { bank3 } from "./cloud-bank3";
const bank = { ...bank1, ...bank2, ...bank3 };
import { oldPapers } from "./old-papers";

const ans = (...ids) => (ids.every((i) => bank[i]) ? ids.map((i) => bank[i]).join("\n\n") : undefined);
const q = (text, ...ids) => ({ text, answer: ids.length ? ans(...ids) : undefined });
const mk = (title, a, b) => ({
  title,
  sections: [
    { name: "Section A", rule: "Attempt any two questions.", marks: 10, questions: a },
    { name: "Section B", rule: "Attempt any eight questions.", marks: 5, questions: b },
  ],
});

const o2075 = oldPapers["cloud-computing/2075"];
const m2075 = { 0: ["gridcloud"], 1: ["services", "ec2"], 2: ["elasticip", "ec2"], 3: ["soaplan", "soa"], 4: ["msp", "evolution"], 5: ["virt", "hyper"], 6: ["nids", "secmon"], 7: ["disaster", "req"], 8: ["secarch", "trust"], 9: ["aneka", "distcloud"] };

export const cloudPapers = {
"cloud-computing/2082": mk("Cloud Computing 2082", [
  q("What is cloud? Discuss different types of clouds with their usages? What are the cloud service requirements?", "def", "deploy", "req"),
  q("What is the significance of virtualization in cloud computing? Discuss the implementation levels of virtualization structures. What are the infrastructure requirements for virtualization?", "virt"),
  q("Differentiate task from thread. How the operations like map, shuffle & sort and reduce are executed in map reduce approach for solving problems? Illustrate with example.", "threadtask", "mapred"),
], [
  q("Explain the evolution of cloud computing.", "evolution"),
  q("What is SOA? Discuss why adoption of SOA is good while developing cloud applications."),
  q("Explain different types of hypervisors.", "hyper"),
  q("Describe the security architecture design in cloud."),
  q("Discuss the various security mechanisms that are implemented to secure a cloud."),
  q("Differentiate infrastructure as a service from platform as a service with examples.", "services"),
  q("What is Aneka container? Explain the components of Aneka Framework."),
  q("What is azure shell? Explain about azure monitoring services."),
  q("How are cloud platforms used in business and consumer applications?"),
]),
"cloud-computing/2081": mk("Cloud Computing 2081", [
  q("Define cloud computing service. Describe each of PaaS, SaaS and IaaS with suitable examples.", "def", "services"),
  q("What is Map Reduce? Using an example, discuss how Map function, shuffling, and sorting, and Reduce function work in Map Reduce.", "mapred"),
  q("Describe the architecture of Aneka. Discuss how application services, foundation services, and fabric services are organized in Aneka."),
], [
  q("Explain the properties of cloud computing."),
  q("What are the challenges while adapting to the cloud computing environment?"),
  q("When do organizations have to adapt hybrid and community cloud deployment models?", "deploy"),
  q("How and why cloud applications are designed using loosely coupled components?"),
  q("Discuss the various types of virtualizations.", "virt"),
  q("Describe the cloud security threat issues."),
  q("How is security monitoring done in the cloud?"),
  q("What are the various security mechanisms adapted to secure cloud environment?"),
  q("Describe the various scientific applications of cloud computing."),
]),
"cloud-computing/2080": mk("Cloud Computing 2080", [
  q("What is cloud computing? Describe cloud service models?", "def", "services"),
  q("What is thread? Why multi-threading is used ? Describe how thread programming is done in cloud.", "threadtask"),
  q("Discuss different implementation levels of virtualization. What are the benefits of virtualization?", "virt"),
], [
  q("What are the major advantages of cloud computing?", "advantages"),
  q("Explain the role of SOA while developing cloud applications."),
  q("What is load balancing? How is load balancing done?"),
  q("What are the challenges and risk in cloud security?"),
  q("How data and application security is enforced in cloud?"),
  q("Describe Amazon EC2 and its features."),
  q("Discuss the core components of AppEngine."),
  q("Explain the storage services provided by Windows Azure."),
  q("Mention how business and scientific applications can be benefited from cloud computing."),
]),
"cloud-computing/2079": mk("Cloud Computing 2079", [
  q("Define cloud computing. Discuss various cloud deployment models.", "def", "deploy"),
  q("What is parallel efficiency of map-reduce means? Compare between thread, task and map-reduce.", "mapred", "threadtask"),
  q("What is virtualization? Why is virtualization perfect for cloud computing? Discuss different types of virtualization.", "virt"),
], [
  q("What is cloud adoption? What factor lead organization to adopt cloud?"),
  q("Describe the services provided under Platform-as-a-service?"),
  q("What is load balancing? How is load balancing done?"),
  q("Discuss the features provided under Security-as-a-service in the cloud?"),
  q("Describe the guidelines and principles to be followed while designing cloud security architecture?"),
  q("What is bucket in Amazon Web Service (AWS). How bucket is created?"),
  q("How developers can use Google AppEngine for development and hosting services?"),
  q("Explain the various services provided under Azure platform?"),
  q("Describe how cloud computing technology can be applied to support remote ECG monitoring as part of scientific application?"),
]),
"cloud-computing/model": mk("Cloud Computing Model Set", [
  q("Define cloud. Describe the evolution of cloud. Mention the advantages of using cloud computing.", "def", "evolution", "advantages"),
  q("Describe the services provided under cloud computing. What are the benefits of virtualization?", "services", "virt"),
  q("What is Map-Reduce Programming? Describe how enterprise batch processing is done using map-reduce.", "mapred"),
], [
  q("Describe cloud service requirements.", "req"),
  q("Differentiate public cloud from private cloud.", "deploy"),
  q("Discuss the different types of hypervisors.", "hyper"),
  q("How is a thread different from a task? How is thread programming done?", "threadtask"),
  q("Discuss the cloud security issues."),
  q("What is a bucket in Amazon Simple Storage Service (S3)? How is addressing of a bucket done?"),
  q("Describe how cloud computing is used in business and consumer applications."),
  q("Describe the types of services hosted in Aneka container."),
  q("How is virtual machine security enforced ?"),
]),
"cloud-computing/2075": {
  ...o2075,
  sections: o2075.sections.map((s) => ({
    ...s,
    questions: s.questions.map((x, i) => (m2075[i] ? { ...x, answer: ans(...m2075[i]) } : x)),
  })),
},
};

const more = {
  "cloud-computing/2082": { 5: ["soa"], 7: ["secarch"], 8: ["secmech"], 10: ["aneka"] },
  "cloud-computing/2081": { 3: ["aneka"], 7: ["loose"], 9: ["secissues"], 10: ["secmon"], 11: ["secmech"] },
  "cloud-computing/2080": { 5: ["soa"], 6: ["loadbal"], 7: ["secissues"], 8: ["secdataapp"], 9: ["ec2"], 10: ["appengine"] },
  "cloud-computing/2079": { 6: ["loadbal"], 7: ["secaas"], 8: ["secarch"], 9: ["s3"], 10: ["appengine"] },
  "cloud-computing/model": { 8: ["secissues"], 9: ["s3"], 11: ["aneka"], 12: ["secvm"] },
};
for (const [k, m] of Object.entries(more)) {
  let n = 0;
  cloudPapers[k].sections.forEach((s) => s.questions.forEach((x) => { n++; if (m[n]) x.answer = ans(...m[n]); }));
}

const more2 = {
  "cloud-computing/2082": { 11: ["azureshell"], 12: ["appbiz"] },
  "cloud-computing/2081": { 4: ["props"], 5: ["challenges"], 12: ["appsci"] },
  "cloud-computing/2080": { 11: ["azurestore"], 12: ["appbiz", "appsci"] },
  "cloud-computing/2079": { 4: ["adoption"], 5: ["paas"], 11: ["azure"], 12: ["ecg"] },
  "cloud-computing/model": { 10: ["appbiz"] },
};
for (const [k, m] of Object.entries(more2)) {
  let n = 0;
  cloudPapers[k].sections.forEach((s) => s.questions.forEach((x) => { n++; if (m[n]) x.answer = ans(...m[n]); }));
}
