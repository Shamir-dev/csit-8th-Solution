const qs = (list) => list.map((text) => ({ text }));
const paper = (title, note, list) => ({
  title, note,
  sections: [{ name: "Questions", rule: "Attempt any six questions.", marks: 10, questions: qs(list) }],
});

export const oldPapers = {
  "advanced-database/2075": paper(
    "Advanced Database 2075 (old curriculum)",
    "Source: ICT BYTE old-question collection. No date is printed on the original, so it is filed as the 2075 set. Question wording is reconstructed from a topic summary, and some topics (UMI, SOAP, mobile computing) are outside the current CSC461 syllabus.",
    [
      "Write short notes on: a) Data replication b) UMI c) SQL:2003 d) XPath e) SOAP f) Clustering",
      "What is mobile computing? Explain the architecture of a mobile computing system.",
      "How do you map an EER diagram into a relational schema? Explain with an example.",
      "What is encapsulation? How does it support the creation of abstract data types?",
      "Differentiate between structured complex objects and unstructured complex objects.",
      "What is a temporal database? Explain the meaning of date, time, timestamp, interval and period.",
      "What is a data warehouse? Explain the functional architecture of a data warehouse.",
      "What is a multimedia database? Explain its characteristics and applications.",
      "Give an overview of data mining. Explain association rule mining with an example.",
      "What is GIS? Explain the core data operations in GIS.",
    ]),
  "cloud-computing/2075": paper(
    "Introduction to Cloud Computing 2075",
    "Source: ICT BYTE old-question collection. Filed as the 2075 set as instructed, although the source note also mentions 2071. Question wording is reconstructed from a topic summary. The Q10 topics were supplied by the student; the second ('architecture of distributed CC') is taken as distributed cloud computing.",
    [
      "Compare grid computing with cloud computing. What are self-service provisioning and multitenancy?",
      "What services are delivered under Infrastructure-as-a-Service (IaaS)?",
      "What is an elastic IP address? Explain how it works in cloud environments.",
      "What planning requirements must be considered when designing a Service-Oriented Architecture (SOA)?",
      "What are Managed Service Providers (MSPs)? Explain how the MSP model evolved into cloud computing.",
      "Explain the role of virtualization and hypervisors as foundational cloud technologies.",
      "Explain the approaches for deploying Network Intrusion Detection Systems (NIDS) in the cloud.",
      "Explain the impact of cloud disasters. How do geographic and organizational redundancy support recovery?",
      "How do security architecture and trust architecture protect cloud service networks?",
      "Write short notes on any two: a) Aneka b) Architecture of distributed cloud computing",
    ]),
};
