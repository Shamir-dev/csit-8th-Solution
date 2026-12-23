// Remaining shared answer blocks for Cloud Computing.
export const bank3 = {

azure: `**Microsoft Azure** is Microsoft's public cloud platform. It offers infrastructure, platform and software services from data centres around the world, and it can connect with an organisation's own systems to form a hybrid cloud.

Azure started in 2010 as a platform for web and worker roles, and it now covers computing, storage, networking, databases and analytics. Customers pay for what they use.

**Main services under the Azure platform**
- **Compute:** Virtual Machines, App Service for web apps, Cloud Services (web and worker roles) and Azure Functions for serverless code.
- **Storage:** Blob, Table, Queue, File and Disk storage.
- **Networking:** Virtual Network, Load Balancer, Traffic Manager, VPN Gateway and CDN.
- **Databases:** Azure SQL Database and Cosmos DB (NoSQL).
- **Identity and security:** Azure Active Directory (Microsoft Entra ID) and Key Vault.
- **Integration:** Service Bus for messaging between applications.
- **Management and monitoring:** Azure Portal, Resource Manager and Azure Monitor.
- **Analytics and AI:** Synapse Analytics and machine learning services.

| Category | Example service | Use |
|---|---|---|
| Compute | Virtual Machines | Run servers |
| Storage | Blob | Store files |
| Database | Azure SQL | Relational data |
| Messaging | Service Bus | Connect applications |

**Example:** a company hosts its website on App Service, keeps images in Blob storage and customer data in Azure SQL.

**Conclusion:** Azure combines IaaS, PaaS and SaaS in one platform.`,

azurestore: `**Azure Storage** is Microsoft's cloud storage platform for data of many types. It is durable and highly available, because data is copied several times inside Azure data centres, and it is reached over HTTP/HTTPS.

All data is kept in a storage account, which gives a unique namespace, and the customer pays for the amount stored and accessed.

**Storage services**
- **Blob storage:** stores unstructured data such as images, video, documents and backups. Types are block blobs (files), append blobs (logs) and page blobs (VM disks).
- **Table storage:** a NoSQL key-attribute store for structured, non-relational data such as user profiles.
- **Queue storage:** holds messages (up to 64 KB each) so that application parts can communicate asynchronously.
- **File storage:** shared file systems accessible over the SMB protocol, for lift-and-shift of file servers.
- **Disk storage:** managed disks that attach to virtual machines.

**Redundancy options**
- **LRS** (locally redundant): copies in one data centre.
- **ZRS** (zone redundant): copies across zones.
- **GRS** (geo-redundant): a second copy in a distant region.

| Service | Data | Example |
|---|---|---|
| Blob | Unstructured objects | Photos, backups |
| Table | NoSQL records | User profiles |
| Queue | Messages | Order processing |
| File | Shared files | Office shares |

**Example:** a news site keeps images in Blob storage, and a queue passes uploaded images to a resizing service.

**Conclusion:** Azure Storage offers scalable, secure and flexible storage for different kinds of data.`,

azureshell: `**Azure Cloud Shell** is a browser-based command-line environment inside the Azure portal. It lets administrators manage Azure resources from any device without installing tools on their own machine.

Cloud Shell is already signed in with the user's Azure account, and it offers a choice of shells.

**Features of Azure Cloud Shell**
- Supports **Bash** and **PowerShell**.
- Comes with Azure CLI, Azure PowerShell, Git, text editors and common tools pre-installed.
- Keeps files in a persistent Azure Files share, so scripts remain between sessions.
- Can be opened from the portal or from shell.azure.com.
- **Example command:** az vm list shows all virtual machines.

**Azure monitoring services**

Azure Monitor is the central service for collecting and analysing data about the health and performance of Azure resources and applications.
- **Metrics:** numbers such as CPU use collected at regular intervals.
- **Logs and Log Analytics:** event data searched with queries.
- **Application Insights:** monitors the performance and errors of web applications.
- **Alerts and action groups:** send email, SMS or start an action when a threshold is crossed.
- **Dashboards and workbooks:** charts of the collected data.
- **Autoscale:** adds or removes instances according to metrics.
- **Service Health:** reports Azure outages that affect the customer.

| Tool | Purpose |
|---|---|
| Cloud Shell | Manage resources by commands |
| Azure Monitor | Collect and analyse data |
| Alerts | Notify on problems |

**Conclusion:** Cloud Shell simplifies management, and Azure Monitor keeps the system healthy and visible.`,

appbiz: `Cloud computing now supports most of the software that businesses and ordinary users depend on. Organisations use it to avoid buying servers, and consumers use it through apps without noticing.

**Business applications**
- **Customer relationship management (CRM):** Salesforce keeps customer, sales and support data online.
- **Productivity and collaboration:** Microsoft 365, Google Workspace, Zoom and Slack.
- **Enterprise resource planning (ERP) and accounting:** SAP and Oracle cloud ERP, QuickBooks Online.
- **E-commerce:** online shops hosted on cloud servers that scale for festival sales.
- **Backup and disaster recovery:** copies of company data in remote regions.
- **Analytics and big data:** processing sales and customer data on rented clusters.
- **Development and testing:** temporary environments created and deleted on demand.

**Consumer applications**
- **Email and storage:** Gmail, Google Drive, Dropbox, iCloud.
- **Social networking:** Facebook, Instagram and WhatsApp serve billions of users.
- **Streaming:** Netflix and YouTube deliver video from cloud servers.
- **Maps and navigation:** Google Maps.
- **Online games and music:** Spotify, cloud gaming.
- **Mobile banking and payments:** eSewa, Khalti and bank apps use cloud back ends.

| Type | Benefit |
|---|---|
| Business | Lower cost, scalability, access from anywhere |
| Consumer | Free or cheap access, sync across devices |

**Example:** a retailer uses Salesforce for customers and AWS for its website, scaling servers up in festival season.

**Conclusion:** cloud platforms make powerful applications available to organisations of every size and to everyday users.`,

appsci: `Scientific research often needs very large computing power and storage for short periods. Cloud computing supplies this on demand, so researchers can run big experiments without owning a supercomputer.

Many science problems are data-parallel and can be split into independent jobs, which suits the cloud well.

**Scientific applications**
- **Healthcare and bioinformatics:** genome sequencing, protein folding, drug discovery and medical image analysis.
- **Remote patient monitoring:** analysis of ECG and sensor data.
- **Astronomy:** processing telescope images and sky surveys.
- **Particle physics:** analysing the huge event data of experiments such as CERN's.
- **Climate and weather:** running forecasting and climate models.
- **Geoscience and remote sensing:** processing satellite images and earthquake simulation.
- **Chemistry and engineering:** simulations of molecules and structures.

**Benefits**
- Instant, elastic computing that is paid for only during the run.
- Easy sharing of data and results between research teams.
- Programming models such as MapReduce and task models make parallel analysis simple.
- Lower cost than running a private cluster.

**Challenges:** moving very large data sets takes time and money, some software needs special licences, and sensitive data raises privacy issues.

**Example:** a research group runs thousands of genome comparisons as independent tasks on rented cloud nodes and finishes in hours instead of weeks.

**Conclusion:** the cloud gives scientists affordable, scalable and shareable computing for data-intensive research.`,

ecg: `**Remote ECG monitoring** means recording a patient's heart signals (electrocardiogram) away from the hospital and analysing them automatically. Cloud computing supports it because ECG data arrives continuously and analysis needs elastic computing power.

Heart patients can be at home or on the move, while doctors receive results in near real time. A cloud-based design keeps the analysis scalable for thousands of patients.

**How the system works**
1. **Sensing:** a wearable ECG sensor records the heart signal.
2. **Transmission:** a smartphone or gateway sends the data over the internet to the cloud.
3. **Storage:** the cloud stores the signals and links them to the patient's record.
4. **Analysis:** cloud nodes (for example, tasks on a platform such as Aneka) filter noise, detect the heartbeats and classify rhythms to find arrhythmia.
5. **Alert and report:** abnormal results trigger alerts to the doctor, the patient or an ambulance, and normal results go to a dashboard.
6. **Archive:** data is kept for later comparison.

**Benefits**
- Early detection of problems and fewer hospital visits.
- Elastic computing, so many patients are handled at once.
- Doctors can view results from anywhere.
- Pay-per-use cost.

**Challenges:** patient privacy and security, delay and loss of connection, and sensor accuracy.

**Example:** an elderly patient wears a patch sensor. An irregular rhythm at night is detected within seconds and the cardiologist is alerted.

**Conclusion:** cloud computing makes continuous, low-cost and scalable heart monitoring possible.`,

props: `Cloud computing has a set of defining properties that distinguish it from traditional hosting. The US National Institute of Standards and Technology (NIST) lists five essential characteristics, and other properties are widely recognised.

These properties explain why the cloud is flexible and cost effective for users and efficient for providers.

**Essential properties**
- **On-demand self-service:** users create servers or storage by themselves, without calling the provider.
- **Broad network access:** services are available over the network from phones, laptops and other devices.
- **Resource pooling (multitenancy):** the provider serves many customers from a shared pool, with isolation between them.
- **Rapid elasticity:** resources expand or shrink automatically with demand and seem unlimited.
- **Measured service:** usage is metered, so customers pay only for what they consume.

**Other common properties**
- **Virtualization:** hardware is abstracted into virtual machines.
- **Scalability and reliability:** replicated data centres keep services running.
- **Automation:** provisioning and management are done by software.
- **Service orientation:** everything is delivered as a service.
- **Cost model:** operating expense instead of capital expense.

| Property | Example |
|---|---|
| Self-service | Launch a VM from a web console |
| Elasticity | Add servers during a sale |
| Measured service | Bill per hour of CPU |

**Conclusion:** these properties together give the cloud its on-demand, scalable and pay-per-use nature.`,

challenges: `Moving to the cloud brings benefits, but organisations meet technical, legal and organisational difficulties when they adapt. Understanding them helps in planning the move.

Most challenges come from handing control of data and systems to another party and relying on the internet.

**Main challenges**
- **Security and privacy:** data is stored outside the organisation and shared infrastructure may be attacked.
- **Compliance and data location:** laws may require data to remain in a country.
- **Vendor lock-in and interoperability:** moving between providers is hard because of different formats and APIs.
- **Availability and downtime:** services depend on provider uptime and a stable internet connection, which can be weak in some regions.
- **Performance and latency:** distance and shared resources can slow applications.
- **Cost management:** pay-per-use bills can grow unexpectedly without monitoring.
- **Migration and integration:** moving legacy applications and linking them with cloud services is complex.
- **Skills gap:** staff need training in cloud tools.
- **Loss of control and SLAs:** customers depend on the provider's promises.

| Challenge | Way to reduce |
|---|---|
| Security | Encryption, access control |
| Lock-in | Open standards, multi-cloud |
| Cost | Budgets and monitoring |
| Downtime | Redundancy, backups |

**Example:** a bank keeps sensitive data on a private cloud and uses a public cloud for non-sensitive tasks.

**Conclusion:** careful planning, a good SLA and staff training reduce these challenges.`,

adoption: `**Cloud adoption** is the process by which an organisation moves its applications, data and IT services to cloud platforms, and changes its processes and skills to use them. It may be partial, such as moving email, or complete.

The decision is a business choice as much as a technical one, because it changes how IT is paid for and managed.

**Factors that lead organisations to adopt the cloud**
- **Cost saving:** no large hardware purchase and lower maintenance, since expense becomes pay-as-you-go.
- **Scalability and flexibility:** capacity grows with demand.
- **Business agility:** new services start in days, not months.
- **Remote work and mobility:** staff reach systems from anywhere.
- **Disaster recovery and reliability:** backup in other regions.
- **Access to new technology:** analytics, AI and automation.
- **Competitive pressure:** rivals already use the cloud.
- **Reduced IT burden:** the provider handles updates.

**Steps in adoption**
1. Assess applications and set goals.
2. Choose the service and deployment models.
3. Run a pilot project.
4. Migrate in stages.
5. Optimise cost and performance, and govern security.

**Barriers:** security worries, legal limits, staff skills and integration with old systems.

**Example:** a university moves email and learning management to the cloud first, then its student records.

**Conclusion:** the factors above push organisations toward the cloud, but a planned approach is needed to succeed.`,

paas: `**Platform as a Service (PaaS)** is a cloud model in which the provider supplies a ready platform for developing, testing, deploying and managing applications. The developer works only on the application and its data, while the provider manages servers, operating system and runtime.

PaaS sits between IaaS and SaaS, and it speeds up development because the environment is already prepared.

**Services provided under PaaS**
- **Application hosting and runtime:** an environment that runs code in languages such as Java, Python and .NET.
- **Development tools:** SDKs, online editors, version control and build or deployment pipelines.
- **Database services:** managed relational and NoSQL databases.
- **Middleware and messaging:** queues, caches and integration services.
- **Automatic scaling and load balancing:** capacity adjusts to traffic.
- **Monitoring and logging:** health and performance of the application.
- **Security and identity services:** authentication and access control.
- **API management and analytics.**

**Examples:** Google App Engine, Microsoft Azure App Service, Heroku, AWS Elastic Beanstalk and Salesforce Force.com.

**Advantages:** faster development, lower cost and no server administration, and teams can collaborate on one platform.

**Limitations:** platform lock-in, limited control over the environment and a dependence on the provider's supported languages.

| | User manages | Provider manages |
|---|---|---|
| PaaS | Application, data | OS, runtime, servers, storage |

**Conclusion:** PaaS lets developers concentrate on code while the provider handles the platform.`,

gridcloud: `**Grid computing** links many independent computers, often owned by different organisations and located in different places, to work together on one large problem, such as a scientific calculation. **Cloud computing** delivers computing resources as on-demand services over the internet, using shared and virtualized data centres.

Grid computing came first, in the 1990s, for scientific research, and cloud computing grew from it with commercial and virtualization support. Both use many machines, but their goals and models differ.

**Comparison**

| | Grid computing | Cloud computing |
|---|---|---|
| Main aim | Solve one large problem by sharing resources | Provide services on demand |
| Ownership | Many organisations, loosely joined | A provider owns the resources |
| Users | Scientists and researchers | Businesses and the public |
| Virtualization | Little | Essential |
| Resource management | Batch scheduling, queues | Automatic provisioning |
| Scalability | Fixed by participating nodes | Elastic and almost unlimited |
| Billing | Mostly free or shared | Pay-per-use |
| Access | Special middleware and certificates | Web console and API |
| Examples | Globus, SETI@home | AWS, Azure |

**Self-service provisioning**
- The customer creates and configures resources, such as servers and storage, through a portal or API without human help from the provider.
- Steps: log in, choose the resource, set its size, launch, and use it within minutes.
- Benefits: speed, lower cost of administration and freedom to experiment.
- Example: launching an EC2 server from the AWS console.

**Multitenancy**
- Many customers (tenants) share the same physical resources and software, while their data and processes stay logically separate.
- It is achieved by virtualization, separate accounts and access control.
- Benefits: higher utilisation and lower prices.
- Risks: possible leaks between tenants and noisy neighbours, which are handled by isolation and quotas.
- Example: many companies run VMs on the same server of a public cloud.

**Other differences in brief**
- Grid applications are often tied to specific middleware, while cloud services are reached through standard web interfaces.
- Grid jobs run in batch queues and may wait, while cloud resources are available at once.
- A grid is built mostly for high-performance computing, while a cloud serves many workloads such as websites, databases and analytics.

**Example:** SETI@home uses volunteers' idle computers in a grid style, while a start-up rents EC2 servers and pays by the hour in the cloud style.

**Conclusion:** grid computing shares resources for large scientific jobs, while cloud computing packages resources as flexible, billed services using self-service provisioning and multitenancy.`,

elasticip: `An **Elastic IP address** is a static, public IPv4 address that is designed for cloud computing, as offered by Amazon Web Services. It belongs to the customer's account instead of a particular server, so it stays the same even when servers change.

Normal public addresses of cloud instances change when an instance is stopped and restarted. This is a problem for websites and services that must stay reachable at a fixed address.

**How an Elastic IP works**
1. **Allocate:** the customer requests an address from the provider's pool.
2. **Associate:** the address is attached to an instance or network interface, and traffic to that address reaches the instance.
3. **Remap:** if the instance fails, the address is quickly attached to another instance, and users do not notice a change.
4. **Release:** an address that is no longer needed is returned to the pool.

**Uses**
- Hosting a public web server with a fixed address and DNS record.
- Fast failover to a standby server.
- Running services that need a whitelisted IP.

**Points to remember**
- An address that is allocated but not in use may be charged for.
- The number of addresses per region is limited by default.

| | Ordinary public IP | Elastic IP |
|---|---|---|
| Owner | Instance | Account |
| After restart | Changes | Stays |
| Remapping | Not possible | Possible |

**Example:** a shop's website at one Elastic IP is moved to a new server in seconds when the old server fails.

**Conclusion:** Elastic IP provides a stable, remappable address that supports reliability.`,

soaplan: `Designing a Service-Oriented Architecture needs careful planning, because services will be reused by many applications and are hard to change once users depend on them. The planning prepares the business, technology and people for the new architecture.

The goal is to define the right services, with clear interfaces, and to provide the infrastructure to run and manage them.

**Planning requirements for SOA design**
- **Business goals and scope:** decide which processes need services and what the benefits are.
- **Service identification and granularity:** define services around business functions, neither too big nor too small.
- **Service contracts and interfaces:** describe each service clearly, using WSDL or REST specifications.
- **Standards and protocols:** choose XML, SOAP, REST, HTTP and message formats for interoperability.
- **Infrastructure:** an enterprise service bus (ESB), a service registry, servers and network capacity.
- **Security:** authentication, authorisation, encryption and message-level security.
- **Governance:** policies for ownership, versioning, testing and approval of services.
- **Integration of legacy systems:** wrap old applications as services.
- **Performance and SLAs:** response time, availability and monitoring.
- **Skills and organisation:** train staff and set up a team.

| Requirement | Reason |
|---|---|
| Granularity | Reuse and performance |
| Standards | Interoperability |
| Governance | Control and versioning |
| Security | Protect shared services |

**Example:** a bank plans separate customer, account and payment services and a registry, and sets rules for versioning.

**Conclusion:** good planning of services, standards, security and governance makes an SOA reusable and manageable.`,

msp: `A **Managed Service Provider (MSP)** is a company that remotely manages a customer's IT infrastructure and systems, such as servers, networks, security and backup, for a regular subscription fee. The customer buys a service level instead of hiring its own staff.

MSPs grew in the late 1990s as organisations found it costly to run their own IT. They monitor systems from remote centres and fix problems before users notice.

**Typical MSP services:** network and server monitoring, backup, security management, help desk, and software updates.

**Evolution from MSP to cloud computing**
- **Before 1990s:** in-house IT and break-fix support, paid by the incident.
- **Application service providers (ASPs):** hosted software for rent, but with little scale.
- **MSPs:** remote management with monthly fees and service level agreements (SLAs).
- **Virtualization and utility computing:** providers pooled hardware and billed by use.
- **Cloud providers:** MSP ideas, such as subscription billing, SLAs and remote operation, were combined with self-service, elasticity and virtualization.

| | MSP | Cloud provider |
|---|---|---|
| Resources | Often the customer's own | Provider's shared pool |
| Provisioning | By request | Self-service, instant |
| Billing | Contract | Pay-per-use |
| Scalability | Limited | Elastic |

**Link:** the cloud model took the MSP's remote, service-based approach and added shared, virtualized, on-demand infrastructure.

**Example:** a small firm used an MSP to monitor its servers and later moved the servers to a cloud provider that offers the same management as a service.

**Conclusion:** MSPs prepared businesses and technology for the cloud service model.`,

nids: `A **Network Intrusion Detection System (NIDS)** watches network traffic for signs of attack, such as port scans and malicious packets, and raises alerts. In the cloud, placing a NIDS is harder because networks are virtual, shared and change often.

A good deployment must see the traffic between virtual machines, not just traffic at the edge of the data centre.

**Approaches to deploying NIDS in the cloud**
- **VM-based (host) deployment:** each VM runs an IDS agent or sensor. It sees the VM's traffic, but each customer must manage it.
- **Hypervisor or virtual-switch deployment:** the IDS sits at the hypervisor, so it can monitor all traffic between VMs, including traffic that never leaves the host.
- **Perimeter (provider-level) deployment:** sensors at the gateway or firewall of the cloud network watch incoming and outgoing traffic.
- **Traffic mirroring:** copies of the traffic from virtual networks are sent to an IDS appliance for analysis.
- **Distributed deployment with central management:** many sensors send alerts to one console or SIEM.
- **IDS as a service:** a provider offers detection as a managed cloud service.

**Detection methods:** signature-based (known attacks) and anomaly-based (unusual behaviour).

| Approach | Strength | Weakness |
|---|---|---|
| VM-based | Detailed per VM | Hard to manage, uses VM resources |
| Hypervisor | Sees inter-VM traffic | Needs provider support |
| Perimeter | Simple | Misses internal traffic |
| Distributed | Wide coverage | Complex |

**Conclusion:** a layered mix of VM, hypervisor and perimeter sensors gives the best view of cloud traffic.`,

disaster: `A **cloud disaster** is an event that damages or disables a cloud data centre or service, such as fire, flood, earthquake, power failure, a major cyber attack or a human or software error. Because many customers share the cloud, the effects can be wide.

Cloud providers therefore plan recovery from the start, using redundancy and backups in several places.

**Impacts of cloud disasters**
- **Service downtime:** applications and websites become unavailable.
- **Data loss:** information is destroyed if no copy exists elsewhere.
- **Financial loss:** lost sales, penalties and recovery cost.
- **Reputation damage and loss of customer trust.**
- **Legal and compliance problems** when data is lost or exposed.

**How redundancy supports recovery**
- **Geographic redundancy:** data and services are replicated in data centres in different regions, so a local disaster does not stop the service. If one site fails, traffic is switched (failover) to another.
- **Organisational redundancy:** a customer uses more than one provider or an independent backup organisation (multi-cloud), so the failure or collapse of one company does not stop the business.

**Recovery measures:** regular backups, replication, failover plans and testing.
- **RTO (recovery time objective):** how fast service must return.
- **RPO (recovery point objective):** how much data loss is acceptable.

| Strategy | Recovery speed | Cost |
|---|---|---|
| Backup and restore | Slow | Low |
| Warm standby | Fast | Medium |
| Active-active in two regions | Immediate | High |

**Example:** a company keeps live copies of its database in two regions and a backup with a second provider.

**Conclusion:** geographic and organisational redundancy keep services running after a disaster.`,

trust: `**Trust architecture** is the part of cloud design that lets customers, providers and services decide whom and what they can rely on. In the cloud a customer hands data to an outside party, so trust must be built through technology and agreements, not assumed.

A security architecture protects through technical controls, and a trust architecture adds proof that those controls are in place and working.

**Elements of a trust architecture**
- **Identity and federation:** every user, VM and service is authenticated, and trusted identity providers allow single sign-on across domains.
- **Trusted computing:** hardware features such as a TPM check, through attestation, that a server or VM has not been altered before it joins the network.
- **Policy-based trust:** access depends on rules and on the trust level of the requester.
- **Assurance and certification:** SLAs, audits and certificates (ISO 27001, SOC 2) prove the provider's controls.
- **Transparency:** logs and reports let customers verify what happens to their data.
- **Reputation and trust scores:** past behaviour of providers and services is used to rank them.

**How it protects service networks**
- Unverified nodes and VMs are kept out of the network.
- Malicious or low-trust services are blocked or isolated.
- Every access is checked against policy and recorded.

| | Security architecture | Trust architecture |
|---|---|---|
| Focus | Technical controls | Confidence and proof |
| Examples | Firewalls, encryption | Attestation, audits, SLAs |

**Conclusion:** together, security and trust architecture protect cloud service networks from both attack and misplaced reliance.`,

distcloud: `**Distributed cloud computing** is a model in which a provider runs its public cloud services in several physical locations, such as regional sites, city sites and the customer's own premises, while managing them all centrally as one cloud. It brings cloud services closer to where data is produced and used.

It grew from the limits of a few huge data centres: long distance causes delay, and laws may require data to stay inside a country. Regional and edge nodes solve both problems.

**Architecture (layers)**
- **Central cloud and control plane:** the provider's main regions hold the management, orchestration, billing and update services that control every node.
- **Regional and distributed cloud nodes:** smaller sites that run compute, storage and network services in many cities or on customer premises.
- **Edge layer:** micro data centres and gateways near users, devices and sensors for real-time work.
- **Network fabric:** software-defined networking (SDN) and secure links join all sites.
- **Orchestration and APIs:** one console and API deploy, monitor and update workloads on any site.
- **Security and governance:** common identity, encryption, policy and compliance controls.

| Layer | Role | Example |
|---|---|---|
| Central cloud | Control and management | Main region |
| Distributed nodes | Local service delivery | City or customer site |
| Edge | Real-time processing | Factory gateway |

**Benefits:** low latency, data sovereignty, resilience and less bandwidth use. **Examples:** AWS Outposts and Local Zones, Azure Arc, Google Distributed Cloud.

**Conclusion:** the architecture keeps central control while delivering cloud services locally.`,
};
