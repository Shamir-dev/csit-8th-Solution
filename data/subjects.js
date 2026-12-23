export const subjects = [
  { slug: "advanced-database", name: "Advanced Database", code: "CSC461", marks: "Full marks 60 + 20 + 20", credit: "3 credit hrs", units: [
    { title: "Enhanced Entity Relationship Model and Relational Model", hrs: 8, topics: "ER model revised; subclasses, superclasses, inheritance; specialization and generalization and their constraints; union types; aggregation; relational model revised; converting ER and EER to relational; SQL and advanced features; file structures, hashing and indexing." },
    { title: "Object and Object Relational Databases", hrs: 10, topics: "Object database concepts; object database extensions to SQL; ODMG object model and ODL; object database conceptual design; OQL; language binding in the ODMG standard." },
    { title: "Query Processing and Optimization", hrs: 7, topics: "Concept of query processing; query trees and heuristics for optimization; choice of query execution plans; cost-based optimization." },
    { title: "Distributed Databases, NOSQL Systems, and BigData", hrs: 12, topics: "Distributed database concepts and advantages; fragmentation, replication and allocation; types and architectures; NOSQL systems; CAP theorem; document, key-value, column and graph systems; BigData; MapReduce; Hadoop." },
    { title: "Advanced Database Models, Systems, and Applications", hrs: 8, topics: "Active databases and triggers; temporal, spatial, multimedia and deductive database concepts; introduction to information retrieval and web search." },
  ] },
  { slug: "cloud-computing", name: "Introduction to Cloud Computing", code: "CSC467", marks: "Full marks 60 + 20 + 20", credit: "3 credit hrs", units: [
    { title: "Introduction to Cloud Computing", hrs: 6, topics: "Evolution; characteristics; types of cloud and cloud services; benefits and challenges; applications; cloud storage; service requirements; cloud and dynamic infrastructure; cloud adoption." },
    { title: "Cloud Computing Architecture", hrs: 6, topics: "PaaS, SaaS, IaaS; public, private, community and hybrid clouds; cloud design and implementation using SOA; security, trust and privacy." },
    { title: "Cloud Virtualization Technology", hrs: 10, topics: "Introduction and types of virtualization; implementation levels; benefits; server virtualization; virtualization software; types of hypervisor; load balancing; infrastructure requirements." },
    { title: "Cloud Programming Models", hrs: 12, topics: "Thread programming; task programming; Map-Reduce programming; parallel efficiency of MapReduce; enterprise batch processing using Map-Reduce; comparison of thread, task and Map-Reduce." },
    { title: "Cloud Security", hrs: 6, topics: "Security issues, challenges and risks; SaaS security; security monitoring; security architecture design; data and application security; virtual machine security; legal issues; multi-tenancy issues." },
    { title: "Cloud Platforms and Applications", hrs: 12, topics: "Web services; AppEngine; Azure platform; Aneka; open challenges; scientific applications; business and consumer applications." },
  ] },
  { slug: "gis", name: "Geographical Information System", code: "CSC468", marks: "Full marks 60 + 20 + 20", credit: "3 credit hrs", units: [
    { title: "Introduction to Geographic Information System (GIS)", hrs: 5, topics: "Overview, concepts and components of GIS; origin and history; functions and benefits; scope and applications; DBMS and the concept of spatial and attribute data." },
    { title: "Digital Mapping Concepts and Visualization", hrs: 5, topics: "Geographic features and attributes; thematic maps; map layers, scales and resolution; map outputs, elements, design and layout; map projection, coordinate systems and common projections; conversion among coordinate systems." },
    { title: "Spatial Data Structure and Database Design", hrs: 6, topics: "Geographic phenomena and data modeling; objects and fields; vector and raster data models; spatial relationships and topology; data formats and conversion; spatial database design and geodatabase." },
    { title: "Data Acquisition, Data Quality and Management", hrs: 9, topics: "Data capture methods; geo-referencing and digitization; data preparation, conversion and integration; spatial data quality and accuracy; GNSS; basics of remote sensing; integration of RS and GNSS data into GIS." },
    { title: "Spatial Analysis", hrs: 10, topics: "Vector analysis: geo-processing, overlay, buffering, network analysis; raster analysis: local, focal and zonal operations, re-sampling, mosaic and clip, distance; interpolation, geo-statistics, GIS modeling; GIS programming: Model Builder, Python script tools, customizing QGIS with Python." },
    { title: "Introduction to Spatial Data Infrastructure", hrs: 3, topics: "SDI concepts, components and trends; metadata and clearing house; system architecture for SDI interoperability; client-server architecture; SDI technologies; legal aspects." },
    { title: "Open GIS", hrs: 7, topics: "Open concept in GIS; open source software for spatial analysis; web based GIS; open source GIS data; GIS application case studies." },
  ] },
];

export const years = [
  { id: "model", label: "Model set" },
  ...["2082", "2081", "2080", "2079", "2078", "2075"].map((y) => ({ id: y, label: `${y} paper` })),
];
