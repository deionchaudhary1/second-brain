/**
 * Authored vocabulary for the synthetic eval vault.
 *
 * 20 topics, each with its own domain terms and 6 concepts. A concept is a
 * (mechanism, object) pair — e.g. "leader election" over "a partitioned cluster".
 * The generator composes both into prose using the BODY_TEMPLATES pool, and into
 * queries using the QUERY_TEMPLATES pool. The two pools deliberately share no
 * sentence structure, so no query is ever a verbatim substring of a note; a
 * verbatim query would test string matching rather than retrieval.
 */

export const TOPICS = [
  {
    slug: "distributed-systems",
    title: "Distributed Systems",
    blurb: "notes on coordinating machines that fail independently",
    terms: [
      "quorum", "replica", "heartbeat", "clock skew", "partition", "consensus round",
      "follower", "commit log", "gossip", "lease", "fencing token", "split brain",
      "write path", "membership view",
    ],
    concepts: [
      { mechanism: "leader election", object: "a cluster split by a network partition" },
      { mechanism: "read-repair", object: "replicas that have drifted out of sync" },
      { mechanism: "hinted handoff", object: "writes aimed at an unreachable node" },
      { mechanism: "vector clock reconciliation", object: "concurrent conflicting updates" },
      { mechanism: "quorum sizing", object: "a cluster that must survive two failures" },
      { mechanism: "backpressure signalling", object: "a follower falling behind the log" },
    ],
  },
  {
    slug: "compilers",
    title: "Compilers",
    blurb: "notes on turning source text into fast machine code",
    terms: [
      "parse tree", "token stream", "intermediate representation", "basic block",
      "dominator", "spill slot", "calling convention", "peephole pass", "symbol table",
      "type lattice", "call graph", "loop nest", "def-use chain", "lowering stage",
    ],
    concepts: [
      { mechanism: "register allocation", object: "a loop body with more live values than registers" },
      { mechanism: "escape analysis", object: "objects that never outlive their frame" },
      { mechanism: "constant folding", object: "expressions known entirely at compile time" },
      { mechanism: "inlining heuristics", object: "a small function called from a hot loop" },
      { mechanism: "tail call elimination", object: "deeply recursive helper functions" },
      { mechanism: "alias analysis", object: "two pointers that may reference the same memory" },
    ],
  },
  {
    slug: "query-optimization",
    title: "Database Query Optimization",
    blurb: "notes on making the planner pick the right plan",
    terms: [
      "cardinality estimate", "histogram", "nested loop join", "hash join", "index scan",
      "sequential scan", "plan cache", "selectivity", "statistics sample", "buffer pool",
      "sort spill", "predicate pushdown", "join order", "cost model",
    ],
    concepts: [
      { mechanism: "cardinality estimation", object: "a join across three correlated columns" },
      { mechanism: "predicate pushdown", object: "a filter sitting above an expensive join" },
      { mechanism: "index-only scans", object: "queries that select just the indexed columns" },
      { mechanism: "plan cache invalidation", object: "a table whose statistics have gone stale" },
      { mechanism: "join reordering", object: "a star schema with one large fact table" },
      { mechanism: "spill-to-disk sorting", object: "an ORDER BY larger than working memory" },
    ],
  },
  {
    slug: "computer-networks",
    title: "Computer Networks",
    blurb: "notes on moving bytes across unreliable links",
    terms: [
      "round trip time", "congestion window", "packet loss", "MTU", "handshake",
      "retransmit", "jitter", "bufferbloat", "flow control", "path MTU discovery",
      "duplicate ack", "slow start", "queue depth", "link utilisation",
    ],
    concepts: [
      { mechanism: "congestion window tuning", object: "a long-fat pipe with high latency" },
      { mechanism: "head-of-line blocking avoidance", object: "many small streams on one connection" },
      { mechanism: "path MTU discovery", object: "a tunnel that silently drops large packets" },
      { mechanism: "selective acknowledgement", object: "a burst of loss in a single window" },
      { mechanism: "active queue management", object: "a router buffer that has grown too deep" },
      { mechanism: "connection migration", object: "a client whose address changes mid-session" },
    ],
  },
  {
    slug: "operating-systems",
    title: "Operating Systems",
    blurb: "notes on the layer between hardware and everything else",
    terms: [
      "page table", "context switch", "syscall", "scheduler tick", "dirty page",
      "TLB", "interrupt handler", "kernel thread", "copy-on-write", "file descriptor",
      "memory mapping", "run queue", "priority inversion", "resident set",
    ],
    concepts: [
      { mechanism: "page eviction policy", object: "a working set larger than physical memory" },
      { mechanism: "copy-on-write forking", object: "a large process spawning short-lived children" },
      { mechanism: "priority inheritance", object: "a low-priority thread holding a hot lock" },
      { mechanism: "TLB shootdown", object: "a mapping unmapped on one core but cached on others" },
      { mechanism: "io scheduling fairness", object: "one process starving the others of disk" },
      { mechanism: "lock-free ring buffers", object: "a producer and consumer on separate cores" },
    ],
  },
  {
    slug: "cryptography",
    title: "Applied Cryptography",
    blurb: "notes on primitives and the ways they get misused",
    terms: [
      "nonce", "key derivation", "cipher suite", "digest", "salt", "initialisation vector",
      "forward secrecy", "authenticated encryption", "side channel", "entropy pool",
      "certificate chain", "signature scheme", "padding", "key rotation",
    ],
    concepts: [
      { mechanism: "nonce reuse detection", object: "a counter reset after a process restart" },
      { mechanism: "constant-time comparison", object: "a MAC check exposed to timing attacks" },
      { mechanism: "key rotation scheduling", object: "long-lived credentials in a shared service" },
      { mechanism: "certificate pinning", object: "a mobile client on a hostile network" },
      { mechanism: "password hashing cost tuning", object: "a login endpoint under load" },
      { mechanism: "forward secrecy negotiation", object: "sessions recorded now and broken later" },
    ],
  },
  {
    slug: "model-training",
    title: "Model Training",
    blurb: "notes on getting neural networks to converge",
    terms: [
      "learning rate", "gradient norm", "batch size", "checkpoint", "warmup",
      "weight decay", "activation", "loss curve", "optimiser state", "mixed precision",
      "throughput", "epoch", "validation split", "gradient accumulation",
    ],
    concepts: [
      { mechanism: "learning rate warmup", object: "a run that diverges in the first few hundred steps" },
      { mechanism: "gradient clipping", object: "a loss curve punctuated by sudden spikes" },
      { mechanism: "mixed precision loss scaling", object: "gradients that underflow in half precision" },
      { mechanism: "checkpoint resumption", object: "a multi-day run interrupted by a node failure" },
      { mechanism: "gradient accumulation", object: "a batch too large to fit on one device" },
      { mechanism: "early stopping criteria", object: "validation loss that has stopped improving" },
    ],
  },
  {
    slug: "information-retrieval",
    title: "Information Retrieval",
    blurb: "notes on ranking documents against a query",
    terms: [
      "inverted index", "posting list", "term frequency", "stemming", "stopword",
      "recall", "precision", "reranker", "embedding", "chunk", "relevance judgement",
      "query expansion", "tokeniser", "candidate set",
    ],
    concepts: [
      { mechanism: "hybrid lexical and dense fusion", object: "queries that mix rare terms and paraphrase" },
      { mechanism: "chunk boundary selection", object: "long documents split for embedding" },
      { mechanism: "query expansion", object: "short queries missing the document's vocabulary" },
      { mechanism: "reranking a candidate set", object: "a cheap first-stage retriever's top results" },
      { mechanism: "negative sampling", object: "training pairs where hard negatives are rare" },
      { mechanism: "index freshness", object: "a corpus that changes faster than it is rebuilt" },
    ],
  },
  {
    slug: "observability",
    title: "Observability",
    blurb: "notes on knowing what production is actually doing",
    terms: [
      "span", "trace id", "cardinality", "histogram bucket", "scrape interval",
      "alert rule", "sampling rate", "log line", "dashboard panel", "service level objective",
      "error budget", "exemplar", "retention window", "label set",
    ],
    concepts: [
      { mechanism: "tail-based sampling", object: "traces where only the slow ones matter" },
      { mechanism: "metric cardinality control", object: "a label containing user identifiers" },
      { mechanism: "alert fatigue reduction", object: "a page that fires every night at the same time" },
      { mechanism: "error budget accounting", object: "a service that has burned its quarterly budget" },
      { mechanism: "structured log correlation", object: "one request spanning six services" },
      { mechanism: "histogram bucket selection", object: "latency percentiles that read as flat" },
    ],
  },
  {
    slug: "container-orchestration",
    title: "Container Orchestration",
    blurb: "notes on scheduling workloads across a fleet",
    terms: [
      "pod", "node pool", "readiness probe", "resource request", "eviction",
      "sidecar", "rolling update", "affinity rule", "namespace", "control plane",
      "admission webhook", "horizontal autoscaler", "taint", "drain",
    ],
    concepts: [
      { mechanism: "readiness probe tuning", object: "a service that takes 90 seconds to warm up" },
      { mechanism: "resource request sizing", object: "a workload evicted under memory pressure" },
      { mechanism: "pod disruption budgets", object: "a node drain during a rolling upgrade" },
      { mechanism: "anti-affinity placement", object: "replicas that all landed on one rack" },
      { mechanism: "horizontal autoscaling signals", object: "traffic that spikes faster than pods start" },
      { mechanism: "graceful shutdown handling", object: "in-flight requests during a deploy" },
    ],
  },
  {
    slug: "frontend-rendering",
    title: "Frontend Rendering",
    blurb: "notes on getting pixels on screen without jank",
    terms: [
      "reflow", "paint", "hydration", "virtual DOM", "layout shift", "main thread",
      "bundle", "critical path", "reconciliation", "frame budget", "lazy boundary",
      "memoisation", "style recalculation", "composite layer",
    ],
    concepts: [
      { mechanism: "hydration deferral", object: "a page whose interactivity lags behind first paint" },
      { mechanism: "layout shift prevention", object: "images that arrive without declared dimensions" },
      { mechanism: "list virtualisation", object: "a table rendering ten thousand rows" },
      { mechanism: "bundle splitting", object: "a route that pulls in the whole application" },
      { mechanism: "render memoisation", object: "a component re-rendering on every parent update" },
      { mechanism: "main thread yielding", object: "a long task blocking user input" },
    ],
  },
  {
    slug: "api-design",
    title: "API Design",
    blurb: "notes on interfaces other people have to live with",
    terms: [
      "endpoint", "payload", "idempotency key", "version header", "cursor",
      "rate limit", "status code", "schema", "deprecation notice", "webhook",
      "content negotiation", "partial response", "error envelope", "client SDK",
    ],
    concepts: [
      { mechanism: "idempotency key handling", object: "a client that retries after a timeout" },
      { mechanism: "cursor-based pagination", object: "a list that changes while being paged" },
      { mechanism: "deprecation sequencing", object: "a field three major clients still read" },
      { mechanism: "rate limit signalling", object: "a caller that cannot tell why it was throttled" },
      { mechanism: "partial failure reporting", object: "a batch endpoint where two items fail" },
      { mechanism: "schema evolution rules", object: "adding a required field to a live payload" },
    ],
  },
  {
    slug: "application-security",
    title: "Application Security",
    blurb: "notes on the bugs that turn into incidents",
    terms: [
      "threat model", "attack surface", "sanitisation", "privilege boundary", "session token",
      "audit log", "injection", "trust boundary", "least privilege", "secret store",
      "dependency pin", "content security policy", "CSRF token", "input validation",
    ],
    concepts: [
      { mechanism: "server-side authorisation checks", object: "an endpoint trusting a client-supplied id" },
      { mechanism: "output encoding", object: "user text rendered back into a template" },
      { mechanism: "secret rotation after exposure", object: "a credential committed to a repository" },
      { mechanism: "dependency pinning", object: "a transitive package updated without review" },
      { mechanism: "session invalidation", object: "a password change that leaves tokens alive" },
      { mechanism: "rate limiting on auth", object: "credential stuffing against a login form" },
    ],
  },
  {
    slug: "data-pipelines",
    title: "Data Pipelines",
    blurb: "notes on moving data between systems without losing it",
    terms: [
      "batch window", "watermark", "backfill", "schema registry", "dead letter queue",
      "partition key", "late arrival", "idempotent sink", "orchestrator", "lineage",
      "materialised view", "checkpoint offset", "skew", "replay",
    ],
    concepts: [
      { mechanism: "watermark handling", object: "events that arrive hours after their timestamp" },
      { mechanism: "exactly-once sink writes", object: "a job replayed after a mid-batch crash" },
      { mechanism: "backfill isolation", object: "a historical reload running beside live traffic" },
      { mechanism: "partition key selection", object: "one key holding most of the volume" },
      { mechanism: "schema compatibility checks", object: "a producer that renamed a column" },
      { mechanism: "dead letter triage", object: "records rejected silently for a week" },
    ],
  },
  {
    slug: "embedded-firmware",
    title: "Embedded Firmware",
    blurb: "notes on code that ships inside hardware",
    terms: [
      "interrupt vector", "watchdog", "flash page", "bootloader", "duty cycle",
      "brownout", "peripheral register", "ring buffer", "clock divider", "stack canary",
      "DMA channel", "sleep mode", "reset cause", "bit field",
    ],
    concepts: [
      { mechanism: "watchdog timer strategy", object: "a task that occasionally blocks for seconds" },
      { mechanism: "interrupt latency budgeting", object: "a sensor sampled at a fixed rate" },
      { mechanism: "atomic firmware updates", object: "a device losing power mid-flash" },
      { mechanism: "low-power sleep transitions", object: "a battery device waking on interrupt" },
      { mechanism: "DMA buffer ownership", object: "a peripheral writing while the CPU reads" },
      { mechanism: "brownout recovery", object: "state written during an unstable supply" },
    ],
  },
  {
    slug: "game-engines",
    title: "Game Engines",
    blurb: "notes on simulating a world sixty times a second",
    terms: [
      "entity", "component store", "fixed timestep", "broadphase", "draw call",
      "asset bundle", "scene graph", "frame pacing", "collision pair", "level of detail",
      "culling", "animation blend", "physics tick", "object pool",
    ],
    concepts: [
      { mechanism: "fixed timestep integration", object: "physics that behaves differently at high frame rates" },
      { mechanism: "broadphase collision culling", object: "a scene with thousands of colliders" },
      { mechanism: "draw call batching", object: "many small meshes sharing one material" },
      { mechanism: "object pooling", object: "projectiles allocated every frame" },
      { mechanism: "level of detail switching", object: "distant models costing full geometry" },
      { mechanism: "frame pacing smoothing", object: "a frame time that alternates long and short" },
    ],
  },
  {
    slug: "audio-dsp",
    title: "Audio DSP",
    blurb: "notes on processing sound in real time",
    terms: [
      "sample rate", "buffer size", "filter kernel", "phase", "aliasing",
      "window function", "gain stage", "impulse response", "resampler", "dither",
      "envelope", "zero crossing", "headroom", "latency budget",
    ],
    concepts: [
      { mechanism: "anti-aliasing before decimation", object: "a signal downsampled by a factor of four" },
      { mechanism: "overlap-add convolution", object: "a long reverb impulse applied in real time" },
      { mechanism: "denormal number avoidance", object: "a filter tail decaying toward silence" },
      { mechanism: "click-free parameter smoothing", object: "a gain knob moved during playback" },
      { mechanism: "lock-free audio callbacks", object: "a render thread that must never block" },
      { mechanism: "phase-coherent resampling", object: "two channels resampled independently" },
    ],
  },
  {
    slug: "computer-graphics",
    title: "Computer Graphics",
    blurb: "notes on how images get computed",
    terms: [
      "shader", "rasteriser", "depth buffer", "texture atlas", "mipmap",
      "normal map", "sample count", "gamma", "render target", "bounding volume",
      "ray payload", "importance sampling", "shadow map", "colour space",
    ],
    concepts: [
      { mechanism: "shadow map bias tuning", object: "surfaces showing acne at grazing angles" },
      { mechanism: "mipmap selection", object: "textures shimmering in the distance" },
      { mechanism: "importance sampling", object: "a path tracer converging slowly on bright lights" },
      { mechanism: "gamma-correct blending", object: "colours composited in the wrong space" },
      { mechanism: "depth prepass", object: "an expensive shader run on hidden fragments" },
      { mechanism: "temporal reprojection", object: "samples reused across consecutive frames" },
    ],
  },
  {
    slug: "robotics-control",
    title: "Robotics Control",
    blurb: "notes on making machines move where you meant",
    terms: [
      "setpoint", "actuator", "encoder", "control loop", "damping",
      "trajectory", "kinematic chain", "state estimate", "deadband", "saturation",
      "sensor fusion", "compliance", "sample period", "feedforward term",
    ],
    concepts: [
      { mechanism: "integral windup prevention", object: "an actuator held at saturation" },
      { mechanism: "sensor fusion filtering", object: "an encoder and an IMU disagreeing" },
      { mechanism: "trajectory smoothing", object: "a path with discontinuous acceleration" },
      { mechanism: "deadband compensation", object: "a joint that does not move for small commands" },
      { mechanism: "control loop rate selection", object: "a plant with fast mechanical resonance" },
      { mechanism: "feedforward modelling", object: "a load whose weight is known in advance" },
    ],
  },
  {
    slug: "bioinformatics",
    title: "Bioinformatics",
    blurb: "notes on computing over biological sequence data",
    terms: [
      "read", "contig", "alignment score", "coverage depth", "variant call",
      "reference genome", "k-mer", "quality score", "assembly graph", "gap penalty",
      "annotation track", "pileup", "duplicate read", "allele frequency",
    ],
    concepts: [
      { mechanism: "duplicate read marking", object: "a library amplified before sequencing" },
      { mechanism: "k-mer size selection", object: "an assembly of a repetitive genome" },
      { mechanism: "coverage depth thresholds", object: "variant calls in low-coverage regions" },
      { mechanism: "gap penalty tuning", object: "alignments spanning a long insertion" },
      { mechanism: "batch effect correction", object: "samples processed on different runs" },
      { mechanism: "reference bias mitigation", object: "reads carrying non-reference alleles" },
    ],
  },
];

