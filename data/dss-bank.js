// Decision Support System and Expert System (CSC469) shared answer blocks.
// Original answers written per SOLUTION_GUIDELINES.md. Question wording only is
// taken from the HamroCSIT question bank (2080, 2079 model); no text is copied.
export const bank = {

dssdef: `**Decision support system (DSS)** is an interactive computer-based system that helps decision makers use data, models and knowledge to solve semi-structured and unstructured problems. It supports judgment rather than replacing the manager: the user explores alternatives, checks assumptions and asks "what-if" questions before committing to a course of action.

DSS grew out of management information systems when organisations realised that routine reports were not enough for planning, forecasting and allocation decisions. Modern DSS combine databases, analytical models, optimisation, data mining and web interfaces, and they range from a simple spreadsheet model used by one officer to an enterprise system used across branches.

**Characteristics of DSS**

- **Interactive and user-controlled:** the decision maker drives the analysis and can change inputs, models and constraints.
- **Semi-structured focus:** it helps where the problem is partly defined and partly a matter of judgment.
- **Data, model and knowledge integration:** it brings several sources together instead of processing one transaction at a time.
- **What-if and goal-seeking analysis:** users test scenarios such as "what happens to revenue ifгид the tax rate changes by 2 percent".
- **Adaptability:** models and reports can be revised quickly as the problem or organisation changes.
- **Support, not replacement:** the final choice and responsibility remain with the human decision maker.

**Example:** a municipality office uses a DSS to compare ward-wise revenue targets, population and infrastructure cost, then tests three budget scenarios before presenting the plan to the council.

**Conclusion:** DSS matters because it turns available data and models into explorable alternatives, improving the speed and quality of managerial decisions.

**Illustration:** draw user → dialog/display → data, model and knowledge components → database, showing the manager in control of the loop.`,

dssvstps: `**Transaction processing systems (TPS)** record and process routine operational transactions such as payments, bookings and payroll. **Decision support systems (DSS)** use accumulated data and models to help managers analyse semi-structured and unstructured decisions. The two are complementary: TPS produces the clean operational data that DSS later analyses.

| Basis | TPS | DSS |
|---|---|---|
| Main purpose | Record daily transactions accurately | Support analysis and choice among alternatives |
| Decision type | Structured, repetitive | Semi-structured and unstructured |
| Users | Clerks and operational staff | Managers and analysts |
| Processing | Fast, high-volume, rule-based updates | Interactive queries, models, what-if runs |
| Output | Receipts, bills, ledgers, confirmations | Forecasts, comparisons, recommendations, scenarios |
| Data | Current operational data | Historical, external and aggregated data |

**Example:** in a bank, the core banking system (TPS) posts every deposit and withdrawal immediately, while the credit-risk DSS uses years of loan history to help managers set lending policy.

A TPS must be fast and consistent because errors corrupt operations, whereas a DSS must be flexible because managers change questions, assumptions and models frequently. DSS also tolerates approximate and incomplete data, since its outputs guide judgment rather than create legal records.

**Conclusion:** TPS answers "what happened and what is recorded now", while DSS answers "what could happen and which option is best".

**Illustration:** draw TPS feeding a database, with DSS placed above it reading that database through its dialog component.`,

dectypes: `**Structured decisions** are repetitive, routine and well understood, so they can be handled by fixed rules or procedures. **Unstructured decisions** are novel, complex and judgment-based, with no agreed procedure. Most real managerial problems are **semi-structured**: part computational, part judgment.

| Feature | Structured | Semi-structured | Unstructured |
|---|---|---|---|
| Frequency | Daily, repetitive | Occasional | Rare, one-off |
| Procedure | Known rules | Partly rule-based | No standard procedure |
| Data needed | Complete and current | Mostly available | Incomplete, qualitative |
| Example | Payroll calculation | Loan approval, budgeting | Entering a new market |

DSS helps mainly in the semi-structured and unstructured rows. For semi-structured problems it supplies the computational part — retrieval, calculation, optimisation and comparison — while the manager supplies context and judgment; for unstructured problems it organises information, frames alternatives and makes assumptions visible. Structured decisions are usually automated in the TPS/office system, and a DSS may only monitor them.

**Example:** approving a routine leave application is structured; deciding a municipality's five-year road budget is semi-structured; responding to a sudden flood is unstructured.

**Conclusion:** a DSS adds most value between routine automation and pure intuition, where data and models can inform a human decision.`,

framework: `The **DSS framework** describes a DSS as three interacting parts — **data management, model management and dialog (user interface) management** — with a user who drives all three. Sprague's framework adds a knowledge subsystem, giving four components that together explain what every DSS is built from.

**The components**

1. **Data management:** collects, stores and retrieves the data the system analyses, from operational databases, data warehouses and external sources, and keeps a DSS database separate from daily transaction data.
2. **Model management:** the "brain" that manipulates data — accounting models, forecasting, optimisation, simulation and goal-seeking routines, stored as model base entries that can be selected and combined.
3. **Dialog management:** everything the user sees and touches — menus, forms, dashboards and reports — controlling the conversation between user and system.
4. **Knowledge management:** rules, cases and expert knowledge that suggest models, interpret results and increasingly blur into expert-system components.

Data-driven, model-driven, knowledge-driven, document-driven and communication-driven DSS (see the types answer) are simply different emphases within this same framework: a data-driven DSS stresses component 1, a model-driven DSS stresses component 2, and so on.

**Example:** a revenue DSS for a metropolitan city stores taxpayer data (data), runs forecasting and rate-optimisation models (model), shows ward dashboards (dialog) and applies tax rules (knowledge).

**Conclusion:** the framework shows that a DSS is not a report generator but an integrated data–model–dialog–knowledge system under direct user control.

See the DSS framework diagram above.`,

dssarch: `**DSS architecture** is the arrangement of a DSS's data, model, knowledge and dialog components and the IT infrastructure that connects them. A common three-tier view runs from a data tier (operational databases, data warehouse and external data), through an application tier (model base, analytics and rules), to a presentation tier (web or desktop user interface).

In enterprises the architecture must serve many users and sites, so modern DSS are usually web-based: a browser dialog tier, application servers holding the models, and database servers holding cleaned data. Security is built in at every tier — authentication, role-based access, encryption in transit and audit of who ran which model on which data.

**Design choices that matter**

- **Where data lives:** operational copy vs separate DSS database/warehouse.
- **Where models run:** client, application server or cloud service.
- **How components integrate:** shared data standards, APIs and a common model base.
- **Scalability and availability:** load balancing and backup so many branches can query at once.

**Example:** a commercial bank's DSS keeps loan data in a warehouse, runs credit-scoring models on an application server, and serves branch managers through a secure web dashboard.

**Conclusion:** good DSS architecture separates data, models and dialog so each can change independently while remaining secure and scalable.

**Illustration:** draw three horizontal tiers — presentation, application/model, data — with a security layer around all three.`,

datadriven: `**Data-driven DSS** emphasise access to and manipulation of large data sets. The user queries, filters, aggregates and drills into data — often from a data warehouse — to discover patterns and answer ad-hoc questions. This is the oldest and most common DSS type.

The system typically provides query and reporting tools, OLAP (online analytical processing) cubes for slice-and-dice and drill-down, and data-mining routines. The decision maker supplies the question; the DSS supplies fast, flexible access to the evidence.

**Example:** a retail chain's data-driven DSS lets a category manager compare monthly sales by region, product and season, drill into a falling district, and export the slice for a pricing review.

| Aspect | Data-driven DSS |
|---|---|
| Main component stressed | Data management |
| Typical user task | Query, report, OLAP, summarise |
| Strength | Flexible exploration of large data |
| Limitation | Data alone does not recommend a decision |

**Conclusion:** data-driven DSS support decisions by making large, organised data explorable at managerial speed.`,

modeldriven: `**Model-driven DSS** emphasise a model — financial, statistical, optimisation or simulation — that the user manipulates to evaluate alternatives. Data is relatively simple and stable; the value lies in the model that transforms inputs into consequences of each choice.

Typical models include forecasting, linear programming for allocation, queuing and simulation for capacity planning, and goal-seeking routines that work backwards from a target. The manager changes assumptions and inputs and immediately sees the effect, which makes model-driven DSS powerful for planning problems.

**Example:** a hydropower planner uses a model-driven DSS to test turbine combinations against seasonal river flow and electricity price scenarios before finalising the project size.

| Aspect | Model-driven DSS |
|---|---|
| Main component stressed | Model management |
| Typical user task | What-if, optimisation, simulation |
| Strength | Compares alternatives quantitatively |
| Limitation | Output is only as good as the model's assumptions |

**Conclusion:** model-driven DSS support decisions by letting the user experiment safely with models of the real problem.`,

knowledgedriven: `**Knowledge-driven DSS** emphasise stored expertise: rules, cases and facts that help less-experienced users reach expert-quality decisions. The system captures what specialists know — explicitly as rules or implicitly as past cases — and applies it through a reasoning component, so it overlaps heavily with expert systems.

Knowledge-driven DSS are used where the expertise is narrow, valuable and teachable, such as equipment diagnosis, loan assessment support and help-desk triage. Development means acquiring knowledge from experts, representing it, and validating the system's recommendations.

**Example:** a hospital DSS suggests likely diagnoses and tests from symptoms using clinical rules, which a junior doctor reviews before ordering investigations; an equipment DSS recommends repairs from past breakdown cases.

| Aspect | Knowledge-driven DSS |
|---|---|
| Main component stressed | Knowledge management |
| Typical user task | Diagnosis, recommendation, advice |
| Strength | Spreads scarce expertise |
| Limitation | Knowledge must be acquired and maintained |

**Conclusion:** knowledge-driven DSS support decisions by formalising expert judgment into reusable rules and cases.`,

documentdriven: `**Document-driven DSS** emphasise storing, retrieving and managing unstructured documents — text, images, scanned forms, emails and web pages — so decision makers can find the right evidence quickly. Instead of querying numbers, the user searches a document base with keywords and filters, then reads and synthesises what matters.

Modern document-driven DSS add full-text search, tagging, OCR for scanned pages and summarisation, turning archives that were effectively unusable into a decision resource.

**Example:** a land-revenue office DSS retrieves related case files, court orders and circulars for a disputed plot, so the officer decides with the complete document history in front of them instead of relying on memory.

| Aspect | Document-driven DSS |
|---|---|
| Main component stressed | Data management (unstructured) |
| Typical user task | Search, retrieve, browse documents |
| Strength | Makes written evidence usable |
| Limitation | Relevance depends on indexing quality |

**Conclusion:** document-driven DSS support decisions by putting the right unstructured evidence in front of the decision maker at the right time.`,

commdriven: `**Communication-driven DSS** support groups of decision makers working together, in one room or distributed across locations. Communication technology — groupware, shared workspaces, video conferencing, voting and shared displays — is integrated so the group can exchange information, build a shared picture and negotiate a choice. A **group decision support system (GDSS)** is the formal group-focused form of this type.

Communication-driven DSS matter because many important decisions belong to a team, not an individual: budgets, project plans and emergency responses need everyone's information and buy-in. Structured support reduces domination by one voice, keeps a record of options raised, and lets geographically separated members contribute equally.

Tools typically include shared data/model access, electronic brainstorming, idea categorisation, voting and ranking, and remote meeting support.

**Example:** a disaster-response coordination DSS lets district officials, police, health workers and NGOs share flood maps, report needs and vote on relief priorities from different locations.

The support must also be managed: a facilitator or a strict agenda prevents shared screens from becoming an unstructured chat. Features such as private idea entry before discussion, visible criteria weights and automatic minutes are what separate a communication-driven DSS from an ordinary video call with a shared spreadsheet. When members come from different organisations, access rights and a neutral shared data view are equally important.

**Conclusion:** communication-driven DSS support decisions by organising human communication as deliberately as data and models.

**Illustration:** draw several users connected to a shared workspace containing data, models and a voting/consensus tool.`,

gdss: `A **group decision support system (GDSS)** is an interactive, computer-based system that supports a team working on a semi-structured or unstructured problem, in the same room or at different places and times. It combines communication tools, shared data and models, and facilitation features such as brainstorming, idea organisation, voting and consensus ranking.

**Why GDSS is important**

1. **Better use of group knowledge:** mines, hospitals and municipalities rarely decide well from one person's information; GDSS collects distributed knowledge.
2. **Equal participation:** anonymous idea entry and voting reduce domination by senior or loud members.
3. **Faster, documented convergence:** categorisation and ranking tools move a group from many options to a ranked shortlist with an audit trail.
4. **Support across distance and time:** remote and asynchronous members contribute without travel or meeting delays.

**Example:** a university committee uses a GDSS to collect staff proposals for a new course, cluster duplicates, score them against criteria and record the final ranked recommendation.

**Conclusion:** GDSS matters because important decisions are usually group decisions, and structured electronic support improves both the quality and the legitimacy of the outcome.`,

webdss: `A **web-based DSS** delivers decision support through a browser, so authorised users reach data, models and reports over the web or an intranet without installing software. It is the standard architecture for present-day enterprise DSS.

**Architecture**

1. **Presentation tier:** HTML/web pages or a web app for dialog — dashboards, forms, charts and geo maps.
2. **Application tier:** web and application servers hosting the model base, analytics, business rules and security checks.
3. **Data tier:** operational databases, a data warehouse and external data feeds feeding the application tier.

Requests flow from browser to application server to data tier and back, with authentication, session control, HTTPS encryption and role-based authorisation around the whole stack. Stateless web servers behind a load balancer give scalability, and thin clients mean updates deploy once, centrally.

**Example:** a bank's web-based DSS shows branch dashboards in the browser; head office updates a credit-scoring model once on the server and every branch immediately uses the new version.

**Advantages:** reach, easy maintenance, platform independence and integration with other web systems. **Watch-points:** network dependency, web security and response time on slow connections.

**Conclusion:** web architecture turns DSS from a single-user tool into an enterprise service.

**Illustration:** draw browser → web server → application/model server → database/warehouse, with a firewall/HTTPS between browser and server.`,

networking: `An **enterprise-wide DSS** must serve many users across departments, branches and regions, so networking becomes a design issue, not an afterthought. Managers in Kathmandu, Pokhara and a rural municipality office expect the same models and data, quickly and securely, on whatever connection they have.

**Networking issues involved**

- **Bandwidth and latency:** large OLAP queries, dashboards and map layers compete for limited links; rural branches may have unreliable connectivity, so the DSS needs caching, scheduled extracts and graceful degradation.
- **Availability and reliability:** a central DSS is a single point of failure; replication, backup, failover and offline capability must be planned.
- **Scalability:** adding branches and users increases load on servers and WAN links; load balancing and tiered architecture are required.
- **Security and access control:** traffic carries sensitive plans and personal data, needing VPN/HTTPS, authentication, role-based rights and audit — a wide network widens the attack surface.
- **Data synchronisation:** distributed copies must stay consistent; replication timing and conflict handling affect the trustworthiness of results.
- **Interoperability:** branches run different systems, so standards (TCP/IP, web services/APIs, common data formats) are essential.

**Example:** a nationwide bank DSS replicates its warehouse nightly to regional servers so branch queries survive link outages, while headquarters models run centrally.

**Conclusion:** enterprise DSS succeed only when networking — capacity, reliability, security and synchronisation — is designed alongside data and models.

**Illustration:** draw a central DSS hub connected to branch nodes with labelled links for bandwidth, replication and security controls.`,

diagnosis: `**Decision-oriented diagnosis** is the step in DSS development where the team studies the decision and the decision maker before designing any software. Builds fail most often because the wrong problem was solved, so diagnosis asks what decision is really being supported, by whom, how often, with what data and models, and within what limits.

The diagnosis examines the decision's structure (structured to unstructured), its frequency and importance, the manager's style and information habits, constraints such as policy and budget, and the criteria by which a good outcome will be judged. It also separates symptoms from root causes — a request for "more reports" may really mean the manager cannot test alternatives quickly.

**Outputs of diagnosis**

1. A clear statement of the decision problem and its sub-problems.
2. The decision maker and user profile, with their current process.
3. Data and model requirements, and obvious feasibility blockers.
4. Success criteria agreed before development begins.

**Example:** a district hospital asking for "automatic medicine purchase" is diagnosed as needing a demand-forecasting and stock-out-risk DSS, not full automation, because prescribing policy remains a human judgment.

**Conclusion:** decision-oriented diagnosis prevents building an elegant system for the wrong decision.

**Illustration:** draw diagnosis as the first gate before feasibility, design and build, with feedback arrows.`,

devapproach: `After diagnosis, the DSS team prepares a **feasibility study** and chooses a **development approach** suited to the problem's stability, user involvement and risk. Feasibility covers technical practicality, economic cost–benefit, operational acceptance and schedule; a project that fails any dimension should be redesigned or stopped.

**Common development approaches**

- **Conventional systems development life cycle:** phased analysis, design, build and test; suits stable, well-understood decisions.
- **Prototyping / evolutionary development:** throwaway or evolving prototypes that users react to; suits semi-structured problems where requirements emerge through use — the most common DSS approach.
- **End-user development:** the manager builds with DSS tools (spreadsheets, query and modelling tools) with IT support; fast for small personal DSS.
- **Package acquisition:** buy and configure a vendor DSS; fast, but fit and customisation are limited.

DSS projects are usually managed iteratively: build a small useful version, let users evaluate it on real decisions, revise, and expand. Project management therefore plans for user participation, training and change, not just coding milestones.

**Example:** a municipal budgeting DSS starts as a spreadsheet prototype used by the accountant, then evolves into a web DSS once ward data and formulas stabilise.

**Conclusion:** feasibility decides whether to build, and the chosen approach decides how users and uncertainty are handled during the build.`,

participants: `A DSS project involves several participant roles, and assigning them clearly is a success factor in itself. The decision maker owns the problem; builders and technical staff construct the system; users operate it; and support roles keep it alive after installation.

| Participant | Role in the DSS project |
|---|---|
| Decision maker / sponsor | Owns the decision, funds the project, accepts the results |
| Manager-userintermediary | Translates managerial needs into system requirements; often funds small DSS |
| DSS builder | Designs and builds the data, model and dialog components |
| Technical support | Databases, networks, security, interfacing with TPS and warehouse |
| End users | Operate the system daily and give evaluation feedback |
| Decision analyst / facilitator | Helps structure the problem, models and group sessions (especially GDSS) |

In small personal DSS one person may play several roles — a manager who builds spreadsheet models is sponsor, builder and user at once — while enterprise DSS separate them formally. User participation throughout design is consistently the strongest predictor that a DSS will actually be used.

**Example:** a bank credit DSS succeeds when loan officers (users) sit with analysts (builders) during prototyping, under a credit head (sponsor) who commits to using its scores.

**Conclusion:** DSS development is a team negotiation among decision makers, builders and users, not a purely technical build.`,

uidesign: `The **DSS user interface** is the dialog through which the manager reaches data and models, and its design largely decides whether a technically good DSS is used at all. Interface styles range from menus and forms through command languages to dashboards, maps and natural-language queries.

**Factors of DSS UI design success**

1. **User characteristics:** managers are intermittent, non-technical users — the UI must be learnable without training manuals and forgiving of mistakes.
2. **Task fit:** exploratory analysis needs flexible queries and graphics; routine monitoring needsexception-free simple screens.
3. **Response time and feedback:** slow or silent systems are abandoned; progress, preview and undo matter.
4. **Consistency:** one layout, vocabulary and navigation pattern across all screens and reports.
5. **Help and guidance:** context help, sensible defaults, examples and validation at the point of entry.
6. **Presentation quality:** clear charts, labelled units, and print-ready reports the user can defend in a meeting.

Good dialog design also controls the conversation: the system guides the user through query → result → refinement, makes assumptions visible, and never hides which data and model produced a number.

**Example:** a district dashboard that opens with three exception alerts in plain language succeeds where a 40-field query form fails, because busy officers use the first and ignore the second.

**Conclusion:** UI design factors — user fit, task fit, speed, consistency and guidance — turn model power into used decisions.`,

romc: `The **ROMC approach** (Representations, Operations, Memory Aids, Control Mechanisms) is a framework for designing the DSS user interface, attributed to work by John Bennett. Instead of starting with screens, the designer decides four things about how the user will work with the system.

**a) ROMC Design Approach**

1. **Representations:** how information is shown — tables, charts, maps, text, forms and dashboards — chosen to match the decision task.
2. **Operations:** what the user can do — query, compute, model, optimise, simulate, and how results are manipulated and compared.
3. **Memory aids:** how the system helps the user remember — saved scenarios, bookmarks of previous queries, history lists, templates and defaults.
4. **Control mechanisms:** how the user directs the dialog — menus, buttons, commands, guidance and help that keep the user in control.

ROMC is useful because two interfaces with identical data and models can differ completely in usefulness; designing representations, operations, memory aids and controls explicitly prevents an interface that is powerful but unusable.

**Example:** a budgeting DSS offers a ward map (representation), scenario cloning and reallocation (operations), saved budget versions (memory aids), and a guided wizard with undo (control mechanisms).

**Conclusion:** ROMC designs the conversation between manager and system before any screen is drawn.`,

datamining: `**Data mining** tools and techniques discover patterns in large data sets that queries alone cannot find. Common tools include statistical packages, OLAP and reporting suites, machine-learning libraries and cloud analytics platforms, applied through techniques such as classification, clustering, association-rule mining, regression and visualisation.

**Case-based reasoning (CBR)** is a knowledge-driven technique that solves a new problem by reusing a solved past case. Its cycle has four steps: retrieve the most similar past case, reuse its solution, revise it for the new situation, and retain the new case in the case base. CBR suits domains where experts reason from precedent and rules are hard to state.

**Example:** a loan DSS retrieves similar past applications (same income band, collateral and repayment history), reuses the decision pattern, adjusts for current policy, and stores the outcome — so every handled case makes the system smarter.

Tools are chosen by task: classification trees for credit decisions, clustering for customer segmentation, association rules for basket analysis, and regression or forecasting packages for demand. Each technique trades accuracy, interpretability and data volume differently, so a DSS normally offers several and lets the analyst compare results before trusting one. Weak data quality remains the main practical limit: mining cannot repair inconsistent records.

**Conclusion:** data-mining tools find patterns in bulk data, while case-based reasoning applies those lessons case by case like an experienced officer.

**Illustration:** draw the CBR cycle — retrieve, reuse, revise, retain — as a circle around a case base.`,

dssdata: `**DSS data** differs from **operating (transaction) data** in purpose, age and shape. Transaction systems keep current, detailed, highly structured records for daily processing; DSS keeps summarised, historical and sometimes external data arranged for analysis across time.

| Basis | Operating data | DSS data |
|---|---|---|
| Purpose | Run daily transactions | Analyse trends and alternatives |
| Detail | Single transactions | Aggregated by period, region, product |
| History | Current values overwritten | Years of history retained |
| Sources | Internal TPS only | TPS, warehouse, external/statistical sources |
| Quality needs | Exact, consistent | Complete enough; approximate is acceptable |
| Stability | Changes constantly | Snapshot and versioned for studies |

**Example:** a hospital TPS holds today's admissions and bills; its DSS data holds five years of admissions by ward and season, plus weather and epidemic reports, used to plan beds and staff.

Because of these differences DSS usually runs on a separate DSS database or data warehouse fed from operating systems, so analytical queries never slow down or corrupt live transactions.

**Conclusion:** operating data records the present efficiently, while DSS data preserves the past in analysable form for future decisions.`,

esarch: `An **expert system** is an AI program that uses stored specialist knowledge and reasoning to solve problems at expert level in a narrow domain. Its architecture separates knowledge from the reasoning machinery, which is what makes it maintainable.

**Architecture of expert systems**

1. **Knowledge base:** facts and rules (IF condition THEN conclusion) supplied by domain experts — the expertise of the system.
2. **Inference engine:** applies the rules to facts, working forward from data to conclusions or backward from a goal to needed facts, handling uncertainty where supported.
3. **Working memory / database:** the current case facts, intermediate conclusions and explanation trace.
4. **User interface:** accepts case data, asks questions and presents conclusions with explanations.
5. **Explanation facility:** answers "how" and "why" by showing the rules used, which builds user trust.
6. **Knowledge acquisition facility:** tools for experts/engineers to enter, test and refine knowledge.

**Example:** a disease-diagnosis expert system stores symptom–disease rules in its knowledge base, its inference engine matches the patient's facts, and its explanation facility shows which rules support the diagnosis.

**Conclusion:** separating knowledge base from inference engine lets the same reasoning machinery serve many expert domains.

Because the engine is domain-independent, the same shell can host a medical, geological or loan knowledge base simply by replacing the knowledge base.

See the expert system architecture diagram above.`,

espeople: `Several kinds of **persons interact with expert systems**, each with a different relationship to its knowledge. Confusing these roles is a common cause of failed expert-system projects, because each group needs different interfaces and training.

| Person | Interaction with the expert system |
|---|---|
| Domain expert | Supplies and validates the rules and facts in the knowledge base |
| Knowledge engineer | Interviews experts, represents knowledge, builds and tests the system |
| Programmer / builder | Implements inference engine, interface and integration |
| End user | Uses the system on real cases; may be a novice or a professional |
| Maintainer | Updates knowledge as the domain changes; monitors errors |

The **client** who commissions the system and the **beneficiaries** who gain from its use may be additional stakeholders. A well-designed system gives each role its own view: acquisition tools for the expert, forms and explanations for the user, diagnostics for the maintainer.

**Example:** in a medical expert system, doctors validate rules, a knowledge engineer encodes them after interviews, nurses enter patient facts as users, and a hospital team maintains drug-interaction rules.

**Conclusion:** expert systems are socio-technical products — expert, engineer, user and maintainer roles must all be designed for.`,

eslifecycle: `The **expert system development life cycle** adapts software development to knowledge acquisition, because the hard part is capturing and validating expertise rather than coding. It is usually iterative: a prototype is built early, tested on real cases, and refined.

**Stages**

1. **Problem assessment:** confirm the problem is suitable — expert knowledge exists, the domain is narrow, and benefits justify the cost.
2. **Knowledge acquisition:** interview experts, study manuals and past cases, and collect sample cases.
3. **Design and prototype:** choose representation (rules, frames, cases) and build a small working prototype.
4. **Development and testing:** expand the knowledge base, test against expert-handled cases, and fix errors.
5. **Refinement:** improve explanations, interface, speed and coverage based on user trials.
6. **Operation and maintenance:** deploy, monitor performance, and update knowledge as the domain changes.

Unlike conventional software, requirements emerge as experts see the prototype react to cases, so each loop improves both the knowledge and the representation.

**Example:** a loan-assessment expert system starts with 30 rules and 20 test cases, then grows through officer feedback until its approval suggestions match senior credit behaviour.

**Conclusion:** the life cycle is prototype-driven because expert knowledge can only be validated against real cases.

**Illustration:** draw the six stages as a spiral with testing feedback arrows between prototype and knowledge acquisition.`,

eserrors: `**Errors in expert system development** usually come from the knowledge and its handling rather than from programming bugs. A system can run perfectly and still advise wrongly if its knowledge is incomplete, inconsistent or misapplied.

**Major error sources**

1. **Knowledge acquisition errors:** experts cannot verbalise all their judgment, disagree with each other, or give rules that pass on anecdotes rather than practice.
2. **Incomplete knowledge:** unhandled cases force the system to guess or give no conclusion.
3. **Inconsistent or redundant rules:** conflicts produce contradictory conclusions and unexplained behaviour.
4. **Representation errors:** knowledge forced into ill-fitting rules or frames loses important nuance.
5. **Inference and uncertainty errors:** wrong chaining, poor handling of uncertain or missing facts, and over-confident conclusions.
6. **Interface and explanation errors:** users misread questions or output, or cannot see why a conclusion was reached, so they misuse the advice.
7. **Maintenance errors:** the domain changes but rules are not updated, so the system quietly decays.

Mitigation is systematic testing against expert-solved cases, multiple experts per domain, explanations for every conclusion, and a planned maintenance owner.

**Example:** a tax-advice expert system misses a new rebate rule — the code is flawless, but officers relying on its outdated knowledge under-assess cases.

**Conclusion:** most expert-system errors are knowledge errors, so validation against real expert-handled cases is the core quality activity.`,

fuzzyrule: `A **fuzzy rule** is an IF–THEN statement whose conditions and conclusions use fuzzy sets — terms such as *low*, *medium* and *high* with degrees of membership between 0 and 1 — instead of crisp true/false values. For example: IF temperature is high AND pressure is medium THEN fan speed is fast.

**Fuzzy reasoning** applies such rules to imprecise inputs. Each input value gets membership degrees in the relevant fuzzy sets (fuzzification), each rule fires to the degree its antecedent is satisfied, the fired conclusions are combined, and the result is converted back to a usable crisp value (defuzzification). This lets the system reason with graded, linguistic knowledge the way humans do.

**Example:** a room-cooling expert system with rules like "IF room is warm THEN fan is medium" and "IF room is hot THEN fan is fast" produces smooth speed changes instead of abrupt on/off switching.

Membership functions make this precise: a value such as temperature 29 degrees might be *warm* to degree 0.7 and *hot* to degree 0.3, so two neighbouring rules fire partially at once and the output moves smoothly as inputs change. Crisp rules would instead switch abruptly at a single boundary value and oscillate. Fuzzy reasoning therefore tolerates vague expert statements, noisy sensors and incomplete measurements, at the price of needing defuzzification to act.

**Conclusion:** fuzzy rules and reasoning let expert systems use human-style graded judgments instead of brittle yes/no boundaries.`,

fuzzyinfer: `The **fuzzy inference process** turns fuzzy rules and imprecise inputs into a crisp decision through a standard pipeline. It is the reasoning core of a fuzzy expert system and of fuzzy controllers in appliances and vehicles.

**Process**

1. **Fuzzification:** crisp inputs are mapped to membership degrees in fuzzy sets (e.g. temperature 29°C is 0.7 *warm*, 0.3 *hot*).
2. **Rule evaluation:** each rule's antecedent is matched; its firing strength is the minimum (or product) of the memberships.
3. **Implication and aggregation:** each rule clips or scales its consequent fuzzy set by its firing strength, and all consequents are combined into one output fuzzy set.
4. **Defuzzification:** the combined fuzzy set is converted to a single crisp output, commonly by the centroid method.

Two classic inference methods organise this pipeline: **Mamdani** systems build output fuzzy sets from expert rules and defuzzify at the end, while **Sugeno** systems use crisp functional consequents, suiting control applications.

**Example:** a washing-machine controller fuzzifies load and dirtiness, fires rules such as "heavy and very dirty → long wash", aggregates them, and defuzzifies to a wash time.

**Conclusion:** fuzzify → match rules → aggregate → defuzzify is the complete fuzzy reasoning process.

See the fuzzy inference diagram above.`,

fuzzytypes: `**Fuzzy expert systems** come in several types depending on how their rules, reasoning and outputs are structured. Choosing the type depends on whether the goal is human-readable advice or precise control.

**Types of fuzzy expert systems**

| Type | Idea | Suited for |
|---|---|---|
| Mamdani-type | Fuzzy sets in and fuzzy sets out, defuzzified at the end | Interpretable decision advice, expert judgments |
| Sugeno-type | Fuzzy antecedents with crisp formula consequents | Control, optimisation, fast computation |
| Tsukamoto-type | Consequents are fuzzy sets with monotonic membership functions | Smooth control outputs |
| Pure fuzzy system | All inputs and outputs are fuzzy sets | Theoretical or linguistic reasoning |
| Fuzzy controller | Closed-loop Mamdani/Sugeno system sensing outputs and adjusting | Appliances, vehicles, industrial control |

A **fuzzy controller** is the practical, deployed form: sensors provide inputs, the inference process computes a control action, actuators apply it, and the loop repeats — as in camera auto-focus, elevator dispatching and washing machines.

**Example:** an air-conditioner uses a Mamdani-type system to explain settings in words ("warm → medium fan"), while a Sugeno-type elevator controller computes the optimal car assignment numerically.

**Conclusion:** the types differ in consequent form and purpose, from interpretable advice to closed-loop control.`,

strategicgrid: `The **strategic impact grid** (McFarlan's grid) classifies applications by two questions: how important is the application to current operations, and how important is it to future competitiveness? Plotting systems on this grid tells management where IT investment is merely supporting, where it is a factory necessity, where it is a turnaround opportunity, and where it is truly strategic.

**The four quadrants**

1. **Support:** low current and low future impact — routine office and transaction systems; keep them cheap and reliable.
2. **Factory:** high current, low future impact — operations depend on them daily, but they give no advantage; they must simply never fail.
3. **Turnaround:** low current, high future impact — promising applications (a new DSS prototype) that management should fund and watch.
4. **Strategic:** high current and high future impact — systems that the business strategy itself depends on; invest aggressively.

**Example:** a bank's core banking system sits in Factory, its new mobile-lending DSS is Turnaround, and a proven credit-scoring DSS that shapes lending policy is Strategic.

**Conclusion:** the strategic impact grid prioritises DSS/IS investment by separating operational necessities from competitive weapons.

**Illustration:** draw a 2×2 grid — future impact vertical, current impact horizontal — labelling Support, Factory, Turnaround and Strategic.`,

costbenefit: `**Cost-effectiveness analysis** compares the costs of a DSS (or its alternatives) with the effectiveness it achieves, especially where benefits cannot sensibly be priced in money. It is a standard part of the DSS feasibility study.

**How it is done**

1. **List full lifecycle costs:** development or licensing, data preparation, hardware/cloud, integration, training, support and maintenance — not just purchase price.
2. **Define effectiveness measures:** decision time saved, forecast error reduced, bad loans avoided, or cases processed per staff-hour.
3. **Compute ratios:** cost per unit of effect for each alternative (build vs buy vs do nothing).
4. **Compare and decide:** choose the alternative with acceptable effect at lowest cost, or best effect within budget, while checking risks and strategic fit.

**a) Cost-effectiveness in practice:** a hospital comparing three triage DSS options may pick the one reducing average waiting time most per rupee spent, even if a costlier system is marginally faster.

**Conclusion:** when benefits resist pricing, cost-effectiveness still imposes discipline: every alternative must state its costs and its measurable effect.`,

execdss: `An **executive DSS** (also called an executive information/support system) is a DSS tailored to senior executives: highly summarised, visual, external-data-rich and available on demand rather than through analysts. It answers "where do we stand, what is changing, and what needs my attention?" rather than modelling one decision in depth.

Typical features are exception reports and traffic lights, drill-down from company totals to branch detail, trend charts, news and competitor feeds, and briefing books for meetings. Because executives have minutes, not hours, design favours defaults, graphics and push alerts over query power.

**b) Executive DSS in practice:** a bank CEO opens one screen showing deposits, non-performing loans and recovery against target by province, taps a red indicator to drill into the responsible branches, and receives the same pack automatically before the Monday meeting.

**Conclusion:** an executive DSS trades analytical depth for instant, trustworthy situational awareness at the top of the organisation.

**Illustration:** draw a single executive dashboard with KPI tiles, trend sparkline and exception list.`,

};

export const dssBank = bank;
