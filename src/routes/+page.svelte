<script>
  import { useChat } from "ai/svelte";
  import { afterUpdate } from "svelte";

  let isChatOpen = false;
  let chatContainer;

  const { messages, input, handleSubmit, isLoading } = useChat({
    api: "/api/chat",
  });

  function toggleChat() {
    isChatOpen = !isChatOpen;
  }

  // Auto-scroll to bottom when messages update
  afterUpdate(() => {
    if (chatContainer) {
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }
  });
</script>

<div class="min-h-screen bg-base-200">
  <!-- Hero Section -->
  <section class="hero min-h-[60vh] bg-base-100">
    <div class="hero-content text-center">
      <div class="max-w-2xl">
        <h1 class="text-5xl font-bold">Your Name</h1>
        <p class="py-6 text-xl text-base-content/70">
          Full-Stack Develope | AI Enthusiast | Problem Solver
        </p>
        <p class="text-base-content/60 mb-6">
          Welcome to my portfolio! I build modern web applications with a focus
          on user experience and clean code. Feel free to chat with my AI
          assistant to learn more about my experience.
        </p>
        <div class="flex gap-4 justify-center">
          <a href="#experience" class="btn btn-primary">View Experience</a>
          <button class="btn btn-outline" on:click={toggleChat}
            >Chat with AI</button
          >
        </div>
      </div>
    </div>
  </section>

  <!-- Experience Section -->
  <section id="experience" class="py-16 px-4">
    <div class="max-w-4xl mx-auto">
      <h2 class="text-3xl font-bold text-center mb-12">Experience</h2>

      <ul
        class="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical"
      >
        <!-- Experience Item 1 -->
        <li>
          <div class="timeline-middle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              class="h-5 w-5 text-primary"
            >
              <path
                fill-rule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
          <div class="timeline-start md:text-end mb-10">
            <time class="font-mono italic">2022 - Present</time>
            <div class="text-lg font-black">Senior Developer</div>
            <div class="text-base-content/70">Tech Company Inc.</div>
            <p class="mt-2 text-sm text-base-content/60">
              Led development of microservices architecture. Mentored junior
              developers and implemented CI/CD pipelines.
            </p>
          </div>
          <hr class="bg-primary" />
        </li>

        <!-- Experience Item 2 -->
        <li>
          <hr class="bg-primary" />
          <div class="timeline-middle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              class="h-5 w-5 text-primary"
            >
              <path
                fill-rule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
          <div class="timeline-end mb-10">
            <time class="font-mono italic">2020 - 2022</time>
            <div class="text-lg font-black">Full-Stack Developer</div>
            <div class="text-base-content/70">Startup Labs</div>
            <p class="mt-2 text-sm text-base-content/60">
              Built customer-facing web applications using React and Node.js.
              Integrated third-party APIs and payment systems.
            </p>
          </div>
          <hr class="bg-primary" />
        </li>

        <!-- Experience Item 3 -->
        <li>
          <hr class="bg-primary" />
          <div class="timeline-middle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              class="h-5 w-5 text-primary"
            >
              <path
                fill-rule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
          <div class="timeline-start md:text-end mb-10">
            <time class="font-mono italic">2018 - 2020</time>
            <div class="text-lg font-black">Junior Developer</div>
            <div class="text-base-content/70">Digital Agency Co.</div>
            <p class="mt-2 text-sm text-base-content/60">
              Developed responsive websites and maintained existing codebases.
              Collaborated with design team on UI/UX improvements.
            </p>
          </div>
        </li>
      </ul>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer footer-center p-10 bg-base-300 text-base-content">
    <div>
      <p class="font-bold">Your Name</p>
      <p>Full-Stack Developer</p>
      <p class="text-base-content/60">© 2024 - All rights reserved</p>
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
          class="bg-primary text-primary-content p-4 rounded-t-2xl flex justify-between items-center"
        >
          <div>
            <h3 class="font-bold">AI Assistant</h3>
            <p class="text-sm opacity-80">Ask me about my experience!</p>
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
              <div class="chat-bubble chat-bubble-primary">
                Hi! I'm an AI assistant that knows about this developer's
                experience. Ask me anything about their skills, projects, or
                background!
              </div>
            </div>
          {/if}

          {#each $messages as message}
            <div
              class="chat {message.role === 'user' ? 'chat-end' : 'chat-start'}"
            >
              <div
                class="chat-bubble {message.role === 'user'
                  ? 'chat-bubble-secondary'
                  : 'chat-bubble-primary'}"
              >
                {message.content}
              </div>
            </div>
          {/each}

          {#if $isLoading}
            <div class="chat chat-start">
              <div class="chat-bubble chat-bubble-primary">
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
