// Shared answer blocks for Cloud Computing. Papers combine blocks, so repeated questions reuse the same text.
export const bank = {

def: `**Cloud computing** is the on-demand delivery of computing resources, such as servers, storage, databases, networking and software, over the internet with pay-as-you-use pricing. The user rents these resources instead of buying and managing physical hardware.

NIST describes it as a model for convenient, on-demand network access to a shared pool of configurable resources that can be provisioned with minimal management effort. The word "cloud" comes from the cloud symbol used in network diagrams to represent the internet.

**Example:** a start-up runs its website on Amazon EC2 and keeps files in S3, paying only for the hours and gigabytes it uses.

**Essential characteristics (NIST)**
- **On-demand self-service:** users provision resources without help from the provider.
- **Broad network access:** services are reached over the network from any device.
- **Resource pooling:** the provider's resources are shared among many users (multitenancy).
- **Rapid elasticity:** resources scale up or down quickly with demand.
- **Measured service:** usage is metered and billed accordingly.`,

evolution: `The idea of cloud computing grew slowly over six decades, as computing moved from shared central machines to shared services on the internet. Each stage solved a problem of the one before.

Early mainframes were expensive, so users shared them through time-sharing. Later, virtualization, the internet and grid computing made it possible to rent computing power as a utility, and Amazon's launch of EC2 and S3 in 2006 started the modern cloud.

| Period | Stage | Key idea |
|---|---|---|
| 1960s | Mainframe, time-sharing | Many users share one machine |
| 1970s | Virtual machines (IBM) | One machine runs several systems |
| 1990s | Client-server, internet | Applications reach users online |
| Late 1990s | Grid computing, ASPs | Distributed resources, hosted software (Salesforce, 1999) |
| 2000s | Utility computing | Pay for computing like electricity |
| 2006 | Amazon EC2, S3 | Public IaaS cloud begins |
| 2008-2010 | Google App Engine, Azure | PaaS clouds appear |
| 2010s onward | Mobile, containers, serverless | Cloud becomes the default platform |

**Example:** a company that once bought its own servers now rents virtual machines from a cloud provider.

**Conclusion:** cloud computing is the result of combining time-sharing, virtualization, grid and utility computing with fast internet.`,

advantages: `Cloud computing lets organisations use computing power as a service instead of owning it. This changes how they spend money and how quickly they can work.

The main benefits come from sharing resources among many customers, which the provider can manage more cheaply and securely than a single company.

**Major advantages**
- **Cost saving:** no large upfront purchase of hardware, since capital expense becomes pay-as-you-go operating expense.
- **Scalability and elasticity:** resources grow or shrink with demand, so there is no wasted capacity.
- **Accessibility:** services are available from any place and device with internet.
- **Reliability and recovery:** data is replicated across data centres, which supports backup and disaster recovery.
- **Automatic maintenance:** the provider handles updates, patches and hardware repair.
- **Speed and agility:** servers are ready in minutes, which shortens time to market.
- **Collaboration:** many users can work on the same files in real time.
- **Security and backup:** providers invest in firewalls, encryption and regular backups that small firms cannot afford alone.
- **Efficient resource use:** shared hardware reduces energy use and waste.

**Example:** an online shop adds extra servers for a festival sale and removes them afterwards, paying only for the days used.

**Conclusion:** lower cost, flexibility and reliability explain why many organisations move to the cloud.`,

services: `Cloud services are offered in three main models. They differ in how much of the technology stack the provider manages and how much the user manages.

**1. Infrastructure as a Service (IaaS)**
- The provider offers virtual machines, storage and networks, and the user installs the operating system and applications.
- The user has the most control and the most responsibility.
- Examples: Amazon EC2, Amazon S3, Microsoft Azure Virtual Machines, Google Compute Engine.

**2. Platform as a Service (PaaS)**
- The provider offers a ready platform with runtime, database and middleware for developing and hosting applications.
- The user manages only the application and its data.
- Examples: Google App Engine, Azure App Service, Heroku, AWS Elastic Beanstalk.

**3. Software as a Service (SaaS)**
- The provider offers a complete application used through a browser, and the provider manages everything.
- Examples: Gmail, Google Docs, Salesforce, Microsoft 365, Zoom.

| | IaaS | PaaS | SaaS |
|---|---|---|---|
| User manages | OS, runtime, apps, data | Apps, data | Only use |
| Provider manages | Hardware, virtualization | Plus OS and runtime | Everything |
| Users | System administrators | Developers | End users |
| Flexibility | Highest | Medium | Lowest |

**Illustration:** the service model diagram above shows who manages each layer.

**Example:** a college hosts its server on EC2 (IaaS), builds its portal on App Engine (PaaS), and uses Gmail (SaaS) for email.

**IaaS vs PaaS:** IaaS gives raw infrastructure that the user configures, while PaaS gives a prepared environment so that developers can focus only on code.`,

deploy: `A cloud deployment model describes who owns the cloud, who can use it and where it is located. Four models are common.

**1. Public cloud**
- Owned by a provider and open to the general public over the internet.
- Low cost and highly scalable, but less control over security.
- Examples: AWS, Microsoft Azure, Google Cloud.

**2. Private cloud**
- Used by one organisation only, either in its own data centre or hosted for it.
- More control, security and compliance, but higher cost.
- Example: a bank's internal cloud on OpenStack.

**3. Hybrid cloud**
- A combination of private and public clouds linked together so data and applications can move between them.
- Example: customer records stay on a private cloud, and a public cloud handles the festival traffic.

**4. Community cloud**
- Shared by several organisations with common needs, such as security or compliance rules, and costs are split.
- Example: a cloud shared by universities or government agencies.

| | Public | Private |
|---|---|---|
| Ownership | Provider | Single organisation |
| Cost | Low, pay-per-use | High |
| Control and security | Lower | Higher |
| Scalability | Very high | Limited |
| Example | AWS | Bank's own cloud |

**When to adopt hybrid or community clouds**
- **Hybrid:** when sensitive data must stay private, but peak demand needs cheap public capacity, or during a gradual move to the cloud.
- **Community:** when organisations with the same regulations or goals want to share costs and keep control, such as hospitals or ministries.`,

req: `Cloud service requirements are the qualities that a cloud service must provide so that customers can depend on it. They are usually written into the service level agreement (SLA).

A provider must balance these needs against cost, because stronger guarantees need more infrastructure.

**Main requirements**
- **Scalability and elasticity:** resources can grow or shrink with demand.
- **Availability and reliability:** the service stays up, for example 99.9% uptime, with backup and failover.
- **Performance:** fast response and low latency under load.
- **Security and privacy:** protection of data, identity management and encryption.
- **Interoperability and portability:** applications and data can move between providers without being locked in.
- **Manageability and monitoring:** tools for control, logging and usage reports.
- **Cost transparency:** clear pay-per-use billing.
- **Compliance:** following laws and standards for data protection.
- **Data management:** backup, recovery and data location control.

- **Support and service levels:** guaranteed response times and penalties if the SLA is not met.
- **Data location:** where data is stored matters for legal compliance.

**Example:** a hospital choosing a cloud checks that patient data is encrypted, that the SLA promises high availability, and that data stays within the country.

**Conclusion:** these requirements guide customers in choosing a provider and are the basis of the SLA.`,

virt: `**Virtualization** is the creation of a virtual version of a computing resource, such as a server, storage device or network, using software. It allows one physical machine to run several independent virtual machines (VMs), each with its own operating system.

It began with IBM mainframes in the 1960s and became widespread on x86 servers in the 2000s. A layer of software called a hypervisor divides the hardware among the VMs.

**Example:** one server with 64 GB of memory runs eight VMs of 8 GB each, instead of eight underused physical servers.

**Significance in cloud computing**
- **Resource pooling:** hardware is shared by many users (multitenancy).
- **Elasticity:** VMs are created or removed within minutes.
- **Isolation:** one user's failure or attack does not affect another's.
- **Better utilisation:** idle hardware is avoided, which lowers cost.
- **Migration:** running VMs move between hosts for balance and maintenance.

**Types of virtualization**
- **Hardware (server) virtualization:** many VMs on one server through a hypervisor.
- **Operating-system-level virtualization:** containers share one kernel (Docker).
- **Storage virtualization:** several storage devices appear as one pool (SAN).
- **Network virtualization:** virtual networks over physical ones (VLAN, SDN).
- **Desktop virtualization:** desktops run on a central server (VDI).
- **Application virtualization:** an application runs without full installation.

**Implementation levels**
1. **Hardware abstraction level:** the hypervisor runs directly on hardware (Xen, VMware ESXi).
2. **Instruction set architecture level:** an emulator translates the instructions of one processor for another (QEMU).
3. **Operating system level:** isolated containers on one OS kernel.
4. **Library (API) level:** a library imitates another system's API (WINE).
5. **User-application level:** a virtual machine runs one process, such as the Java Virtual Machine.

**Benefits:** lower hardware and energy cost, faster setup, easier backup and recovery, isolation, and flexible testing.

**Infrastructure requirements**
- Servers with multi-core processors that support virtualization (Intel VT-x, AMD-V) and large memory.
- Shared storage (SAN or NAS) for VM images and migration.
- A fast, reliable network.
- A hypervisor and management software.
- Backup, monitoring and security tools, and software licences.

**Advantages and limitations**
- Advantages: server consolidation, quick provisioning, isolation and easy migration.
- Limitations: performance overhead from the hypervisor, one hardware failure affecting many VMs, and the added security risk of VM escape.

**Example of use:** a university merges 20 lightly used lab servers into 4 virtualized hosts, saving power and space.

**Conclusion:** virtualization turns fixed hardware into flexible pooled resources, and it is the technology on which the cloud is built.`,

hyper: `A **hypervisor** (virtual machine monitor) is software that creates and runs virtual machines by sharing the physical hardware among them. It allocates CPU, memory and storage to each VM and keeps the VMs isolated from each other.

Hypervisors are classified by where they run, as Type 1 and Type 2.

**Type 1 (bare-metal) hypervisor**
- Runs directly on the hardware, with no host operating system.
- Gives high performance and strong security, so it is used in data centres and clouds.
- Examples: VMware ESXi, Microsoft Hyper-V, Xen.

**Type 2 (hosted) hypervisor**
- Runs as an application on a host operating system.
- Easy to install, but slower, since each request passes through the host OS.
- Used for desktops, testing and learning.
- Examples: Oracle VirtualBox, VMware Workstation, Parallels.

| | Type 1 | Type 2 |
|---|---|---|
| Runs on | Hardware | Host OS |
| Performance | High | Lower |
| Security | Stronger | Depends on host OS |
| Use | Data centres, cloud | Desktop, testing |
| Example | ESXi, Xen | VirtualBox |

**Illustration:** the hypervisor diagram above shows the layers of both types.

**Example:** a cloud provider runs thousands of customer VMs on Xen, while a student runs Ubuntu inside VirtualBox on Windows.

**Conclusion:** Type 1 hypervisors suit production clouds, and Type 2 hypervisors suit personal use.`,

mapred: `**MapReduce** is a programming model, introduced by Google, for processing very large data sets in parallel on a cluster of machines. Hadoop is its best-known open-source implementation.

The user writes only two functions, map and reduce. The framework splits the data, schedules the tasks, moves data between them and handles machine failures.

**How MapReduce works**
1. **Input and split:** the data is divided into blocks and given to map tasks.
2. **Map:** each map task reads records and emits intermediate (key, value) pairs.
3. **Shuffle and sort:** the pairs are grouped by key, sorted, and sent to the reducer that owns each key.
4. **Reduce:** each reducer combines the values of one key into a final result.
5. **Output:** the results are written to the file system.

**Example: word count for "to be or to be"**

| Stage | Result |
|---|---|
| Map | (to,1) (be,1) (or,1) (to,1) (be,1) |
| Shuffle and sort | be: [1,1] or: [1] to: [1,1] |
| Reduce | be 2, or 1, to 2 |

**Illustration:** the MapReduce diagram above shows this flow.

**Parallel efficiency**
- Speedup S = T1 / Tp, where T1 is the time on one machine and Tp the time on p machines.
- Efficiency E = S / p. A value near 1 means nearly all machines are doing useful work.
- Efficiency falls with uneven data (skew), shuffle traffic and start-up overhead.

**Enterprise batch processing with MapReduce**
- Large jobs such as log analysis, billing, report generation and data cleaning run on stored data without user interaction.
- Steps: load the data into distributed storage, write map and reduce functions, run the job on the cluster, collect the results.
- Failed tasks are re-run on other nodes, so long jobs complete reliably.

**Fault tolerance and scheduling**
- A master node assigns map and reduce tasks to workers and tracks their progress.
- If a worker fails, its tasks are run again on another worker, and slow tasks may be started on a second machine (speculative execution).
- A combiner can add up values at the mapper to reduce network traffic.
- Data locality: map tasks run on the node that holds the data block, which saves network bandwidth.

**Where it is used:** web indexing, log analysis, recommendation systems, sales reports and genome analysis.

**Advantages:** handles huge data, scales with machines, fault tolerant. **Limitations:** not suited to real-time or iterative work.

**Conclusion:** MapReduce hides the difficulty of parallel programming, and it suits large batch jobs in the cloud.`,

threadtask: `A **thread** is the smallest unit of execution within a process. Threads of one process share the same memory, but each has its own stack and program counter.

A **task** is a larger, independent unit of work that can run on any machine in a distributed system, and it does not share memory with other tasks. Both are programming models used in clouds, and Aneka supports them.

**Why multi-threading is used**
- Runs parts of a program in parallel on multi-core processors.
- Keeps programs responsive, for example while reading files.
- Uses CPU time that would otherwise be idle.
- Scales an application by using many cloud nodes.

**Thread programming in the cloud**
1. The developer writes the work in a thread function using a thread API (in Aneka, an AnekaThread that follows the familiar System.Threading model).
2. The thread objects are created and given to the cloud runtime instead of the local operating system.
3. The runtime sends each thread to a node in the cloud.
4. The program starts the threads and waits for them with join.
5. Results are collected, and the user pays only for the resources used.

**Task programming**
- The application is divided into independent tasks that are scheduled across nodes.
- Tasks communicate only through files or messages, so they suit bag-of-tasks problems such as rendering and simulations.

| | Thread | Task | Map-Reduce |
|---|---|---|---|
| Granularity | Fine | Coarse | Data-parallel |
| Memory | Shared | Separate | Separate |
| Communication | Shared variables | Files, messages | Key-value pairs |
| Best for | Parallel code in one app | Independent jobs | Huge data processing |
| Failure handling | Programmer | Re-run task | Automatic |

**Example:** matrix multiplication can use threads for each row, while rendering 100 images is a set of 100 tasks.

**Issues in thread programming**
- Synchronisation is needed when threads share data, using locks or semaphores.
- Deadlocks and race conditions can occur if threads are not coordinated.
- In the cloud, threads run on remote nodes, so shared memory is simulated by the runtime and communication costs more.

**Advantages of task programming**
- Simple to scale across many nodes.
- A failed task can be re-run without affecting others.
- No locking is needed, because tasks do not share memory.

**Applications:** scientific simulation, image rendering, Monte Carlo analysis and batch conversion.

**Conclusion:** threads give fine-grained parallelism with shared memory, and tasks give coarse-grained parallelism over many machines.`,
};