/**
 * Sentence templates used inside note bodies to describe a concept.
 * `${m}` = mechanism, `${o}` = object.
 */
export const BODY_TEMPLATES = [
  "In practice, ${m} is what keeps ${o} from becoming a recurring incident.",
  "The team settled on ${m} after ${o} caused a bad week.",
  "Anything touching ${o} eventually forces a decision about ${m}.",
  "We treat ${m} as the default answer whenever ${o} shows up in review.",
  "It took two rewrites to get ${m} right for ${o}.",
  "Ignoring ${m} is fine until ${o} appears in production.",
  "Most of the difficulty here is ${m}, especially given ${o}.",
  "The design notes argue for ${m} on the grounds that ${o} is unavoidable.",
  "Where ${o} is involved, ${m} stops being optional.",
  "A postmortem traced the outage to missing ${m} around ${o}.",
  "Reviewers now ask about ${m} whenever a change touches ${o}.",
  "The cheapest fix for ${o} turned out to be careful ${m}.",
];

/**
 * Follow-up sentences that elaborate a concept without naming it as directly —
 * they give the embedding more surface without turning the note into a keyword list.
 */
export const ELABORATION_TEMPLATES = [
  "The tricky part is that the failure is silent until someone measures it.",
  "It behaves correctly in staging and only misbehaves under real load.",
  "Getting the thresholds wrong is worse than not tuning them at all.",
  "There is no single correct setting; it depends on the shape of the traffic.",
  "The first version was tuned by guesswork and it showed.",
  "Documentation on this is thin, so most of what we know came from incidents.",
  "Two engineers independently rediscovered the same workaround.",
  "The fix is small once you understand it and impossible to find before then.",
  "Everything downstream inherits whatever assumption gets made here.",
  "Measuring it properly took longer than implementing it.",
];

