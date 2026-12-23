import { bank as cloudBank } from "./cloud-bank";
import { gis2081 } from "./gis-2081";
// Advanced Database shared answer blocks. See ADB_BLOCK_SPEC.md for the full list of block ids still to write.
export const bank = {

heur: `**Heuristic optimization** improves a query by applying general rules that usually reduce the size of intermediate results, without calculating the exact cost of every plan. It works on the query tree: the optimizer rewrites the tree into an equivalent one that should run faster.

The idea is simple. Selections and projections shrink the data, so they should be done as early as possible, and expensive operations such as joins should work on small inputs.

**Main heuristic rules**
1. Break a conjunctive selection (A AND B) into separate selections.
2. **Push selections down** the tree, close to the base relations.
3. Replace a Cartesian product followed by a selection with a **join**.
4. Apply the most restrictive selections and joins first.
5. **Push projections down** to keep only the attributes needed later.
6. Combine operations that can be pipelined.

**Example**
SELECT E.name FROM Employee E, Department D WHERE E.dno = D.dno AND D.dname = 'IT';

- Initial tree: π name (σ E.dno = D.dno AND dname = 'IT' (Employee × Department)).
- Optimized tree: π name (Employee ⋈ dno (σ dname = 'IT' (Department))).
- Department is filtered first, so the join handles far fewer tuples than the full Cartesian product.

**Advantages:** simple, fast to apply and needs no statistics. **Limitation:** it may not find the cheapest plan, because it ignores real costs.

**Conclusion:** heuristic optimization gives a good plan quickly, and cost-based methods then refine it.`,

qopt: `**Query optimization** is the process of choosing the most efficient execution plan for a query from many possible plans. A user writes SQL that says what is wanted, not how to get it, so the system must decide how.

A single query can be executed in many ways, and the difference in time can be enormous. For example, joining three large tables in a poor order can create a huge intermediate result, while a good order keeps it small.

**Why query optimization is necessary**
- Reduces response time and disk access.
- Saves CPU, memory and network cost.
- Lets many users share the system efficiently.
- Spares users from writing efficient access code.

**Choices in query execution plans**
- **Access path:** a full table scan, or an index scan if a suitable index exists.
- **Join order:** (A ⋈ B) ⋈ C or A ⋈ (B ⋈ C), as the order changes the size of intermediate results.
- **Join method:** nested loop, sort-merge or hash join.
- **Selection and projection placement:** early or late.
- **Pipelining or materialization:** pass results on directly, or store them temporarily.

| Choice | Option 1 | Option 2 |
|---|---|---|
| Access | Table scan | Index scan |
| Join | Nested loop | Hash join |
| Order | Small tables first | Large tables first |

**Example:** for a selection on an indexed column returning 10 rows out of a million, an index scan reads a few pages, while a table scan reads all of them.

**Conclusion:** the optimizer compares plans using rules and cost estimates, and picks the cheapest one.`,

frag: `**Fragmentation** is the division of a relation into smaller pieces, called fragments, which can be stored at different sites of a distributed database. The original relation can be rebuilt from its fragments.

It is done because data is usually used locally, so placing each piece near its users reduces network traffic and speeds up queries.

**Why fragmentation is carried out**
- **Locality:** data is stored where it is used most.
- **Performance:** queries touch smaller pieces and run in parallel.
- **Availability:** a failure at one site affects only its fragment.
- **Security:** each site holds only the data it needs.

**Types**
- **Horizontal fragmentation:** divides a relation by rows using a selection condition (σ).
- **Vertical fragmentation:** divides a relation by columns using projection (π), and each fragment keeps the primary key so it can be rejoined.
- **Mixed (hybrid):** applies both.

**Example:** EMPLOYEE(Eid, Name, Dept, Salary)
- Horizontal: EMP_IT = σ Dept = 'IT' (EMPLOYEE) at the IT site and EMP_HR = σ Dept = 'HR' (EMPLOYEE) at the HR site. The union gives back EMPLOYEE.
- Vertical: F1 = π Eid, Name (EMPLOYEE) and F2 = π Eid, Salary (EMPLOYEE). The join on Eid gives back EMPLOYEE.

**Correctness rules:** completeness (no data lost), reconstruction (the relation can be rebuilt) and disjointness (no overlap, except the key in vertical fragments).

| | Horizontal | Vertical |
|---|---|---|
| Divides | Rows | Columns |
| Operator | Selection | Projection |
| Rebuilt by | Union | Join |
| Use | Branch-wise data | Different attribute groups |

**Conclusion:** fragmentation places data close to users and improves performance and availability.`,

cap: `The **CAP theorem**, proposed by Eric Brewer, says that a distributed data store can guarantee only two of the three properties of consistency, availability and partition tolerance at the same time. It is the basic rule behind many NoSQL design choices.

In a real network, partitions (broken links between nodes) cannot be avoided, so a system must choose between consistency and availability when one occurs.

**The three properties**
- **Consistency (C):** every read returns the latest write, so all nodes show the same data.
- **Availability (A):** every request to a working node receives a response.
- **Partition tolerance (P):** the system continues to work when messages between nodes are lost.

**Combinations**
- **CP (consistency + partition tolerance):** refuses some requests during a partition to stay consistent. Examples: HBase, MongoDB (default settings).
- **AP (availability + partition tolerance):** always answers, but data may be stale for a while (eventual consistency). Examples: Cassandra, DynamoDB.
- **CA (consistency + availability):** works only when there are no partitions, so it suits single-node or tightly connected systems such as a traditional relational database.

| Type | Gives up | Example | Suits |
|---|---|---|---|
| CP | Availability | HBase | Banking |
| AP | Strong consistency | Cassandra | Social media feeds |
| CA | Partition tolerance | Single-node RDBMS | Small systems |

**Example:** if the link between two data centres fails, a bank may block transfers to avoid inconsistent balances (CP), while a social network may keep showing older posts (AP).

**Conclusion:** designers choose the combination that fits the application.`,

nosql: `**NoSQL** (Not Only SQL) databases are non-relational systems designed to store and process very large, varied data across many servers. They were created because the relational model struggles with the scale and flexibility needed by web companies such as Google and Amazon.

NoSQL systems trade some of the strict guarantees of relational databases for scalability and speed, so they are chosen for specific workloads.

**Why NoSQL is essential**
- **Scalability:** adds cheap servers (horizontal scaling) instead of one big machine.
- **Big data and variety:** stores unstructured and semi-structured data such as JSON, logs and posts.
- **Flexible schema:** fields can change without redesign.
- **High availability and speed:** replication and fast reads and writes for web applications.
- **Lower cost** on commodity hardware.

**Characteristics**
- Schema-less or flexible schema.
- Distributed with sharding and replication.
- Eventual consistency (BASE: basically available, soft state, eventually consistent).
- Simple query APIs rather than complex joins.
- Built-in fault tolerance.

**Types**
- **Key-value:** Redis, DynamoDB.
- **Document:** MongoDB, CouchDB.
- **Column-family:** Cassandra, HBase.
- **Graph:** Neo4j.

| | RDBMS | NoSQL |
|---|---|---|
| Schema | Fixed | Flexible |
| Scaling | Vertical | Horizontal |
| Consistency | ACID | Often BASE |
| Joins | Strong | Limited |

**Example:** an online shop stores product catalogues as JSON documents in MongoDB, so new product attributes need no table change.

**Conclusion:** NoSQL suits large, fast-changing and distributed data.`,

aggr: `**Aggregation** is an abstraction in the EER model that treats a relationship between entities as a single higher-level entity, so that it can take part in another relationship. It represents a "has-a" or "part-of" structure.

The basic ER model cannot connect a relationship to another entity directly. Aggregation solves this without making the diagram confusing or repeating information.

**Why it is needed:** in a plain ER diagram, a relationship set cannot be linked to another relationship, so the designer would have to create redundant relationships.

**Example**
- Employee WORKS_ON Project is a relationship.
- Some employees working on a project also need a Machine, and a Manager monitors that assignment.
- Aggregation draws a box around "Employee WORKS_ON Project" and treats it as one entity. A new relationship USES links this aggregate to Machine, and MONITORS links it to Manager.

**Features**
- The aggregated relationship acts as an entity.
- Avoids redundancy and keeps the model clear.
- Used for relationships among relationships.

**Mapping to relations:** create a table for WORKS_ON with the keys (Eid, Pid). The USES table then includes the keys (Eid, Pid, Mid), where Mid is the machine id.

| | Aggregation | Ordinary relationship |
|---|---|---|
| Connects | Relationship to entity | Entity to entity |
| Notation | Box around a relationship | Diamond |

**Conclusion:** aggregation lets an EER diagram express relationships among relationships clearly.`,

specgen: `**Specialization** is the top-down process of defining subclasses of an entity type on the basis of some distinguishing characteristic. **Generalization** is the reverse, bottom-up process of combining several entity types that share common features into one higher-level superclass.

Both create a class hierarchy in which subclasses inherit the attributes and relationships of their superclass, and they are central to the EER model.

**Specialization (top-down)**
- Start with EMPLOYEE (Eid, Name, Salary).
- Define subclasses SECRETARY (typing speed), ENGINEER (branch) and TECHNICIAN (grade).
- Each subclass keeps the common attributes and adds its own.

**Generalization (bottom-up)**
- Start with CAR (regno, seats) and TRUCK (regno, load).
- Combine the shared attributes into the superclass VEHICLE (regno, owner).

**Inheritance:** a subclass automatically has all the attributes of its superclass.

| | Specialization | Generalization |
|---|---|---|
| Direction | Top-down | Bottom-up |
| Starts with | One general entity | Several similar entities |
| Aim | Show differences | Show common features |
| Result | Subclasses | Superclass |
| Example | EMPLOYEE → ENGINEER | CAR, TRUCK → VEHICLE |

**Notation:** a triangle (ISA) between superclass and subclasses. A circle with d or o shows disjoint or overlapping.

**Conclusion:** specialization and generalization are two views of the same hierarchy, used to model similarity and difference.`,

speccons: `A specialization or generalization hierarchy is controlled by constraints that decide how entities can belong to subclasses. Two main kinds are used: the **disjointness constraint** and the **completeness constraint**. Subclass membership can also be defined by a predicate.

These rules keep the data consistent, and they decide how the hierarchy is mapped to tables.

**1. Disjointness constraint**
- **Disjoint (d):** an entity can belong to at most one subclass. Example: a STUDENT is either UNDERGRADUATE or GRADUATE.
- **Overlapping (o):** an entity can belong to more than one subclass. Example: a PERSON can be both EMPLOYEE and STUDENT.

**2. Completeness (participation) constraint**
- **Total:** every entity of the superclass must belong to some subclass (double line). Example: every VEHICLE is a CAR or a TRUCK.
- **Partial:** an entity may belong to no subclass (single line). Example: an EMPLOYEE need not be a MANAGER.

**Four combinations:** disjoint-total, disjoint-partial, overlapping-total and overlapping-partial.

**Membership definition**
- **Predicate-defined:** a condition on an attribute decides the subclass.
- **Attribute-defined:** one attribute, such as job type, decides it for all subclasses.
- **User-defined:** the user assigns membership.

| | Disjoint | Overlapping |
|---|---|---|
| Subclass membership | One only | One or more |
| Symbol | d | o |
| Example | Student type | Person roles |
| Mapping | Single table or type column | Boolean flags |

**Conclusion:** these constraints define exactly how entities may belong to subclasses.`,

hashing: `**Hashing** is a file organization technique in which the address of a record is calculated directly from the value of a search key, using a hash function. It avoids searching through the file or an index.

The key is given to a function, for example h(K) = K mod M, which returns the number of a bucket (a disk block or group of blocks). The record is stored in or fetched from that bucket.

**Why hashing is important**
- An equality search (for example Emp_id = 105) needs about one disk access, so it is much faster than scanning.
- Insertion and retrieval time stays almost constant even when the file is large.
- No separate index structure is needed.

**Collisions:** two keys may map to the same bucket. They are handled by open addressing, chaining (overflow buckets) or multiple hashing.

**Types:** static hashing (fixed number of buckets) and dynamic hashing (extendible and linear hashing), where the file grows without full reorganization.

**Limitations:** range queries (salary between 20,000 and 30,000) and sorted access are inefficient.

**Primary file organization** is the way records are physically placed on disk, and it decides how fast records can be found.
- **Heap (unordered):** records are added at the end. Fast insertion, slow search.
- **Sequential (ordered):** sorted by a key, good for range queries.
- **Hashed:** placed by the hash of a key, fast equality search.

**Example:** with M = 10, employee 105 goes to bucket 5 and employee 217 to bucket 7.

**Conclusion:** hashing gives very fast access by key, but it does not suit range queries.`,

odmg: `The **ODMG (Object Data Management Group) standard** defines a common model, language and interface for object-oriented databases so that applications can be moved between products. It has four parts: the object model, the Object Definition Language (ODL), the Object Query Language (OQL) and language bindings for C++, Java and Smalltalk.

**ODMG object model**
- **Objects and literals:** an object has an identity (OID); a literal has a value only and no identity.
- **Object types:** defined by an interface (behaviour only) or a class (state and behaviour).
- **Literal types:** atomic (integer, string), collection (set, bag, list, array, dictionary) and structured (struct, date, time).
- **Properties:** attributes (data), relationships (links between objects, with an inverse) and operations (methods).
- **Extent and key:** the extent is the set of all objects of a class, and a key uniquely identifies an object.
- **Inheritance:** a class can inherit from a supertype.

**Object Definition Language (ODL)** is the language used to describe object schemas in a way independent of any programming language, and it is the equivalent of a schema definition.

    class Employee (extent employees key ssn) {
        attribute string name;
        attribute date dob;
        relationship Department works_for inverse Department::has_emps;
        float salary();
    };

| ODMG part | Purpose |
|---|---|
| Object model | Concepts and types |
| ODL | Schema definition |
| OQL | Query language |
| Bindings | Link to Java, C++ |

**Conclusion:** the ODMG standard gives object databases a portable model, definition language and query language.`,

active: `An **active database** is a database that can react automatically to events, using rules stored in the database, instead of only answering user requests. The rules are written as Event-Condition-Action (ECA) rules, and a **trigger** is the common way to implement them in SQL.

In a passive database, the application must check conditions itself. In an active database, the DBMS monitors changes and runs the action when the rule is satisfied, which keeps the logic in one place.

**ECA rule**
- **Event:** an occurrence such as INSERT, UPDATE or DELETE on a table.
- **Condition:** a test that must be true for the rule to run.
- **Action:** the operation to execute, such as an update, insert or message.

**Trigger types:** BEFORE or AFTER the event, and row-level (FOR EACH ROW) or statement-level.

**Example:** reorder when stock is low

    CREATE TRIGGER low_stock
    AFTER UPDATE OF qty ON Product
    FOR EACH ROW
    WHEN (NEW.qty < 10)
    INSERT INTO Reorder VALUES (NEW.pid, CURRENT_DATE);

**Uses of triggers**
- Enforcing business rules and complex integrity constraints.
- Auditing and logging changes.
- Updating derived or summary data automatically.
- Sending alerts and notifications.
- Replicating data and maintaining security rules.

| | Passive database | Active database |
|---|---|---|
| Behaviour | Responds to requests | Reacts to events |
| Rules | In the application | In the database |

**Limitation:** many triggers make behaviour hard to follow and can slow updates.

**Conclusion:** triggers make a database respond automatically and consistently.`,

spatial: `A **spatial database** is a database that stores and queries data about location and geometry, such as points (a well), lines (a road) and polygons (a ward), along with ordinary attributes. Examples are PostGIS and Oracle Spatial.

Regular databases handle numbers and text, but they have no spatial types, spatial operators or indexes, so questions such as "which schools are within 1 km of the river?" are slow or impossible.

**Why spatial databases are needed**
- Support geometry data types and spatial operators (distance, intersects, contains, buffer).
- Provide spatial indexes (R-tree, quadtree) for fast search by location.
- Allow spatial queries together with ordinary SQL.
- Manage coordinate systems and projections.
- Serve GIS, navigation, planning and mobile applications.

| | Regular database | Spatial database |
|---|---|---|
| Data | Numbers, text | Plus geometry |
| Index | B-tree, hash | R-tree, quadtree |
| Queries | Value-based | Location-based |
| Example | Customer table | Road network |

**Common types of spatial analysis**
- **Range query:** objects inside a given area.
- **Nearest neighbour:** the closest hospital to a point.
- **Spatial join:** match features by location, such as schools with wards.
- **Overlay:** combine layers to find common areas.
- **Buffer and proximity analysis.**
- **Network analysis:** shortest route.
- **Topological queries:** touches, contains, overlaps.

**Example:** SELECT name FROM school WHERE ST_DWithin(geom, river_geom, 1000);

**Conclusion:** spatial databases make location a first-class part of data management.`,

qproc: `**Query processing** is the set of activities that the DBMS performs to turn a high-level query, such as SQL, into a low-level plan, execute it and return the result. The aim is to get the answer correctly and efficiently.

SQL is declarative and describes what is wanted. The system must decide how to obtain it, and to do this it first translates the SQL into relational algebra.

**Why SQL is converted to relational algebra**
- Relational algebra gives definite operations (select, project, join) that can be executed.
- It has equivalence rules, so a query can be rewritten into cheaper forms.
- It can be drawn as a query tree for the optimizer.

**Steps in query processing**
1. **Parsing and translation:** check syntax, names and permissions, then convert to a relational algebra expression.
2. **Optimization:** generate equivalent plans and choose the cheapest, using statistics from the catalog.
3. **Code generation:** produce the execution plan.
4. **Execution (evaluation):** the query engine runs the plan and returns the result.

**Example:** SELECT name FROM Emp WHERE salary > 50000 becomes π name (σ salary > 50000 (Emp)).

**Query processing vs query optimization**
| | Query processing | Query optimization |
|---|---|---|
| Scope | The whole process | One step of it |
| Aim | Produce the result | Find the cheapest plan |
| Includes | Parsing, optimizing, executing | Plan comparison |

**Conclusion:** query processing is the complete pipeline, and optimization is its key step.`,

qtree: `A **query tree** is a tree data structure that represents a relational algebra expression. The leaf nodes are the base relations, the internal nodes are relational algebra operations (selection, projection, join), and the root gives the final result.

The tree is executed from the leaves upward: an internal node runs when its inputs are ready, and its output becomes the input of its parent.

**Example:** SELECT E.name FROM Employee E, Department D WHERE E.dno = D.dno AND D.dname = 'IT';
- Leaves: Employee and Department.
- Middle: σ dname = 'IT' on Department, then a join on dno.
- Root: π name.

**Why a query tree is needed in query processing**
- **Representation:** it shows the order of operations clearly.
- **Optimization:** the optimizer transforms the tree into an equivalent one that is cheaper, for example by pushing selections down.
- **Plan selection:** alternative trees can be compared using cost estimates.
- **Execution:** the tree directs the evaluation order and pipelining.
- **Understanding and debugging:** it gives a visual picture of the query.

| Tree part | Meaning |
|---|---|
| Leaf | Relation |
| Internal node | Algebra operation |
| Root | Final result |

**Query tree and query graph:** a query graph shows relations and conditions without an order, while a query tree fixes the order of operations.

**Conclusion:** the query tree is the working structure on which optimization and execution are based.`,

ddb: `A **distributed database (DDB)** is a collection of logically related databases spread over a computer network at different sites, and managed by a distributed database management system (DDBMS) that makes them appear as one database to the user. A **centralized database** keeps all data at one site.

Distributed databases grew with organisations that work in many places, such as banks with branches, where keeping all data in one location is slow and risky. Each site stores the data it uses most, and the network links the sites.

**Example:** a bank keeps each branch's customer data at the branch, and head office can still query all of it together.

**Benefits over a centralized database**
- **Local access:** data is near its users, so response is faster.
- **Reliability and availability:** a failure at one site does not stop the others.
- **Scalability:** new sites can be added without redesign.
- **Autonomy:** each site manages its own data.
- **Parallel processing:** queries run on several sites at once.
- **Lower communication cost** for local queries.
- **Better match to the organisation** and its structure.

**Availability, reliability and scalability**
- **Availability:** the probability that the system is up. With replicated data, other sites keep serving requests when one site fails.
- **Reliability:** the probability that the system works correctly over time. Distributed recovery and replication protect data against loss.
- **Scalability:** the ability to grow by adding sites, storage and users without stopping the system.

| | Centralized | Distributed |
|---|---|---|
| Data location | One site | Many sites |
| Failure effect | Whole system | One part |
| Growth | Upgrade one machine | Add sites |
| Response | Slower for remote users | Fast locally |
| Complexity | Low | High |

**Applications:** banking, airline reservation, retail chains, universities and telecom. Data is split by region, so each branch serves its local customers quickly, and head office combines the results for reports.

**Replication:** copies of important data at several sites improve availability and read speed, but updates must be kept synchronised. A failed site's work is taken over by a site holding a copy.

**Design issues:** deciding how to fragment, replicate and allocate data, and how to run distributed queries and transactions correctly.

**Disadvantages:** complex design and query processing, higher software cost, security of network, and harder concurrency control.

**Types:** homogeneous (same DBMS at all sites) and heterogeneous (different DBMSs).

**Conclusion:** a distributed database matches data to where it is used and gives better availability and growth, at the price of added complexity.`,

transp: `**Transparency** in a distributed database means hiding the details of the distribution from the user, so that the system looks like a single, centralized database. The user writes queries without knowing where data is, how it is split or how many copies exist.

Without transparency, users would have to know the site and fragment of every table, which would make applications complex and difficult to change.

**Types of transparency**
- **Location transparency:** the user does not need to know at which site the data is stored.
- **Fragmentation transparency:** the user does not know that a relation is divided into fragments.
- **Replication transparency:** the user does not know that copies of the data exist.
- **Naming transparency:** every object has a unique name that works from any site.
- **Network transparency:** hides the network, communication links and their failures.
- **Migration transparency:** data can move between sites without affecting applications.
- **Concurrency transparency:** many users can work on the data at once without seeing each other's effects.
- **Failure transparency:** the system continues to work and recovers when a site or link fails.
- **Performance transparency:** the system chooses the best way to run a query.

| Group | Types |
|---|---|
| Distribution transparency | Location, fragmentation, replication |
| Network transparency | Naming, migration |
| Management transparency | Concurrency, failure, performance |

**Example:** a user queries SELECT * FROM Customer, and the DDBMS collects rows from the Kathmandu and Pokhara fragments without the user naming either site.

**Conclusion:** transparency makes a distributed database simple to use and flexible to change.`,

ddbarch: `The **architecture of a distributed database** describes how its sites, data and software are arranged and how users reach the data. Several architectures are used, depending on whether the sites are alike and how closely they work together.

**1. Client-server architecture**
- Clients run user applications, and servers store the data and run queries.
- Two-tier: the client talks directly to the database server. Three-tier: a client, an application server and a database server.
- Simple to manage, but the server can become a bottleneck.

**2. Peer-to-peer architecture**
- Every site has a full DBMS and can act as both client and server.
- A global conceptual schema, local conceptual schemas and local internal schemas form the layers.
- More flexible and scalable, but harder to control.

**3. Federated (multidatabase) architecture**
- Independent, often heterogeneous databases cooperate, and each keeps its autonomy.
- A middleware layer integrates them using a federated schema.
- Suits mergers and systems built from existing databases.

**4. Parallel database architecture**
- Shared-memory, shared-disk or shared-nothing, with many processors for speed.
- Shared-nothing scales best.

| Architecture | Sites | Control | Example |
|---|---|---|---|
| Client-server | Different roles | Central | Web application |
| Peer-to-peer | Equal | Distributed | Branch banking |
| Federated | Autonomous | Loose | Merged companies |

**Homogeneous and heterogeneous:** sites with the same DBMS are homogeneous, and sites with different DBMSs are heterogeneous.

**Conclusion:** the best architecture depends on autonomy, performance and cost needs.`,

eer2rel: `Mapping converts a conceptual EER diagram into relational tables that a DBMS can implement. It follows a step-by-step algorithm, with each construct of the diagram mapped to relations.

Entities become tables, relationships become keys or tables, and the EER-specific features, such as specialization, need extra rules.

**Steps**
1. **Regular entity type:** a relation with all simple attributes and the primary key.
2. **Weak entity type:** a relation with its own attributes plus the owner's primary key as foreign key; the key is the combination.
3. **Binary 1:1 relationship:** put the primary key of one side as a foreign key in the other (or merge them).
4. **Binary 1:N relationship:** put the key of the 1-side as a foreign key in the N-side.
5. **Binary M:N relationship:** a new relation with both keys as a composite key, plus relationship attributes.
6. **Multivalued attribute:** a new relation with the attribute and the owner's key.
7. **N-ary relationship:** a new relation with the keys of all participants.
8. **Specialization or generalization:** four options:
   - 8A: a relation for the superclass and one for each subclass (with the superclass key).
   - 8B: relations for subclasses only (for total, disjoint cases).
   - 8C: one relation with a type attribute (disjoint).
   - 8D: one relation with Boolean flags (overlapping).
9. **Union type (category):** a relation for the category with a surrogate key.

**Example (option 8A)**
- EMPLOYEE(Eid, Name, Salary)
- ENGINEER(Eid, Branch) with Eid a foreign key to EMPLOYEE
- SECRETARY(Eid, TypingSpeed) with Eid a foreign key to EMPLOYEE

**Worked example:** a company has DEPARTMENT, EMPLOYEE and PROJECT.
- DEPARTMENT(Dno, Dname) and EMPLOYEE(Eid, Name, Dno) from the 1:N relationship WORKS_FOR, where Dno is the foreign key in EMPLOYEE.
- WORKS_ON(Eid, Pid, Hours) from the M:N relationship, with a composite key.
- EMP_LOCATION(Eid, Location) from a multivalued attribute.

**Points to remember**
- Every relation needs a primary key, and foreign keys keep the links.
- The choice among options 8A to 8D depends on whether the subclasses are disjoint or overlapping, and total or partial.

**Conclusion:** applying these steps gives a correct relational schema from an EER model.`,

multimedia: `A **multimedia database** stores, manages and retrieves many kinds of media together with ordinary data: text, images, audio, video and graphics. Users can search it by content as well as by description.

Normal databases handle small numbers and text. Media files are large, are time-based and need special storage, indexing and delivery, so a multimedia database adds those abilities.

**Characteristics**
- **Large data size:** stored as BLOBs or in file systems, with compression.
- **Variety of media types** and formats.
- **Content-based retrieval:** search by features such as colour, shape or sound, not just keywords.
- **Special indexing and similarity search.**
- **Time-based media:** audio and video need streaming and synchronization.
- **Metadata management:** descriptions of the media.
- **Quality of service:** smooth delivery with limited delay.

**Applications**
- Digital libraries and museums.
- Video on demand and streaming (Netflix, YouTube).
- Medical imaging such as X-ray and MRI archives.
- E-learning with video lectures.
- News and broadcast archives.
- Security and surveillance, and GIS imagery.

| | Conventional DB | Multimedia DB |
|---|---|---|
| Data | Text, numbers | Images, audio, video |
| Search | Exact match | Content-based, similarity |
| Size | Small records | Very large objects |

**Example:** a doctor searches an X-ray archive for images that look similar to a given scan.

**Types of multimedia data**
- **Static media:** text, images and graphics.
- **Dynamic (continuous) media:** audio, video and animation, which depend on time.

**Content-based retrieval process**
1. Extract features from each item (colour histogram, texture, shape, audio pitch).
2. Store the features as an index.
3. Convert the user's query (an example image or sketch) into features.
4. Find the items with the most similar features and rank them.

**Challenges:** huge storage and bandwidth needs, a gap between low-level features and human meaning, copyright, and quality of service.

**Storage and architecture:** media files are kept as BLOBs inside the database or as external files with pointers. A media server streams them, an index server holds the feature indexes, and a query processor combines ordinary and content queries.

**Standards:** JPEG for images, MPEG and MP3 for video and audio compression, and MPEG-7 for describing media content.

**Example workflow:** a user uploads a photo of a monument, and the system returns similar photos from the archive, ranked by feature similarity, with their descriptions.

**Conclusion:** multimedia databases manage rich media in large systems, with searching by content as their main feature.`,

temporal: `A **temporal database** stores data together with its time aspect, so that it can show not only the current state but also the past (and sometimes future) states of the data. A normal database keeps only the present value and overwrites the old one.

Many applications need history: an employee's salary over the years, a patient's treatments, or the price of a product on a past date. A temporal database answers "what was true on a given date?"

**Why it is needed:** to keep history, support audits, answer "as of" queries, and correct past mistakes without losing the original record.

**Time dimensions**
- **Valid time:** the period when a fact is true in the real world.
- **Transaction time:** the period when the fact is stored in the database, set automatically by the system.
- **Bitemporal:** supports both valid and transaction time.
- **User-defined time:** any other time attribute chosen by the user.

**Time concepts in SQL**
- **DATE:** year, month and day. **TIME:** hour, minute and second.
- **TIMESTAMP:** date and time together.
- **INTERVAL:** a length of time, such as 3 days.
- **PERIOD:** a span between two time points, with a start and an end.

**Example**
| Emp | Salary | Valid from | Valid to |
|---|---|---|---|
| Ram | 30,000 | 2078-01-01 | 2080-12-30 |
| Ram | 40,000 | 2081-01-01 | now |

A query for the salary on 2079-06-01 returns 30,000.

**Types of temporal database**
- **Valid-time database:** stores only valid time, so history can be corrected.
- **Transaction-time database:** stores only transaction time, so past database states can be recovered.
- **Bitemporal database:** stores both.

**Typical temporal queries:** as-of (the value on one date), between (changes over a period) and overlaps (facts true at the same time).

**SQL support:** SQL:2011 added period definitions and system-versioned tables, so a query such as SELECT * FROM Emp FOR SYSTEM_TIME AS OF TIMESTAMP '2079-06-01' returns the old state.

**Advantages:** full history, audit trail and error correction. **Limitations:** larger storage, more complex queries and design.

**Applications:** hospital records, banking histories, insurance policies, legal records and accounting systems that need audits.

**Implementation approaches:** add start and end columns that the application maintains (application time), or use system-versioned tables that the DBMS maintains by itself.

**Difference from a normal database:** an update in a normal database overwrites the old value, while a temporal database closes the old row and adds a new one, so nothing is lost.

**Conclusion:** temporal databases keep history and make time-based questions easy.`,

costopt: `**Cost-based query optimization** chooses the execution plan with the lowest estimated cost. The optimizer generates several plans, estimates the cost of each using statistics stored in the system catalog, and executes the cheapest.

Heuristic rules cannot know the real size of tables or the benefit of an index, so cost estimates are used to decide between plans that the rules cannot separate.

**Cost components**
- **Disk access (I/O):** usually the biggest cost, measured in blocks read and written.
- **CPU time** for processing tuples.
- **Memory** for sorting and hashing.
- **Communication cost** in distributed systems.

**Statistics used:** number of tuples and blocks of each table, number of distinct values, index height and selectivity of conditions.

**Process**
1. Generate alternative plans (access paths, join orders, join methods).
2. Estimate the cost of each plan.
3. Choose the plan with the least estimated cost.

**Example:** Emp occupies 1,000 blocks. A selection on an indexed key costs about 4 block reads (index height plus one), while a linear scan costs 1,000. The optimizer chooses the index.

| | Heuristic | Cost-based |
|---|---|---|
| Basis | Rules | Estimated cost |
| Statistics | Not needed | Needed |
| Plan quality | Good | Best (if statistics are accurate) |
| Optimization time | Short | Longer |

**Conclusion:** cost-based optimization gives better plans, at the price of more optimization effort, and real systems combine it with heuristics.`,

deductive: `A **deductive database** stores facts and rules, and can deduce new facts from them using logical inference. It combines a database with a logic programming language, usually Datalog.

In an ordinary database only stored facts can be retrieved. In a deductive database, rules define relations that are not stored, and the system derives them when a query is asked, which gives a compact and powerful way to describe knowledge.

**Components**
- **Facts:** stored tuples such as parent(ram, shyam).
- **Rules:** if-then statements that define new relations.
- **Inference engine:** applies the rules to the facts, by forward chaining (from facts) or backward chaining (from the query).
- **Recursion:** a rule may refer to itself, which relational SQL handles with difficulty.

**Example (Datalog)**

    parent(ram, shyam).
    parent(shyam, hari).
    ancestor(X, Y) :- parent(X, Y).
    ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).

The query ancestor(ram, hari)? returns true although this fact was never stored.

| | Relational database | Deductive database |
|---|---|---|
| Stores | Facts (tables) | Facts and rules |
| Derived data | Views, queries | Inferred by rules |
| Recursion | Limited | Natural |
| Language | SQL | Datalog, Prolog-like |

**Applications:** expert systems, bill-of-materials, networks and genealogy.

**Conclusion:** deductive databases add reasoning to data storage.`,

indexing: `An **index** is an auxiliary file that stores search key values together with pointers to the records that hold them, so that records can be found without reading the whole file. It works like the index at the back of a book.

Without an index, a search must scan every block of the table, which is slow for large tables. An index is much smaller than the data file, so searching it takes far fewer disk accesses.

**Why indexing is important**
- Faster retrieval by the indexed attribute.
- Faster range queries and sorted access.
- Faster joins and lookups of unique values.
- Lower disk I/O and better response time.
- The cost is extra space and slower inserts and updates, since the index must be maintained.

**Types of single-level index:** primary (on the ordering key), clustering (on a non-key ordering field) and secondary (on any other field); they can be dense (an entry for each record) or sparse (an entry for each block).

**Multilevel index**
- A multilevel index builds an index on the index. The first level is the ordinary index, the second level indexes the first, and so on until the top level fits in one block.
- It reduces the search to a few block reads, and it is the basis of B-trees and B+-trees.

**Example:** 100,000 records and 100 index entries per block. First level = 1,000 blocks, second level = 10 blocks, third level = 1 block. A search reads 3 index blocks plus 1 data block = **4** accesses, compared with about 17 for binary search on the first level.

**Conclusion:** indexing, especially multilevel indexing, makes searching in big databases fast.`,

bigdata: `**Big data** means data sets so large, fast-growing and varied that they cannot be stored and processed with traditional database tools. It comes from social media, sensors, mobile phones, logs and online transactions.

Big data is not only about size. It also needs new technology, such as Hadoop, Spark and NoSQL databases, which spread storage and processing across many machines.

**The 3 Vs**
- **Volume:** the amount of data is huge, in terabytes to petabytes. Example: the photos uploaded to a social network every day.
- **Velocity:** data arrives and must be processed very quickly. Example: live sensor readings or stock prices.
- **Variety:** data comes in many forms: structured (tables), semi-structured (JSON, XML) and unstructured (text, images, video).

**Two more Vs often added**
- **Veracity:** the accuracy and trustworthiness of the data.
- **Value:** the useful information that can be obtained from it.

| V | Meaning | Example |
|---|---|---|
| Volume | Size | Petabytes of logs |
| Velocity | Speed | Streaming data |
| Variety | Forms | Text, video, tables |

**Uses:** recommendation systems, fraud detection, health analytics, traffic prediction and targeted marketing.

**Challenges:** storage, processing time, privacy, data quality and skilled people.

**Technologies:** Hadoop (HDFS and MapReduce), Spark, NoSQL databases and data lakes.

**Conclusion:** big data is described by volume, velocity and variety, and it needs distributed tools to produce value.`,

ir: `**Information retrieval (IR)** is the process of finding the documents or information that are relevant to a user's need from a large collection of mostly unstructured data, such as web pages, articles and emails. Web search engines are the best-known example.

A database answers exact queries over structured data. IR deals with text, where the question is vague and the answer is a ranked list of documents that are probably relevant.

**Steps in an IR system**
1. **Collection and crawling:** gathering the documents.
2. **Text processing and indexing:** removing stop words, stemming, and building an **inverted index** that maps each term to the documents that contain it.
3. **Query processing:** the query is analysed and matched against the index.
4. **Ranking:** documents are scored, for example by TF-IDF (term frequency × inverse document frequency) or PageRank.
5. **Presentation and feedback:** results are shown and refined.

**Evaluation measures**
- **Precision** = relevant documents retrieved / all documents retrieved.
- **Recall** = relevant documents retrieved / all relevant documents.

**Example:** a search finds 20 documents, of which 15 are relevant, while 30 relevant documents exist. Precision = 15 / 20 = 75%, and recall = 15 / 30 = 50%.

| | DBMS | IR system |
|---|---|---|
| Data | Structured | Unstructured text |
| Query | Exact (SQL) | Keywords, approximate |
| Result | Exact matches | Ranked relevant documents |

**Conclusion:** IR provides ranked access to large text collections.`,

oid: `**Object identity (OID)** is a unique, system-generated identifier that is given to every object when it is created. It stays the same for the whole life of the object, even if the values of its attributes change, and it is independent of the object's location.

In the relational model a row is identified by the value of its primary key, which can change. In an object database, identity is separate from value, so two objects with the same values are still two different objects.

**Features of OID**
- Unique, immutable and independent of values and of physical address.
- Used to reference objects, for example in relationships.
- Allows sharing of objects and complex structures.

**Benefits of an object-oriented database**
- **Complex data:** stores multimedia, CAD and nested objects naturally.
- **Reuse:** inheritance and classes reduce duplicate code.
- **Encapsulation:** data and methods are kept together, which improves integrity.
- **No impedance mismatch:** the database and the programming language use the same object model.
- **Faster navigation:** objects are reached directly by OID, without joins.
- **Extensibility:** new types can be added easily.
- **Versioning** support for design applications.

| | Primary key | Object identity |
|---|---|---|
| Based on | Attribute value | System-generated |
| Can change? | Yes | No |
| Use | Row identification | Object reference |

**Example:** two employee objects with the same name and salary have different OIDs.

**Conclusion:** object identity and the object model make the object database suited to complex data.`,

oql: `The **Object Query Language (OQL)** is the query language of the ODMG standard for object databases. Its syntax is similar to SQL, but it works on objects, classes and collections instead of tables, and it can call methods and follow relationships.

OQL queries return objects, literals or collections, and they use the extents defined in the ODL schema.

**Basic form:** select ... from ... where ...

**Examples** (using an Employee class with extent employees)

    select e.name from e in employees where e.salary > 50000;

Returns the names of employees who earn more than 50,000.

    select e.name, e.works_for.dname from e in employees;

A **path expression** (e.works_for.dname) follows the relationship to the department.

    select struct(name: e.name, dept: e.works_for.dname) from e in employees order by e.name;

Builds a structure for each result and sorts them.

    avg(select e.salary from e in employees where e.works_for.dname = "IT");

An aggregate function on a collection.

    exists e in employees: e.salary > 100000

A test that is true if at least one employee satisfies the condition.

**Features:** path expressions instead of joins, method calls, nested queries and collection operations (union, intersect, except).

| | SQL | OQL |
|---|---|---|
| Works on | Tables | Objects and collections |
| Joins | Explicit | Path expressions |
| Methods | Not used | Can be called |

**Conclusion:** OQL lets users query objects in a familiar SQL-like way.`,

persist: `**Object persistence** means that an object continues to exist after the program that created it has ended, because it is stored in the database. A **transient** object exists only while the program runs, while a **persistent** object is stored permanently.

An object database must decide which objects are stored, and the ODMG model gives two ways to specify this: naming and reachability.

**1. Persistence by naming**
- An object is given a unique name by the programmer and the database keeps it as a **persistent root** or entry point.
- The name is used later to find the object.
- Example: the extent employees, or a named object such as company_head.
- It is practical for a few important objects, since naming every object would be tedious.

**2. Persistence by reachability**
- Any object that can be reached by following references from a persistent object becomes persistent automatically.
- The database examines the reference graph starting at the named roots.
- Example: if a Department is named and refers to its Employee objects, those employees become persistent as well.
- Objects that can no longer be reached from any root are removed by garbage collection.

| | Naming | Reachability |
|---|---|---|
| Specified by | Programmer | Reference links |
| Applies to | Chosen root objects | All reachable objects |
| Effort | Manual | Automatic |

**Together:** naming gives entry points, and reachability makes everything connected to them persistent.

**Conclusion:** the two methods let an object database keep a whole structure of objects with few explicit commands.`,

supsub: `A **supertype** (superclass) is a general entity or object type, and a **subtype** (subclass) is a more specific type that is a subset of it. Every instance of the subtype is also an instance of the supertype, which is called an "is-a" relationship.

The subtype inherits all the attributes and relationships of its supertype, and it may have its own additional ones. This avoids repeating common attributes and models real hierarchies.

**Example**
- Supertype PERSON(Pid, Name, Address).
- Subtype EMPLOYEE adds Salary and Post, and subtype STUDENT adds Faculty and GPA.
- EMPLOYEE and STUDENT inherit Pid, Name and Address from PERSON.

**Important points**
- Subtypes are shown with an ISA triangle under the supertype.
- Specialization creates subtypes, and generalization creates a supertype.
- Constraints on the hierarchy: disjoint or overlapping, and total or partial.
- A subtype may take part in relationships of its own.

**In SQL (object-relational)**

    CREATE TYPE Person_t AS (name VARCHAR(30), address VARCHAR(50)) NOT FINAL;
    CREATE TYPE Employee_t UNDER Person_t AS (salary DECIMAL(9,2));

| | Supertype | Subtype |
|---|---|---|
| Generality | General | Specific |
| Attributes | Common | Common (inherited) + own |
| Example | PERSON | EMPLOYEE |

**Substitutability:** an instance of a subtype can be used wherever the supertype is expected.

**Conclusion:** supertypes and subtypes organise data into a hierarchy with inheritance.`,

replalloc: `In a distributed database, a relation or fragment can be stored at one site or at several. **Replication** decides how many copies exist, and **allocation** decides which sites keep them. Both aim to place data where it is used.

The right choice depends on how often the data is read, how often it is updated, and how reliable the network is.

**Replication**
- **Full replication:** every site holds a complete copy. Reads are fast and availability is highest, but updates are costly and storage is large.
- **Partial replication:** some fragments are copied to some sites. This balances cost and availability.
- **No replication (partitioned):** each fragment has one copy. Updates are simple, but a site failure makes data unavailable.

**Allocation**
- **Centralized:** all data at one site.
- **Partitioned:** fragments are placed at different sites with no copies.
- **Replicated:** fragments are placed with copies at chosen sites.

**Factors for allocation:** the query and update frequency at each site, locality of use, storage cost, communication cost and the availability needed.

**Updating copies:** synchronous replication updates all copies in the same transaction, and asynchronous replication updates the others later, or via a primary copy.

| | Full | Partial | None |
|---|---|---|---|
| Availability | Highest | Medium | Lowest |
| Read speed | Fastest | Good | Depends on site |
| Update cost | Highest | Medium | Lowest |

**Example:** the product catalogue, read often and rarely updated, is replicated at every branch, while branch sales records stay at their own branch.

**Conclusion:** careful replication and allocation improve performance and availability.`,

odlnot: `An **ODL schema** can be drawn as a diagram that is similar to a UML class diagram. The diagram shows the classes, their properties and the relationships among them in a way that is independent of any programming language.

Graphical notation makes a schema easy to read and discuss before it is written in ODL code, in the same way that an ER diagram helps in relational design.

**Notations used**
- **Class:** a rectangle with three compartments for the class name, the attributes and the operations (methods).
- **Attribute:** listed with its type, for example name: string, or salary: float.
- **Relationship:** a line between two classes, named at each end. Both directions are shown, because ODL relationships have an inverse (works_for and has_emps).
- **Cardinality:** 1 or * (many) near each end shows one-to-one, one-to-many or many-to-many.
- **Inheritance (ISA):** a solid line with a hollow triangle pointing to the superclass.
- **Interface:** a rectangle marked as an interface, with a dashed inheritance line.
- **Aggregation or composition:** a line with a diamond at the whole.
- **Collection types:** shown by set, list or bag in the attribute type.

| Symbol | Meaning |
|---|---|
| Three-part rectangle | Class |
| Line with names | Relationship and its inverse |
| Hollow triangle | Inheritance |
| Diamond | Aggregation |
| 1, * | Cardinality |

**Example:** Employee (name, salary, raise_salary()) is joined to Department (dname) by works_for (many to 1), with has_emps as the inverse. Manager is drawn below Employee with an inheritance triangle.

**Conclusion:** the notation gives a clear picture of an object schema.`,

oodb: `An **object-oriented database (OODB)** stores data as objects, in the way that object-oriented programming languages do, so an object holds both its data and the operations on it. It is designed for complex applications such as CAD, multimedia and engineering.

Relational databases store flat tables, and complex data has to be split over many tables. An OODB stores the complex object directly and keeps its structure.

**Main concepts**
- **Object:** an entity with state (attribute values) and behaviour (methods).
- **Object identity (OID):** a unique and permanent identifier given by the system.
- **Class:** a template that defines the attributes and methods of its objects.
- **Encapsulation:** data is hidden and accessed only through methods.
- **Inheritance:** a subclass reuses the attributes and methods of its superclass.
- **Polymorphism and overloading:** the same operation name works differently for different classes.
- **Complex objects:** objects built from other objects, using type constructors such as set, list and struct.
- **Persistence:** objects survive after the program ends.
- **Versioning and long transactions** for design work.

**Example:** a Car object holds its model and price, contains Engine and Wheel objects, and has methods such as start() and price_with_tax().

| | Relational | Object-oriented |
|---|---|---|
| Data | Rows and columns | Objects |
| Identity | Primary key value | OID |
| Behaviour | Outside database | Methods inside |
| Complex data | Many tables | Direct |

**Advantages:** natural modelling, reuse and no impedance mismatch. **Limitations:** weaker standards and fewer tools.

**Conclusion:** an OODB combines database storage with object-oriented concepts.`,

typecons: `A **type constructor** is a rule for building a complex type from simpler types. It lets an object database describe the structure of complex objects, such as an employee that contains an address and a list of projects.

The simplest types are atoms, such as integer, float, string and boolean. Type constructors combine them into larger structures, and they can be nested to any depth.

**Main type constructors**
- **Atom:** a basic value type.
- **Struct (tuple, record):** a fixed group of named components of different types.
- **Set:** an unordered collection of distinct elements.
- **Bag (multiset):** an unordered collection that may contain duplicates.
- **List:** an ordered collection, in which duplicates are allowed.
- **Array:** an ordered collection of a fixed or variable size, accessed by position.
- **Dictionary:** a set of key and value pairs.

**Example**

    define type Employee:
        tuple ( name: string,
                dob: date,
                address: tuple ( street: string, city: string ),
                projects: set ( tuple ( pname: string, hours: float ) ) );

The type Employee is a tuple, and its address is a nested tuple. The projects attribute is a set of tuples.

| Constructor | Order | Duplicates |
|---|---|---|
| Set | No | No |
| Bag | No | Yes |
| List | Yes | Yes |
| Array | Yes (by index) | Yes |

**Importance:** type constructors allow complex objects to be stored without breaking them into many tables, and objects can be built from other objects.

**Conclusion:** type constructors are the building blocks of structured and collection types.`,

ordb: `An **object-relational database (ORDB)** is a relational database that has been extended with object features, such as user-defined types, inheritance and methods. SQL:1999 and SQL:2003 added these features to the standard, and products such as Oracle and PostgreSQL support them.

The object-relational model keeps tables and SQL, so existing applications keep working, but allows richer data than flat tables can hold.

**Object features included in SQL**
- **User-defined types (UDT):** new types created with CREATE TYPE, with their own attributes and methods.
- **Row types and nested tables:** a column can hold a structured value or a table.
- **Collection types:** ARRAY and MULTISET columns.
- **Inheritance:** a type is derived from another using UNDER, and tables can be derived too.
- **Methods and functions** attached to types.
- **Reference types (REF):** a pointer to a row, like an object identifier.
- **Large objects:** BLOB and CLOB for media and documents.

**Example**

    CREATE TYPE Address_t AS (street VARCHAR(30), city VARCHAR(20));
    CREATE TABLE Person (name VARCHAR(30), addr Address_t, phones VARCHAR(15) ARRAY[3]);

**OODB compared with ORDB**
| | Object-oriented DB | Object-relational DB |
|---|---|---|
| Basis | Object model | Relational model with objects |
| Query language | OQL | SQL extended |
| Data | Objects with OID | Rows, with some objects |
| Schema | Classes | Tables and types |
| Standard | ODMG | SQL:1999 and later |
| Migration | Hard from relational | Easier |
| Best for | Complex applications | Business data with some complex data |

**Conclusion:** an ORDB offers a bridge between relational and object technology.`,

eer: `The **Enhanced Entity-Relationship (EER) model** extends the basic ER model with extra concepts so that it can describe complex data more accurately. It adds object-oriented ideas such as subclasses, superclasses and inheritance.

The basic ER model could not express groups of similar entities with differences between them. EER was developed for applications such as CAD, GIS and large enterprise systems.

**Features of the EER model**
- **Subclass and superclass:** a subclass is a subset of a superclass, and it inherits all its attributes and relationships.
- **Specialization:** defining subclasses from a general class (top-down).
- **Generalization:** combining similar classes into a superclass (bottom-up).
- **Attribute and relationship inheritance:** subclasses reuse what is defined above.
- **Constraints on hierarchies:** disjoint or overlapping, and total or partial.
- **Union type (category):** a subclass that has more than one superclass, such as OWNER being a PERSON, a COMPANY or a BANK.
- **Aggregation:** treating a relationship as an entity for another relationship.

| | ER model | EER model |
|---|---|---|
| Subclasses | No | Yes |
| Inheritance | No | Yes |
| Categories, aggregation | No | Yes |
| Suited to | Simple data | Complex data |

**Example:** EMPLOYEE is specialized into ENGINEER and SECRETARY. The specialization is disjoint, and every employee must belong to one of them.

**Notation:** a triangle (ISA) joins superclass and subclasses, and a circle holds d or o. A double line shows total participation.

**Conclusion:** the EER model gives a richer and more natural way to design a database.`,

libeer: `**Assumptions:** a library lends items to members. Members are students or teachers. Items can exist in printed or digital form.

**EER design**
- **MEMBER (Mid, Name, Phone)** is the superclass.
  - **STUDENT (Faculty, Semester)** and **TEACHER (Dept)** are its subclasses.
  - The specialization is **disjoint** (d) and **total**: every member is exactly one of them (double line).
- **ITEM (Iid, Title, Publisher)** is the superclass.
  - **PRINTED (Pages, Shelf)** and **DIGITAL (FileSize, Format)** are its subclasses.
  - The specialization is **overlapping** (o) and **partial**: an item may be both print and e-copy, or neither type is recorded.
- **BORROWS (IssueDate, DueDate, ReturnDate)** is a many-to-many relationship between MEMBER and ITEM.
- **LIBRARIAN (Lid, Name)** manages items (one-to-many).

**Diagram:** MEMBER with a d circle (double line) to STUDENT and TEACHER; ITEM with an o circle to PRINTED and DIGITAL; a diamond BORROWS between MEMBER and ITEM; a diamond MANAGES between LIBRARIAN and ITEM.

**Equivalent relational schema (option 8A for the members, 8D for the items)**
- MEMBER(**Mid**, Name, Phone)
- STUDENT(**Mid**, Faculty, Semester), Mid is a foreign key to MEMBER
- TEACHER(**Mid**, Dept), Mid is a foreign key to MEMBER
- ITEM(**Iid**, Title, Publisher, IsPrinted, Pages, Shelf, IsDigital, FileSize, Format, Lid), Lid is a foreign key to LIBRARIAN
- LIBRARIAN(**Lid**, Name)
- BORROWS(**Mid, Iid, IssueDate**, DueDate, ReturnDate), with Mid and Iid as foreign keys

**Reason for the mapping:** the disjoint members get separate tables, while the overlapping items use Boolean flags in one table.`,

ddbdesign: `**Distributed database design** decides how data is divided and placed across the sites of a network, so that queries are fast and the system is reliable. Several techniques are used, depending on whether the system is built from scratch or from existing databases.

Design must answer three questions: how to divide the data, how many copies to keep, and where to put each copy.

**Techniques**

**1. Top-down design**
- Used when a new distributed database is built.
- Steps: collect requirements, design the global conceptual schema, divide the relations into fragments, decide the replication, allocate fragments to sites, and then design the local schemas.
- Gives a uniform and well-planned system, usually homogeneous.

**2. Bottom-up design**
- Used when databases already exist at several sites.
- The local schemas are integrated into one global schema by resolving naming and structure conflicts.
- Used in federated and multidatabase systems.

**3. Mixed approach:** combines both, as in most real organisations.

**Main design decisions**
- **Fragmentation:** horizontal, vertical or mixed.
- **Replication:** full, partial or none.
- **Allocation:** which site stores which fragment or copy.

**Factors:** the location and frequency of queries, communication cost, storage cost, availability and security.

| | Top-down | Bottom-up |
|---|---|---|
| Starting point | Requirements | Existing databases |
| Main work | Fragmentation, allocation | Schema integration |
| Result | Homogeneous | Often heterogeneous |

**Conclusion:** design follows top-down or bottom-up, and the decisions are fragmentation, replication and allocation.`,

docdb: `A **document-based NoSQL database** stores data as self-describing documents, usually in JSON or a similar format such as BSON or XML. Documents are grouped into collections, and each document has its own structure. Examples are MongoDB and CouchDB.

Instead of splitting a record over many tables, the whole entity is kept as one document, with nested objects and arrays. This matches the objects used in application code.

**Example (a student document)**

    {
      "_id": 101,
      "name": "Sita",
      "faculty": "CSIT",
      "subjects": ["GIS", "Cloud", "ADB"],
      "address": { "city": "Kathmandu", "ward": 5 }
    }

**Operations (MongoDB)**

    db.students.insertOne({ name: "Sita", faculty: "CSIT" })
    db.students.find({ faculty: "CSIT" })
    db.students.updateOne({ name: "Sita" }, { $set: { semester: 8 } })
    db.students.deleteOne({ name: "Sita" })

**Features**
- Flexible schema: documents in one collection may have different fields.
- Nested data and arrays in one record, so fewer joins.
- Indexes on any field and rich queries.
- Horizontal scaling by sharding, with replication for availability.

| | Relational table | Document collection |
|---|---|---|
| Unit | Row | Document |
| Schema | Fixed | Flexible |
| Relationships | Joins | Embedding |

**Uses:** content management, catalogues, user profiles and mobile applications.

**Limitations:** limited joins, data duplication and weaker multi-document transactions.

**Conclusion:** document databases are flexible and easy for developers, and suit rapidly changing data.`,

shortnotes75: `**1. Data replication**

Data replication is the storing of copies of the same data at more than one site of a distributed database. It improves availability, because another copy can serve requests when a site fails, and it speeds up reads, because users read the nearest copy.
- Types: full, partial and no replication.
- Updates must reach every copy, either at once (synchronous) or later (asynchronous), which makes updates costly.
- Example: a product catalogue is copied to every branch of a shop.

**2. UMI**

This abbreviation is written as "UMI" in the source summary of the paper. It is not a term that can be confirmed from the summary, so its meaning should be checked in the original question paper before it is learned.

**3. SQL:2003**

SQL:2003 is a version of the SQL standard published in 2003. It extended the object-relational features of SQL:1999.
- Added SQL/XML, for storing and publishing XML data with the XML data type.
- Window functions, for rankings and running totals (OVER, PARTITION BY).
- The MERGE statement and the MULTISET collection type.
- Sequence generators and identity columns that create values automatically.
- Example: SELECT name, RANK() OVER (ORDER BY salary DESC) FROM Emp;

**4. XPath**

XPath is a language for selecting nodes (elements, attributes and text) from an XML document by writing a path through its tree.
- Absolute path: /library/book/title. Descendant: //title.
- Predicates filter nodes: /library/book[price > 500]/title.
- Functions such as count(), text() and contains(), and attributes with @.
- It is used by XSLT and XQuery.

**5. SOAP**

SOAP (Simple Object Access Protocol) is an XML-based messaging protocol that lets applications exchange information over a network, usually HTTP, in web services.
- A message has an Envelope that holds an optional Header, a Body with the data, and a Fault element for errors.
- It is platform and language independent and is described by WSDL.
- Example: a client sends a getPrice request as XML, and the server returns the price in a SOAP response.
- It is heavier than REST, but has standards for security and transactions.

**6. Clustering**

Clustering is a data mining technique that groups objects so that objects in one cluster are similar and those in different clusters are different. It is unsupervised, because no classes are given in advance.
- Methods: partitioning (k-means), hierarchical and density-based.
- k-means: choose k centres, assign each point to the nearest centre, recompute the centres and repeat until they stop changing.
- Uses: customer segmentation, image grouping and document grouping.

| Note | Key point |
|---|---|
| Replication | Copies at many sites |
| SQL:2003 | XML and window functions |
| XPath | Path queries on XML |
| SOAP | XML messages for web services |
| Clustering | Grouping similar objects |`,

mobile: `**Mobile computing** is the ability to use computing and communication services while moving, by means of portable devices and wireless networks. A user can reach data and applications from any place, without a fixed connection.

It developed with laptops, smartphones, cellular networks and wireless LANs. Mobile databases and applications must cope with the limits of this environment, such as low and changing bandwidth and frequent disconnection.

**Components of mobile computing**
- **Mobile hardware:** phones, tablets, laptops and sensors with limited battery and memory.
- **Mobile software:** operating systems (Android, iOS) and applications.
- **Mobile communication:** cellular networks (GSM, 4G, 5G), wireless LAN, Bluetooth and satellite links.

**Architecture of a mobile computing system**

The architecture is usually organised in three tiers, with a wireless network connecting the mobile devices to the fixed network.
1. **Presentation (client) tier:** the mobile device and its user interface. It may keep a small local database and cache.
2. **Application (middleware) tier:** application servers and middleware that process requests, manage sessions and adapt the content to the device.
3. **Data tier:** the database servers that store the data.

**Wireless network structure**
- **Mobile host:** the moving device.
- **Base station (mobile support station):** a fixed station that serves the mobile hosts in its **cell**.
- **Fixed network:** the wired network and servers behind the base stations.
- **Handoff:** when a user moves to another cell, the connection passes to the next base station without breaking.

**Issues in mobile data management**
- Limited and variable bandwidth, and frequent disconnection.
- Limited battery power and storage.
- Location management, to find a moving user.
- Data synchronisation and consistency between the mobile cache and the server.
- Security of the wireless link.

| | Fixed computing | Mobile computing |
|---|---|---|
| Connection | Wired, stable | Wireless, unstable |
| Location | Fixed | Changing |
| Power | Mains | Battery |
| Data | Always online | Cached, synchronised |

**Applications:** mobile banking, navigation, e-commerce, emergency services, field work and mobile health.

**Mobile database features:** a mobile client may hold a replica of part of the data, work offline and synchronise later. Conflicts are solved by timestamps or server rules. Broadcasting popular data, such as flight timings, saves bandwidth, and location-dependent queries return results for the user's current cell. Energy-efficient processing keeps the battery alive.

**Conclusion:** a layered architecture with base stations and middleware lets users reach data while they move.`,

encap: `**Encapsulation** is the object-oriented principle of bundling data (attributes) and the operations (methods) that work on that data into one unit, and hiding the internal details from the outside. Users of the object see only a public interface, and they reach the data through the operations.

An **abstract data type (ADT)** is a type that is defined by the values it can hold and the operations allowed on it, and not by how those values are stored. A stack is an ADT, as it is described by push, pop and isEmpty and not by the array or list used inside.

**How encapsulation supports abstract data types**
- **Separation of interface and implementation:** the public operations form the interface, and the private representation is hidden.
- **Information hiding:** outside code cannot change the data directly, which protects its integrity.
- **Independence:** the internal structure can be changed (for example, from an array to a linked list) without changing the programs that use the type.
- **Reuse and modularity:** the type can be reused as a unit, and errors stay inside it.
- **Controlled access:** operations can check values before they change the data.

**Example (a stack ADT)**

    class Stack {
      private:  int data[100]; int top;
      public:   void push(int x); int pop(); bool isEmpty();
    };

The array and the top index are hidden, and users only call push, pop and isEmpty.

**In databases:** an object database defines a class such as Employee with attributes (name, dob, salary) and operations (age(), raise_salary()). The attributes are reached only through the operations. In an object-relational database a user-defined type (UDT) with methods does the same.

| | Without encapsulation | With encapsulation |
|---|---|---|
| Data access | Direct | Through operations |
| Integrity | Easily broken | Protected |
| Change of structure | Affects all users | Hidden |
| Reuse | Low | High |

**Advantages:** security of data, easier maintenance, reuse and better design.

**Related ideas:** an ADT is created by defining a class, a user-defined type or a module. Inheritance and polymorphism build on it, so a new type can reuse the operations of an old one. In SQL, CREATE TYPE with methods gives the same protection, and access rights can be given only for the methods.

**Example in a database:** the age of an employee is not stored. The method age() calculates it from the date of birth, so it is never out of date.

**Conclusion:** encapsulation hides the representation and exposes the operations, and this is what makes it possible to define and use an abstract data type.`,

complexobj: `A **complex object** is an object that is made of many parts or has a large and rich structure, so it cannot be stored as a single simple value. Examples are a design drawing, a multimedia document and an employee with addresses and projects.

Object databases support complex objects in two ways, depending on whether the database system understands the internal structure of the object. These are structured and unstructured complex objects.

**Structured complex objects**
- The DBMS knows the internal structure, because it is defined with type constructors such as tuple, set, list and array.
- The parts can be queried, indexed and updated individually.
- Example: an Employee object that holds a name, a nested address tuple and a set of project tuples. A query can ask for employees who work on a particular project.
- The structure is stored in the schema, and the system checks the types.

**Unstructured complex objects**
- The object is a large block of data whose internal structure is not known to the DBMS. It is stored as a stream of bytes.
- Types: BLOB (binary large object, such as images, audio and video) and CLOB (character large object, such as long text documents).
- The DBMS can store, fetch and sometimes read part of the object, but it cannot search inside. The application or a special program must interpret the content.
- Example: a scanned X-ray image, which is stored as a BLOB.

| | Structured | Unstructured |
|---|---|---|
| Structure known to DBMS | Yes | No |
| Query inside the object | Yes | No |
| Typical form | Tuple, set, list | BLOB, CLOB |
| Examples | Employee with projects | Image, video, document |
| Interpretation | By the DBMS | By the application |
| Storage | Fields in the database | Byte stream, often as a file |

**Handling large objects:** because they are big, unstructured objects may be fetched in parts or through a locator, and special storage is used.

**Importance:** complex objects let applications such as CAD, GIS and multimedia keep their data in a natural form and avoid breaking it into many tables.

**Example of nesting:** a Car has an Engine and four Wheel objects, and each Wheel has a Tyre. The database stores the whole structure as one object.

**Conclusion:** structured objects give the database control over the parts, while unstructured objects are stored whole and understood only by the application.`,

dw: `A **data warehouse** is a large, central store of integrated historical data collected from many sources, and it is organised to support analysis and decision making, not day-to-day transactions. A widely used definition describes it as a subject-oriented, integrated, time-variant and non-volatile collection of data.

Businesses need to study trends across many operational systems. Querying these systems directly would slow them down and give inconsistent answers, so the data is copied and cleaned into a warehouse.

**Characteristics**
- **Subject-oriented:** organised around subjects such as sales or customers.
- **Integrated:** data from different sources is made consistent in format and naming.
- **Time-variant:** keeps history over a long period.
- **Non-volatile:** data is added and read, but not changed or deleted.

| | OLTP (operational) | Data warehouse (OLAP) |
|---|---|---|
| Purpose | Daily transactions | Analysis and decisions |
| Data | Current, detailed | Historical, summarised |
| Queries | Short, simple | Complex, large |
| Users | Clerks | Managers, analysts |

**Functional architecture**
1. **Data sources:** operational databases, files and external data.
2. **ETL (extract, transform, load):** data is extracted, cleaned and converted, and loaded. A staging area holds it temporarily.
3. **Warehouse storage:** the central warehouse, which may feed smaller **data marts** for departments, and a **metadata repository** that describes the data.
4. **OLAP server:** supports multidimensional analysis (ROLAP, MOLAP or hybrid HOLAP).
5. **Front-end tools:** reports, OLAP queries, dashboards and data mining.

**Multidimensional model (star schema):** a central fact table (Sales) with dimension tables (Time, Product, Store). **OLAP operations:** roll-up, drill-down, slice, dice and pivot.

**Example:** a retail chain loads daily sales from all stores each night and analyses sales by month, region and product.

**Benefits:** a single view of data, faster analysis, better decisions and no load on the operational systems.

**Design approaches:** top-down (Inmon) builds the central warehouse first and then the data marts, while bottom-up (Kimball) builds data marts first and joins them.

**Data quality tasks in ETL:** removing duplicates, handling missing values, converting units and codes, and checking against rules.

**Metadata:** technical metadata (sources, mappings) and business metadata (meaning of terms) help users to find and trust the data.

**Refresh and challenges:** new data is loaded daily or in real time and old data is archived. The challenges are high cost, data cleaning effort and keeping the warehouse up to date.

**Example query:** total sales of mobile phones by store in Kathmandu in Poush.

**Conclusion:** the warehouse architecture moves data from sources through ETL to storage and then to analysis tools.`,

datamining: `**Data mining** is the process of discovering useful patterns, relationships and knowledge from large amounts of data using statistics, machine learning and database techniques. It is a step in the knowledge discovery in databases (KDD) process.

Organisations collect large volumes of data, but the valuable facts are hidden in it. Data mining finds them automatically, for example which products are bought together.

**Steps (KDD process)**
1. Select the relevant data.
2. Clean and pre-process it.
3. Transform it into suitable form.
4. Apply the mining algorithm.
5. Interpret and evaluate the patterns, and use the knowledge.

**Main tasks:** classification (put items into known classes), clustering (group similar items), association rule mining (find items that occur together), regression (predict numbers) and anomaly detection.

**Applications:** market basket analysis, fraud detection, customer segmentation, medical diagnosis and weather prediction.

**Association rule mining**

An association rule has the form X → Y, which says that customers who buy X also tend to buy Y.
- **Support** = (transactions containing X and Y) / (all transactions).
- **Confidence** = (transactions containing X and Y) / (transactions containing X).
- Rules are accepted when they meet a minimum support and a minimum confidence. The **Apriori** algorithm first finds frequent itemsets and then makes the rules.

**Example:** five transactions: T1 {bread, milk}, T2 {bread, butter, milk}, T3 {milk, butter}, T4 {bread, butter}, T5 {bread, milk, butter}. Minimum support 40% (2 of 5), minimum confidence 70%.
- Single items: bread 4, milk 4, butter 4.
- Pairs: {bread, milk} 3, {bread, butter} 3, {milk, butter} 3. Triple {bread, milk, butter} 2. All meet 40% support.
- Rule bread → milk: support = 3/5 = 60%, confidence = 3/4 = **75%**, so accepted.
- Rule milk → butter: confidence = 3/4 = **75%**, so accepted.
- Rule {bread, milk} → butter: support 2/5 = 40%, confidence = 2/3 = **66.7%**, so rejected.

| Rule | Support | Confidence | Result |
|---|---|---|---|
| bread → milk | 60% | 75% | Accept |
| milk → butter | 60% | 75% | Accept |
| {bread, milk} → butter | 40% | 66.7% | Reject |

**Other measure:** lift = confidence / support of the consequent. For bread → milk it is 0.75 / 0.8 = 0.94, so the two are almost independent in this small sample.

**Challenges:** very large data, privacy, noise and the choice of good thresholds.

**Conclusion:** data mining turns stored data into knowledge, and association rules show items that go together.`,

  mapred: cloudBank.mapred,
  gisops: gis2081.sections[1].questions[0] && gis2081.sections[0].questions[0].answer,
};
