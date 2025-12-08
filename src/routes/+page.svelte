<script>
  import { useChat } from "ai/svelte";
  import { afterUpdate, onMount } from "svelte";
  import { browser } from "$app/environment";

  let isChatOpen = false;
  let chatContainer;
  let theme = "light";

  const { messages, input, handleSubmit, isLoading } = useChat({
    api: "/api/chat",
  });

  function toggleChat() {
    isChatOpen = !isChatOpen;
  }

  function toggleTheme() {
    theme = theme === "dark" ? "light" : "dark";
    if (browser) {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("theme", theme);
    }
  }

  onMount(() => {
    const stored = localStorage.getItem("theme");
    if (stored) {
      theme = stored;
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      theme = "dark";
    }
    document.documentElement.setAttribute("data-theme", theme);
  });

  // Auto-scroll to bottom when messages update
  afterUpdate(() => {
    if (chatContainer) {
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }
  });
</script>

<div class="min-h-screen bg-base-200">
  <!-- Fixed Navbar -->
  <nav
    class="navbar bg-base-100/80 backdrop-blur-sm fixed top-0 left-0 right-0 z-40 border-b border-base-300"
  >
    <div class="flex-1">
      <a href="/" class="btn btn-ghost text-xl font-bold">RN</a>
    </div>
    <div class="flex-none">
      <button
        class="btn btn-ghost btn-circle"
        on:click={toggleTheme}
        aria-label="Toggle theme"
      >
        {#if theme === "dark"}
          <!-- Sun icon for switching to light -->
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        {:else}
          <!-- Moon icon for switching to dark -->
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </svg>
        {/if}
      </button>
    </div>
  </nav>

  <!-- Spacer for fixed navbar -->
  <div class="h-16"></div>

  <!-- Hero Section -->
  <section class="hero min-h-[60vh] bg-base-100">
    <div class="hero-content text-center">
      <div class="max-w-2xl">
        <h1 class="text-5xl font-bold">Ritham Natani</h1>
        <p class="py-6 text-xl text-base-content/70">
          AI Engineer | Full-Stack Developer | Quick Learner
        </p>
        <p class="text-base-content/60 mb-6">
          AI enthusiast with hands-on experience building LLM-integrated
          applications and AI-powered solutions. Strong technical foundation in
          Python, full-stack development, and cloud infrastructure with
          practical exposure to RAG pipelines, prompt engineering, and LLM APIs.
        </p>
        <div class="flex gap-4 justify-center flex-wrap">
          <a href="#experience" class="btn btn-primary">View Experience</a>
          <a href="mailto:rithamnatani@gmail.com" class="btn btn-outline"
            >Contact Me</a
          >
          <button class="btn btn-secondary" on:click={toggleChat}
            >Chat with AI</button
          >
        </div>
        <div class="flex gap-4 justify-center mt-4">
          <a
            href="https://linkedin.com/in/ritham-natani"
            target="_blank"
            class="link link-hover text-base-content/60">LinkedIn</a
          >
          <a
            href="https://github.com/rithamnatani"
            target="_blank"
            class="link link-hover text-base-content/60">GitHub</a
          >
        </div>
      </div>
    </div>
  </section>

  <!-- Skills Section -->
  <section id="skills" class="py-16 px-4">
    <div class="max-w-5xl mx-auto">
      <h2 class="text-3xl font-bold text-center mb-12">Skills</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- AI & Machine Learning -->
        <div class="card bg-base-100 shadow-md border border-base-300">
          <div class="card-body">
            <h3 class="card-title text-base-content text-lg">
              AI & Machine Learning
            </h3>
            <div class="flex flex-wrap gap-2">
              <span class="badge badge-ghost">LLMs (Gemini)</span>
              <span class="badge badge-ghost">RAG Pipelines</span>
              <span class="badge badge-ghost">Prompt Engineering</span>
              <span class="badge badge-ghost">Vector DBs (Chroma)</span>
              <span class="badge badge-ghost">LangChain</span>
              <span class="badge badge-ghost">Semantic Search</span>
              <span class="badge badge-ghost">NLP</span>
              <span class="badge badge-ghost">Conversational AI</span>
            </div>
          </div>
        </div>

        <!-- Languages & Frameworks -->
        <div class="card bg-base-100 shadow-md border border-base-300">
          <div class="card-body">
            <h3 class="card-title text-base-content text-lg">
              Languages & Frameworks
            </h3>
            <div class="flex flex-wrap gap-2">
              <span class="badge badge-ghost">Python</span>
              <span class="badge badge-ghost">TypeScript</span>
              <span class="badge badge-ghost">JavaScript</span>
              <span class="badge badge-ghost">SQL</span>
              <span class="badge badge-ghost">FastAPI</span>
              <span class="badge badge-ghost">Angular</span>
              <span class="badge badge-ghost">HTML</span>
              <span class="badge badge-ghost">CSS</span>
            </div>
          </div>
        </div>

        <!-- Backend & Databases -->
        <div class="card bg-base-100 shadow-md border border-base-300">
          <div class="card-body">
            <h3 class="card-title text-base-content text-lg">
              Backend & Databases
            </h3>
            <div class="flex flex-wrap gap-2">
              <span class="badge badge-ghost">PostgreSQL</span>
              <span class="badge badge-ghost">MongoDB</span>
              <span class="badge badge-ghost">RESTful APIs</span>
              <span class="badge badge-ghost">SQLAlchemy</span>
            </div>
          </div>
        </div>

        <!-- Cloud & DevOps -->
        <div class="card bg-base-100 shadow-md border border-base-300">
          <div class="card-body">
            <h3 class="card-title text-base-content text-lg">Cloud & DevOps</h3>
            <div class="flex flex-wrap gap-2">
              <span class="badge badge-ghost">AWS</span>
              <span class="badge badge-ghost">Docker</span>
              <span class="badge badge-ghost">Docker Compose</span>
              <span class="badge badge-ghost">GitHub</span>
              <span class="badge badge-ghost">Git</span>
              <span class="badge badge-ghost">CI/CD Pipelines</span>
              <span class="badge badge-ghost">Linux (Fedora)</span>
            </div>
          </div>
        </div>

        <!-- Developer Tools -->
        <div class="card bg-base-100 shadow-md border border-base-300">
          <div class="card-body">
            <h3 class="card-title text-base-content text-lg">
              Developer Tools
            </h3>
            <div class="flex flex-wrap gap-2">
              <span class="badge badge-ghost">VS Code</span>
              <span class="badge badge-ghost">GitHub Copilot</span>
              <span class="badge badge-ghost">Postman</span>
              <span class="badge badge-ghost">Swagger</span>
              <span class="badge badge-ghost">Jira</span>
              <span class="badge badge-ghost">Chrome DevTools</span>
              <span class="badge badge-ghost">Cursor</span>
            </div>
          </div>
        </div>

        <!-- Methodologies -->
        <div class="card bg-base-100 shadow-md border border-base-300">
          <div class="card-body">
            <h3 class="card-title text-base-content text-lg">Methodologies</h3>
            <div class="flex flex-wrap gap-2">
              <span class="badge badge-ghost">Agile</span>
              <span class="badge badge-ghost">API Design</span>
              <span class="badge badge-ghost">Problem-Solving</span>
              <span class="badge badge-ghost">Quick Learning</span>
              <span class="badge badge-ghost">Collaborative Dev</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Projects Section -->
  <section id="projects" class="py-16 px-4 bg-base-100">
    <div class="max-w-4xl mx-auto">
      <h2 class="text-3xl font-bold text-center mb-12">Projects</h2>

      <!-- Redum Task Platform -->
      <div class="card bg-base-200 shadow-xl">
        <div class="card-body">
          <h3 class="card-title text-2xl">Redum Task Platform</h3>
          <p class="text-base-content/70 mt-2">
            An AI-powered task management platform featuring frontend, backend,
            and ML infrastructure.
          </p>

          <ul class="list-disc list-inside mt-4 space-y-2 text-base-content/80">
            <li>
              Built a RAG pipeline using Chroma and Gemini to auto-suggest task
              metadata
            </li>
            <li>
              Engineered LangChain-based conversational AI that interprets
              natural language tasks, reducing manual creation time
            </li>
            <li>
              Containerized the application using Docker and Docker Compose for
              reproducible deployments
            </li>
            <li>
              Integrated PostgreSQL with vector optimization for RAG embeddings,
              achieving low latency for semantic search queries
            </li>
            <li>
              Established CI/CD using GitHub Actions and AWS ECS, enabling
              continuous delivery
            </li>
          </ul>

          <div class="flex flex-wrap gap-2 mt-6">
            <span class="badge badge-outline">Python</span>
            <span class="badge badge-outline">FastAPI</span>
            <span class="badge badge-outline">Angular</span>
            <span class="badge badge-outline">PostgreSQL</span>
            <span class="badge badge-outline">Docker</span>
            <span class="badge badge-outline">GCP</span>
            <span class="badge badge-outline">Gemini</span>
            <span class="badge badge-outline">LangChain</span>
            <span class="badge badge-outline">Chroma</span>
          </div>

          <div class="card-actions justify-end mt-4">
            <a
              href="https://github.com/rithamnatani"
              target="_blank"
              class="btn btn-primary">View on GitHub</a
            >
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Experience Section -->
  <section id="experience" class="py-16 px-4">
    <div class="max-w-4xl mx-auto">
      <h2 class="text-3xl font-bold text-center mb-12">Experience</h2>

      <div class="card bg-base-100 shadow-xl">
        <div class="card-body">
          <div
            class="flex flex-col md:flex-row md:justify-between md:items-start"
          >
            <div>
              <h3 class="card-title text-xl">Web Developer Intern</h3>
              <p class="text-primary font-medium">
                South Florida Water Management District
              </p>
            </div>
            <span class="badge badge-outline mt-2 md:mt-0"
              >May 2023 - Aug 2024</span
            >
          </div>

          <ul class="list-disc list-inside mt-4 space-y-3 text-base-content/80">
            <li>
              Developed responsive frontend features using Angular, building
              reusable components and collaborating with backend teams to
              integrate RESTful APIs
            </li>
            <li>
              Explored AI-powered frontend optimization using GitHub Copilot to
              accelerate code generation and improve code quality
            </li>
            <li>
              Participated in Agile sprint cycles, utilizing GitHub for version
              control and collaborating via MS Teams
            </li>
            <li>
              Contributed to system upgrades and performance improvements,
              gaining exposure to full software development lifecycle
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Education Section -->
  <section id="education" class="py-16 px-4 bg-base-100">
    <div class="max-w-4xl mx-auto">
      <h2 class="text-3xl font-bold text-center mb-12">Education</h2>

      <div class="card bg-base-200 shadow-xl">
        <div class="card-body text-center">
          <h3 class="card-title text-xl justify-center">
            BS in Computer Science
          </h3>
          <p class="text-base-content/70">Expected Summer 2026</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer footer-center p-10 bg-base-300 text-base-content">
    <div>
      <p class="font-bold">Ritham Natani</p>
      <p>AI Engineer | Full-Stack Developer</p>
      <p class="text-base-content/60">
        Palm Beach, FL | rithamnatani@gmail.com
      </p>
      <div class="flex gap-4 mt-2">
        <a
          href="https://linkedin.com/in/ritham-natani"
          target="_blank"
          class="link link-hover">LinkedIn</a
        >
        <a
          href="https://github.com/rithamnatani"
          target="_blank"
          class="link link-hover">GitHub</a
        >
      </div>
      <p class="text-base-content/60 mt-4">© 2024 - All rights reserved</p>
    </div>
  </footer>
</div>

<!-- Floating Chat Button -->
<button
  class="btn btn-circle btn-primary btn-lg fixed bottom-6 right-6 shadow-lg z-50"
  on:click={toggleChat}
  aria-label="Toggle chat"
>
  {#if isChatOpen}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  {:else}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
      />
    </svg>
  {/if}
</button>

<!-- Chat Window -->
{#if isChatOpen}
  <div class="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] z-50">
    <div class="card bg-base-100 shadow-2xl">
      <div class="card-body p-0">
        <!-- Chat Header -->
        <div
          class="bg-base-300 text-base-content p-4 rounded-t-2xl flex justify-between items-center"
        >
          <div>
            <h3 class="font-bold">AI Assistant</h3>
            <p class="text-sm text-base-content/70">
              Ask me about my experience!
            </p>
          </div>
          <button class="btn btn-ghost btn-sm btn-circle" on:click={toggleChat}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <!-- Chat Messages -->
        <div
          bind:this={chatContainer}
          class="h-80 overflow-y-auto p-4 space-y-4"
        >
          {#if $messages.length === 0}
            <div class="chat chat-start">
              <div class="chat-bubble bg-base-300 text-base-content">
                Hi! I'm an AI assistant for Ritham Natani. Ask me anything about
                his skills, projects, or experience!
              </div>
            </div>
          {/if}

          {#each $messages as message}
            <div
              class="chat {message.role === 'user' ? 'chat-end' : 'chat-start'}"
            >
              <div
                class="chat-bubble {message.role === 'user'
                  ? 'bg-primary text-primary-content'
                  : 'bg-base-300 text-base-content'}"
              >
                {message.content}
              </div>
            </div>
          {/each}

          {#if $isLoading}
            <div class="chat chat-start">
              <div class="chat-bubble bg-base-300 text-base-content">
                <span class="loading loading-dots loading-sm"></span>
              </div>
            </div>
          {/if}
        </div>

        <!-- Chat Input -->
        <form on:submit={handleSubmit} class="p-4 border-t border-base-300">
          <div class="join w-full">
            <input
              type="text"
              bind:value={$input}
              placeholder="Type your message..."
              class="input input-bordered join-item flex-1"
              disabled={$isLoading}
            />
            <button
              type="submit"
              class="btn btn-primary join-item"
              disabled={$isLoading || !$input.trim()}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"
                />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
{/if}
