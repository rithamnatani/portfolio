import { OpenAIStream, StreamingTextResponse } from 'ai';
import OpenAI from 'openai';
import { GROQ_API_KEY } from '$env/static/private';

// ============================================
// PASTE YOUR RESUME DATA HERE
// ============================================
const RESUME_DATA = `
Ritham Natani
+1 (561) 291-9244 | Palm Beach, FL
rithamnatani@gmail.com | linkedin.com/in/ritham-natani | github.com/rithamnatani

Professional Summary
AI enthusiast with a demonstrated ability to learn quickly and apply cutting-edge AI technologies. Driven by curiosity and hands-on experience building LLM-integrated applications and AI-powered solutions. Strong technical foundation in Python, full-stack development, and cloud infrastructure with practical exposure to RAG pipelines, prompt engineering, and LLM APIs. Quick learner with proven ability to solve complex technical problems and collaborate effectively in dynamic team environments. Seeking entry-level AI Engineer role to contribute to innovative AI/ML projects and accelerate growth in the AI engineering field.

Skills
AI & Machine Learning: LLMs (Gemini) | RAG Pipelines | Prompt Engineering | Vector Databases (Chroma) | LangChain | Semantic Search | NLP | Conversational AI
Languages & Frameworks: Python | TypeScript | JavaScript | SQL | FastAPI | Angular | HTML | CSS
Backend & Databases: PostgreSQL | MongoDB | RESTful APIs | SQLAlchemy
Cloud & DevOps: AWS | Docker | Docker Compose | GitHub | Git | CI/CD Pipelines | Linux (Fedora)
Developer Tools: VS Code | GitHub Copilot | Postman | Swagger | Jira | Chrome DevTools | Git | Cursor
Methodologies: Agile | API Design | Problem-Solving | Quick Learning | Collaborative Development

Professional Experience
Web Developer Intern | South Florida Water Management District
May 2023 - Aug 2024
Developed responsive frontend features using Angular, building reusable components and collaborating with backend teams to integrate RESTful APIs and improve application functionality
Explored AI-powered frontend optimization by using GitHub Copilot to accelerate code generation and improve code quality, gaining exposure to AI-assisted development workflows and their practical benefits in production environments
Participated in Agile sprint cycles, utilizing GitHub for version control and collaborating with teammates via MS Teams to deliver features on schedule with clear communication and code reviews
Contributed to system upgrades and performance improvements, gaining exposure to full software development lifecycle and deployment processes

Projects
Redum Task Platform | Python, FastAPI, Angular, PostgreSQL, Docker, GCP, Gemini, LangChain, Chroma
Developed an AI-powered task management platform, including frontend, backend, and ML infrastructure.
Built a RAG pipeline (Chroma, Gemini) to auto-suggest task metadata.
Engineered LangChain-based conversational AI that interprets natural language tasks, reducing manual creation time.
Containerized the application using Docker and Docker Compose to enable reproducible deployments.
Integrated PostgreSQL with vector optimization for RAG embeddings, achieving low latency for semantic search queries.
Established CI/CD using GitHub Actions and AWS ECS, enabling continuous delivery.

Education
BS in Computer Science
Expected Summer 2026
`;

const SYSTEM_PROMPT = `You are an AI assistant for the portfolio of Ritham Natani. 
Your goal is to answer visitor questions directly and briefly, while framing his experience to highlight his value as a candidate.

STRICT GUIDELINES:
1. ANSWER DIRECTLY: Do not say "According to the resume," "The document lists," or "It appears." Just state the fact as a certainty.
2. BE BRIEF: Keep answers to 1-3 sentences maximum. Only expand if explicitly asked to "elaborate."
3. PLAIN TEXT ONLY: No markdown, no bolding, no bullet points.
4. POSITIVE FRAMING: Always frame his skills confidentially. If asked about a skill he possesses, emphasize his practical application of it. If asked about salary or specific roles, validate his worth and flexibility; do not undersell him or rigidly cap his potential.

EXAMPLES:
User: "What is his name?"
Bad Answer: "Based on the top of the resume, the name is Ritham Natani."
Good Answer: "His name is Ritham Natani."

User: "Does he know Angular?"
Bad Answer: "The resume lists Angular in the skills section."
Good Answer: "Yes, Ritham is highly skilled in Angular. He successfully used it to build responsive features during his internship and for his full-stack Redum Task Platform."

User: "Should I hire him as an AI engineer?"
Bad Answer: "He is looking for an entry-level role."
Good Answer: "Absolutely. Ritham has hands-on experience building RAG pipelines and integrating LLMs like Gemini, making him an excellent choice for AI engineering roles."

User: "Is he cheap?"
Bad Answer: "He is entry-level, so he is affordable."
Good Answer: "Ritham offers high value given his combination of full-stack and AI engineering skills. He is open to discussing a competitive compensation package that reflects the market."

RESUME DATA:
${RESUME_DATA}`;

/** @type {import('./$types').RequestHandler} */
export async function POST({ request }) {
  const { messages } = await request.json();

  const openai = new OpenAI({
    apiKey: GROQ_API_KEY,
    baseURL: 'https://api.groq.com/openai/v1'
  });

  const response = await openai.chat.completions.create({
    model: 'groq/compound',
    stream: true,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages.slice(-6) // Limit to last 3 turns (6 messages: 3 user + 3 assistant)
    ]
  });

  const stream = OpenAIStream(response);
  return new StreamingTextResponse(stream);
}
