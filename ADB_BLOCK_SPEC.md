# ADB Block Specification

Write each block as an entry in `data/adb-bank.js` (`export const bank = { id: `markdown`, ... }`). Follow SOLUTION_GUIDELINES.md. Blocks are joined in the order shown per question, so a 10-mark question needs the **sum of its blocks to be 400+ words** and a 5-mark question **200+ words**. Aim 220 to 300 words per block (block-only answers must reach 200).

Question key: 82 = 2082, 81 = 2081, 80 = 2080, 79 = 2079, M = Model set, 75 = 2075 (all 10 marks). Q1 to Q3 are 10 marks, Q4 to Q12 are 5 marks (except 75).

| Block id | Status | Must cover | Used by |
|---|---|---|---|
| eer | written | EER model features: subclass, superclass, specialization, generalization, union types, aggregation | 80Q1, MQ1 |
| specgen | written | Specialization (top-down) vs generalization (bottom-up) with examples and comparison table | 80Q1, MQ4 |
| speccons | written | Constraints: predicate/attribute/user-defined, disjoint vs overlap, total vs partial, four combinations | 82Q7, 82Q9, 81Q4 |
| supsub | written | Supertype and subtype with example, attribute inheritance | 82Q8 |
| aggr | written | Aggregation concept, example, relational mapping | 80Q5, 79Q5, MQ1 |
| eer2rel | written | Steps to map ER/EER to relations (7 to 9 steps) with worked example | 82Q11, 79Q1, 75Q3 |
| libeer | written | EER design for a library: hierarchy, disjoint and overlapping, total participation, then relational schema | 79Q1 |
| hashing | written | Hashing, hash function, collisions, static/dynamic hashing, how it speeds access, primary file organization | 81Q5, 80Q4 |
| indexing | written | Why indexing, single-level types, multilevel index with example | 79Q4, MQ12 |
| oodb | written | Object DB concepts: object, OID, encapsulation, inheritance, polymorphism, complex objects, persistence | 81Q1, 80Q2, 79Q2 |
| typecons | written | Type constructors: atom, struct, set, list, array, bag with examples | 81Q1 |
| ordb | written | Object relational model, compare OODB vs ORDB (table), object features in SQL (UDT, ROW, collections, UNDER) | 80Q2, 79Q2 |
| odmg | written | ODMG object model, ODL, object and literal types, interfaces, classes | 81Q6, 80Q6, 79Q6 |
| oql | written | OQL syntax and 3 to 4 examples (select, path expressions, collections) | 79Q6, MQ6 |
| persist | written | Object persistence: naming and reachability, transient vs persistent | 82Q12 |
| odlnot | written | Graphical notations for ODL schema: class box, attributes, relationships, inheritance arrows | 82Q10 |
| oid | written | Object identity and benefits of OODB | MQ5 |
| qproc | written | Why convert SQL to relational algebra, steps of query processing, query processing vs optimization | 82Q1, 80Q7, 79Q7 |
| qopt | written | Why QO is needed, choices of execution plans (access path, join order, join method) with example | 81Q2, 80Q8, 79Q8, MQ3 |
| heur | written | Heuristic optimization: rules (push selection and projection down etc.), query tree example | 82Q1, 81Q2, 80Q8, MQ3 |
| costopt | written | Cost-based optimization: cost components, statistics, plan selection; compare with heuristic | 82Q5, MQ3 |
| qtree | written | Query tree, uses in processing, example tree | 81Q7, MQ7 |
| ddb | written | Distributed DB definition, benefits vs centralized, availability, reliability, scalability | 80Q3, 79Q3, MQ2 |
| transp | written | Transparency types: distribution (location, fragmentation, replication), network, naming, migration, concurrency, failure | 82Q2, 80Q3 |
| ddbarch | written | DDB architectures: client-server, peer-to-peer (component), federated/multidatabase, shared-nothing | 82Q2, 81Q3 |
| frag | written | Fragmentation: why, horizontal, vertical, mixed, rules, horizontal vs vertical table, example | 81Q3, 80Q9, 79Q9, MQ2 |
| replalloc | written | Replication (full, partial, none) and allocation techniques, trade-offs | 82Q4 |
| ddbdesign | written | DDB design techniques: top-down, bottom-up, fragmentation, replication, allocation | MQ8 |
| cap | written | CAP theorem, CA/CP/AP examples, table | 82Q5, 81Q8, 79Q12 |
| nosql | written | Why NoSQL, characteristics, types (key-value, document, column, graph), SQL vs NoSQL | 82Q6, 80Q10, 79Q10 |
| bigdata | written | Big data, 3 Vs (volume, velocity, variety) plus veracity and value, uses, tools | 81Q9, 80Q12 |
| docdb | written | Document NoSQL (MongoDB): JSON documents, collections, example, operations, pros and cons | MQ9 |
| mapred | written | MapReduce short note: map, shuffle, reduce, word count, Hadoop | 81Q12, MQ12 |
| active | written | Active database, ECA rule, triggers, uses, SQL trigger example | 82Q3, 81Q10, 80Q11, 79Q11 |
| spatial | written | Spatial DB: need, difference from regular DB, data types, indexing, types of analysis | 82Q3, 81Q11, 79Q11 |
| temporal | written | Temporal DB: need, valid time, transaction time, bitemporal, date/time/timestamp/interval/period | MQ11, 75Q6 |
| multimedia | written | Multimedia DB: media types, characteristics, content-based retrieval, applications | 81Q12, MQ10, 75Q8 |
| deductive | written | Deductive DB: facts, rules, Datalog, inference, example | 82Q3, 79Q12 |
| ir | written | Information retrieval: indexing, inverted index, TF-IDF, precision and recall, web search | 80Q12 |
| shortnotes75 | written | 2075 Q1 short notes: data replication, UMI, SQL:2003, XPath, SOAP, clustering | 75Q1 |
| mobile | written | Mobile computing and its architecture (old curriculum) | 75Q2 |
| encap | written | Encapsulation and abstract data types | 75Q4 |
| complexobj | written | Structured vs unstructured complex objects | 75Q5 |
| dw | written | Data warehouse concepts, functional architecture | 75Q7 |
| datamining | written | Data mining overview, association rules with worked example (support, confidence) | 75Q9 |
| gisops | written | GIS definition and core data operations (can reuse GIS answers) | 75Q10 |