/** Filler sentences using topic terms only — distractor material, no concept content. */
export const FILLER_TEMPLATES = [
  "Notes on ${t1} and how it interacts with ${t2} in this stack.",
  "Worth remembering that ${t1} and ${t2} are usually tuned together.",
  "The dashboard for ${t1} was never trustworthy; ${t2} was the better signal.",
  "Background reading covered ${t1}, ${t2}, and not much that was actionable.",
  "A colleague's rule of thumb: watch ${t1} before you touch ${t2}.",
  "Historically ${t1} was the bottleneck here, not ${t2}.",
  "Terminology varies — some teams call ${t1} what others call ${t2}.",
  "There is an open question about how ${t1} should be reported alongside ${t2}.",
  "The default configuration for ${t1} assumes ${t2} is stable, which it is not.",
  "Nothing surprising about ${t1} so far; ${t2} is where the complexity lives.",
];

/**
 * Query templates. Deliberately disjoint in structure and wording from
 * BODY_TEMPLATES so that a query is never a verbatim substring of a note.
 */
export const QUERY_TEMPLATES = [
  "what should I know about ${m} when dealing with ${o}?",
  "how do people usually approach ${m} given ${o}?",
  "looking for anything on ${m} — the context is ${o}",
  "${o} keeps coming up; is ${m} the right lever?",
  "notes about ${m}, specifically for ${o}",
  "trying to figure out ${m} for ${o} — where do I start?",
  "is there prior thinking here on ${m} where ${o} is the problem?",
  "${m}: what did we conclude about ${o}?",
];

export const TOPIC_INTRO_TEMPLATES = [
  "Part of the running ${title} notes — ${blurb}.",
  "Filed under ${title}. Context: ${blurb}.",
  "${title} working notes, ${blurb}.",
  "Another entry in the ${title} pile — ${blurb}.",
];
