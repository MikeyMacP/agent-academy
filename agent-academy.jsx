import React, { useState, useEffect, useMemo } from “react”;
import { Flame, Trophy, Check, X, Code, Wrench, Cloud, Brain, Users, Rocket, BookOpen, Zap, Target, RotateCcw, ChevronRight, Terminal, Lock, Sparkles } from “lucide-react”;

// ============================================================================
// CURRICULUM — 30 DAYS
// Built on verified Strands SDK + AWS AgentCore behavior.
// Each day: one concept, one primary challenge, optional reinforcement.
// Mode types: “builder” | “fillblank” | “trace” | “architect” | “bughunt” | “quiz”
// ============================================================================

const CURRICULUM = [
// ======== WEEK 1: FOUNDATIONS ========
{
day: 1,
week: 1,
title: “Your First Agent”,
icon: “rocket”,
concept: “A Strands Agent is three things: a model, a system prompt, and a list of tools. The agentic loop runs the model, lets it call tools, feeds results back, and repeats until the model stops.”,
exercises: [
{
mode: “builder”,
prompt: “Order the code to create and run your first agent.”,
blocks: [
“from strands import Agent”,
“from strands_tools import calculator”,
“agent = Agent(tools=[calculator])”,
“agent("What is the square root of 1764?")”,
],
},
{
mode: “quiz”,
prompt: “What is the default model provider for Strands?”,
options: [“OpenAI GPT-4”, “Amazon Bedrock”, “Anthropic direct API”, “Ollama local”],
correct: 1,
explain: “Strands defaults to Amazon Bedrock (Claude Sonnet in us-west-2). You can swap providers in one line.”,
},
],
},
{
day: 2,
week: 1,
title: “The @tool Decorator”,
icon: “wrench”,
concept: “Any Python function becomes a tool with @tool. The docstring IS the description the LLM reads. Type hints become the JSON schema. Clear docstrings = correct tool selection.”,
exercises: [
{
mode: “fillblank”,
prompt: “Complete this tool definition.”,
code: [
{ text: “from strands import Agent, “, blank: “tool” },
{ text: “@”, blank: “tool” },
{ text: “def word_count(text: str) -> “, blank: “int” },
{ text: “    """Count words in text."""” },
{ text: “    return len(text.split())” },
],
bank: [“tool”, “Tool”, “int”, “str”, “Agent”],
},
{
mode: “bughunt”,
prompt: “This tool won’t work well. Find the bug.”,
code: [
“@tool”,
“def fetch_user(uid):”,
“    return db.get(uid)”,
],
bugLine: 1,
explain: “No type hints and no docstring. The LLM needs the docstring to know when to call the tool, and type hints to build the schema.”,
},
],
},
{
day: 3,
week: 1,
title: “System Prompts”,
icon: “book”,
concept: “The system prompt shapes how your agent reasons. Strands passes it straight to the model. Keep it specific — role, constraints, output format, tool hints.”,
exercises: [
{
mode: “architect”,
prompt: “You’re building a customer support triage agent. Which system prompt is best?”,
options: [
“You are a helpful assistant.”,
“You are a support triage agent. Classify each message as BILLING, BUG, or FEATURE. Call lookup_account before responding.”,
“Please help users with their problems and be nice.”,
“You are an AI. Answer questions.”,
],
correct: 1,
explain: “Specific role, specific outputs, specific tool guidance. The model follows structure, not pleasantries.”,
},
{
mode: “builder”,
prompt: “Create an agent with a system prompt.”,
blocks: [
“from strands import Agent”,
“SYSTEM = "You are a SQL expert. Always explain queries before running them."”,
“agent = Agent(system_prompt=SYSTEM, tools=[run_query])”,
“agent("Show me last month’s revenue")”,
],
},
],
},
{
day: 4,
week: 1,
title: “The Agentic Loop”,
icon: “rotate”,
concept: “Strands runs a loop: Model → (optional Tool Calls) → Tool Results → Model → … until the model returns a final message with no tool calls. Understanding this loop is understanding agents.”,
exercises: [
{
mode: “trace”,
prompt: “Trace the loop. User asks: ‘What’s 47 * 23?’ Agent has tools: [calculator]. Pick the next step at each stage.”,
steps: [
{
state: “User prompt received: ‘What’s 47 * 23?’”,
options: [“Call calculator immediately”, “Invoke the model with the prompt”, “Return an error”],
correct: 1,
},
{
state: “Model responds with a tool_use block: calculator(47, 23)”,
options: [“Return the model text to user”, “Execute the tool, capture the result”, “Ask user for confirmation”],
correct: 1,
},
{
state: “Tool result: 1081. Loop continues.”,
options: [“Return 1081 to user directly”, “Invoke the model again with the tool result”, “Stop the loop”],
correct: 1,
},
{
state: “Model responds with text ‘The answer is 1081.’ No tool_use.”,
options: [“Invoke the model again”, “Return text to user, end loop”, “Call calculator again”],
correct: 1,
},
],
},
],
},
{
day: 5,
week: 1,
title: “Swapping Models”,
icon: “cloud”,
concept: “Strands is model-agnostic: Bedrock, Anthropic, OpenAI, Gemini, Ollama, LiteLLM, llama.cpp. Swap providers in one line by passing a model instance to Agent(model=…).”,
exercises: [
{
mode: “fillblank”,
prompt: “Switch this agent from default Bedrock to Anthropic direct.”,
code: [
{ text: “from strands import Agent” },
{ text: “from strands.models.anthropic import “, blank: “AnthropicModel” },
{ text: “model = AnthropicModel(model_id="claude-sonnet-4-5")” },
{ text: “agent = Agent(”, blank: “model=model”, suffix: “, tools=[search])” },
],
bank: [“AnthropicModel”, “BedrockModel”, “model=model”, “provider=anthropic”],
},
{
mode: “quiz”,
prompt: “What must you configure before using the default Bedrock provider?”,
options: [
“Nothing, it just works”,
“AWS credentials + model access enabled for Claude in us-west-2”,
“A paid OpenAI key”,
“A local Ollama server”,
],
correct: 1,
explain: “Default Bedrock needs AWS credentials and you must enable model access for Claude Sonnet in us-west-2 in the Bedrock console.”,
},
],
},
{
day: 6,
week: 1,
title: “strands-agents-tools”,
icon: “wrench”,
concept: “The companion package strands-agents-tools ships 50+ prebuilt tools: calculator, http_request, shell, editor, file_read/write, python_repl, retrieve, memory, and more. Install with pip install strands-agents-tools.”,
exercises: [
{
mode: “architect”,
prompt: “Which prebuilt tool for: ‘agent needs to read and edit files on disk’?”,
options: [“http_request”, “calculator”, “editor + file_read + file_write”, “shell only”],
correct: 2,
explain: “editor handles structured edits; file_read/file_write handle raw I/O. shell works but is less safe for structured work.”,
},
{
mode: “quiz”,
prompt: “What does the `retrieve` tool do?”,
options: [
“Fetches a webpage”,
“Retrieves from a knowledge base (e.g. Bedrock KB)”,
“Retrieves files from S3”,
“Re-runs the last tool”,
],
correct: 1,
explain: “retrieve hits a knowledge base for RAG. Pair it with Bedrock Knowledge Bases for semantic search over your documents.”,
},
],
},
{
day: 7,
week: 1,
title: “Week 1 Recap: Build a Research Agent”,
icon: “target”,
concept: “Combine everything: an agent with a system prompt, multiple tools, and a clear role. This is the foundation every production agent is built on.”,
exercises: [
{
mode: “builder”,
prompt: “Assemble a research agent that can search the web and do math.”,
blocks: [
“from strands import Agent”,
“from strands_tools import http_request, calculator”,
“SYSTEM = "You are a research assistant. Cite sources."”,
“agent = Agent(system_prompt=SYSTEM, tools=[http_request, calculator])”,
“agent("What’s the GDP of Japan divided by its population?")”,
],
},
{
mode: “bughunt”,
prompt: “What’s missing from this agent?”,
code: [
“from strands import Agent”,
“agent = Agent(tools=[])”,
“agent("Search for news about AI")”,
],
bugLine: 1,
explain: “Empty tools list. The agent can talk but can’t act. For a research task it needs at least http_request or a search tool.”,
},
],
},

// ======== WEEK 2: TOOLS, MCP, HOOKS ========
{
day: 8,
week: 2,
title: “MCP: Model Context Protocol”,
icon: “wrench”,
concept: “MCP lets your agent load tools from external servers. Strands has first-class MCP support via MCPClient. Thousands of MCP servers exist for GitHub, Slack, filesystem, databases, AWS docs, etc.”,
exercises: [
{
mode: “builder”,
prompt: “Connect an agent to the AWS Documentation MCP server.”,
blocks: [
“from strands import Agent”,
“from strands.tools.mcp import MCPClient”,
“from mcp import stdio_client, StdioServerParameters”,
“client = MCPClient(lambda: stdio_client(StdioServerParameters(command="uvx", args=["awslabs.aws-documentation-mcp-server@latest"])))”,
“with client:”,
“    agent = Agent(tools=client.list_tools_sync())”,
“    agent("How do I use Bedrock with Python?")”,
],
},
],
},
{
day: 9,
week: 2,
title: “Hooks: Lifecycle Events”,
icon: “zap”,
concept: “Hooks intercept the agent loop like middleware. BeforeToolCallEvent, AfterToolCallEvent, BeforeModelCallEvent, AfterModelCallEvent. Use them for logging, guardrails, approvals, cost tracking.”,
exercises: [
{
mode: “fillblank”,
prompt: “Add a hook that logs every tool call before it runs.”,
code: [
{ text: “from strands.hooks import “, blank: “BeforeToolCallEvent” },
{ text: “def log_tool(event: BeforeToolCallEvent) -> None:” },
{ text: “    print(f"Calling {event.tool_use[‘name’]}")” },
{ text: “agent = Agent(tools=[…])” },
{ text: “agent.”, blank: “add_hook”, suffix: “(log_tool)” },
],
bank: [“BeforeToolCallEvent”, “AfterToolCallEvent”, “add_hook”, “register_hook”],
},
{
mode: “architect”,
prompt: “You need human approval before the agent sends email. Which hook + pattern?”,
options: [
“AfterModelCallEvent to log the email”,
“BeforeToolCallEvent that checks tool name == ‘send_email’ and calls event.interrupt()”,
“A @tool that wraps email”,
“Just trust the model”,
],
correct: 1,
explain: “BeforeToolCallEvent fires before execution. event.interrupt() pauses for human approval — the built-in human-in-the-loop pattern.”,
},
],
},
{
day: 10,
week: 2,
title: “Streaming Responses”,
icon: “zap”,
concept: “Use agent.stream_async() to yield events as they happen: text deltas, tool calls, tool results. Essential for chat UIs and long-running agents so users see progress.”,
exercises: [
{
mode: “builder”,
prompt: “Stream an agent’s response asynchronously.”,
blocks: [
“import asyncio”,
“from strands import Agent”,
“async def main():”,
“    agent = Agent(tools=[calculator])”,
“    async for event in agent.stream_async("What is 2+2?"):”,
“        print(event)”,
“asyncio.run(main())”,
],
},
],
},
{
day: 11,
week: 2,
title: “Structured Output”,
icon: “target”,
concept: “For reliable JSON outputs, use Pydantic models with agent.structured_output(). The agent returns a validated instance — no parsing, no hallucinated fields.”,
exercises: [
{
mode: “fillblank”,
prompt: “Get structured output from an agent.”,
code: [
{ text: “from pydantic import BaseModel” },
{ text: “class Ticket(BaseModel):” },
{ text: “    severity: str” },
{ text: “    summary: str” },
{ text: “agent = Agent()” },
{ text: “result = agent.”, blank: “structured_output”, suffix: “(Ticket, "My app crashed on login")” },
{ text: “print(result.severity)” },
],
bank: [“structured_output”, “parse”, “to_json”, “extract”],
},
],
},
{
day: 12,
week: 2,
title: “Tool Best Practices”,
icon: “wrench”,
concept: “Good tools: narrow scope, clear docstrings, type hints, return strings or simple dicts, raise informative errors. Bad tools: ‘do_stuff’, untyped, return huge blobs, fail silently.”,
exercises: [
{
mode: “bughunt”,
prompt: “Two of these three tools are poorly designed. Find the worst one.”,
code: [
“@tool”,
“def handle(x, y):”,
“    return doit(x, y)”,
“# vs.”,
“@tool”,
“def lookup_order(order_id: str) -> dict:”,
“    """Retrieve an order by its ID. Returns status, total, items."""”,
“    return db.fetch(order_id)”,
],
bugLine: 1,
explain: “`handle(x, y)` has no docstring, no types, no intent. The LLM has nothing to work with. `lookup_order` is textbook: clear name, docstring, types, return contract.”,
},
{
mode: “quiz”,
prompt: “What should a tool return when it fails?”,
options: [
“None — let the model guess”,
“A raised exception with a clear message, or a dict with error details”,
“An empty string”,
“Print the error and return True”,
],
correct: 1,
explain: “The model sees tool results. A clear error message lets it recover or ask the user. Silent failures produce confused agents.”,
},
],
},
{
day: 13,
week: 2,
title: “Plugins”,
icon: “zap”,
concept: “A Plugin bundles hooks + tools into a reusable unit. Subclass Plugin, decorate methods with @hook or @tool, attach to any agent. This is how you package cross-cutting concerns (auth, logging, rate limiting).”,
exercises: [
{
mode: “architect”,
prompt: “You want OpenTelemetry tracing, cost tracking, and rate limiting across 12 agents. Best approach?”,
options: [
“Copy-paste hooks into each agent”,
“Build one Plugin per concern and attach all three to each agent”,
“Put it all in the system prompt”,
“Use a global variable”,
],
correct: 1,
explain: “Plugins are the reuse unit. Three plugins attached to twelve agents > 36 copies of the same code.”,
},
],
},
{
day: 14,
week: 2,
title: “Week 2 Recap: Observable Agent”,
icon: “target”,
concept: “Production agents need hooks for logging, structured output for reliability, and MCP for extending reach. Combine them.”,
exercises: [
{
mode: “trace”,
prompt: “Trace a hook-instrumented agent. User asks to send an email; hook requires approval.”,
steps: [
{
state: “User: ‘Email finance@acme.com about the invoice’”,
options: [“Model invoked”, “Tool invoked directly”, “Error”],
correct: 0,
},
{
state: “Model emits tool_use: send_email(…)”,
options: [“Execute immediately”, “BeforeToolCallEvent fires, hook calls event.interrupt()”, “Skip the tool”],
correct: 1,
},
{
state: “Agent paused; approval received”,
options: [“Resume — execute send_email”, “Restart from scratch”, “Call model again”],
correct: 0,
},
{
state: “send_email returns success”,
options: [“End immediately”, “Model invoked with tool result, produces final reply”, “Re-run send_email”],
correct: 1,
},
],
},
],
},

// ======== WEEK 3: MEMORY & SESSIONS ========
{
day: 15,
week: 3,
title: “Why Agents Need Memory”,
icon: “brain”,
concept: “By default, every agent() call is stateless. No memory of previous turns, no user preferences, nothing. Memory turns a stateless function into a conversation.”,
exercises: [
{
mode: “quiz”,
prompt: “An agent is deployed with no session manager. User says ‘I like sushi.’ Then later: ‘What should I eat?’ What happens?”,
options: [
“Agent remembers the sushi preference”,
“Agent has no memory; it will give a generic answer”,
“Agent crashes”,
“Agent searches the web”,
],
correct: 1,
explain: “Without a session manager, each invocation is independent. You need FileSessionManager, S3SessionManager, or AgentCoreMemorySessionManager for persistence.”,
},
],
},
{
day: 16,
week: 3,
title: “FileSessionManager”,
icon: “brain”,
concept: “Simplest persistence. FileSessionManager stores conversation history on local disk. Great for dev, prototypes, single-user CLI tools. Pass to Agent(session_manager=…).”,
exercises: [
{
mode: “builder”,
prompt: “Give an agent file-based memory.”,
blocks: [
“from strands import Agent”,
“from strands.session import FileSessionManager”,
“sm = FileSessionManager(session_id="user-42", storage_dir="./sessions")”,
“agent = Agent(session_manager=sm)”,
“agent("Remember I prefer tabs over spaces")”,
],
},
],
},
{
day: 17,
week: 3,
title: “S3SessionManager”,
icon: “cloud”,
concept: “For cloud deployments, S3SessionManager persists sessions to an S3 bucket. Works across Lambda invocations, containers, any horizontally-scaled setup. Same interface as FileSessionManager.”,
exercises: [
{
mode: “fillblank”,
prompt: “Move your agent from local disk to S3.”,
code: [
{ text: “from strands.session import “, blank: “S3SessionManager” },
{ text: “sm = S3SessionManager(” },
{ text: “    session_id="user-42",” },
{ text: “    bucket="my-agent-sessions",” },
{ text: “    “, blank: “prefix”, suffix: “="prod/"” },
{ text: “)” },
{ text: “agent = Agent(session_manager=sm)” },
],
bank: [“S3SessionManager”, “FileSessionManager”, “prefix”, “path”],
},
{
mode: “architect”,
prompt: “Your agent runs on AWS Lambda. Why can’t you use FileSessionManager?”,
options: [
“You can, it’s fine”,
“Lambda has ephemeral storage; each invocation may hit a different container, losing state”,
“FileSessionManager is deprecated”,
“It’s too slow”,
],
correct: 1,
explain: “Lambda’s /tmp is ephemeral and per-container. For stateful agents on Lambda, use S3 or AgentCore Memory.”,
},
],
},
{
day: 18,
week: 3,
title: “AgentCore Memory: Short-Term”,
icon: “brain”,
concept: “Bedrock AgentCore Memory is AWS’s managed memory service for agents. Short-term memory captures raw turn-by-turn events in a session — like FileSessionManager but fully managed and durable.”,
exercises: [
{
mode: “builder”,
prompt: “Wire up AgentCore short-term memory.”,
blocks: [
“from bedrock_agentcore.memory import MemoryClient”,
“from bedrock_agentcore.memory.integrations.strands.config import AgentCoreMemoryConfig”,
“from bedrock_agentcore.memory.integrations.strands.session_manager import AgentCoreMemorySessionManager”,
“client = MemoryClient(region_name="us-east-1")”,
“mem = client.create_memory(name="MyMem", description="test")”,
“cfg = AgentCoreMemoryConfig(memory_id=mem[‘id’], session_id="s1", actor_id="user-42")”,
“sm = AgentCoreMemorySessionManager(cfg, region_name="us-east-1")”,
“agent = Agent(session_manager=sm)”,
],
},
],
},
{
day: 19,
week: 3,
title: “Long-Term Memory: The Three Strategies”,
icon: “brain”,
concept: “AgentCore Memory supports three built-in LTM strategies that extract insights from sessions: summaryMemoryStrategy (session summaries), userPreferenceMemoryStrategy (preferences), semanticMemoryStrategy (facts). You can enable one, two, or all three.”,
exercises: [
{
mode: “architect”,
prompt: “Match the strategy to the example. ‘User always prefers snake_case naming.’”,
options: [
“summaryMemoryStrategy”,
“userPreferenceMemoryStrategy”,
“semanticMemoryStrategy”,
“None of these”,
],
correct: 1,
explain: “User preferences — the agent learns and applies them across sessions without being told again.”,
},
{
mode: “architect”,
prompt: “‘Pandas is a Python library for tabular data.’ What does the agent capture here?”,
options: [
“Summary”,
“User preference”,
“Semantic fact”,
“Short-term memory”,
],
correct: 2,
explain: “Semantic facts are standalone truths the agent can recall later when answering unrelated questions (‘best lib for tables?’ → Pandas).”,
},
{
mode: “architect”,
prompt: “‘In this session, the user created a cleaning function and fixed two bugs.’ Which strategy?”,
options: [
“summaryMemoryStrategy”,
“userPreferenceMemoryStrategy”,
“semanticMemoryStrategy”,
“All three”,
],
correct: 0,
explain: “Summaries compress an entire session into a compact record — great for context-window efficiency in long-running agents.”,
},
],
},
{
day: 20,
week: 3,
title: “Creating LTM Memory Resources”,
icon: “cloud”,
concept: “Create the memory resource once (via console or setup script) with the strategies you want. Then reference it by memory_id in all your agent code. Resources are long-lived; agent code is stateless.”,
exercises: [
{
mode: “fillblank”,
prompt: “Create a memory resource with all three LTM strategies.”,
code: [
{ text: “client = MemoryClient(region_name="us-east-1")” },
{ text: “mem = client.”, blank: “create_memory_and_wait”, suffix: “(” },
{ text: “    name="FullMem",” },
{ text: “    strategies=[” },
{ text: “        {"summaryMemoryStrategy": {…}},” },
{ text: “        {"userPreferenceMemoryStrategy": {…}},” },
{ text: “        {"”, blank: “semanticMemoryStrategy”, suffix: “": {…}}” },
{ text: “    ]” },
{ text: “)” },
],
bank: [“create_memory_and_wait”, “new_memory”, “semanticMemoryStrategy”, “factMemoryStrategy”],
},
],
},
{
day: 21,
week: 3,
title: “Week 3 Recap: Memory Architecture”,
icon: “target”,
concept: “Memory choice drives architecture. Local dev → File. Single cloud process → S3. Production multi-user → AgentCore Memory with LTM strategies. Never mix them arbitrarily.”,
exercises: [
{
mode: “architect”,
prompt: “You’re launching a customer support agent for 10,000 users. Each needs personalized context across months. Best memory?”,
options: [
“FileSessionManager on each user’s machine”,
“Single S3SessionManager with one session_id”,
“AgentCore Memory with user preferences + semantic strategies, actor_id = user_id”,
“No memory, just a big system prompt”,
],
correct: 2,
explain: “Per-user actor_id isolates context. LTM strategies extract preferences and facts so the 200th conversation doesn’t re-explain basics.”,
},
{
mode: “quiz”,
prompt: “When using AgentCoreMemorySessionManager with batch_size > 1, what must you do?”,
options: [
“Nothing — it auto-flushes”,
“Use a `with` block OR call close() in a finally clause”,
“Set flush=True”,
“Only use batch_size=1”,
],
correct: 1,
explain: “Batched messages buffer in memory until threshold or close. Forget to close and you lose buffered turns. The `with` block is the safe default.”,
},
],
},

// ======== WEEK 4: MULTI-AGENT, DEPLOYMENT, OPS ========
{
day: 22,
week: 4,
title: “Agents as Tools”,
icon: “users”,
concept: “The simplest multi-agent pattern. Wrap a specialist agent in a @tool function; the orchestrator agent calls it like any other tool. Hierarchical delegation, model-driven routing.”,
exercises: [
{
mode: “builder”,
prompt: “Wrap a research specialist as a tool for an orchestrator.”,
blocks: [
“from strands import Agent, tool”,
“@tool”,
“def research(query: str) -> str:”,
“    """Run deep research on a topic and return a summary."""”,
“    specialist = Agent(system_prompt="You are a researcher.", tools=[http_request])”,
“    return str(specialist(query))”,
“orchestrator = Agent(tools=[research])”,
],
},
],
},
{
day: 23,
week: 4,
title: “Graph: Deterministic Orchestration”,
icon: “users”,
concept: “Graph wires agents as nodes connected by edges. Execution follows dependencies. Output from one node flows to the next. Use when you know the workflow shape in advance.”,
exercises: [
{
mode: “fillblank”,
prompt: “Build a research → write → review graph.”,
code: [
{ text: “from strands.multiagent import “, blank: “GraphBuilder” },
{ text: “builder = GraphBuilder()” },
{ text: “builder.add_node(researcher, "research")” },
{ text: “builder.add_node(writer, "write")” },
{ text: “builder.add_node(reviewer, "review")” },
{ text: “builder.”, blank: “add_edge”, suffix: “("research", "write")” },
{ text: “builder.add_edge("write", "review")” },
{ text: “graph = builder.build()” },
],
bank: [“GraphBuilder”, “Graph”, “add_edge”, “connect”],
},
],
},
{
day: 24,
week: 4,
title: “Swarm: Autonomous Collaboration”,
icon: “users”,
concept: “A Swarm is agents that hand off control to each other dynamically based on need. No central orchestrator — they self-route via the built-in handoff tool. Use when the workflow is emergent, not pre-planned.”,
exercises: [
{
mode: “architect”,
prompt: “When to pick Swarm over Graph?”,
options: [
“Always — swarms are newer”,
“When the task sequence is unknown; agents decide who handles what mid-conversation”,
“When you need deterministic pipelines”,
“When you have only one agent”,
],
correct: 1,
explain: “Graph = deterministic DAG. Swarm = self-organizing team. Choose based on whether you know the path in advance.”,
},
{
mode: “quiz”,
prompt: “What helps a Swarm route correctly between agents?”,
options: [
“System prompts only”,
“Good description fields on each agent”,
“Random selection”,
“File names”,
],
correct: 1,
explain: “Each agent’s description is used by peers to decide when to hand off. Vague descriptions cause ping-ponging handoffs.”,
},
],
},
{
day: 25,
week: 4,
title: “Deploying to AgentCore Runtime”,
icon: “cloud”,
concept: “AgentCore Runtime is serverless, purpose-built for agents: 15-min sync timeout, 8-hr async sessions, isolated per-session sandboxes, auto-scaling, built-in observability. Use the starter toolkit: agentcore configure → agentcore deploy.”,
exercises: [
{
mode: “fillblank”,
prompt: “Configure your agent for AgentCore Runtime deployment.”,
code: [
{ text: “# requirements.txt” },
{ text: “strands-agents” },
{ text: “strands-agents-tools” },
{ text: “bedrock-agentcore” },
{ text: “bedrock-agentcore-starter-toolkit” },
{ text: “# then:” },
{ text: “agentcore configure –”, blank: “entrypoint”, suffix: “ my_agent.py” },
{ text: “agentcore “, blank: “deploy” },
],
bank: [“entrypoint”, “file”, “deploy”, “launch”],
},
],
},
{
day: 26,
week: 4,
title: “Lambda vs Fargate vs AgentCore”,
icon: “cloud”,
concept: “Lambda: short sync requests (<15 min), cheap, ephemeral. Fargate/EKS: long tasks, custom runtimes, your choice of VPC. AgentCore Runtime: purpose-built for agents, session isolation, long async (8hr), managed observability.”,
exercises: [
{
mode: “architect”,
prompt: “Multi-day data processing agent running autonomous training jobs. Best host?”,
options: [
“Lambda”,
“AgentCore Runtime (8hr async sessions) or Fargate/EKS for truly multi-day”,
“Run on your laptop”,
“Bedrock directly”,
],
correct: 1,
explain: “Lambda’s 15-min hard limit kills this. AgentCore covers up to 8 hours async. For multi-day, use Fargate/EKS with checkpointing via AgentCore Memory.”,
},
{
mode: “architect”,
prompt: “Customer support agent: chat API, <30 sec per turn, thousands of users. Best host?”,
options: [
“Fargate with a warm pool”,
“Lambda + API Gateway + AgentCore Memory for sessions”,
“Dedicated EC2”,
“Local server”,
],
correct: 1,
explain: “Short turns = Lambda sweet spot. Pair with AgentCore Memory so each user’s context persists across cold starts.”,
},
],
},
{
day: 27,
week: 4,
title: “Observability: OpenTelemetry”,
icon: “zap”,
concept: “Strands emits OpenTelemetry traces and metrics natively. Every model call, tool call, and hook event becomes a span. Ship to CloudWatch, Datadog, Honeycomb — anywhere OTLP speaks. AgentCore Runtime wires this in for free.”,
exercises: [
{
mode: “quiz”,
prompt: “What’s the MINIMUM you need to trace a Strands agent in production?”,
options: [
“Nothing — Strands has no tracing”,
“An OTLP-compatible backend + standard OTEL env vars; Strands emits spans automatically”,
“A custom hook on every event”,
“Write your own tracer”,
],
correct: 1,
explain: “Strands ships OpenTelemetry out of the box. Point OTEL_EXPORTER_OTLP_ENDPOINT at your backend and you get traces. Hooks only needed for custom spans.”,
},
],
},
{
day: 28,
week: 4,
title: “Evaluating Agents”,
icon: “target”,
concept: “strands-agents-evals tests agents at four levels: output quality (LLM-as-judge with rubrics), trajectory (did it take sensible steps?), tool-use (right tool at right time?), and multi-turn simulation (how does it behave over a conversation?).”,
exercises: [
{
mode: “fillblank”,
prompt: “Set up an output evaluator with a rubric.”,
code: [
{ text: “from strands_evals.evaluators import “, blank: “OutputEvaluator” },
{ text: “evaluator = OutputEvaluator(” },
{ text: “    rubric="Score 1.0 for accurate & complete. 0.5 for partial. 0.0 for wrong."” },
{ text: “)” },
{ text: “score = evaluator.evaluate(prompt, response)” },
],
bank: [“OutputEvaluator”, “RubricJudge”, “Evaluator”, “Scorer”],
},
{
mode: “architect”,
prompt: “Your agent gives correct answers but takes 7 tool calls when 2 would do. Which evaluator catches this?”,
options: [
“OutputEvaluator”,
“TrajectoryEvaluator / tool-use evaluator”,
“Neither”,
“Manual review only”,
],
correct: 1,
explain: “Output looks right, but trajectory is bloated. Trajectory/tool-use evaluators score the path, not just the destination.”,
},
],
},
{
day: 29,
week: 4,
title: “Production Checklist”,
icon: “rocket”,
concept: “Before shipping: (1) session manager wired, (2) hooks for logging + cost, (3) guardrails on risky tools, (4) structured output where machines consume it, (5) OTEL endpoint set, (6) evals in CI, (7) IAM least-privilege on execution role.”,
exercises: [
{
mode: “bughunt”,
prompt: “This production agent is missing several things. Spot the biggest red flag.”,
code: [
“agent = Agent(tools=[shell, http_request, send_email, delete_user])”,
“# No session_manager, no hooks, no system_prompt”,
“app.post(’/chat’)(lambda req: agent(req.body))”,
],
bugLine: 0,
explain: “shell + delete_user with no guardrails, no approval hook, no system prompt? This agent can wipe your prod DB via a crafted user message. Add BeforeToolCallEvent hooks, scope tools narrowly, add a strict system prompt.”,
},
],
},
{
day: 30,
week: 4,
title: “Day 30: Ship It”,
icon: “trophy”,
concept: “You now know: agents, tools, MCP, hooks, streaming, structured output, three memory tiers, multi-agent patterns, deployment targets, observability, and evaluation. Build something real.”,
exercises: [
{
mode: “builder”,
prompt: “Assemble a production-ready agent. All the pieces.”,
blocks: [
“from strands import Agent”,
“from strands.hooks import BeforeToolCallEvent”,
“from bedrock_agentcore.memory.integrations.strands.session_manager import AgentCoreMemorySessionManager”,
“sm = AgentCoreMemorySessionManager(cfg, region_name="us-east-1")”,
“def approve(e: BeforeToolCallEvent):”,
“    if e.tool_use[‘name’] in RISKY: e.interrupt(‘approval’, reason=‘Confirm?’)”,
“agent = Agent(system_prompt=SYS, tools=TOOLS, session_manager=sm)”,
“agent.add_hook(approve)”,
],
},
{
mode: “quiz”,
prompt: “You’ve completed Agent Academy. What’s next?”,
options: [
“Repeat from Day 1”,
“Build a real agent, deploy it to AgentCore Runtime, run evals on it, iterate”,
“Switch frameworks”,
“Read more theory”,
],
correct: 1,
explain: “Shipping is the teacher now. The SDK, docs, and MCP server are enough — go build.”,
},
],
},
];

// ============================================================================
// STYLES & THEME
// ============================================================================

const theme = {
bg: “#0a0e14”,
bgElev: “#111720”,
bgElev2: “#1a222e”,
ink: “#d7dae0”,
inkDim: “#7d8590”,
inkFaint: “#4a5260”,
phosphor: “#ffb454”, // amber
cyan: “#39bae6”,
green: “#7fd962”,
red: “#f07178”,
violet: “#d2a6ff”,
border: “#232b36”,
borderHi: “#3d4551”,
};

const fonts = {
mono: “‘JetBrains Mono’, ‘Fira Code’, ‘Menlo’, monospace”,
display: “‘Instrument Serif’, ‘Iowan Old Style’, Georgia, serif”,
ui: “‘Inter Tight’, system-ui, sans-serif”,
};

// ============================================================================
// PERSISTENCE
// ============================================================================

const STORAGE_KEY = “agent_academy_progress_v1”;

// Try multiple persistence layers; fall back gracefully.
// Artifact storage sometimes doesn’t survive session close, so we also expose
// an export/import code so users can manually restore progress.

async function loadProgress() {
// Try window.storage first
try {
if (typeof window !== “undefined” && window.storage && typeof window.storage.get === “function”) {
const res = await window.storage.get(STORAGE_KEY);
if (res && res.value) {
return JSON.parse(res.value);
}
}
} catch (e) {
// silently fall through
}
return null;
}

async function saveProgress(p) {
try {
if (typeof window !== “undefined” && window.storage && typeof window.storage.set === “function”) {
await window.storage.set(STORAGE_KEY, JSON.stringify(p));
}
} catch (e) {
console.error(“save failed”, e);
}
}

// Encode progress as a short base64-like code user can copy.
function encodeProgress(p) {
try {
const json = JSON.stringify(p);
// base64 encode
const b64 = btoa(unescape(encodeURIComponent(json)));
return b64;
} catch {
return “”;
}
}

function decodeProgress(code) {
try {
const json = decodeURIComponent(escape(atob(code.trim())));
const p = JSON.parse(json);
// Validate shape
if (typeof p === “object” && p !== null &&
typeof p.streak === “number” &&
Array.isArray(p.completed) &&
typeof p.xp === “number”) {
return p;
}
return null;
} catch {
return null;
}
}

function todayStr() {
const d = new Date();
return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function daysBetween(a, b) {
const da = new Date(a);
const db = new Date(b);
return Math.round((db - da) / (1000 * 60 * 60 * 24));
}

// ============================================================================
// ICON HELPER
// ============================================================================

function DayIcon({ name, size = 18, color = theme.phosphor }) {
const map = {
rocket: Rocket, wrench: Wrench, book: BookOpen, rotate: RotateCcw,
cloud: Cloud, target: Target, zap: Zap, brain: Brain, users: Users,
trophy: Trophy,
};
const Ico = map[name] || Sparkles;
return <Ico size={size} color={color} strokeWidth={1.75} />;
}

// ============================================================================
// REUSABLE: CODE BLOCK DISPLAY
// ============================================================================

function CodeLine({ children, style = {} }) {
return (
<div style={{ fontFamily: fonts.mono, fontSize: 13, lineHeight: 1.7, color: theme.ink, …style }}>
{children}
</div>
);
}

// ============================================================================
// EXERCISE: BUILDER (drag-to-order)
// ============================================================================

function BuilderExercise({ exercise, onComplete }) {
const correct = exercise.blocks;
const [shuffled, setShuffled] = useState(() => {
const s = […correct].map((b, i) => ({ text: b, id: i }));
// Fisher-Yates
for (let i = s.length - 1; i > 0; i–) {
const j = Math.floor(Math.random() * (i + 1));
[s[i], s[j]] = [s[j], s[i]];
}
return s;
});
const [ordered, setOrdered] = useState([]);
const [result, setResult] = useState(null);

const add = (block) => {
setOrdered([…ordered, block]);
setShuffled(shuffled.filter((b) => b.id !== block.id));
};
const remove = (idx) => {
const block = ordered[idx];
setShuffled([…shuffled, block]);
setOrdered(ordered.filter((_, i) => i !== idx));
};
const check = () => {
const match = ordered.length === correct.length && ordered.every((b, i) => b.text === correct[i]);
setResult(match ? “correct” : “wrong”);
if (match) setTimeout(() => onComplete(true), 900);
};
const reset = () => {
const all = […shuffled, …ordered];
for (let i = all.length - 1; i > 0; i–) {
const j = Math.floor(Math.random() * (i + 1));
[all[i], all[j]] = [all[j], all[i]];
}
setShuffled(all);
setOrdered([]);
setResult(null);
};

return (
<div>
<p style={{ color: theme.inkDim, fontFamily: fonts.ui, fontSize: 14, marginBottom: 16 }}>
{exercise.prompt}
</p>
<div style={{
background: theme.bgElev2, border: `1px solid ${theme.border}`, borderRadius: 6,
padding: 12, minHeight: 80, marginBottom: 12,
}}>
<div style={{ fontFamily: fonts.mono, fontSize: 10, color: theme.inkFaint, marginBottom: 8, letterSpacing: 1 }}>
YOUR PROGRAM
</div>
{ordered.length === 0 && (
<div style={{ color: theme.inkFaint, fontFamily: fonts.mono, fontSize: 12, fontStyle: “italic” }}>
tap blocks below to build the program…
</div>
)}
{ordered.map((b, i) => (
<div key={b.id}
onClick={() => remove(i)}
style={{
fontFamily: fonts.mono, fontSize: 12, color: theme.ink,
padding: “6px 10px”, background: theme.bgElev, marginBottom: 4, borderRadius: 4,
cursor: “pointer”, border: `1px solid ${theme.border}`,
transition: “all 0.15s”,
}}
onMouseEnter={(e) => { e.currentTarget.style.borderColor = theme.red; }}
onMouseLeave={(e) => { e.currentTarget.style.borderColor = theme.border; }}
>
<span style={{ color: theme.inkFaint, marginRight: 8 }}>{String(i + 1).padStart(2, “0”)}</span>
{b.text}
</div>
))}
</div>
<div style={{ marginBottom: 16 }}>
<div style={{ fontFamily: fonts.mono, fontSize: 10, color: theme.inkFaint, marginBottom: 8, letterSpacing: 1 }}>
AVAILABLE BLOCKS
</div>
<div style={{ display: “flex”, flexWrap: “wrap”, gap: 6 }}>
{shuffled.map((b) => (
<div key={b.id} onClick={() => add(b)}
style={{
fontFamily: fonts.mono, fontSize: 12, color: theme.phosphor,
padding: “6px 10px”, background: theme.bgElev,
border: `1px solid ${theme.borderHi}`, borderRadius: 4,
cursor: “pointer”, transition: “all 0.15s”,
}}
onMouseEnter={(e) => { e.currentTarget.style.background = theme.bgElev2; e.currentTarget.style.borderColor = theme.phosphor; }}
onMouseLeave={(e) => { e.currentTarget.style.background = theme.bgElev; e.currentTarget.style.borderColor = theme.borderHi; }}
>
{b.text}
</div>
))}
</div>
</div>
<div style={{ display: “flex”, gap: 8 }}>
<button onClick={check} disabled={ordered.length !== correct.length}
style={{
fontFamily: fonts.ui, fontSize: 13, fontWeight: 600,
padding: “10px 18px”, background: ordered.length === correct.length ? theme.phosphor : theme.bgElev2,
color: ordered.length === correct.length ? theme.bg : theme.inkFaint,
border: “none”, borderRadius: 4, cursor: ordered.length === correct.length ? “pointer” : “not-allowed”,
transition: “all 0.15s”,
}}>
RUN
</button>
<button onClick={reset} style={{
fontFamily: fonts.ui, fontSize: 13,
padding: “10px 16px”, background: “transparent”, color: theme.inkDim,
border: `1px solid ${theme.border}`, borderRadius: 4, cursor: “pointer”,
}}>
reset
</button>
</div>
{result === “correct” && (
<div style={{ marginTop: 16, padding: 12, background: “rgba(127, 217, 98, 0.1)”, borderLeft: `3px solid ${theme.green}`, borderRadius: 3 }}>
<div style={{ color: theme.green, fontFamily: fonts.mono, fontSize: 12, fontWeight: 600 }}>
✓ PROGRAM COMPILED
</div>
</div>
)}
{result === “wrong” && (
<div style={{ marginTop: 16, padding: 12, background: “rgba(240, 113, 120, 0.08)”, borderLeft: `3px solid ${theme.red}`, borderRadius: 3 }}>
<div style={{ color: theme.red, fontFamily: fonts.mono, fontSize: 12 }}>
✗ Order is off. Read it like a script — imports first, then definitions, then execution.
</div>
</div>
)}
</div>
);
}

// ============================================================================
// EXERCISE: FILL BLANK
// ============================================================================

function FillBlankExercise({ exercise, onComplete }) {
const blanks = exercise.code.filter((l) => l.blank).map((l) => l.blank);
const [filled, setFilled] = useState({});
const [result, setResult] = useState(null);

const setAnswer = (idx, val) => {
setFilled({ …filled, [idx]: val });
};

const check = () => {
let blankIdx = 0;
let allCorrect = true;
exercise.code.forEach((line) => {
if (line.blank) {
if (filled[blankIdx] !== line.blank) allCorrect = false;
blankIdx++;
}
});
setResult(allCorrect ? “correct” : “wrong”);
if (allCorrect) setTimeout(() => onComplete(true), 900);
};

const reset = () => { setFilled({}); setResult(null); };

let blankCounter = 0;
return (
<div>
<p style={{ color: theme.inkDim, fontFamily: fonts.ui, fontSize: 14, marginBottom: 16 }}>
{exercise.prompt}
</p>
<div style={{
background: theme.bgElev2, border: `1px solid ${theme.border}`, borderRadius: 6,
padding: 16, marginBottom: 16,
}}>
{exercise.code.map((line, i) => {
if (!line.blank) {
return <CodeLine key={i}>{line.text}</CodeLine>;
}
const myIdx = blankCounter++;
const val = filled[myIdx];
const isCorrect = result === “correct” || (result === “wrong” && val === line.blank);
const isWrong = result === “wrong” && val && val !== line.blank;
return (
<CodeLine key={i}>
<span>{line.text}</span>
<span style={{
display: “inline-block”, minWidth: 80,
padding: “1px 8px”, margin: “0 2px”,
background: val ? (isCorrect ? “rgba(127,217,98,0.15)” : isWrong ? “rgba(240,113,120,0.15)” : theme.bgElev) : “rgba(255,180,84,0.1)”,
border: `1px dashed ${val ? (isCorrect ? theme.green : isWrong ? theme.red : theme.borderHi) : theme.phosphor}`,
borderRadius: 3, color: val ? theme.ink : theme.phosphor,
fontFamily: fonts.mono, fontSize: 12, textAlign: “center”,
}}>
{val || “▢”}
</span>
{line.suffix && <span>{line.suffix}</span>}
</CodeLine>
);
})}
</div>
<div style={{ marginBottom: 16 }}>
<div style={{ fontFamily: fonts.mono, fontSize: 10, color: theme.inkFaint, marginBottom: 8, letterSpacing: 1 }}>
TOKEN BANK
</div>
<div style={{ display: “flex”, flexWrap: “wrap”, gap: 6 }}>
{exercise.bank.map((tok, i) => {
const nextBlank = Object.keys(filled).length;
return (
<div key={i} onClick={() => {
if (nextBlank < blanks.length) setAnswer(nextBlank, tok);
}}
style={{
fontFamily: fonts.mono, fontSize: 12, color: theme.cyan,
padding: “6px 10px”, background: theme.bgElev,
border: `1px solid ${theme.borderHi}`, borderRadius: 4, cursor: “pointer”,
}}>
{tok}
</div>
);
})}
</div>
</div>
<div style={{ display: “flex”, gap: 8 }}>
<button onClick={check} disabled={Object.keys(filled).length !== blanks.length}
style={{
fontFamily: fonts.ui, fontSize: 13, fontWeight: 600,
padding: “10px 18px”,
background: Object.keys(filled).length === blanks.length ? theme.phosphor : theme.bgElev2,
color: Object.keys(filled).length === blanks.length ? theme.bg : theme.inkFaint,
border: “none”, borderRadius: 4,
cursor: Object.keys(filled).length === blanks.length ? “pointer” : “not-allowed”,
}}>
CHECK
</button>
<button onClick={reset} style={{
fontFamily: fonts.ui, fontSize: 13,
padding: “10px 16px”, background: “transparent”, color: theme.inkDim,
border: `1px solid ${theme.border}`, borderRadius: 4, cursor: “pointer”,
}}>
reset
</button>
</div>
{result === “correct” && (
<div style={{ marginTop: 16, padding: 12, background: “rgba(127,217,98,0.1)”, borderLeft: `3px solid ${theme.green}`, borderRadius: 3 }}>
<div style={{ color: theme.green, fontFamily: fonts.mono, fontSize: 12, fontWeight: 600 }}>✓ ALL BLANKS FILLED CORRECTLY</div>
</div>
)}
{result === “wrong” && (
<div style={{ marginTop: 16, padding: 12, background: “rgba(240,113,120,0.08)”, borderLeft: `3px solid ${theme.red}`, borderRadius: 3 }}>
<div style={{ color: theme.red, fontFamily: fonts.mono, fontSize: 12 }}>✗ Some blanks are off. Re-read the bank — exact matches only.</div>
</div>
)}
</div>
);
}

// ============================================================================
// EXERCISE: TRACE THE LOOP
// ============================================================================

function TraceExercise({ exercise, onComplete }) {
const [step, setStep] = useState(0);
const [choices, setChoices] = useState([]);
const [locked, setLocked] = useState(false);

const current = exercise.steps[step];
const done = step >= exercise.steps.length;

useEffect(() => {
if (done) {
const allRight = choices.every((c, i) => c === exercise.steps[i].correct);
setTimeout(() => onComplete(allRight), 600);
}
}, [done]);

const pick = (idx) => {
if (locked) return;
setLocked(true);
setChoices([…choices, idx]);
setTimeout(() => {
setStep(step + 1);
setLocked(false);
}, 800);
};

if (done) {
return (
<div style={{
padding: 24, background: theme.bgElev2, borderRadius: 6,
border: `1px solid ${theme.border}`, textAlign: “center”,
}}>
<div style={{ fontFamily: fonts.mono, fontSize: 14, color: theme.phosphor }}>
LOOP TRACE COMPLETE
</div>
</div>
);
}

const lastChoice = choices[choices.length - 1];
const showingFeedback = locked && choices.length > 0;
const feedbackStep = exercise.steps[step];

return (
<div>
<p style={{ color: theme.inkDim, fontFamily: fonts.ui, fontSize: 14, marginBottom: 16 }}>
{exercise.prompt}
</p>
<div style={{ display: “flex”, gap: 4, marginBottom: 16 }}>
{exercise.steps.map((_, i) => (
<div key={i} style={{
flex: 1, height: 3, borderRadius: 2,
background: i < step ? theme.phosphor : i === step ? theme.cyan : theme.border,
}} />
))}
</div>
<div style={{
background: theme.bgElev2, border: `1px solid ${theme.border}`, borderRadius: 6,
padding: 16, marginBottom: 16,
}}>
<div style={{ fontFamily: fonts.mono, fontSize: 10, color: theme.inkFaint, marginBottom: 8, letterSpacing: 1 }}>
STATE · STEP {step + 1}/{exercise.steps.length}
</div>
<div style={{ fontFamily: fonts.mono, fontSize: 13, color: theme.ink, lineHeight: 1.6 }}>
{current.state}
</div>
</div>
<div style={{ display: “flex”, flexDirection: “column”, gap: 8 }}>
{current.options.map((opt, i) => {
const chosen = showingFeedback && lastChoice === i;
const correct = showingFeedback && current.correct === i;
return (
<div key={i} onClick={() => pick(i)}
style={{
fontFamily: fonts.mono, fontSize: 12, color: theme.ink,
padding: “10px 14px”, background: theme.bgElev,
border: `1px solid ${chosen ? (correct ? theme.green : theme.red) : correct ? theme.green : theme.border}`,
borderRadius: 4,
cursor: locked ? “default” : “pointer”,
transition: “all 0.15s”,
}}
onMouseEnter={(e) => { if (!locked) e.currentTarget.style.borderColor = theme.phosphor; }}
onMouseLeave={(e) => { if (!locked && !chosen) e.currentTarget.style.borderColor = theme.border; }}
>
<span style={{ color: theme.inkFaint, marginRight: 8 }}>▸</span>
{opt}
</div>
);
})}
</div>
</div>
);
}

// ============================================================================
// EXERCISE: ARCHITECT / QUIZ (shared pattern)
// ============================================================================

function ChoiceExercise({ exercise, onComplete }) {
const [picked, setPicked] = useState(null);

const pick = (i) => {
if (picked !== null) return;
setPicked(i);
setTimeout(() => onComplete(i === exercise.correct), 2400);
};

return (
<div>
<p style={{ color: theme.ink, fontFamily: fonts.ui, fontSize: 15, marginBottom: 20, lineHeight: 1.55 }}>
{exercise.prompt}
</p>
<div style={{ display: “flex”, flexDirection: “column”, gap: 8 }}>
{exercise.options.map((opt, i) => {
const isRight = picked !== null && i === exercise.correct;
const isWrong = picked === i && i !== exercise.correct;
return (
<div key={i} onClick={() => pick(i)}
style={{
fontFamily: fonts.ui, fontSize: 13.5, color: theme.ink,
padding: “12px 16px”, background: theme.bgElev,
border: `1px solid ${isRight ? theme.green : isWrong ? theme.red : theme.border}`,
borderRadius: 4, cursor: picked === null ? “pointer” : “default”,
transition: “all 0.15s”, lineHeight: 1.5,
}}
onMouseEnter={(e) => { if (picked === null) e.currentTarget.style.borderColor = theme.phosphor; }}
onMouseLeave={(e) => { if (picked === null) e.currentTarget.style.borderColor = theme.border; }}
>
<span style={{
display: “inline-block”, width: 22, height: 22, borderRadius: 3,
background: isRight ? theme.green : isWrong ? theme.red : theme.bgElev2,
color: isRight || isWrong ? theme.bg : theme.inkFaint,
fontFamily: fonts.mono, fontSize: 11, fontWeight: 700,
textAlign: “center”, lineHeight: “22px”, marginRight: 12,
}}>
{isRight ? <Check size={12} style={{ display: “inline” }} /> : isWrong ? <X size={12} style={{ display: “inline” }} /> : String.fromCharCode(65 + i)}
</span>
{opt}
</div>
);
})}
</div>
{picked !== null && exercise.explain && (
<div style={{
marginTop: 16, padding: 14,
background: picked === exercise.correct ? “rgba(127,217,98,0.08)” : “rgba(240,113,120,0.08)”,
borderLeft: `3px solid ${picked === exercise.correct ? theme.green : theme.red}`,
borderRadius: 3,
}}>
<div style={{ fontFamily: fonts.ui, fontSize: 13, color: theme.ink, lineHeight: 1.55 }}>
{exercise.explain}
</div>
</div>
)}
</div>
);
}

// ============================================================================
// EXERCISE: BUGHUNT
// ============================================================================

function BugHuntExercise({ exercise, onComplete }) {
const [picked, setPicked] = useState(null);

const pick = (i) => {
if (picked !== null) return;
setPicked(i);
setTimeout(() => onComplete(i === exercise.bugLine), 2600);
};

return (
<div>
<p style={{ color: theme.inkDim, fontFamily: fonts.ui, fontSize: 14, marginBottom: 16 }}>
{exercise.prompt}
</p>
<div style={{
background: theme.bgElev2, border: `1px solid ${theme.border}`, borderRadius: 6,
padding: 4, marginBottom: 16, overflow: “hidden”,
}}>
{exercise.code.map((line, i) => {
const isRight = picked !== null && i === exercise.bugLine;
const isWrong = picked === i && i !== exercise.bugLine;
return (
<div key={i} onClick={() => pick(i)}
style={{
fontFamily: fonts.mono, fontSize: 13, color: theme.ink,
padding: “6px 12px”,
background: isRight ? “rgba(127,217,98,0.12)” : isWrong ? “rgba(240,113,120,0.12)” : “transparent”,
borderLeft: `3px solid ${isRight ? theme.green : isWrong ? theme.red : "transparent"}`,
cursor: picked === null ? “pointer” : “default”,
transition: “all 0.15s”,
}}
onMouseEnter={(e) => { if (picked === null) e.currentTarget.style.background = theme.bgElev; }}
onMouseLeave={(e) => {
if (picked === null) e.currentTarget.style.background = “transparent”;
}}
>
<span style={{ color: theme.inkFaint, marginRight: 12, userSelect: “none” }}>
{String(i + 1).padStart(2, “0”)}
</span>
{line}
</div>
);
})}
</div>
{picked !== null && (
<div style={{
padding: 14,
background: picked === exercise.bugLine ? “rgba(127,217,98,0.08)” : “rgba(240,113,120,0.08)”,
borderLeft: `3px solid ${picked === exercise.bugLine ? theme.green : theme.red}`,
borderRadius: 3,
}}>
<div style={{ fontFamily: fonts.ui, fontSize: 13, color: theme.ink, lineHeight: 1.55 }}>
{exercise.explain}
</div>
</div>
)}
{picked === null && (
<div style={{ fontFamily: fonts.mono, fontSize: 11, color: theme.inkFaint }}>
tap the line with the issue →
</div>
)}
</div>
);
}

// ============================================================================
// MODE BADGE
// ============================================================================

function ModeBadge({ mode }) {
const labels = {
builder: { label: “CODE BUILDER”, color: theme.phosphor },
fillblank: { label: “FILL BLANKS”, color: theme.cyan },
trace: { label: “LOOP TRACE”, color: theme.violet },
architect: { label: “ARCHITECT”, color: theme.green },
bughunt: { label: “BUG HUNT”, color: theme.red },
quiz: { label: “QUIZ”, color: theme.inkDim },
};
const { label, color } = labels[mode];
return (
<span style={{
fontFamily: fonts.mono, fontSize: 9.5, letterSpacing: 1.2, fontWeight: 600,
padding: “3px 8px”, border: `1px solid ${color}`, color: color,
borderRadius: 2,
}}>
{label}
</span>
);
}

// ============================================================================
// DAY VIEW — the main training experience
// ============================================================================

function DayView({ day, onDayComplete, onBack }) {
const [phase, setPhase] = useState(“intro”); // intro → exercise_0 → exercise_1 → … → done
const [results, setResults] = useState([]);

const curEx = phase.startsWith(“exercise_”) ? parseInt(phase.split(”_”)[1]) : -1;
const exercise = curEx >= 0 ? day.exercises[curEx] : null;

const handleExerciseComplete = (success) => {
const next = […results, success];
setResults(next);
if (curEx + 1 < day.exercises.length) {
setPhase(`exercise_${curEx + 1}`);
} else {
setPhase(“done”);
setTimeout(() => {
onDayComplete({
day: day.day,
score: next.filter(Boolean).length,
total: next.length,
});
}, 2000);
}
};

return (
<div style={{ padding: “24px 20px 40px”, maxWidth: 720, margin: “0 auto” }}>
{/* HEADER */}
<div style={{ display: “flex”, alignItems: “center”, marginBottom: 24 }}>
<button onClick={onBack} style={{
fontFamily: fonts.mono, fontSize: 12, color: theme.inkDim,
background: “transparent”, border: “none”, cursor: “pointer”, padding: 4,
}}>
← back
</button>
<div style={{ flex: 1 }} />
<div style={{ fontFamily: fonts.mono, fontSize: 11, color: theme.inkFaint, letterSpacing: 1 }}>
WEEK {day.week} · DAY {day.day}/30
</div>
</div>

```
  {phase === "intro" && (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
        <DayIcon name={day.icon} size={22} color={theme.phosphor} />
        <span style={{ fontFamily: fonts.mono, fontSize: 11, color: theme.inkFaint, letterSpacing: 1.5 }}>
          TODAY'S LESSON
        </span>
      </div>
      <h1 style={{
        fontFamily: fonts.display, fontSize: 42, fontWeight: 400,
        color: theme.ink, margin: "8px 0 24px", lineHeight: 1.1,
      }}>
        {day.title}
      </h1>

      <div style={{
        padding: 20, background: theme.bgElev, borderRadius: 6,
        border: `1px solid ${theme.border}`, marginBottom: 24,
        borderLeft: `3px solid ${theme.phosphor}`,
      }}>
        <p style={{
          fontFamily: fonts.ui, fontSize: 15.5, color: theme.ink,
          lineHeight: 1.65, margin: 0,
        }}>
          {day.concept}
        </p>
      </div>

      <div style={{ fontFamily: fonts.mono, fontSize: 10, color: theme.inkFaint, marginBottom: 10, letterSpacing: 1.5 }}>
        TODAY'S EXERCISES · {day.exercises.length}
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 32, flexWrap: "wrap" }}>
        {day.exercises.map((ex, i) => (
          <ModeBadge key={i} mode={ex.mode} />
        ))}
      </div>

      <button onClick={() => setPhase("exercise_0")}
        style={{
          fontFamily: fonts.ui, fontSize: 14, fontWeight: 600,
          padding: "14px 28px", background: theme.phosphor, color: theme.bg,
          border: "none", borderRadius: 4, cursor: "pointer",
          display: "flex", alignItems: "center", gap: 8,
        }}>
        BEGIN TRAINING
        <ChevronRight size={16} strokeWidth={2.5} />
      </button>
    </div>
  )}

  {curEx >= 0 && exercise && (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <ModeBadge mode={exercise.mode} />
        <span style={{ fontFamily: fonts.mono, fontSize: 11, color: theme.inkFaint }}>
          {curEx + 1} / {day.exercises.length}
        </span>
      </div>
      {exercise.mode === "builder" && <BuilderExercise exercise={exercise} onComplete={handleExerciseComplete} />}
      {exercise.mode === "fillblank" && <FillBlankExercise exercise={exercise} onComplete={handleExerciseComplete} />}
      {exercise.mode === "trace" && <TraceExercise exercise={exercise} onComplete={handleExerciseComplete} />}
      {(exercise.mode === "architect" || exercise.mode === "quiz") && <ChoiceExercise exercise={exercise} onComplete={handleExerciseComplete} />}
      {exercise.mode === "bughunt" && <BugHuntExercise exercise={exercise} onComplete={handleExerciseComplete} />}
    </div>
  )}

  {phase === "done" && (
    <div style={{ textAlign: "center", padding: "40px 20px" }}>
      <div style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        width: 72, height: 72, borderRadius: "50%",
        background: "rgba(255, 180, 84, 0.15)", marginBottom: 20,
      }}>
        <Trophy size={32} color={theme.phosphor} strokeWidth={1.75} />
      </div>
      <div style={{ fontFamily: fonts.display, fontSize: 36, color: theme.ink, marginBottom: 8 }}>
        Day {day.day} complete
      </div>
      <div style={{ fontFamily: fonts.mono, fontSize: 13, color: theme.inkDim, marginBottom: 16 }}>
        {results.filter(Boolean).length} / {results.length} exercises passed
      </div>
      <div style={{
        fontFamily: fonts.mono, fontSize: 11, color: theme.inkFaint,
        maxWidth: 320, margin: "0 auto", lineHeight: 1.5,
      }}>
        ↓ Back on home: open <span style={{ color: theme.phosphor }}>SAVE / RESTORE</span> to copy your progress code.
      </div>
    </div>
  )}
</div>
```

);
}

// ============================================================================
// HOME VIEW
// ============================================================================

function HomeView({ progress, onOpenDay, onReset, onImport }) {
const { streak, completed, xp, lastPlayed } = progress;
const currentDay = Math.min(completed.length + 1, 30);

const weekGroups = useMemo(() => {
const groups = [[], [], [], []];
CURRICULUM.forEach((d) => groups[d.week - 1].push(d));
return groups;
}, []);

const weekTitles = [
“Foundations”,
“Tools, MCP & Hooks”,
“Memory & Sessions”,
“Multi-Agent & Deployment”,
];

const playedToday = lastPlayed === todayStr();

return (
<div style={{ padding: “24px 20px 80px”, maxWidth: 720, margin: “0 auto” }}>
{/* MASTHEAD */}
<div style={{ marginBottom: 32 }}>
<div style={{
display: “flex”, alignItems: “center”, gap: 8, marginBottom: 8,
fontFamily: fonts.mono, fontSize: 10, color: theme.phosphor, letterSpacing: 2, fontWeight: 600,
}}>
<Terminal size={12} strokeWidth={2} />
AGENT ACADEMY · v1.0
</div>
<h1 style={{
fontFamily: fonts.display, fontSize: 54, fontWeight: 400,
color: theme.ink, margin: 0, lineHeight: 1, letterSpacing: -1,
}}>
Build agents.<br />
<span style={{ color: theme.phosphor, fontStyle: “italic” }}>Daily.</span>
</h1>
<p style={{
fontFamily: fonts.ui, fontSize: 14, color: theme.inkDim,
marginTop: 14, lineHeight: 1.55, maxWidth: 480,
}}>
Thirty days of 10-minute exercises on Strands + AWS. Build, design, deploy, remember.
</p>
</div>

```
  {/* STATS ROW */}
  <div style={{
    display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 32,
  }}>
    <StatCard icon={<Flame size={18} color={theme.phosphor} strokeWidth={1.75} />} label="STREAK" value={streak} suffix={streak === 1 ? "day" : "days"} />
    <StatCard icon={<Check size={18} color={theme.green} strokeWidth={1.75} />} label="COMPLETE" value={completed.length} suffix={`/ 30`} />
    <StatCard icon={<Sparkles size={18} color={theme.cyan} strokeWidth={1.75} />} label="XP" value={xp} />
  </div>

  {/* TODAY CTA */}
  {completed.length < 30 ? (
    <div onClick={() => onOpenDay(CURRICULUM[currentDay - 1])}
      style={{
        padding: 20, background: theme.bgElev,
        border: `1px solid ${theme.phosphor}`, borderRadius: 6,
        marginBottom: 36, cursor: "pointer", position: "relative", overflow: "hidden",
      }}>
      <div style={{
        position: "absolute", top: 0, right: 0, padding: "4px 10px",
        background: theme.phosphor, color: theme.bg,
        fontFamily: fonts.mono, fontSize: 9.5, letterSpacing: 1.2, fontWeight: 700,
      }}>
        {playedToday ? "REPLAY TODAY" : "TODAY'S BRIEF"}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <DayIcon name={CURRICULUM[currentDay - 1].icon} size={20} color={theme.phosphor} />
        <div style={{ fontFamily: fonts.mono, fontSize: 11, color: theme.inkFaint, letterSpacing: 1.2 }}>
          DAY {currentDay} · WEEK {CURRICULUM[currentDay - 1].week}
        </div>
      </div>
      <div style={{
        fontFamily: fonts.display, fontSize: 26, color: theme.ink,
        marginBottom: 6, lineHeight: 1.15,
      }}>
        {CURRICULUM[currentDay - 1].title}
      </div>
      <div style={{
        fontFamily: fonts.ui, fontSize: 13, color: theme.inkDim,
        lineHeight: 1.5, marginBottom: 12,
      }}>
        {CURRICULUM[currentDay - 1].concept.slice(0, 130)}…
      </div>
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        fontFamily: fonts.ui, fontSize: 13, fontWeight: 600, color: theme.phosphor,
      }}>
        START <ChevronRight size={14} strokeWidth={2.5} />
      </div>
    </div>
  ) : (
    <div style={{
      padding: 24, background: theme.bgElev,
      border: `1px solid ${theme.phosphor}`, borderRadius: 6,
      marginBottom: 36, textAlign: "center",
    }}>
      <Trophy size={40} color={theme.phosphor} strokeWidth={1.5} />
      <div style={{ fontFamily: fonts.display, fontSize: 28, color: theme.ink, margin: "12px 0 6px" }}>
        Academy complete.
      </div>
      <div style={{ fontFamily: fonts.ui, fontSize: 13, color: theme.inkDim }}>
        Ship something real. That's the next lesson.
      </div>
    </div>
  )}

  {/* CURRICULUM MAP */}
  <div style={{ marginBottom: 24 }}>
    <div style={{
      fontFamily: fonts.mono, fontSize: 10, color: theme.inkFaint,
      letterSpacing: 2, marginBottom: 16, fontWeight: 600,
    }}>
      ── CURRICULUM
    </div>
    {weekGroups.map((week, wi) => (
      <div key={wi} style={{ marginBottom: 20 }}>
        <div style={{
          display: "flex", alignItems: "baseline", gap: 10, marginBottom: 10,
        }}>
          <div style={{
            fontFamily: fonts.mono, fontSize: 11, color: theme.phosphor,
            fontWeight: 600, letterSpacing: 1,
          }}>
            WEEK {wi + 1}
          </div>
          <div style={{
            fontFamily: fonts.display, fontSize: 17, color: theme.ink,
            fontStyle: "italic",
          }}>
            {weekTitles[wi]}
          </div>
        </div>
        <div style={{ display: "grid", gap: 4 }}>
          {week.map((day) => {
            const isDone = completed.includes(day.day);
            const isNext = day.day === currentDay;
            const isLocked = day.day > currentDay;
            return (
              <div key={day.day}
                onClick={() => !isLocked && onOpenDay(day)}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "10px 14px", background: theme.bgElev,
                  border: `1px solid ${isNext ? theme.phosphor : theme.border}`,
                  borderRadius: 4, cursor: isLocked ? "not-allowed" : "pointer",
                  opacity: isLocked ? 0.4 : 1,
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => { if (!isLocked) e.currentTarget.style.background = theme.bgElev2; }}
                onMouseLeave={(e) => { if (!isLocked) e.currentTarget.style.background = theme.bgElev; }}
              >
                <div style={{
                  width: 24, height: 24, borderRadius: 3,
                  background: isDone ? theme.green : isNext ? theme.phosphor : theme.bgElev2,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
                  color: isDone || isNext ? theme.bg : theme.inkFaint,
                }}>
                  {isDone ? <Check size={12} strokeWidth={3} /> : isLocked ? <Lock size={10} /> : day.day}
                </div>
                <DayIcon name={day.icon} size={14} color={isDone ? theme.green : isNext ? theme.phosphor : theme.inkDim} />
                <div style={{
                  flex: 1, fontFamily: fonts.ui, fontSize: 13,
                  color: isDone ? theme.inkDim : isNext ? theme.ink : theme.inkDim,
                  textDecoration: isDone ? "line-through" : "none",
                  textDecorationColor: theme.inkFaint,
                }}>
                  {day.title}
                </div>
                {isNext && !isLocked && (
                  <ChevronRight size={14} color={theme.phosphor} strokeWidth={2} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    ))}
  </div>

  {/* SAVE / RESTORE PANEL */}
  <SavePanel progress={progress} onImport={onImport} onReset={onReset} />
</div>
```

);
}

// SAVE PANEL — export/import progress via copyable code
function SavePanel({ progress, onImport, onReset }) {
const [open, setOpen] = useState(false);
const [showCode, setShowCode] = useState(false);
const [pasteMode, setPasteMode] = useState(false);
const [pasteValue, setPasteValue] = useState(””);
const [pasteStatus, setPasteStatus] = useState(null);
const [copyStatus, setCopyStatus] = useState(null);

const code = useMemo(() => encodeProgress(progress), [progress]);

const copy = async () => {
try {
await navigator.clipboard.writeText(code);
setCopyStatus(“copied”);
setTimeout(() => setCopyStatus(null), 1800);
} catch {
setCopyStatus(“manual”);
setTimeout(() => setCopyStatus(null), 2400);
}
};

const tryImport = () => {
const p = decodeProgress(pasteValue);
if (p) {
onImport(p);
setPasteStatus(“success”);
setTimeout(() => {
setPasteMode(false);
setPasteValue(””);
setPasteStatus(null);
}, 1200);
} else {
setPasteStatus(“invalid”);
setTimeout(() => setPasteStatus(null), 2400);
}
};

const doReset = () => {
if (confirm(“Reset all progress? This cannot be undone.”)) {
onReset();
}
};

return (
<div style={{ marginTop: 40 }}>
<div
onClick={() => setOpen(!open)}
style={{
fontFamily: fonts.mono, fontSize: 10, color: theme.inkFaint,
letterSpacing: 2, marginBottom: 12, fontWeight: 600,
cursor: “pointer”, userSelect: “none”,
}}
>
── SAVE / RESTORE {open ? “▾” : “▸”}
</div>

```
  {open && (
    <div style={{
      padding: 16, background: theme.bgElev,
      border: `1px solid ${theme.border}`, borderRadius: 6,
    }}>
      <div style={{
        fontFamily: fonts.ui, fontSize: 13, color: theme.inkDim,
        lineHeight: 1.55, marginBottom: 16,
      }}>
        Progress is saved automatically, but the artifact sandbox may clear it between sessions. Copy your save code below to restore later.
      </div>

      {/* EXPORT */}
      <div style={{ marginBottom: 16 }}>
        <div style={{
          fontFamily: fonts.mono, fontSize: 10, color: theme.phosphor,
          letterSpacing: 1.5, marginBottom: 8, fontWeight: 600,
        }}>
          YOUR SAVE CODE
        </div>
        {showCode ? (
          <div style={{
            fontFamily: fonts.mono, fontSize: 11, color: theme.ink,
            padding: 10, background: theme.bg,
            border: `1px solid ${theme.border}`, borderRadius: 4,
            wordBreak: "break-all", maxHeight: 90, overflow: "auto",
            marginBottom: 8, lineHeight: 1.5,
          }}>
            {code}
          </div>
        ) : (
          <div style={{
            fontFamily: fonts.mono, fontSize: 11, color: theme.inkFaint,
            padding: 10, background: theme.bg,
            border: `1px solid ${theme.border}`, borderRadius: 4,
            marginBottom: 8, letterSpacing: 2,
          }}>
            {"•".repeat(40)}
          </div>
        )}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <button onClick={copy} style={buttonStyle(copyStatus === "copied" ? theme.green : theme.phosphor, true)}>
            {copyStatus === "copied" ? "✓ COPIED" : copyStatus === "manual" ? "SELECT & COPY MANUALLY" : "COPY"}
          </button>
          <button onClick={() => setShowCode(!showCode)} style={buttonStyle(theme.inkDim, false)}>
            {showCode ? "hide" : "reveal"}
          </button>
        </div>
      </div>

      {/* IMPORT */}
      <div style={{ marginBottom: 16, paddingTop: 16, borderTop: `1px solid ${theme.border}` }}>
        <div style={{
          fontFamily: fonts.mono, fontSize: 10, color: theme.cyan,
          letterSpacing: 1.5, marginBottom: 8, fontWeight: 600,
        }}>
          RESTORE FROM CODE
        </div>
        {pasteMode ? (
          <div>
            <textarea
              value={pasteValue}
              onChange={(e) => setPasteValue(e.target.value)}
              placeholder="paste your save code here…"
              style={{
                width: "100%", minHeight: 60, padding: 10,
                fontFamily: fonts.mono, fontSize: 11, color: theme.ink,
                background: theme.bg, border: `1px solid ${theme.border}`,
                borderRadius: 4, resize: "vertical", outline: "none",
                boxSizing: "border-box", marginBottom: 8,
              }}
            />
            <div style={{ display: "flex", gap: 6 }}>
              <button onClick={tryImport} disabled={!pasteValue.trim()}
                style={buttonStyle(
                  pasteStatus === "success" ? theme.green : pasteStatus === "invalid" ? theme.red : theme.cyan,
                  pasteValue.trim().length > 0
                )}>
                {pasteStatus === "success" ? "✓ RESTORED" : pasteStatus === "invalid" ? "✗ INVALID CODE" : "RESTORE"}
              </button>
              <button onClick={() => { setPasteMode(false); setPasteValue(""); setPasteStatus(null); }}
                style={buttonStyle(theme.inkDim, false)}>
                cancel
              </button>
            </div>
          </div>
        ) : (
          <button onClick={() => setPasteMode(true)} style={buttonStyle(theme.cyan, false)}>
            PASTE CODE
          </button>
        )}
      </div>

      {/* RESET */}
      <div style={{ paddingTop: 16, borderTop: `1px solid ${theme.border}` }}>
        <button onClick={doReset} style={buttonStyle(theme.red, false)}>
          RESET ALL PROGRESS
        </button>
      </div>
    </div>
  )}
</div>
```

);
}

function buttonStyle(color, filled) {
return {
fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1, fontWeight: 600,
padding: “8px 14px”,
background: filled ? color : “transparent”,
color: filled ? theme.bg : color,
border: `1px solid ${color}`,
borderRadius: 3, cursor: “pointer”,
transition: “all 0.15s”,
};
}

function StatCard({ icon, label, value, suffix }) {
return (
<div style={{
padding: “14px 12px”, background: theme.bgElev,
border: `1px solid ${theme.border}`, borderRadius: 6,
}}>
<div style={{ display: “flex”, alignItems: “center”, gap: 6, marginBottom: 6 }}>
{icon}
<div style={{ fontFamily: fonts.mono, fontSize: 9.5, color: theme.inkFaint, letterSpacing: 1.3, fontWeight: 600 }}>
{label}
</div>
</div>
<div style={{ fontFamily: fonts.display, fontSize: 28, color: theme.ink, lineHeight: 1 }}>
{value}
{suffix && <span style={{ fontSize: 13, color: theme.inkDim, marginLeft: 4, fontFamily: fonts.ui }}>{suffix}</span>}
</div>
</div>
);
}

// ============================================================================
// ROOT APP
// ============================================================================

export default function AgentAcademy() {
const [loading, setLoading] = useState(true);
const [progress, setProgress] = useState({
streak: 0, completed: [], xp: 0, lastPlayed: null,
});
const [activeDay, setActiveDay] = useState(null);

// Font loading
useEffect(() => {
const link = document.createElement(“link”);
link.rel = “stylesheet”;
link.href = “https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600;700&family=Inter+Tight:wght@400;500;600;700&display=swap”;
document.head.appendChild(link);
return () => { document.head.removeChild(link); };
}, []);

// Load progress
useEffect(() => {
(async () => {
const p = await loadProgress();
if (p) setProgress(p);
setLoading(false);
})();
}, []);

const handleDayComplete = async ({ day, score, total }) => {
const xpGain = score * 10 + (score === total ? 25 : 0);
let newStreak = progress.streak;
const today = todayStr();
if (progress.lastPlayed !== today) {
if (progress.lastPlayed && daysBetween(progress.lastPlayed, today) === 1) {
newStreak = progress.streak + 1;
} else if (!progress.lastPlayed || daysBetween(progress.lastPlayed, today) > 1) {
newStreak = 1;
}
}
const newCompleted = progress.completed.includes(day)
? progress.completed
: […progress.completed, day];
const updated = {
streak: newStreak,
completed: newCompleted,
xp: progress.xp + xpGain,
lastPlayed: today,
};
setProgress(updated);
await saveProgress(updated);
setTimeout(() => setActiveDay(null), 1500);
};

const handleReset = async () => {
const fresh = { streak: 0, completed: [], xp: 0, lastPlayed: null };
setProgress(fresh);
await saveProgress(fresh);
};

const handleImport = async (imported) => {
setProgress(imported);
await saveProgress(imported);
};

if (loading) {
return (
<div style={{
height: “100vh”, background: theme.bg,
display: “flex”, alignItems: “center”, justifyContent: “center”,
fontFamily: fonts.mono, color: theme.phosphor,
}}>
loading academy…
</div>
);
}

return (
<div style={{
minHeight: “100vh”, background: theme.bg, color: theme.ink,
fontFamily: fonts.ui, position: “relative”,
}}>
{/* Subtle grid pattern background */}
<div style={{
position: “fixed”, inset: 0, pointerEvents: “none”,
backgroundImage: `radial-gradient(${theme.border} 1px, transparent 1px)`,
backgroundSize: “24px 24px”, opacity: 0.3, zIndex: 0,
}} />
{/* Ambient glow */}
<div style={{
position: “fixed”, top: -200, right: -100,
width: 500, height: 500, borderRadius: “50%”,
background: `radial-gradient(circle, rgba(255,180,84,0.08) 0%, transparent 70%)`,
pointerEvents: “none”, zIndex: 0,
}} />

```
  <div style={{ position: "relative", zIndex: 1 }}>
    {activeDay ? (
      <DayView
        day={activeDay}
        onDayComplete={handleDayComplete}
        onBack={() => setActiveDay(null)}
      />
    ) : (
      <HomeView
        progress={progress}
        onOpenDay={setActiveDay}
        onReset={handleReset}
        onImport={handleImport}
      />
    )}
  </div>
</div>
```

);
}
