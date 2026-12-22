export const branches = {
  CSE: "Computer Science and Engineering",
  EEE: "Electrical and Electronics Engineering",
  ECE: "Electronics and Communication Engineering",
  ME: "Mechanical Engineering",
  DS: "Data Science",
};
export type Branch = keyof typeof branches;
export const keys = Object.keys(branches) as Branch[];
export const types = ["Notes", "Study material", "Previous paper"];
export const regs = ["R22", "R25"];
export const semesters = Array.from({ length: 8 }, (_, i) => String(i + 1));
const courses = {
  CSE: "Linear Algebra|Programming for Problem Solving|Data Structures|Operating Systems|Database Management Systems|Computer Networks|Compiler Design|Cloud Computing",
  EEE: "Engineering Mathematics|Basic Electrical Engineering|Circuit Theory|Electrical Machines|Power Systems|Control Systems|Power Electronics|Smart Grids",
  ECE: "Applied Physics|Electronic Devices|Digital Logic|Signals and Systems|Analog Communications|Microprocessors|VLSI Design|Wireless Networks",
  ME: "Engineering Graphics|Engineering Mechanics|Thermodynamics|Fluid Mechanics|Machine Design|Heat Transfer|Robotics|Industrial Engineering",
  DS: "Linear Algebra|Python Programming|Probability and Statistics|Data Visualization|Machine Learning|Data Mining|Deep Learning|Big Data Analytics",
};
const topics: Record<string, string> = {
  "Database Management Systems":
    "Normalization|A functional dependency X -> Y means each value of X determines one value of Y. Third normal form reduces redundancy by removing transitive dependencies on keys.",
  "Operating Systems":
    "CPU scheduling|Round robin assigns each ready process a fixed time slice. Short slices improve responsiveness but increase context switching overhead.",
  "Computer Networks":
    "Routing protocols|Link state routers share topology information and compute shortest paths. Distance vector routers exchange path costs with adjacent routers.",
  "Compiler Design":
    "Lexical analysis|A scanner groups characters into tokens. For example, x = 12 contains an identifier, an assignment operator and an integer literal.",
  "Data Structures":
    "Binary search trees|Keys in the left subtree are smaller than the root key. An inorder traversal visits keys in sorted order. Search time depends on tree height.",
  "Power Systems":
    "Transmission losses|Resistive losses vary with the square of current. Increasing transmission voltage reduces current for a fixed power transfer.",
  Thermodynamics:
    "First law|For a closed system, the change in internal energy equals heat supplied minus work done by the system.",
  "Digital Logic":
    "Boolean algebra|An AND gate outputs one only when both inputs are one. A truth table lists the output for each input combination.",
};
export const materials = keys.flatMap((branch) =>
  courses[branch].split("|").flatMap((subject, i) =>
    regs.flatMap((reg) =>
      types.map((type, t) => {
        const semester = String(i + 1),
          code =
            { CSE: "CS", EEE: "EE", ECE: "EC", ME: "ME", DS: "DS" }[
              branch
            ] +
            semester +
            "01" +
            (i > 1 ? "PC" : "BS");
        const [topic, summary] = topics[subject]?.split("|") ?? [
          "Core concepts",
          "Build a concept map for " +
            subject +
            ". Start with the governing principles, identify their assumptions and connect each principle to an engineering application.",
        ];
        const title = [
          topic + " - Unit I notes",
          topic + " - Revision guide",
          "End semester examination",
        ][t];
        const lines =
          t === 2
            ? [
                "Part A - Short answers (2 x 5 marks)",
                "1. Define two fundamental terms from " +
                  topic.toLowerCase() +
                  ".",
                "2. State the assumptions behind a model used in " +
                  subject +
                  ".",
                "Part B - Long answer (10 marks)",
                "3. Explain an application of " +
                  subject +
                  " with a labelled diagram. Discuss two practical limitations.",
              ]
            : [
                summary,
                t ? "Practice exercise" : "Self-check",
                "Explain " +
                  topic.toLowerCase() +
                  " in your own words. Give an example and identify one limitation.",
                "Revision prompt",
                "Draw a diagram connecting the inputs, intermediate steps and output. Check your reasoning against a simple case.",
              ];
        return {
          branch,
          subject,
          semester,
          reg,
          type,
          title,
          code,
          lines,
          summary,
          id: [branch, semester, reg, t].join("-"),
        };
      }),
    ),
  ),
);
export type Material = (typeof materials)[number];
export function matches(m: Material, q: string) {
  const s = [
    ...Object.values(m),
    branches[m.branch],
    "semester " + m.semester,
    "sem " + m.semester,
    m.subject
      .split(" ")
      .map((w) => w[0])
      .join(""),
  ]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .replace(/(sem(?:ester)?)(\d)/g, "$1 $2")
    .trim()
    .split(/\s+/)
    .every((w) => s.includes(w));
}
export const featured = [
  "CSE-5-R22-0",
  "CSE-4-R22-2",
  "CSE-6-R22-1",
  "ECE-3-R25-0",
  "CSE-3-R25-0",
  "CSE-7-R22-2",
  "ME-3-R22-1",
  "EEE-5-R22-0",
].map((id) => materials.find((m) => m.id === id)!);
