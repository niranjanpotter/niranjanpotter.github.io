/* Interactive Learning Studio for niranjanpotter.github.io
 * Features:
 * 1. Role-Based Study Roadmaps (Developer, Senior/Lead, Architect, 48-Hr Crash Course)
 * 2. Active-Recall Flashcards + Weak-Spots / Bookmark Deck (all 464 Q&As)
 * 3. 6 Interactive Visual Concept Labs (Play / Step-by-Step runtime tracers)
 * 4. 15 "Spot the Bug" Real MuleSoft Production Challenges
 * 5. Daily 5-Question Sprint + Local Study Streak
 */
(function initLearningStudio() {
  'use strict';

  var STORAGE_KEY = 'ms_learning_studio_v1';

  var ROADMAPS = {
    dev: {
      name: 'MuleSoft Developer (0–3 yrs)',
      desc: 'Master Mule 4 flows, DataWeave 2.0, Error Handling, Batch, MUnit & core connectors.',
      mods: [
        { id: 'mod-a', label: 'A. 2-Min Pitch & API-Led' },
        { id: 'mod-o', label: 'O. API-Led & RAML' },
        { id: 'mod-r', label: 'R. DataWeave 2.0 Core (4)' },
        { id: 'mod-qq', label: 'QQ. Adv DW Functions (8)' },
        { id: 'mod-ww', label: 'WW. DW Practice Lab (29)' },
        { id: 'mod-xx', label: 'XX. DW Lab Part 2 (75)' },
        { id: 'mod-l', label: 'L. Error Handling' },
        { id: 'mod-g', label: 'G. Scatter-Gather' },
        { id: 'mod-h', label: 'H. ForEach & Parallel' },
        { id: 'mod-i', label: 'I. Batch Processing' },
        { id: 'mod-k', label: 'K. Choice & Async' },
        { id: 'mod-p', label: 'P. MUnit & Mocking' },
        { id: 'mod-b', label: 'B. Salesforce & Bulk 2.0' },
        { id: 'mod-x', label: 'X. Core Connectors' }
      ]
    },
    senior: {
      name: 'Senior Dev / Tech Lead (3–7 yrs)',
      desc: 'CloudHub 2.0, Anypoint MQ, ObjectStore v2, OAuth/JWT, Production Incidents & Traps.',
      mods: [
        { id: 'mod-w', label: 'W. CloudHub 1.0 vs 2.0' },
        { id: 'mod-pp', label: 'PP. CloudHub Topology' },
        { id: 'mod-m', label: 'M. Anypoint MQ & DLQ' },
        { id: 'mod-n', label: 'N. ObjectStore v2 & TTL' },
        { id: 'mod-d', label: 'D. OAuth 2.0 & JWT' },
        { id: 'mod-j', label: 'J. Until Successful' },
        { id: 'mod-c', label: 'C. Platform Events & CDC' },
        { id: 'mod-e', label: 'E. AWS S3/SQS/DynamoDB' },
        { id: 'mod-q', label: 'Q. Production Standards' },
        { id: 'mod-z', label: 'Z. 20 Prod Scenarios' },
        { id: 'mod-yy', label: 'YY. Interview Rescue (21)' },
        { id: 'mod-cc', label: 'CC. Top 20 Traps' },
        { id: 'mod-qq', label: 'QQ. Adv DW Functions' },
        { id: 'mod-ss', label: 'SS. Late-2026 (4.13/TLS)' },
        { id: 'mod-uu', label: 'UU. CH2/RAML/DW Live' },
        { id: 'mod-vv', label: 'VV. 2027 Cutoffs & Arch' }
      ]
    },
    architect: {
      name: 'Integration Architect (7+ yrs)',
      desc: 'Discovery, Competitor Objections, Governance, Multi-Region DR, Agentforce/MCP & Whiteboard.',
      mods: [
        { id: 'mod-dd', label: 'DD. Discovery Framework' },
        { id: 'mod-ee', label: 'EE. vs Competitors' },
        { id: 'mod-oo', label: 'OO. Platform Governance' },
        { id: 'mod-aa', label: 'AA. Live Whiteboard' },
        { id: 'mod-y', label: 'Y. Java 17 & Agentforce' },
        { id: 'mod-bb', label: 'BB. 2026 AI & MCP' },
        { id: 'mod-f', label: 'F. SAP + Salesforce E2E' },
        { id: 'mod-s', label: 'S. Utility Platform Case' },
        { id: 'mod-rr', label: 'RR. Consulting Q&As' },
        { id: 'mod-tt', label: 'TT. Deloitte/Genpact' },
        { id: 'mod-ss', label: 'SS. Late-2026 Scenarios' },
        { id: 'mod-vv', label: 'VV. 2027 Cutoffs & Agent 2.0' },
        { id: 'mod-zz', label: 'ZZ. RAML vs OAS & 15 Scenarios' },
        { id: 'mod-aaa', label: 'AAA. DW 2.0 Complete Stdlib' },
        { id: 'mod-bbb', label: 'BBB. DW Part 3 & FinOps (20)' },
        { id: 'mod-ccc', label: 'CCC. Top 15 X vs Y (VM vs JMS)' }
      ]
    },
    crash: {
      name: '48-Hour Crash Course',
      desc: 'Interview tomorrow? Hit the highest-ROI modules, traps, cheat sheets, and mock panel.',
      mods: [
        { id: 'mod-a', label: 'A. 2-Minute Pitch' },
        { id: 'mod-tips', label: 'STAR Day Strategy' },
        { id: 'mod-t', label: 'T. Quick Cheat Sheet' },
        { id: 'mod-cc', label: 'CC. Top 20 Traps' },
        { id: 'mod-z', label: 'Z. 20 Prod Scenarios' },
        { id: 'mod-yy', label: 'YY. Interview Rescue (21)' },
        { id: 'mod-u', label: 'U. Global Company Q&As' },
        { id: 'mod-ss', label: 'SS. Late-2026 Cutoffs' },
        { id: 'mod-vv', label: 'VV. 2027 Deadlines (15)' },
        { id: 'mod-zz', label: 'ZZ. RAML vs OAS & 15 Scenarios' },
        { id: 'mod-aaa', label: 'AAA. DW 2.0 Complete Stdlib' },
        { id: 'mod-bbb', label: 'BBB. DW Part 3 & FinOps (20)' },
        { id: 'mod-ccc', label: 'CCC. Top 15 X vs Y (VM vs JMS)' }
      ]
    }
  };

  var VISUAL_LABS = [
    {
      id: 'event',
      title: '1. Mule 4 Event Anatomy',
      subtitle: 'Watch what happens to Payload, Attributes & Variables across a Flow Ref vs HTTP Request.',
      steps: [
        { step: 'Step 1', name: 'HTTP Listener', sub: 'POST /orders?env=prod', log: 'Event created:\n  payload    = {"orderId":"ORD-101","total":250}\n  attributes = {queryParams:{env:"prod"}, headers:{"x-corr-id":"abc"}}\n  vars       = {}' },
        { step: 'Step 2', name: 'Set Variable', sub: 'vars.origOrder', log: 'Variable stored safely outside payload:\n  vars.origOrder = "ORD-101"\n  payload & attributes unchanged.' },
        { step: 'Step 3', name: 'Flow Reference', sub: 'Same Mule Event', log: 'Flow-Ref crosses into Subflow/Private Flow:\n  payload    = PRESERVED\n  attributes = PRESERVED\n  vars       = PRESERVED (mutable in child!)' },
        { step: 'Step 4', name: 'HTTP Request (External)', sub: 'Transport Barrier!', log: 'HTTP Request returns from SAP/Salesforce:\n  payload    = REPLACED by external response\n  attributes = REPLACED by HTTP statusCode=200 & response headers\n  vars       = PRESERVED! (vars.origOrder still = "ORD-101")' },
        { step: 'Step 5', name: 'Transform (DW 2.0)', sub: 'Immutable Output', log: 'DataWeave builds new immutable payload using vars.origOrder + response.\nRule: Always save needed attributes (like correlationId) into vars BEFORE calling any outbound connector.' }
      ]
    },
    {
      id: 'error',
      title: '2. Error Handling Tracer',
      subtitle: 'Compare On Error Continue (returns 200) vs On Error Propagate (bubbles 500) across Try/Private/Main.',
      steps: [
        { step: 'Step 1', name: 'Main Flow', sub: 'Calls Private Flow', log: 'Main Flow invokes Private Flow via Flow Reference.\nHTTP Listener defaults:\n  Success -> 200 OK | Error -> 500 Server Error' },
        { step: 'Step 2', name: 'Private Flow Fails', sub: 'HTTP:TIMEOUT raised', err: true, log: 'Outbound HTTP Request throws HTTP:TIMEOUT.\nExecution halts immediately and jumps to Private Flow Error Handler.' },
        { step: 'Step 3A', name: 'If On Error Continue', sub: 'Swallows error!', log: 'ON ERROR CONTINUE:\n  - Sets fallback payload {"status":"cached"}\n  - Returns SUCCESS to Main Flow!\n  - Main Flow CONTINUES next processor and replies HTTP 200 OK.\n  (Trap: Never use Continue if caller must know the call failed!)' },
        { step: 'Step 3B', name: 'If On Error Propagate', sub: 'Bubbles error up', err: true, log: 'ON ERROR PROPAGATE:\n  - Logs error & sets error payload\n  - Re-throws error to Main Flow Error Handler\n  - Main Flow skips remaining processors and returns HTTP 500/502.' },
        { step: 'Step 4', name: 'Best Practice', sub: 'Global Error Handler', log: 'Rule: Use On Error Propagate in System/Process flows for 5xx failures.\nUse On Error Continue only in Try scopes for intentional graceful fallbacks (e.g., cache hit or optional enrichment).' }
      ]
    },
    {
      id: 'batch',
      title: '3. Batch Job 3 Phases',
      subtitle: 'Understand Load & Dispatch, Process/Aggregator, On Complete, and the vars vs recordVars trap.',
      steps: [
        { step: 'Phase 1', name: 'Load & Dispatch', sub: 'Splits array -> Queues', log: 'Input: 100,000 Salesforce records.\nMule splits payload into persistent disk-backed Batch Queues (zero OOM).\nFlow vars set BEFORE Batch Job are read-only snapshots.' },
        { step: 'Phase 2A', name: 'Batch Step 1 (16 Threads)', sub: 'blockSize=100', log: '16 threads process blocks of 100 records concurrently.\nEach record gets its own isolated recordVars (vars created inside a step stay scoped to that record!).' },
        { step: 'Phase 2B', name: 'Batch Aggregator', sub: 'size=200 (Bulk Upsert)', log: 'Aggregator collects 200 transformed records into 1 array -> fires 1 Salesforce Bulk/DB Bulk Insert instead of 200 single calls (200x faster!).' },
        { step: 'Phase 2C', name: 'Failed Records Step', sub: 'acceptPolicy=ONLY_FAILURES', err: true, log: 'Records that threw errors in Step 1 are routed to a dedicated Failure Step -> written to Anypoint MQ DLQ / S3 error CSV without stopping the other 99,990 records!' },
        { step: 'Phase 3', name: 'On Complete', sub: 'BatchJobResult ONLY', log: 'TRAP ALERT: Neither payload nor individual recordVars exist in On Complete!\nOnly payload = BatchJobResult {loadedRecords:100000, successfulRecords:99990, failedRecords:10}.' }
      ]
    },
    {
      id: 'concurrency',
      title: '4. ForEach vs Parallel vs Scatter-Gather',
      subtitle: 'See thread execution, payload mutation, and error behavior side by side.',
      steps: [
        { step: 'Pattern 1', name: 'ForEach', sub: '1 Thread · Sequential', log: 'ForEach: Processes items 1 by 1 on a single thread.\n- Preserves original payload AFTER scope ends!\n- Stops immediately on first item error.\n- Best for: Strict ordering or low-volume (<50 items).' },
        { step: 'Pattern 2', name: 'Parallel ForEach', sub: 'Multi-Thread · Same Route', log: 'Parallel ForEach: Runs the SAME route concurrently across array elements (set maxConcurrency=10 to protect downstream APIs!).\n- Output = ordered array of Mule Messages.\n- Wait: Fails entire scope if any item fails unless wrapped in Try.' },
        { step: 'Pattern 3', name: 'Scatter-Gather', sub: 'Multi-Thread · Distinct Routes', log: 'Scatter-Gather: Broadcasts 1 message to N DIFFERENT routes (e.g., Route 0 = Salesforce, Route 1 = SAP, Route 2 = Stripe).\n- Output = Object { "0": msg0, "1": msg1, "2": msg2 }.\n- Latency = slowest route (not sum of all routes).' },
        { step: 'Interview Rule', name: 'How to Choose', sub: '1-Sentence Answer', log: 'Say this in interviews:\n"Same logic on many items -> Parallel ForEach (or Batch >10k).\nDifferent APIs for one request -> Scatter-Gather.\nStrict sequential order -> ForEach."' }
      ]
    },
    {
      id: 'ch2',
      title: '5. CloudHub 1.0 vs CloudHub 2.0',
      subtitle: 'Compare legacy EC2 Workers + DLB vs Kubernetes Replicas + Private Space Ingress.',
      steps: [
        { step: 'CH 1.0', name: 'Dedicated AWS EC2', sub: '0.1 / 0.2 / 1 vCore Workers', log: 'CloudHub 1.0:\n- Provisions full AWS EC2 VM per worker (slow 3-5 min start).\n- Requires VPC + Dedicated Load Balancer (DLB) + Static IPs.\n- Hard-capped worker sizing.' },
        { step: 'CH 2.0', name: 'Managed Kubernetes Pods', sub: 'Replicas (0.1 to 4 vCore)', log: 'CloudHub 2.0:\n- Lightweight containerized replicas on managed EKS.\n- Fast startup, built-in Rolling Zero-Downtime deployments.\n- Supports fractional replicas (0.1, 0.2, 0.5, 1, 2, 4 vCore).' },
        { step: 'Networking', name: 'Private Space + Ingress', sub: 'No DLB needed!', log: 'CloudHub 2.0 replaces VPC + DLB with Anypoint Private Space:\n- Built-in Ingress Controller with path-based routing & mTLS.\n- Native AWS Transit Gateway / VPN / PrivateLink.\n- Outbound static IPs automatically assigned per Private Space.' },
        { step: 'Sizing Rule', name: 'HA & Clustering', sub: '2+ Replicas + Clustering', log: 'Production Rule:\nAlways deploy >= 2 replicas across Availability Zones.\nEnable "Run in Runtime Clustering Mode" for shared ObjectStore / VM / primaryNodeOnly SFTP polling!' }
      ]
    },
    {
      id: 'mq',
      title: '6. Anypoint MQ & DLQ Circuit Breaker',
      subtitle: 'Follow MANUAL Ack, In-Flight Lock, Redelivery Count, and Dead Letter Queue replay.',
      steps: [
        { step: 'Step 1', name: 'Publisher -> Exchange', sub: 'Fan-out to Queues', log: 'Order PAPI publishes event to Anypoint MQ Exchange.\nExchange fans out copies to Billing Queue, Shipping Queue & Analytics Queue independently.' },
        { step: 'Step 2', name: 'Subscriber (MANUAL Ack)', sub: 'acknowledgementTimeout=120s', log: 'Subscriber pulls message with MANUAL acknowledgement.\nMessage enters IN-FLIGHT state (invisible to other replicas while processing).' },
        { step: 'Step 3', name: 'Downstream SAP 503', sub: 'NACK -> Redelivery', err: true, log: 'SAP is down (503). Subscriber calls NACK (or lets ack timeout expire).\nMessage returns to queue; deliveryCount increments (1 -> 2 -> 3).' },
        { step: 'Step 4', name: 'DLQ Routing', sub: 'maxDeliveries=5', log: 'After 5 failed attempts, Anypoint MQ automatically moves the poison message to order-events-dlq.\nMain queue stays unblocked for healthy orders!' },
        { step: 'Step 5', name: 'Idempotent Replay', sub: 'OSv2 Dedup Key', log: 'Once SAP recovers, Replay Flow drains DLQ -> checks ObjectStore v2 idempotencyKey (orderId) -> commits safely with zero duplicates.' }
      ]
    }
  ];

  var BUG_CHALLENGES = [
    {
      title: 'Batch Job On Complete NullPointer',
      tag: 'Batch Processing',
      code: '<batch:on-complete>\n  <logger message="#[payload.orderId ++ \' processed for \' ++ vars.customerName]" />\n</batch:on-complete>',
      opts: [
        'payload is BatchJobResult (not an order) and recordVars are gone in On Complete',
        'Logger cannot concatenate strings with ++ in Mule 4',
        'Batch On Complete only runs when failedRecords == 0'
      ],
      ans: 0,
      explain: 'In Batch On Complete, payload is ALWAYS a BatchJobResult object (loadedRecords, successfulRecords, failedRecords), never an individual record, and per-record vars are out of scope.'
    },
    {
      title: 'API Returns HTTP 200 Even When Downstream Fails',
      tag: 'Error Handling',
      code: '<flow name="get-account-sapi">\n  <http:listener config-ref="HTTP_Config" path="/accounts"/>\n  <http:request config-ref="SAP_Config" path="/sap/acc"/>\n  <error-handler>\n    <on-error-continue type="ANY">\n      <set-payload value=\'{"error":"SAP Failed"}\'/>\n    </on-error-continue>\n  </error-handler>\n</flow>',
      opts: [
        'http:request is missing a method="GET" attribute',
        'on-error-continue marks the flow as SUCCESS so HTTP Listener sends 200 OK',
        'set-payload cannot output JSON inside an error handler'
      ],
      ans: 1,
      explain: 'On Error Continue tells the HTTP Listener the flow succeeded, returning HTTP 200 OK by default! Use On Error Propagate (or explicitly set vars.httpStatus = 502 and map it in the Listener response).'
    },
    {
      title: 'Duplicate SFTP File Processing on 2 CloudHub Replicas',
      tag: 'CloudHub 2.0 / SFTP',
      code: '<sftp:listener config-ref="Bank_SFTP" directory="/inbound"\n  autoDelete="true">\n  <scheduling-strategy><fixed-frequency frequency="30000"/></scheduling-strategy>\n</sftp:listener>',
      opts: [
        'Missing primaryNodeOnly="true" and timeBetweenSizeCheck for partial uploads',
        'fixed-frequency must be in seconds, not milliseconds',
        'SFTP Listener cannot run on CloudHub 2.0'
      ],
      ans: 0,
      explain: 'With 2+ replicas, BOTH workers poll /inbound simultaneously unless Clustering + primaryNodeOnly="true" is enabled. Also add timeBetweenSizeCheck="10" so Mule never reads a half-uploaded file.'
    },
    {
      title: 'DataWeave Null Coercion Runtime Crash',
      tag: 'DataWeave 2.0',
      code: '%dw 2.0\noutput application/json\n---\n{\n  fullName: payload.firstName ++ " " ++ payload.lastName\n}',
      opts: [
        'output application/json requires single quotes',
        'If firstName or lastName is null, ++ throws Cannot coerce Null to String',
        'DataWeave 2.0 uses + instead of ++ for strings'
      ],
      ans: 1,
      explain: 'In DataWeave 2.0, concatenating null with ++ throws a type coercion error. Always guard nullable fields: (payload.firstName default "") ++ " " ++ (payload.lastName default "").'
    },
    {
      title: '1.5 GB CSV File Triggers OutOfMemoryError',
      tag: 'Streaming / Memory',
      code: '<ee:transform>\n  <ee:message>\n    <ee:set-payload><![CDATA[%dw 2.0\noutput application/json\n---\npayload map ((r) -> { id: r.ID, amt: r.AMT as Number })]]></ee:set-payload>\n  </ee:message>\n</ee:transform>',
      opts: [
        'as Number is deprecated in Mule 4.9',
        'Missing input streaming=true on reader AND output deferred=true so entire 1.5 GB buffers in RAM',
        'CSV files cannot be mapped to JSON in DataWeave'
      ],
      ans: 1,
      explain: 'For multi-GB files, set streaming=true on the File/SFTP MIME type (application/csv; streaming=true) AND output application/json deferred=true (or stream into a Batch Job).'
    },
    {
      title: 'Lost Correlation ID After Calling External API',
      tag: 'Mule 4 Event',
      code: '<http:listener path="/pay"/>\n<http:request config-ref="Stripe" path="/v1/charges"/>\n<logger message="#[attributes.headers.\'x-correlation-id\']"/>',
      opts: [
        'http:request overwrites attributes with Stripe\'s response headers',
        'Logger cannot read attributes.headers',
        'Header names are case-sensitive in Mule 4'
      ],
      ans: 0,
      explain: 'Outbound connectors replace payload AND attributes with the remote response. Always capture vars.correlationId = attributes.headers."x-correlation-id" right after the HTTP Listener.'
    },
    {
      title: 'Object Store v2 State Lost After App Restart',
      tag: 'Object Store v2',
      code: '<os:object-store name="Watermark_OS"\n  persistent="false"\n  entryTtl="30" entryTtlUnit="DAYS"/>',
      opts: [
        'entryTtl cannot exceed 7 days in OSv2',
        'persistent="false" creates an in-memory store wiped on every restart/redeploy',
        'Object Store v2 does not support DAYS unit'
      ],
      ans: 1,
      explain: 'With persistent="false", keys live only in local worker JVM memory and vanish on restarts or aren\'t shared across replicas. Always use persistent="true" for watermarks and idempotency keys.'
    },
    {
      title: 'Parallel ForEach Overwhelms Downstream ERP (HTTP 429)',
      tag: 'Concurrency',
      code: '<parallel-foreach collection="#[payload.invoices]">\n  <http:request config-ref="SAP_ERP" path="/post-invoice"/>\n</parallel-foreach>',
      opts: [
        'parallel-foreach has no maxConcurrency set, firing unbounded threads at SAP',
        'parallel-foreach only accepts XML collections',
        'http:request cannot run inside parallel-foreach'
      ],
      ans: 0,
      explain: 'Without maxConcurrency (e.g., maxConcurrency="8"), Parallel ForEach spawns as many threads as the runtime pool allows, causing HTTP 429 rate-limits or connection pool exhaustion on downstream ERPs.'
    },
    {
      title: 'Salesforce Integration Breaks on Feb 20, 2027',
      tag: 'Salesforce OAuth',
      code: '<salesforce:sfdc-config name="SF_Config">\n  <salesforce:oauth-user-pass-connection\n    consumerKey="${sf.key}" consumerSecret="${sf.secret}"\n    username="${sf.user}" password="${sf.pass}"/>\n</salesforce:sfdc-config>',
      opts: [
        'consumerKey cannot be parameterized with ${...}',
        'Username-Password OAuth flow retires Feb 20, 2027 — must migrate to Client Credentials or JWT Bearer on External Client App',
        'Salesforce Connector requires SOAP XML instead of OAuth'
      ],
      ans: 1,
      explain: 'Salesforce is retiring the OAuth 2.0 Username-Password flow on 20 Feb 2027 and moving from Connected Apps to External Client Apps. Migrate to OAuth Client Credentials or JWT Bearer flow.'
    },
    {
      title: 'MUnit Test Hits Live Production Database in CI/CD',
      tag: 'MUnit 3.x',
      code: '<munit:test name="create-order-test">\n  <munit:execution>\n    <flow-ref name="create-order-flow"/>\n  </munit:execution>\n  <munit:validation>\n    <munit-tools:assert-equals actual="#[payload.status]" expected="OK"/>\n  </munit:validation>\n</munit:test>',
      opts: [
        'Missing <munit:behavior> with <munit-tools:mock-when> for DB/HTTP outbound calls',
        'munit:validation must come before munit:execution',
        'flow-ref cannot be called inside munit:execution'
      ],
      ans: 0,
      explain: 'Without <munit:behavior> mocking outbound connectors via <munit-tools:mock-when>, MUnit executes the real DB/HTTP processors, causing flaky CI builds or dirty test data.'
    },
    {
      title: 'Anypoint MQ Messages Silently Lost During Crash',
      tag: 'Anypoint MQ',
      code: '<anypoint-mq:subscriber config-ref="MQ_Config"\n  destination="orders-q" acknowledgementMode="IMMEDIATE"/>',
      opts: [
        'IMMEDIATE ack deletes the message from the broker BEFORE the flow finishes processing',
        'IMMEDIATE mode is only valid for FIFO queues',
        'destination must start with /queues/'
      ],
      ans: 0,
      explain: 'IMMEDIATE acknowledgement removes the message upon delivery. If the worker crashes mid-flow, the order is permanently lost. Use MANUAL (or AUTO) ack with a DLQ configured.'
    },
    {
      title: 'Mule 4.6 → 4.9 LTS Upgrade Fails with Java 17 Reflection Error',
      tag: 'Java 17 / Mule 4.9',
      code: '// Custom Java helper in Mule 4.9 (Java 17):\nField f = String.class.getDeclaredField("value");\nf.setAccessible(true);',
      opts: [
        'Java 17 enforces Strong Encapsulation (JPMS) — illegal reflective access throws InaccessibleObjectException',
        'Mule 4.9 removed the Java Module completely',
        'String.class does not exist in Java 17'
      ],
      ans: 0,
      explain: 'Mule 4.9 LTS runs on Java 17, which blocks reflective access to JDK internals (JPMS). Refactor custom Java code to public APIs or upgrade legacy connectors/libraries before Mule 4.6 EOS (6 Feb 2027).'
    },
    {
      title: 'Until Successful Retries HTTP 400 Bad Request 5 Times',
      tag: 'Resiliency',
      code: '<until-successful maxRetries="5" millisBetweenRetries="5000">\n  <http:request config-ref="Billing_API" path="/charge"/>\n</until-successful>',
      opts: [
        'Until Successful retries ALL errors (including 400/401/404) unless non-retryable 4xx errors are caught inside a Try scope with On Error Continue',
        'millisBetweenRetries cannot be 5000',
        'Until Successful only retries HTTP:TIMEOUT'
      ],
      ans: 0,
      explain: 'Retrying a 400 Bad Request or 401 Unauthorized wastes threads and delays failure. Wrap the request in a Try scope that catches 4xx with On Error Continue (setting an error flag) so only 5xx/timeouts retry.'
    },
    {
      title: 'DataWeave map Produces Nested Arrays [[...], [...]]',
      tag: 'DataWeave 2.0',
      code: '%dw 2.0\noutput application/json\n---\npayload.orders map ((o) -> o.lineItems)',
      opts: [
        'map preserves 1-to-1 nesting — use flatMap to flatten all lineItems into a single array',
        'lineItems must be cast as Object',
        'map only works on XML inputs'
      ],
      ans: 0,
      explain: 'When each element returns an array, map creates an Array of Arrays. Use flatMap ((o) -> o.lineItems default []) to produce a clean single-level array.'
    },
    {
      title: 'Hardcoded Secret Committed to Git Repo',
      tag: 'Security / DevOps',
      code: '# prod.yaml\nsalesforce:\n  clientSecret: "3MVG9_LIVE_SECRET_987654"',
      opts: [
        'YAML files cannot hold strings with underscores',
        'Secrets must be encrypted with Secure Properties (![...]) or fetched from AWS Secrets Manager / Vault, never plaintext in Git',
        'Salesforce does not use clientSecret'
      ],
      ans: 1,
      explain: 'Never commit plaintext credentials to Git. Encrypt them with Mule Secure Properties Tool (AES-256-CBC/GCM as ![cipher]) or inject dynamically from AWS Secrets Manager / HashiCorp Vault.'
    }
  ];

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var s = JSON.parse(raw);
        s.bookmarks = s.bookmarks || {};
        s.mastered = s.mastered || {};
        s.weak = s.weak || {};
        s.visitedMods = s.visitedMods || {};
        s.bugsSolved = s.bugsSolved || {};
        s.daily = s.daily || { date: '', count: 0, streak: 0 };
        return s;
      }
    } catch (e) {}
    return { bookmarks: {}, mastered: {}, weak: {}, visitedMods: {}, bugsSolved: {}, daily: { date: '', count: 0, streak: 0 } };
  }

  function saveState(st) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (e) {}
  }

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function escHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var state = loadState();
  var activeRole = 'dev';
  var fcFilter = 'all';
  var fcDeck = [];
  var fcIdx = 0;
  var fcFlipped = false;
  var dailyMode = false;
  var activeLabIdx = 0;
  var activeLabStep = 0;
  var labTimer = null;
  var bugIdx = 0;
  var bugAnswered = false;

  function recordDailyAnswer() {
    var t = todayStr();
    if (state.daily.date !== t) {
      var y = new Date();
      y.setDate(y.getDate() - 1);
      var yStr = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
      state.daily.streak = (state.daily.date === yStr && state.daily.count >= 5) ? (state.daily.streak + 1) : (state.daily.streak || 1);
      state.daily.date = t;
      state.daily.count = 0;
    }
    state.daily.count = Math.min(5, state.daily.count + 1);
    saveState(state);
    updateTopStats();
  }

  function updateTopStats() {
    var t = todayStr();
    var todayCnt = (state.daily.date === t) ? state.daily.count : 0;
    var streak = state.daily.streak || (todayCnt > 0 ? 1 : 0);
    var weakCnt = Object.keys(state.weak).length + Object.keys(state.bookmarks).length;
    var elStreak = document.getElementById('ls-streak-val');
    var elDaily = document.getElementById('ls-daily-val');
    var elWeak = document.getElementById('ls-weak-count');
    var elMaster = document.getElementById('ls-master-val');
    if (elStreak) elStreak.textContent = streak + 'd streak';
    if (elDaily) elDaily.textContent = todayCnt + '/5 today';
    if (elWeak) elWeak.textContent = String(weakCnt);
    if (elMaster) elMaster.textContent = Object.keys(state.mastered).length + ' mastered';
  }

  function switchTab(tabId) {
    document.querySelectorAll('.ls-tab').forEach(function (b) {
      var on = b.getAttribute('data-tab') === tabId;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    document.querySelectorAll('.ls-panel').forEach(function (p) {
      p.classList.toggle('active', p.id === 'ls-panel-' + tabId);
    });
    if (tabId === 'flashcards' && fcDeck.length === 0) {
      loadFlashcards();
    }
    if (tabId === 'labs') {
      renderLab();
    }
    if (tabId === 'bugs') {
      renderBug();
    }
  }

  /* 1. Role Roadmaps */
  function renderRoadmap() {
    var rm = ROADMAPS[activeRole];
    if (!rm) return;
    document.querySelectorAll('.ls-role-card').forEach(function (c) {
      c.classList.toggle('active', c.getAttribute('data-role') === activeRole);
    });
    var doneCount = 0;
    rm.mods.forEach(function (m) {
      if (state.visitedMods[m.id]) doneCount++;
    });
    var pct = Math.round((doneCount / rm.mods.length) * 100);
    var headEl = document.getElementById('ls-track-title');
    var pctEl = document.getElementById('ls-track-pct');
    var fillEl = document.getElementById('ls-track-fill');
    var chipsEl = document.getElementById('ls-track-chips');
    if (headEl) headEl.textContent = rm.name + ' — ' + rm.mods.length + ' Curated Modules';
    if (pctEl) pctEl.textContent = doneCount + '/' + rm.mods.length + ' studied (' + pct + '%)';
    if (fillEl) fillEl.style.width = pct + '%';
    if (chipsEl) {
      chipsEl.innerHTML = rm.mods.map(function (m, i) {
        var done = !!state.visitedMods[m.id];
        return '<button type="button" class="ls-mod-chip' + (done ? ' done' : '') + '" data-jump-mod="' + m.id + '">' +
          '<span>' + (done ? '✅' : (i + 1) + '.') + '</span> ' + escHtml(m.label) + '</button>';
      }).join('');
    }
  }

  function jumpToModule(modId) {
    state.visitedMods[modId] = true;
    saveState(state);
    renderRoadmap();
    var target = document.getElementById(modId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    var link = document.querySelector('.quick-sidebar-link[data-mod-id="' + modId + '"]');
    if (link) link.click();
  }

  /* 2. Flashcards & Weak Spots */
  function buildDeck(allItems) {
    var list = allItems || [];
    if (dailyMode) {
      var seed = todayStr().split('-').reduce(function (a, b) { return a + parseInt(b, 10); }, 0);
      var unmastered = list.filter(function (q) { return !state.mastered[q.id]; });
      var pool = unmastered.length >= 5 ? unmastered : list;
      var out = [];
      for (var i = 0; i < Math.min(5, pool.length); i++) {
        out.push(pool[(seed * 17 + i * 31) % pool.length]);
      }
      return out;
    }
    if (fcFilter === 'weak') {
      return list.filter(function (q) { return state.weak[q.id] || state.bookmarks[q.id]; });
    }
    if (fcFilter === 'unmastered') {
      return list.filter(function (q) { return !state.mastered[q.id]; });
    }
    if (fcFilter === 'dataweave') {
      var dwRx = /\b(dataweave|dw\s*2\.0|dwl|mapobject|pluck|reduce|groupby|flatten|flatmap|lookup\(|skipnullon|flatfile|p\(\s*['"])/i;
      return list.filter(function (q) {
        return dwRx.test((q.title || '') + ' ' + (q.snippet || ''));
      });
    }
    if (fcFilter === 'developer') {
      return list.filter(function (q) { return (q.role || '').toLowerCase().indexOf('developer') !== -1; });
    }
    if (fcFilter === 'senior') {
      return list.filter(function (q) { return (q.role || '').toLowerCase().indexOf('senior') !== -1 || (q.role || '').toLowerCase().indexOf('lead') !== -1; });
    }
    if (fcFilter === 'architect') {
      return list.filter(function (q) { return (q.role || '').toLowerCase().indexOf('architect') !== -1; });
    }
    return list;
  }

  function loadFlashcards() {
    var cardEl = document.getElementById('ls-fc-card');
    if (cardEl) cardEl.innerHTML = '<div style="opacity:0.75;font-size:0.86rem;">Loading 545 Q&amp;A flashcards...</div>';
    var loader = (typeof window.ensureSearchIndexLoaded === 'function')
      ? window.ensureSearchIndexLoaded()
      : fetch('assets/data/search-index.json').then(function (r) { return r.json(); });
    loader.then(function (items) {
      fcDeck = buildDeck(items);
      fcIdx = 0;
      fcFlipped = false;
      renderFlashcard();
    });
  }

  function renderFlashcard() {
    var cardEl = document.getElementById('ls-fc-card');
    var countEl = document.getElementById('ls-fc-counter');
    if (!cardEl) return;
    if (!fcDeck.length) {
      if (countEl) countEl.textContent = '0 cards';
      cardEl.innerHTML = '<div style="text-align:center;padding:24px 10px;">' +
        '<strong>No cards in this filter yet!</strong><br>' +
        '<span style="font-size:0.84rem;opacity:0.8;">Bookmark any Q&amp;A or click "Again" on tricky cards to build your Weak Spots review deck.</span></div>';
      return;
    }
    if (fcIdx >= fcDeck.length) fcIdx = 0;
    if (fcIdx < 0) fcIdx = fcDeck.length - 1;
    var q = fcDeck[fcIdx];
    var isSaved = !!(state.bookmarks[q.id] || state.weak[q.id]);
    var isMastered = !!state.mastered[q.id];
    if (countEl) {
      countEl.textContent = (dailyMode ? 'Daily Sprint · ' : '') + 'Card ' + (fcIdx + 1) + ' of ' + fcDeck.length;
    }
    cardEl.innerHTML =
      '<div class="ls-fc-meta">' +
        '<span><strong>' + escHtml(q.tag || 'Q') + '</strong> · ' + escHtml(q.modTitle || q.category) + '</span>' +
        '<span>' + escHtml(q.role || 'MuleSoft') + (isMastered ? ' · ✅ Mastered' : '') + (isSaved ? ' · ⭐ Saved' : '') + '</span>' +
      '</div>' +
      '<h3 class="ls-fc-q">' + escHtml(q.title) + '</h3>' +
      (fcFlipped
        ? '<div class="ls-fc-a"><strong>Key Answer Summary: </strong><br>' + escHtml((q.snippet || '').replace(/^✓\s*ANSWER\s*/i, '')) + '…</div>'
        : '<div style="font-size:0.82rem;opacity:0.72;">💡 Think of your 30-second verbal answer, then click this card (or press <strong>Space</strong>) to flip.</div>');
  }

  function rateCard(kind) {
    if (!fcDeck.length) return;
    var q = fcDeck[fcIdx];
    if (kind === 'again') {
      state.weak[q.id] = true;
      delete state.mastered[q.id];
    } else if (kind === 'hard') {
      state.weak[q.id] = true;
    } else if (kind === 'mastered') {
      state.mastered[q.id] = true;
      delete state.weak[q.id];
    }
    saveState(state);
    recordDailyAnswer();
    fcIdx = (fcIdx + 1) % fcDeck.length;
    fcFlipped = false;
    renderFlashcard();
  }

  function jumpToCurrentCard() {
    if (!fcDeck.length) return;
    var q = fcDeck[fcIdx];
    var el = document.getElementById(q.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      var btn = el.querySelector('.reveal-answer-btn');
      if (btn && btn.getAttribute('aria-expanded') === 'false') btn.click();
      return;
    }
    var modId = (q.id || '').replace(/-q\d+.*$/, '');
    if (modId) jumpToModule(modId);
  }

  /* 3. Visual Concept Labs */
  function stopLabTimer() {
    if (labTimer) {
      clearInterval(labTimer);
      labTimer = null;
    }
  }

  function renderLab() {
    var lab = VISUAL_LABS[activeLabIdx];
    var pillsEl = document.getElementById('ls-lab-pills');
    var titleEl = document.getElementById('ls-lab-title');
    var subEl = document.getElementById('ls-lab-sub');
    var nodesEl = document.getElementById('ls-lab-nodes');
    var consoleEl = document.getElementById('ls-lab-console');
    if (pillsEl) {
      pillsEl.innerHTML = VISUAL_LABS.map(function (l, i) {
        return '<button type="button" class="ls-pill-btn' + (i === activeLabIdx ? ' active' : '') + '" data-lab-idx="' + i + '">' + escHtml(l.title) + '</button>';
      }).join('');
    }
    if (!lab) return;
    if (titleEl) titleEl.textContent = lab.title;
    if (subEl) subEl.textContent = lab.subtitle;
    if (nodesEl) {
      nodesEl.innerHTML = lab.steps.map(function (s, i) {
        var cls = 'ls-node';
        if (i === activeLabStep) cls += s.err ? ' err active' : ' active';
        else if (i < activeLabStep) cls += ' done';
        return '<div class="' + cls + '" data-step-idx="' + i + '" style="cursor:pointer;">' +
          '<div class="ls-node-step">' + escHtml(s.step) + '</div>' +
          '<div class="ls-node-name">' + escHtml(s.name) + '</div>' +
          '<div class="ls-node-sub">' + escHtml(s.sub) + '</div>' +
        '</div>';
      }).join('');
    }
    if (consoleEl) {
      var cur = lab.steps[activeLabStep] || lab.steps[0];
      consoleEl.textContent = '[' + cur.step + ' · ' + cur.name + ']\n' + cur.log;
    }
  }

  function playLab() {
    stopLabTimer();
    var lab = VISUAL_LABS[activeLabIdx];
    activeLabStep = 0;
    renderLab();
    labTimer = setInterval(function () {
      activeLabStep++;
      if (activeLabStep >= lab.steps.length) {
        stopLabTimer();
        return;
      }
      renderLab();
    }, 1500);
  }

  /* 4. Spot the Bug */
  function renderBug() {
    var b = BUG_CHALLENGES[bugIdx];
    var solvedCnt = Object.keys(state.bugsSolved).length;
    var scoreEl = document.getElementById('ls-bug-score');
    var boxEl = document.getElementById('ls-bug-box');
    if (scoreEl) scoreEl.textContent = 'Challenge ' + (bugIdx + 1) + '/' + BUG_CHALLENGES.length + ' · ' + solvedCnt + ' Solved';
    if (!boxEl || !b) return;
    boxEl.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
        '<strong>🐛 ' + escHtml(b.title) + '</strong>' +
        '<span class="ls-chip">' + escHtml(b.tag) + '</span>' +
      '</div>' +
      '<pre class="ls-bug-code">' + escHtml(b.code) + '</pre>' +
      '<div class="ls-bug-opts">' +
        b.opts.map(function (o, i) {
          return '<button type="button" class="ls-bug-opt" data-bug-opt="' + i + '">' + String.fromCharCode(65 + i) + '. ' + escHtml(o) + '</button>';
        }).join('') +
      '</div>' +
      '<div id="ls-bug-explain" style="display:none;"></div>';
    bugAnswered = false;
  }

  function answerBug(optIdx) {
    if (bugAnswered) return;
    bugAnswered = true;
    var b = BUG_CHALLENGES[bugIdx];
    var btns = document.querySelectorAll('#ls-bug-box .ls-bug-opt');
    btns.forEach(function (btn, i) {
      if (i === b.ans) btn.classList.add('correct');
      else if (i === optIdx) btn.classList.add('wrong');
    });
    if (optIdx === b.ans) {
      state.bugsSolved[bugIdx] = true;
      saveState(state);
      recordDailyAnswer();
    }
    var exp = document.getElementById('ls-bug-explain');
    if (exp) {
      exp.style.display = 'block';
      exp.className = 'ls-bug-explain';
      exp.innerHTML = '<strong>' + (optIdx === b.ans ? '✅ Correct!' : '❌ Not quite — here is the root cause:') + '</strong> ' + escHtml(b.explain);
    }
    var scoreEl = document.getElementById('ls-bug-score');
    if (scoreEl) scoreEl.textContent = 'Challenge ' + (bugIdx + 1) + '/' + BUG_CHALLENGES.length + ' · ' + Object.keys(state.bugsSolved).length + ' Solved';
  }

  /* 5. Inject Bookmark button into every .faq-card */
  function enhanceFaqCards(root) {
    var cards = (root || document).querySelectorAll('.faq-card[id]');
    cards.forEach(function (card) {
      if (card.getAttribute('data-ls-bm')) return;
      card.setAttribute('data-ls-bm', '1');
      var bar = card.querySelector('.faq-action-bar');
      if (!bar) return;
      var qid = card.id;
      var btn = document.createElement('button');
      btn.type = 'button';
      var saved = !!state.bookmarks[qid];
      btn.className = 'ls-bm-btn' + (saved ? ' saved' : '');
      btn.textContent = saved ? '★ Saved' : '☆ Save';
      btn.title = 'Save to My Weak Spots / Flashcard Review Deck';
      btn.addEventListener('click', function () {
        if (state.bookmarks[qid]) {
          delete state.bookmarks[qid];
          btn.classList.remove('saved');
          btn.textContent = '☆ Save';
        } else {
          state.bookmarks[qid] = true;
          btn.classList.add('saved');
          btn.textContent = '★ Saved';
        }
        saveState(state);
        updateTopStats();
      });
      bar.appendChild(btn);
    });
  }

  function mountStudio() {
    var host = document.getElementById('learning-studio-mount');
    if (!host) return;
    host.innerHTML =
      '<section class="ls-studio" id="learning-studio" aria-label="Interactive MuleSoft Learning Studio">' +
        '<div class="ls-topbar">' +
          '<div class="ls-brand">' +
            '<span style="font-size:1.35rem;" aria-hidden="true">🎓</span>' +
            '<div>' +
              '<h2 class="ls-brand-title">Interactive MuleSoft Learning Studio</h2>' +
              '<div class="ls-brand-sub">Role Roadmaps · 545 Active-Recall Flashcards · 6 Visual Flow Labs · 15 Spot-the-Bug Traps</div>' +
            '</div>' +
          '</div>' +
          '<div class="ls-daily-pill">' +
            '<span class="ls-chip ls-chip-streak">🔥 <span id="ls-streak-val">0d streak</span></span>' +
            '<span class="ls-chip">⚡ <span id="ls-daily-val">0/5 today</span></span>' +
            '<span class="ls-chip">✅ <span id="ls-master-val">0 mastered</span></span>' +
            '<button type="button" class="ls-btn ls-btn-pri" id="ls-start-daily">▶ Daily 5 Sprint</button>' +
          '</div>' +
        '</div>' +
        '<div class="ls-tabs" role="tablist">' +
          '<button type="button" class="ls-tab active" role="tab" aria-selected="true" data-tab="roadmaps">🧭 Role Roadmaps</button>' +
          '<button type="button" class="ls-tab" role="tab" aria-selected="false" data-tab="flashcards">🃏 Flashcards &amp; Weak Spots (<span id="ls-weak-count">0</span>)</button>' +
          '<button type="button" class="ls-tab" role="tab" aria-selected="false" data-tab="labs">🎬 Visual Concept Labs (6)</button>' +
          '<button type="button" class="ls-tab" role="tab" aria-selected="false" data-tab="bugs">🐛 Spot the Bug (15)</button>' +
        '</div>' +
        /* Panel 1: Roadmaps */
        '<div class="ls-panel active" id="ls-panel-roadmaps">' +
          '<div class="ls-role-grid">' +
            Object.keys(ROADMAPS).map(function (k) {
              var r = ROADMAPS[k];
              return '<button type="button" class="ls-role-card' + (k === activeRole ? ' active' : '') + '" data-role="' + k + '">' +
                '<div class="ls-role-title">' + escHtml(r.name) + '</div>' +
                '<div class="ls-role-desc">' + escHtml(r.desc) + '</div>' +
              '</button>';
            }).join('') +
          '</div>' +
          '<div class="ls-track-box">' +
            '<div class="ls-track-head">' +
              '<strong id="ls-track-title" style="font-size:0.88rem;"></strong>' +
              '<span id="ls-track-pct" style="font-size:0.78rem;color:var(--text-dim,#94a3b8);font-weight:700;"></span>' +
            '</div>' +
            '<div class="ls-prog-bar"><div class="ls-prog-fill" id="ls-track-fill"></div></div>' +
            '<div class="ls-mod-chips" id="ls-track-chips"></div>' +
          '</div>' +
        '</div>' +
        /* Panel 2: Flashcards */
        '<div class="ls-panel" id="ls-panel-flashcards">' +
          '<div class="ls-fc-controls">' +
            '<div class="ls-fc-filters" id="ls-fc-filters">' +
              '<button type="button" class="ls-pill-btn active" data-fc="all">All 545</button>' +
              '<button type="button" class="ls-pill-btn" data-fc="weak">⭐ Weak Spots &amp; Saved</button>' +
              '<button type="button" class="ls-pill-btn" data-fc="unmastered">Unmastered</button>' +
              '<button type="button" class="ls-pill-btn" data-fc="dataweave">💻 DataWeave Only</button>' +
              '<button type="button" class="ls-pill-btn" data-fc="developer">Developer</button>' +
              '<button type="button" class="ls-pill-btn" data-fc="senior">Senior / Lead</button>' +
              '<button type="button" class="ls-pill-btn" data-fc="architect">Architect</button>' +
            '</div>' +
            '<span id="ls-fc-counter" style="font-size:0.78rem;font-weight:700;color:var(--text-dim,#94a3b8);"></span>' +
          '</div>' +
          '<div class="ls-fc-card" id="ls-fc-card" tabindex="0" role="button" aria-label="Flip flashcard"></div>' +
          '<div class="ls-fc-actions">' +
            '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
              '<button type="button" class="ls-btn ls-btn-bad" id="ls-rate-again">1 · Again (Save)</button>' +
              '<button type="button" class="ls-btn ls-btn-warn" id="ls-rate-hard">2 · Hard</button>' +
              '<button type="button" class="ls-btn ls-btn-ok" id="ls-rate-master">3 · Mastered</button>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
              '<button type="button" class="ls-btn" id="ls-fc-jump">📖 Open Full Answer ↓</button>' +
              '<button type="button" class="ls-btn" id="ls-fc-prev">← Prev</button>' +
              '<button type="button" class="ls-btn ls-btn-pri" id="ls-fc-next">Next →</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        /* Panel 3: Visual Labs */
        '<div class="ls-panel" id="ls-panel-labs">' +
          '<div class="ls-lab-pills" id="ls-lab-pills"></div>' +
          '<div class="ls-lab-stage">' +
            '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">' +
              '<div><strong id="ls-lab-title" style="font-size:0.95rem;"></strong><div id="ls-lab-sub" style="font-size:0.78rem;color:var(--text-dim,#94a3b8);"></div></div>' +
              '<div style="display:flex;gap:6px;">' +
                '<button type="button" class="ls-btn ls-btn-pri" id="ls-lab-play">▶ Play</button>' +
                '<button type="button" class="ls-btn" id="ls-lab-step">Step →</button>' +
                '<button type="button" class="ls-btn" id="ls-lab-reset">↺ Reset</button>' +
              '</div>' +
            '</div>' +
            '<div class="ls-lab-nodes" id="ls-lab-nodes"></div>' +
            '<div class="ls-lab-console" id="ls-lab-console"></div>' +
          '</div>' +
        '</div>' +
        /* Panel 4: Spot the Bug */
        '<div class="ls-panel" id="ls-panel-bugs">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">' +
            '<span id="ls-bug-score" style="font-size:0.8rem;font-weight:700;color:var(--text-dim,#94a3b8);"></span>' +
            '<div style="display:flex;gap:6px;">' +
              '<button type="button" class="ls-btn" id="ls-bug-prev">← Prev Bug</button>' +
              '<button type="button" class="ls-btn ls-btn-pri" id="ls-bug-next">Next Bug →</button>' +
            '</div>' +
          '</div>' +
          '<div id="ls-bug-box"></div>' +
        '</div>' +
      '</section>';

    /* Event delegation */
    host.addEventListener('click', function (e) {
      var tab = e.target.closest('.ls-tab');
      if (tab) { switchTab(tab.getAttribute('data-tab')); return; }

      var roleBtn = e.target.closest('.ls-role-card');
      if (roleBtn) { activeRole = roleBtn.getAttribute('data-role'); renderRoadmap(); return; }

      var modChip = e.target.closest('[data-jump-mod]');
      if (modChip) { jumpToModule(modChip.getAttribute('data-jump-mod')); return; }

      var fcBtn = e.target.closest('[data-fc]');
      if (fcBtn) {
        dailyMode = false;
        fcFilter = fcBtn.getAttribute('data-fc');
        document.querySelectorAll('#ls-fc-filters .ls-pill-btn').forEach(function (b) {
          b.classList.toggle('active', b === fcBtn);
        });
        loadFlashcards();
        return;
      }

      var labBtn = e.target.closest('[data-lab-idx]');
      if (labBtn) {
        stopLabTimer();
        activeLabIdx = parseInt(labBtn.getAttribute('data-lab-idx'), 10);
        activeLabStep = 0;
        renderLab();
        return;
      }

      var stepNode = e.target.closest('[data-step-idx]');
      if (stepNode) {
        stopLabTimer();
        activeLabStep = parseInt(stepNode.getAttribute('data-step-idx'), 10);
        renderLab();
        return;
      }

      var bugOpt = e.target.closest('[data-bug-opt]');
      if (bugOpt) {
        answerBug(parseInt(bugOpt.getAttribute('data-bug-opt'), 10));
        return;
      }

      if (e.target.closest('#ls-fc-card')) { fcFlipped = !fcFlipped; renderFlashcard(); return; }
      if (e.target.closest('#ls-rate-again')) { rateCard('again'); return; }
      if (e.target.closest('#ls-rate-hard')) { rateCard('hard'); return; }
      if (e.target.closest('#ls-rate-master')) { rateCard('mastered'); return; }
      if (e.target.closest('#ls-fc-prev')) { fcIdx--; fcFlipped = false; renderFlashcard(); return; }
      if (e.target.closest('#ls-fc-next')) { fcIdx++; fcFlipped = false; renderFlashcard(); return; }
      if (e.target.closest('#ls-fc-jump')) { jumpToCurrentCard(); return; }
      if (e.target.closest('#ls-start-daily')) {
        dailyMode = true;
        switchTab('flashcards');
        loadFlashcards();
        return;
      }
      if (e.target.closest('#ls-lab-play')) { playLab(); return; }
      if (e.target.closest('#ls-lab-step')) {
        stopLabTimer();
        activeLabStep = (activeLabStep + 1) % VISUAL_LABS[activeLabIdx].steps.length;
        renderLab();
        return;
      }
      if (e.target.closest('#ls-lab-reset')) { stopLabTimer(); activeLabStep = 0; renderLab(); return; }
      if (e.target.closest('#ls-bug-prev')) { bugIdx = (bugIdx - 1 + BUG_CHALLENGES.length) % BUG_CHALLENGES.length; renderBug(); return; }
      if (e.target.closest('#ls-bug-next')) { bugIdx = (bugIdx + 1) % BUG_CHALLENGES.length; renderBug(); return; }
    });

    /* Keyboard shortcuts when Flashcard panel is active */
    document.addEventListener('keydown', function (e) {
      var panel = document.getElementById('ls-panel-flashcards');
      if (!panel || !panel.classList.contains('active')) return;
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;
      if (e.code === 'Space' && document.activeElement === document.getElementById('ls-fc-card')) {
        e.preventDefault();
        fcFlipped = !fcFlipped;
        renderFlashcard();
      } else if (e.key === '1') { rateCard('again'); }
      else if (e.key === '2') { rateCard('hard'); }
      else if (e.key === '3') { rateCard('mastered'); }
    });

    updateTopStats();
    renderRoadmap();
    enhanceFaqCards(document);

    var deferredMount = document.getElementById('deferred-modules-mount');
    if (deferredMount && typeof MutationObserver !== 'undefined') {
      var mo = new MutationObserver(function () { enhanceFaqCards(deferredMount); });
      mo.observe(deferredMount, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountStudio);
  } else {
    mountStudio();
  }
})();
