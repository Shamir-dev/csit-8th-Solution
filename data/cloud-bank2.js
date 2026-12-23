// More shared answer blocks for Cloud Computing (merged with cloud-bank.js in cloud-papers.js).
export const bank2 = {

secissues: `Security is the biggest concern when organisations move to the cloud, because their data and applications run on infrastructure owned by someone else and shared with other customers.

The risks come from the provider's side, from other tenants and from the customer's own mistakes. They are usually grouped as threats, challenges and risks.

**Major threats and issues**
- **Data breach:** unauthorised access to confidential data, for example through weak access control.
- **Data loss:** accidental deletion, provider failure or a missing backup.
- **Account hijacking:** stolen passwords give attackers control of cloud accounts.
- **Insecure interfaces and APIs:** weak authentication in APIs exposes services.
- **Denial of service (DoS/DDoS):** the service is flooded and becomes unavailable.
- **Insider threat:** a careless or malicious employee of the customer or provider.
- **Multitenancy risks:** attacks between tenants on shared hardware, such as VM escape and side-channel attacks.
- **Vendor lock-in:** data and applications that are hard to move to another provider.
- **Compliance and data location:** laws may restrict where data can be stored.
- **Loss of control and visibility:** the customer cannot see or manage the underlying infrastructure.

| Threat | Effect | Example |
|---|---|---|
| Data breach | Loss of privacy | Misconfigured storage bucket made public |
| Account hijacking | Misuse of resources | Phishing of an admin password |
| DDoS | Downtime | Flood of requests to a web service |
| Insider threat | Data theft | Administrator copies customer records |

**Responsibility:** under the shared responsibility model, the provider secures the infrastructure, and the customer secures its own data, identities and configurations.

**Conclusion:** these risks can be reduced by encryption, strong access control, monitoring, backups and a careful choice of provider with a clear SLA.`,

secarch: `A **cloud security architecture** is the overall design of the controls, technologies and policies that protect cloud systems. It places security at every layer, from the physical data centre up to the application, so that a weakness in one layer does not expose the whole system.

Because customers and providers share the work, the design starts with the shared responsibility model: the provider protects the infrastructure, and the customer protects its data, users and configuration.

**Layers of the security architecture**
- **Physical layer:** secure data centres, access control, power and fire protection.
- **Network layer:** firewalls, virtual private networks, network segmentation and DDoS protection.
- **Host and virtualization layer:** hardened hypervisors, patched VMs and VM isolation.
- **Application layer:** secure coding, web application firewalls and API security.
- **Data layer:** encryption, backup and data loss prevention.
- **Identity layer:** authentication, role-based access and multi-factor login.
- **Monitoring layer:** logging, intrusion detection and incident response.

**Guidelines and principles**
- **Defence in depth:** use several layers of control, not one.
- **Least privilege:** give users only the access they need.
- **Separation of duties:** no single person controls a whole process.
- **Zero trust:** verify every request, whether inside or outside the network.
- **Encryption everywhere:** protect data at rest and in transit.
- **Secure by design and fail-safe defaults:** deny access unless allowed.
- **Auditability and compliance:** keep logs and follow legal standards.
- **Redundancy:** backups and failover for recovery.

**Trust:** customers decide how far to trust the provider using certifications (ISO 27001, SOC 2), SLAs and audits.

**Example:** a bank's cloud design puts web servers in a public subnet behind a firewall, databases in a private subnet with encrypted storage, and logs every admin action.

**Conclusion:** a layered, principle-based design reduces risk and builds customer trust.`,

secmech: `Cloud providers and customers use a set of technical and administrative controls, called security mechanisms, to protect data, applications and infrastructure. No single mechanism is enough, so they are combined.

**Main security mechanisms**
- **Identity and access management (IAM):** authentication with passwords and multi-factor login, and authorisation with role-based access control.
- **Encryption:** data is encrypted at rest (disk, database) and in transit (TLS/SSL), with careful key management.
- **Firewalls and network segmentation:** security groups and virtual private clouds restrict traffic.
- **Intrusion detection and prevention (IDS/IPS):** detect and block attacks.
- **Virtual machine security:** hardened hypervisors, patching and isolation of VMs.
- **Logging and auditing:** records of actions for investigation and compliance.
- **Backup and disaster recovery:** copies of data in other locations.
- **Anti-malware and patch management:** remove known weaknesses.
- **Data masking and tokenisation:** hide sensitive values.
- **DDoS protection and secure APIs:** keep services available and safe.
- **Compliance and certification:** ISO 27001, SOC 2 and audits.

| Mechanism | What it protects against |
|---|---|
| IAM and MFA | Unauthorised access |
| Encryption | Data theft and eavesdropping |
| Firewall, segmentation | Network attacks |
| IDS/IPS | Intrusions |
| Backup | Data loss |
| Logging | Undetected misuse |

**Example:** a company stores customer data in an encrypted database, allows only the billing role to read it, and records every access in an audit log.

**Conclusion:** combining these mechanisms gives defence in depth, so that a failure of one control is covered by another.`,

secmon: `**Security monitoring** is the continuous collection and analysis of events from cloud systems to detect attacks, misuse and policy violations as early as possible. It lets a provider or customer respond before serious damage is done.

In the cloud this is harder than in a private data centre because resources are virtual, change quickly and are shared, so monitoring must be automated.

**How security monitoring is done**
1. **Collect data:** logs from VMs, applications, network flows, firewalls and cloud API calls (for example AWS CloudTrail, Azure Monitor).
2. **Centralise:** send the logs to one place, such as a SIEM (Security Information and Event Management) system.
3. **Analyse and correlate:** rules and machine learning find patterns such as repeated failed logins or unusual data transfer.
4. **Detect:** IDS/IPS, file-integrity checks and vulnerability scans raise alerts.
5. **Alert and respond:** notify the security team, block the source, isolate the VM and start the incident response plan.
6. **Report and improve:** keep reports for audits and update the rules.

**What is monitored**
- User and administrator activity.
- Network traffic and VM behaviour.
- Configuration changes and unpatched software.
- Resource use, such as sudden spikes.

**Challenges**
- Multitenancy limits visibility into the shared layers.
- Customers depend on the provider for some logs.
- Data volume is large and short-lived resources leave little evidence.

**Example:** an alert fires when an account logs in from two countries within minutes, and the account is locked while it is checked.

**Conclusion:** continuous monitoring with central logging and quick response is the main way to detect threats in the cloud.`,

secdataapp: `Data and applications are what attackers want most, so cloud security gives them special protection. The customer must apply these controls even when the provider secures the infrastructure.

**Data security**
- **Encryption:** data is encrypted at rest and in transit, with keys kept in a key management service.
- **Access control:** role-based permissions and multi-factor authentication allow only approved users.
- **Backup and recovery:** regular copies stored in other regions.
- **Data masking and tokenisation:** hide sensitive fields from developers and testers.
- **Data loss prevention (DLP):** block leaks of confidential data.
- **Data location and deletion:** keep data in permitted regions and erase it securely when no longer needed.

**Application security**
- **Secure development life cycle:** security reviews and code testing from the start.
- **Input validation:** prevents SQL injection and cross-site scripting.
- **Web application firewall (WAF):** filters malicious web requests.
- **Strong authentication and session control.**
- **API security:** tokens, rate limits and encrypted calls.
- **Patching and vulnerability scanning:** fix known weaknesses quickly.
- **Container and image security:** use trusted base images.

| | Data security | Application security |
|---|---|---|
| Focus | Confidentiality, integrity | Code and web flaws |
| Key tools | Encryption, DLP, backup | WAF, code scan, patching |
| Threat | Breach, loss | Injection, XSS |

**Example:** a cloud web shop encrypts card data, puts a WAF in front of its site, and scans each new release for vulnerabilities.

**Conclusion:** protecting both the data and the application, with the customer taking its share of responsibility, keeps a cloud system secure.`,

secvm: `A **virtual machine (VM)** is a software computer that runs on a shared physical server under a hypervisor. VM security means protecting the VMs, the hypervisor beneath them, and the data that moves between them.

Since many tenants' VMs share the same hardware, one weak VM or hypervisor can put the others at risk, so isolation is the central goal.

**Main threats to VMs**
- **VM escape:** malicious code breaks out of a VM to attack the hypervisor or other VMs.
- **Inter-VM attacks:** attacks through shared memory, cache or network.
- **Hypervisor compromise:** control of the hypervisor gives control of all VMs.
- **VM sprawl:** forgotten, unpatched VMs.
- **Snapshot and image theft:** stored VM images exposing data.
- **Insecure migration:** data intercepted during live migration.

**How VM security is enforced**
- **Harden and patch the hypervisor** and the VM operating systems, and disable unused services.
- **Isolation:** separate VLANs, virtual firewalls and security groups.
- **Access control:** limit who can create, start, snapshot or migrate VMs, with multi-factor login.
- **Secure images:** build VMs from trusted, scanned templates and encrypt stored images.
- **Monitoring:** host-based IDS and anti-malware inside the VM, with central logs.
- **Secure live migration:** encrypt the traffic and authenticate hosts.
- **Trusted boot:** hardware support such as TPM checks that the VM and hypervisor are not altered.
- **Lifecycle control:** delete unused VMs and their disks.

**Example:** a provider keeps each customer's VMs in separate virtual networks, encrypts the VM disks, and deletes the data when a VM is terminated.

**Conclusion:** strong isolation, a hardened hypervisor and good management keep VMs safe in a shared cloud.`,

secaas: `**Security as a Service (SECaaS)** is a cloud model in which a provider delivers security functions over the internet on a subscription basis, so that customers do not have to buy and run their own security tools.

It grew from managed security services and fits the SaaS model: the provider updates and operates the tools, and the customer uses them through a console.

**Features provided under SECaaS**
- **Identity and access management:** single sign-on, multi-factor authentication and user provisioning.
- **Anti-malware and anti-virus:** scanning of endpoints and files.
- **Web and email security:** filtering of spam, phishing and harmful sites.
- **Intrusion detection and prevention:** monitoring traffic for attacks.
- **Security information and event management (SIEM):** central logging and alerts.
- **Vulnerability and penetration scanning:** finding weak points.
- **Encryption and key management:** protection of data in storage and transit.
- **DDoS protection:** absorbing attack traffic.
- **Business continuity and disaster recovery:** backup and failover.
- **Compliance and audit support:** reports for standards such as ISO 27001.

**Benefits**
- Pay-per-use, with no upfront cost.
- Access to expert staff and the latest threat data.
- Automatic updates and quick scaling.

**Limitations**
- Customers must trust the provider with sensitive logs and data.
- Less control and possible vendor lock-in.

**Example:** a small company uses a cloud email filter and a cloud firewall instead of buying appliances.

**Conclusion:** SECaaS gives small and large organisations strong security at lower cost and effort.`,

soa: `**Service-Oriented Architecture (SOA)** is a design approach in which an application is built from separate, reusable services that communicate over a network using standard interfaces. Each service performs one business function, such as payment or inventory.

SOA developed in the 2000s to connect different systems inside enterprises. Cloud computing extends the same idea, because cloud resources and applications are themselves offered as services.

**Main elements**
- **Service provider:** creates and publishes the service.
- **Service consumer:** finds and uses the service.
- **Service registry:** a directory where services are listed and found (UDDI).
- **Standards:** XML, SOAP, WSDL and REST for communication and description.

**Principles:** loose coupling, reusability, interoperability, statelessness, discoverability and composability.

**Why SOA is good for developing cloud applications**
- **Reuse:** a service is written once and used by many applications.
- **Loose coupling:** services can change or scale without breaking others.
- **Interoperability:** works across platforms and languages through open standards.
- **Scalability:** only the busy service needs more resources.
- **Faster development:** new applications are composed from existing services.
- **Natural fit:** cloud models (IaaS, PaaS, SaaS) are already services.
- **Integration:** connects legacy and cloud systems.

**Example:** an online shop uses separate payment, inventory and delivery services. The payment service can be moved to the cloud and used by the mobile app and the website.

| | Without SOA | With SOA |
|---|---|---|
| Structure | Single block | Independent services |
| Change | Affects everything | Affects one service |
| Reuse | Low | High |

**Conclusion:** SOA gives flexible, reusable and scalable applications, so it is a good base for the cloud.`,

loose: `**Loosely coupled components** are parts of an application that depend on each other as little as possible and communicate only through well-defined interfaces. If one part changes or fails, the others keep working.

In tightly coupled systems the parts call each other directly, so a change in one often breaks another. Cloud applications avoid this because the cloud scales and replaces parts all the time.

**How they are designed**
1. Divide the application into small, independent services (microservices) around business functions.
2. Let them communicate through APIs (REST) or message queues (for example Amazon SQS, Kafka) instead of direct calls.
3. Keep each service stateless, with its data in a shared store.
4. Put load balancers in front of services so instances can be added or removed.
5. Deploy each service separately in containers or VMs.

**Why they are used**
- **Scalability:** scale only the busy component.
- **Fault isolation:** a failure does not spread.
- **Independent updates:** teams release changes without redeploying everything.
- **Reuse:** services serve many applications.
- **Elasticity and cost:** resources match demand per component.
- **Technology freedom:** each component can use its own language or database.

| | Tightly coupled | Loosely coupled |
|---|---|---|
| Dependency | High | Low |
| Failure | Spreads | Contained |
| Scaling | Whole application | Per component |
| Change | Risky | Easy |

**Example:** in an online shop, the order service puts a message in a queue, and the payment service reads it when ready. If payment is slow, orders are still accepted.

**Conclusion:** loose coupling makes cloud applications flexible, scalable and resilient.`,

loadbal: `**Load balancing** is the process of distributing incoming requests or work across several servers or resources so that no single one becomes overloaded. It is a basic technique for keeping cloud services fast and available.

A cloud application may receive thousands of requests at once. Instead of buying one very large server, several smaller servers share the work behind a load balancer.

**Why it is needed**
- Better performance and shorter response time.
- High availability, because traffic avoids failed servers.
- Scalability, because servers can be added when demand grows.
- Efficient use of resources.

**How load balancing is done**
1. Users send requests to one address, owned by the load balancer.
2. The balancer checks which servers are healthy (health checks).
3. It chooses a server using an algorithm.
4. It forwards the request and returns the reply.
5. With auto scaling, it adds or removes servers automatically.

**Common algorithms**
| Algorithm | How it chooses |
|---|---|
| Round robin | Servers in turn |
| Weighted round robin | More requests to stronger servers |
| Least connections | Server with fewest active connections |
| IP hash | Same client always goes to the same server |
| Least response time | Fastest server |

**Types:** hardware balancers, software balancers (NGINX, HAProxy) and cloud services (Amazon ELB, Azure Load Balancer). Balancing may work at network level (layer 4) or application level (layer 7), and globally through DNS.

**Example:** three web servers sit behind a balancer. If one fails its health check, requests go only to the other two.

**Conclusion:** load balancing keeps cloud applications responsive, available and scalable.`,

aneka: `**Aneka** is a cloud application platform developed by Manjrasoft for building and running .NET-based applications on a cloud. It can use many kinds of resources, such as desktop machines, clusters and public clouds, and it supports several programming models.

Aneka works as middleware. It hides the difference between the underlying machines and offers common services for scheduling, storage, accounting and security, so developers can focus on the application.

**Aneka container**
- The container is the basic deployment unit, installed on every node.
- It hosts the services of that node and manages their life cycle.
- A node may act as a **master** (scheduling and management) or as a **worker** (execution).
- The container connects to a Platform Abstraction Layer (PAL) that hides the operating system.

**Architecture: three layers of services**

**1. Fabric services (lowest layer)**
- Provide access to the resources and the node's hardware.
- Include hardware profiling, which collects information about CPU and memory, and dynamic resource provisioning, which adds nodes from public clouds when load rises.

**2. Foundation services (middle layer)**
- Offer common functions needed by all applications.
- Include membership and directory (which nodes exist), resource reservation, storage management, accounting and billing, licensing, security (authentication and authorisation), and monitoring and reporting.

**3. Application services (top layer)**
- Support the programming models and run the user's work.
- Include scheduling services and execution services for the models.

**Programming models supported:** thread model, task model, MapReduce model and parameter sweep.

| Layer | Role | Examples |
|---|---|---|
| Fabric | Resource access | Hardware profiling, provisioning |
| Foundation | Common services | Storage, accounting, security |
| Application | Run applications | Scheduling, execution |

**How the layers work together:** a user submits an application, the application services schedule it, the foundation services check permissions and record usage, and the fabric services provide the nodes that run it.

**Illustration:** draw three stacked boxes (application, foundation, fabric) inside a container box on each node, and show several containers joined by a network.

**Typical use**
- Scientific simulations, rendering and data analysis run as tasks on a mix of campus PCs and public cloud nodes.
- An organisation first uses its own machines and adds cloud nodes only when the workload rises, keeping cost low.
- Billing and accounting services record each user's consumption.

**Example:** a research group submits 500 simulation jobs as tasks. The scheduler spreads them across 20 worker containers and adds extra cloud nodes if the deadline is near.

**Advantages:** supports multiple programming models, uses mixed resources and offers billing and accounting.

**Limitations:** it is mainly for .NET and needs setup of nodes.

**Conclusion:** Aneka's layered container architecture lets a mix of machines work together as one cloud platform.`,

ec2: `**Amazon EC2 (Elastic Compute Cloud)** is an Infrastructure-as-a-Service from Amazon Web Services that provides resizable virtual servers, called instances, in the cloud. A user can start, stop and resize servers within minutes and pays for the time used.

EC2 was launched in 2006 and is one of the services that started the public cloud. Each instance starts from an Amazon Machine Image (AMI) that holds the operating system and software.

**Features of EC2**
- **Instance types:** general purpose, compute optimised, memory optimised, storage optimised and GPU types.
- **AMIs:** ready templates to launch servers quickly.
- **Elastic IP:** a fixed public address that can be moved between instances.
- **EBS storage:** persistent block storage attached to instances.
- **Security groups:** virtual firewalls for each instance.
- **Auto Scaling and Elastic Load Balancing:** change the number of instances with demand.
- **Regions and availability zones:** servers placed in many locations for reliability.
- **Pricing options:** on-demand, reserved and spot instances.
- **Key pairs:** secure login to instances.

**Steps to launch an instance:** choose an AMI, select an instance type, set the network and security group, add storage, create a key pair and launch.

**Example:** a college runs its admission website on an EC2 instance and adds more instances during the application period.

**Conclusion:** EC2 gives flexible and scalable computing without owning hardware.`,

s3: `**Amazon S3 (Simple Storage Service)** is an object storage service of AWS that stores any amount of data over the internet. Data is stored as objects (a file plus its metadata) inside containers called buckets.

A **bucket** is a top-level container for objects. Its name must be globally unique across all AWS users, because the name becomes part of the web address. An object is identified by a key, which is its name inside the bucket.

**Addressing of a bucket**
- **Path-style:** https://s3.amazonaws.com/bucket-name/object-key
- **Virtual-hosted style:** https://bucket-name.s3.amazonaws.com/object-key
- The region can be added to the address, and a bucket name has 3 to 63 lowercase characters.

**How a bucket is created**
1. Sign in to the AWS console and open S3.
2. Choose Create bucket.
3. Enter a globally unique bucket name.
4. Select the region.
5. Set access settings (keep Block Public Access on unless needed).
6. Optionally enable versioning and encryption.
7. Choose Create bucket, then upload objects.
The command line can do the same with: aws s3 mb s3://my-bucket

**Features**
- High durability and availability, with data copied across facilities.
- Versioning, lifecycle rules and storage classes to cut cost.
- Access control through policies and encryption.

**Example:** a news site stores its images in a bucket and serves them through the web address of each object.

**Conclusion:** buckets organise data in S3, and their globally unique names form the address of every object.`,

appengine: `**Google App Engine** is a Platform-as-a-Service from Google that lets developers build and host web applications on Google's infrastructure without managing servers. It scales automatically with traffic and charges for the resources used.

Developers write code in supported languages (Python, Java, Go, Node.js, PHP, Ruby), and the platform handles the servers, load balancing and scaling.

**Core components**
- **Runtime environment:** a sandbox in which the application runs safely and is isolated from others.
- **Application servers and front end:** receive requests and route them to instances.
- **Scheduler and auto scaling:** start or stop instances according to load.
- **Datastore (Firestore/Datastore):** a scalable NoSQL database for application data.
- **Services:** memcache, mail, task queues, cron jobs, URL fetch and user authentication.
- **SDK and local server:** tools to build and test locally.
- **Admin console:** monitoring, logs and version management.

**How developers use it**
1. Write the application and a configuration file (app.yaml).
2. Test it on the local development server.
3. Deploy with a command such as gcloud app deploy.
4. The platform hosts it at a public address and scales it.
5. Monitor logs and traffic, and release new versions.

**Environments:** the standard environment uses sandboxed runtimes with fast scaling, and the flexible environment runs containers with more freedom.

**Example:** a start-up deploys a booking site on App Engine, and the platform adds instances during a rush.

**Conclusion:** App Engine lets developers concentrate on code, while Google handles hosting and scaling.`,
};
