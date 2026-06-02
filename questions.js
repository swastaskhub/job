// =====================================================
// INTERVIEW QUESTIONS DATABASE
// Advanced technical + behavioural questions
// =====================================================

const QUESTIONS = [
  // ── Technical: Data Structures & Algorithms ──
  {
    id: 1,
    category: "Algorithms",
    type: "mcq",
    text: "What is the time complexity of QuickSort in the worst case?",
    options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"],
    correct: 1,
    explanation: "QuickSort degrades to O(n²) when the pivot is always the smallest or largest element."
  },
  {
    id: 2,
    category: "Data Structures",
    type: "mcq",
    text: "Which data structure is most efficient for implementing a priority queue?",
    options: ["Linked List", "Array", "Binary Heap", "Hash Table"],
    correct: 2,
    explanation: "A Binary Heap offers O(log n) insert and O(log n) deletion, ideal for priority queues."
  },
  {
    id: 3,
    category: "Technical",
    type: "mcq",
    text: "In a RESTful API, which HTTP method is idempotent but NOT safe?",
    options: ["GET", "PUT", "POST", "DELETE"],
    correct: 1,
    explanation: "PUT is idempotent (same result for multiple identical requests) but not safe because it modifies server state."
  },
  {
    id: 4,
    category: "Databases",
    type: "mcq",
    text: "Which SQL isolation level prevents dirty reads but allows non-repeatable reads?",
    options: ["Read Uncommitted", "Read Committed", "Repeatable Read", "Serializable"],
    correct: 1,
    explanation: "Read Committed prevents dirty reads but still allows non-repeatable reads within a transaction."
  },
  {
    id: 5,
    category: "System Design",
    type: "mcq",
    text: "Which CAP theorem property does a system trading availability for consistency demonstrate?",
    options: ["AP System", "CA System", "CP System", "None of the above"],
    correct: 2,
    explanation: "CP systems sacrifice availability to guarantee consistency and partition tolerance (e.g., HBase, Zookeeper)."
  },
  {
    id: 6,
    category: "Software Engineering",
    type: "mcq",
    text: "Which SOLID principle states that software entities should be open for extension but closed for modification?",
    options: ["Single Responsibility", "Open/Closed Principle", "Liskov Substitution", "Dependency Inversion"],
    correct: 1,
    explanation: "The Open/Closed Principle (OCP) encourages extending behavior through inheritance or composition without altering existing code."
  },
  {
    id: 7,
    category: "Networking",
    type: "mcq",
    text: "What does a 503 HTTP status code indicate?",
    options: ["Resource Not Found", "Unauthorized Access", "Service Unavailable", "Internal Server Error"],
    correct: 2,
    explanation: "503 Service Unavailable means the server is temporarily unable to handle the request, often due to overload or maintenance."
  },
  {
    id: 8,
    category: "Security",
    type: "mcq",
    text: "Which attack exploits improperly sanitized SQL inputs to manipulate database queries?",
    options: ["Cross-Site Scripting (XSS)", "SQL Injection", "CSRF", "Man-in-the-Middle"],
    correct: 1,
    explanation: "SQL Injection attacks insert malicious SQL code into input fields to manipulate or expose database contents."
  },
  {
    id: 9,
    category: "Cloud & DevOps",
    type: "mcq",
    text: "In Kubernetes, what object ensures a specified number of pod replicas are always running?",
    options: ["ConfigMap", "Service", "ReplicaSet", "Namespace"],
    correct: 2,
    explanation: "A ReplicaSet monitors and maintains the desired number of pod replicas, restarting them if they fail."
  },
  {
    id: 10,
    category: "Behavioural",
    type: "open",
    text: "Describe a situation where you had to debug a critical production issue under pressure. What was your approach and what did you learn?",
    options: [],
    correct: -1,
    explanation: "Open-ended question — evaluators assess clarity, problem-solving structure, and self-awareness."
  }
];
