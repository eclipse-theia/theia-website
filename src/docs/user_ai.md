---
title: Using the AI Features in the Theia IDE as an End User
---

# Using the AI Features in the Theia IDE as an End User

This section documents how to use AI features in the Theia IDE (available since version 1.54, see also [this introduction](https://eclipsesource.com/blogs/2024/10/08/introducting-ai-theia-ide/)). These features are based on Theia AI, a framework for building AI assistants in tools and IDEs. Theia AI is part of the Theia platform. If you're interested in building your own custom tool or IDE with Theia AI, please refer to [the corresponding documentation](/docs/theia_ai).

**Please note that using your own LLM might incur costs that you need to monitor closely. We welcome any feedback, suggestions, and contributions!**

Theia AI features within the Theia IDE are currently disabled by default. See the next section on how to enable them.

Learn more about the AI-powered Theia IDE:

👉 [Introducing the AI-powered Theia IDE: AI-driven coding with full Control](https://eclipsesource.com/blogs/2025/03/13/introducing-the-ai-powered-theia-ide/)

👉 [Watch the video: AI-Native Tools with Full Control: Theia AI & The AI-Powered Theia IDE In Action](https://youtu.be/qqvzB10QNtU?si=71qovlCqx3L0IfBj)

👉 [Download the AI-powered Theia IDE](/#theiaide)

## Table of Contents

- [Set-Up](#set-up)
    - [Setting API Keys](#setting-api-keys)
    - [Model Discovery](#model-discovery)
    - [LLM Providers Overview](#llm-providers-overview)
    - [Proxy Configuration](#proxy-configuration)
    - [GitHub Copilot](#github-copilot)
    - [ChatGPT Subscription](#chatgpt-subscription)
    - [OpenAI (Hosted by OpenAI)](#openai-hosted-by-openai)
    - [OpenAI Compatible Models (e.g. via VLLM)](#openai-compatible-models-eg-via-vllm)
    - [Mistral](#mistral-models)
    - [Azure](#azure)
    - [Anthropic](#anthropic)
    - [Google AI](#google-ai)
    - [Ollama](#ollama)
    - [Hugging Face](#hugging-face)
    - [LlamaFile Models](#llamafile-models)
    - [Custom Request Settings](#custom-request-settings)
    - [Reasoning](#reasoning)
- [Current Agents in the Theia IDE](#current-agents-in-the-theia-ide)
    - [Theia Coder (Chat Agent)](#theia-coder-chat-agent)
    - [The Theia Agent](#the-theia-agent)
    - [Universal (Chat Agent)](#universal-chat-agent)
    - [Orchestrator (Chat Agent)](#orchestrator-chat-agent)
    - [Command (Chat Agent)](#command-chat-agent)
    - [Architect (Chat Agent)](#architect-chat-agent)
    - [Code Completion (Agent)](#code-completion-agent)
    - [Terminal Assistance (Agent)](#terminal-assistance-agent)
    - [Commit Message (Agent)](#commit-message-agent)
    - [App Tester (Chat Agent)](#app-tester-chat-agent)
    - [Claude Code (Chat Agent)](#claude-code-chat-agent)
    - [AgentsMd (Chat Agent)](#agentsmd-chat-agent)
    - [CreateSkill (Chat Agent)](#createskill-agent)
    - [GitHub (Chat Agent)](#github-chat-agent)
    - [PR Reviewer (Chat Agent)](#pr-reviewer-chat-agent)
    - [Chat](#chat)
    - [Chat Session History](#chat-session-history)
    - [Sessions View](#sessions-view)
    - [AI First Perspective](#ai-first-perspective)
    - [Agent Notifications](#agent-notifications)
    - [Starting Chat from the Editor](#starting-chat-from-the-editor)
    - [Agent Pinning](#agent-pinning)
    - [Mode Selection](#mode-selection)
    - [Model Selection](#model-selection)
    - [Agent Capabilities](#agent-capabilities)
    - [Image Support](#image-support)
    - [Context Variables](#context-variables)
    - [Editing Chat Requests](#editing-chat-requests)
    - [Searching in a Chat Session](#searching-in-a-chat-session)
    - [Token Usage (Experimental)](#token-usage-experimental)
    - [Mermaid Diagrams](#mermaid-diagrams)
    - [External Content in Chat Responses](#external-content-in-chat-responses)
    - [Warning Banner for Session Overrides](#warning-banner-for-session-overrides)
- [Task Context](#task-context)
    - [Set-up for Task Context](#set-up-for-task-context)
    - [Manually creating a Task Context File](#manually-creating-a-task-context-file)
    - [Planning with the Architect Agent](#planning-with-the-architect-agent)
    - [Implementing with the Coder Agent](#implementing-with-the-coder-agent)
- [AI Configuration](#ai-configuration)
    - [View and Modify Prompts](#view-and-modify-prompts)
- [Prompt Template and Fragment Locations](#prompt-template-and-fragment-locations)
- [Prompt Fragments](#prompt-fragments)
- [Slash Commands](#slash-commands)
- [Custom Agents](#custom-agents)
- [Agent-to-Agent Delegation](#agent-to-agent-delegation)
- [Agent Skills (Alpha)](#agent-skills-alpha)
    - [What are Skills?](#what-are-skills)
    - [Using Skills](#using-skills)
    - [Creating Skills](#creating-skills)
    - [Skill Directories](#skill-directories)
    - [CreateSkill Agent](#createskill-agent)
- [MCP Integration](#mcp-integration)
    - [Configuring MCP Servers](#configuring-mcp-servers)
    - [Starting and Stopping MCP Servers](#starting-and-stopping-mcp-servers)
    - [Using MCP Server Functions](#using-mcp-server-functions)
    - [MCP Apps](#mcp-apps)
    - [MCP Configuration View](#mcp-configuration-view)
- [AI Registry](#ai-registry)
- [Tool Call Confirmation UI](#tool-call-confirmation-ui)
- [Workspace Handling](#workspace-handling)
    - [Multi-Root Workspaces and AI Agents](#multi-root-workspaces-and-ai-agents)
    - [Allowing AI Tools to Read Files Outside the Workspace](#allowing-ai-tools-to-read-files-outside-the-workspace)
- [Shell Execution Tool (Alpha)](#shell-execution-tool-alpha)
- [SCANOSS](#scanoss)
    - [Configure SCANOSS in the Theia IDE](#configure-scanoss-in-the-theia-ide)
    - [Manual Scanning](#manual-scanning)
    - [Automatic Scanning](#automatic-scanning)
    - [Understanding SCANOSS Results](#understanding-scanoss-results)
- [AI History](#ai-history)
- [Learn more](#learn-more)

## Set-Up

The quickest way through the set-up is the **Get started with AI** walkthrough. It is listed on the welcome page, can be started from the chat view or with the *Get Started with AI* command, and guides you through enabling AI, connecting a provider, setting up model aliases, choosing a default agent, sending a first request, and deciding which tools agents can use without asking. Configuration links open **AI Configuration** beside the walkthrough so you can keep both visible. Opening the links for model aliases or tool confirmations marks those steps complete. The walkthrough disappears from the welcome page once you are through it and stays reachable via *Help: Open Walkthrough*.

<img src="../../ai-walkthrough-welcome-page.png" alt="Get started with AI walkthrough card on the welcome page of the Theia IDE" style="max-width: 525px">

<img src="../../ai-walkthrough-detail.png" alt="Get started with AI walkthrough in the Theia IDE showing the progress of its steps" style="max-width: 800px">

The rest of this section describes the same set-up in detail.

To activate AI support in the Theia IDE, go to Preferences and enable the setting “AI-features => AI Enable.”

To use Theia AI within the Theia IDE, **you need to provide access to at least one LLM**. Theia IDE comes with preinstalled support for several LLM providers (including OpenAI API-compatible models and Anthropic). Additionally, Theia IDE supports connecting to models via Ollama. See the the [LLM Provider Overview](#llm-providers-overview) and the corresponding sections below on how to configure these providers.

If you do not have access to an LLM, yet, here is an easy way to try it out:

👉 [Testing the AI-Powered Theia IDE and Theia AI Applications for Free Using GitHub Models](https://eclipsesource.com/blogs/2025/03/12/testing-theia-ai-with-github-models/)

Other LLM providers, including local models, can be added easily. If you would like to see support for a specific LLM, please provide feedback or consider contributing.

For the major providers, the list of available models is determined automatically, see [Model Discovery](#model-discovery). Providers such as Ollama, Hugging Face or LlamaFile keep a configurable list of models in the settings.

**To use a specific model in your IDE, configure it on a per-agent basis in the [AI Configuration view](#ai-configuration).**

Once you have configured at least one LLM, you can also select a default agent in the settings under "AI Features" => "Chat: Default Agent". This agent will handle your chat requests when you do not explicitly mention an agent using the `@` symbol.

See also:

👉 [Why Theia supports any LLM!](https://eclipsesource.com/blogs/2025/02/27/why-theia-supports-any-llm/)

### Setting API Keys

There are two ways to provide API keys for LLM providers:

1. **Via Preferences (Settings UI):** Enter the key directly in the Theia IDE settings under the respective AI provider section. Note that keys stored this way are saved in clear text in your settings file.

2. **Via Environment Variables:** Set the appropriate environment variable for your provider (e.g. `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GOOGLE_API_KEY`, `HUGGINGFACE_API_KEY`). The Theia IDE will automatically pick up these variables from its process environment.

For Anthropic, Google AI and OpenAI, a key found in the environment is not used right away. The Theia IDE asks you once whether it may use it, and only contacts the provider after you confirm. Confirming sets `ai-features.<provider>.allowEnvironmentApiKey` to `true`; setting that preference back to `false` withdraws the consent, which takes effect everywhere the key would otherwise be read.

See the individual provider sections below for the specific environment variable names and preference keys.

**Important:** If you launch the Theia IDE from a desktop launcher (rather than a terminal), environment variables from your shell profile may not be available. See [Environment Variables in the Theia IDE](/docs/user_environment_variables/) for platform-specific instructions on how to correctly set environment variables.

### Model Discovery

For Anthropic, Google AI, OpenAI and GitHub Copilot, the Theia IDE does not ship a curated list of model IDs. Instead it asks each provider which models it currently offers — on start-up, whenever the API key changes, and on demand. Newly released models therefore become available without an update of the IDE, and retired ones disappear on their own.

You can review the result in the **Providers & Models** category of the [AI Configuration view](#ai-configuration). Every provider page has a *Model Discovery* section showing the current state (fetching, updated, cached, error, no API key, or manually configured), a refresh button, and the discovered models with the release date the provider reported, newest first. Each discovery is cached to `<configDir>/model-snapshots/<provider>-models.json` and reused when a later fetch fails, so your models stay usable offline.

<img src="../../model-discovery.png" alt="Model Discovery section on a provider page in the AI Configuration view of the Theia IDE" style="max-width: 525px">

Anthropic and OpenAI report one entry per release, such as `claude-opus-5-20260401`. All of them are registered, and in addition the undated ID (`claude-opus-5`) that these providers accept as an alias for the newest release. Referencing the undated ID in an agent or model alias keeps your configuration on the current model when the provider ships an update. Gemini IDs carry no release date, so Google's models are listed alphabetically.

Because the OpenAI and Google endpoints list every kind of model without capability information, non-chat models (audio, image, embedding, moderation, and similar) are filtered out heuristically.

#### Favorite Models

A provider can offer dozens of models, most of which are not relevant for daily work. The [model selector](#model-selection) in the chat input therefore only lists your **favorites**: up to five automatically featured models per provider — essentially the most recent ones — plus every model you marked on the provider's page in the AI Configuration view. The last entry of the selector, *Manage models…*, opens exactly that page.

Nothing else is restricted. An agent's model dropdown and the model aliases still offer every discovered model, grouped per provider. Only your deviations are stored: checking a model that is not featured adds it to `ai-features.modelSettings.favoriteModels`, unchecking a featured one adds it to `ai-features.modelSettings.hiddenModels`. Models that a successful discovery no longer reports are dropped from both lists.

#### Pinning an Explicit Model List

If you need a fixed catalogue — for instance because the provider's model endpoint is not reachable in your environment, or because you want to shield your setup from provider changes — you can replace discovery with an explicit list per provider. When the list is non-empty, exactly those models are registered and discovery is skipped entirely:

```json
{
    "ai-features.anthropic.modelOverrides": ["claude-opus-5"],
    "ai-features.google.modelOverrides": [],
    "ai-features.openAiOfficial.modelOverrides": ["gpt-5.5"]
}
```

The equivalent preference for GitHub Copilot, `ai-features.copilot.modelOverrides`, works the same way.

The former preferences `ai-features.anthropic.AnthropicModels`, `ai-features.google.models` and `ai-features.openAiOfficial.officialOpenAiModels` have been removed. Custom endpoint configurations such as `ai-features.anthropicCustom.customAnthropicModels` and `ai-features.openAiCustom.customOpenAiModels` are unaffected and keep their manual entries, as they do not necessarily point at the official provider.

### LLM Providers Overview

*Note: Theia IDE enables connections to various models (e.g., HuggingFace, custom OpenAPI models, LlamaFile). However, not all models may work out of the box, as they may require specific customizations or optimizations. If you encounter issues, please [provide feedback](https://github.com/eclipse-theia/theia/issues/new/choose), keeping in mind this is an early-phase feature.*

**Many models and providers support using an OpenAI compatible API. In this case, we recommend using the [Theia AI provider for OpenAI Compatible Models](#openai-compatible-models-eg-via-vllm)**

Below is an overview of various Large Language Model (LLM) providers supported within the Theia IDE, highlighting their key features and current state.

| Provider                                                   | Streaming  | Tool Calls  | Structured Output  | State        |
|------------------------------------------------------------|:----------:|:-----------:|:------------------:|--------------|
| [Anthropic](#anthropic)                                    |     ✅     |     ✅      |         ❌         | Public       |
| [Google AI](#google-ai)                                    |     ✅     |     ✅      |         ❌         | Public       |
| [OpenAI Official](#openai-hosted-by-openai)                |     ✅     |     ✅      |         ✅         | Public       |
| [OpenAI Compatible](#openai-compatible-models-eg-via-vllm) |     ✅     |     ✅      |         ✅         | Public       |
| Mistral (via OpenAI Compatible)                            |     ✅     |     ✅      |         ✅         | Public       |
| [Azure](#azure)                                            |     ✅     |     ✅      |         ✅         | Public       |
| [GitHub Copilot](#github-copilot)                          |     ✅     |     ✅      |         ❌         | Experimental |
| [ChatGPT Subscription](#chatgpt-subscription)              |     ✅     |     ✅      |         ✅         | Experimental |
| [Ollama](#ollama)                                          |     ✅     |     ✅      |         ✅         | Public       |
| [Hugging Face](#hugging-face)                              |     ✅     |     ❌      |         ❌         | Experimental |
| [LlamaFile](#llamafile-models)                             |     ✅     |     ❌      |         ❌         | Experimental |

</br>
</br>

#### Proxy Configuration

For general Theia backend requests, such as extension searches, `http.systemCertificates` adds OS-trusted certificates to Node's default certificates when enabled. Backend requests to `localhost`, its subdomains, and loopback IP addresses bypass the proxy. AI provider proxy settings are described below.

All AI providers in the Theia IDE support HTTP proxy configuration. This is particularly useful in corporate environments where internet access is routed through a proxy. The proxy is resolved in the following order:

1. The `http.proxy` preference in the Theia IDE settings
2. Standard environment variables: `https_proxy` / `HTTPS_PROXY`, `http_proxy` / `HTTP_PROXY`

The `no_proxy` / `NO_PROXY` environment variable is also respected, supporting exact hostname matching, domain suffix matching (e.g., `.example.com`), wildcard (`*`), IP addresses, and port-specific rules. Hosts matching the no-proxy list bypass the proxy and connect directly.

### GitHub Copilot

If you have an existing GitHub Copilot subscription, you can use the Copilot models directly within the Theia IDE without requiring additional API keys or subscriptions. Simply authenticate with your GitHub account, and Theia automatically discovers and registers all models available through your Copilot subscription for use with any AI feature.

**Note:** The Copilot integration is experimental. Its preferences are marked accordingly in the settings and may still change.

#### Installing the Copilot CLI

Copilot requests are served by the official GitHub Copilot CLI, which runs as a background process on the machine hosting the Theia backend. GitHub grants access to the Copilot models per OAuth application, and only an entitled application such as the Copilot CLI is offered the current model lineup, which is why the CLI is used rather than a direct connection.

The CLI is not shipped with the Theia IDE and has to be installed separately on the machine running the backend:

```sh
npm install -g @github/copilot
```

It is looked up in the installation of the application, on the `PATH` of the backend process and in the global `npm` directory. If you installed it elsewhere, point at the executable:

```json
{
    "ai-features.copilot.executablePath": "/opt/copilot/copilot"
}
```

The `COPILOT_CLI_PATH` environment variable of the backend process does the same, for deployments that configure this centrally rather than per user.

Since the CLI runs on the backend host with one process per frontend connection, the Copilot integration is not suitable for multi-user backend deployments, where every connected frontend would share a single identity.

#### Signing In

To authenticate with GitHub Copilot:

1. Click the **Sign in to GitHub Copilot** status bar item (bottom of the window) or run the command **"Copilot: Sign in to GitHub Copilot"**
2. A dialog appears with a device code. Click the link to open GitHub's device authorization page. The page asks you to authorize *GitHub Copilot CLI*
3. Enter the code and authorize the application
4. Switch back and select **I have authorized**. The dialog updates to show "Authenticated" and the status bar reflects your signed-in state by showing your linked GitHub username.

<img src="../../copilot-in-theia.png" alt="Copilot authentication dialog with device code" style="max-width: 525px">

The sign-in is performed by the Copilot CLI on your behalf, but the credentials belong to the Theia IDE: the resulting token is kept in Theia's credential store, and only that token is handed to the CLI. A token in the environment or an existing sign-in of the GitHub CLI is never used, and signing out removes Theia's credentials without touching either.

If you used Copilot in an earlier version of the Theia IDE, your previous sign-in cannot be carried over, because it belongs to an OAuth application that is no longer used. It is removed from the credential store on first start and a notification asks you to sign in again.

Once authenticated, Copilot models become automatically available for use with all AI features (see [Model Discovery and Configuration](#model-discovery-and-configuration) below).

**Please note:** Using GitHub Copilot requires an active Copilot subscription on your GitHub account and the [Github Terms of Services](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) apply.

#### Model Discovery and Configuration

When you sign in with your GitHub account, Theia automatically fetches all available models from the Copilot API. These models appear in the [AI Configuration view](#ai-configuration) with a `copilot/` prefix and can be assigned to any agent. Copilot reports through the same surface as the other providers, so its provider page shows the discovery state and the models offered in the chat input, see [Model Discovery](#model-discovery). Since signing in is Copilot's equivalent of setting an API key, a missing sign-in is reported as *Not signed in*, with a button that starts the sign-in instead of a refresh.

If you need to override the auto-discovered models, e.g., to pin a specific set of model IDs, you can use the `ai-features.copilot.modelOverrides` preference.
When this preference is set, only the specified models will be registered instead of the auto-discovered ones. By default, it is empty, meaning auto-discovery is used.

```json
{
    "ai-features.copilot.modelOverrides": [
        "model-id-1",
        "model-id-2"
    ]
}
```

To disable the Copilot integration entirely, set the `ai-features.copilot.enabled` preference to `false`.

#### Copilot Business and Enterprise

Copilot Business and Enterprise seats are served by their own API host, but nothing has to be configured for them: the endpoint belonging to your subscription is resolved from the credentials of the sign-in.

For GitHub Enterprise deployments, configure the domain in the settings under **AI-features** => **Copilot** => **Enterprise URL** before signing in. It is used for the sign-in and remembered with the credentials, so that requests go to the same deployment:

```json
{
    "ai-features.copilot.enterpriseUrl": "github.mycompany.com"
}
```

#### Commands

The following commands are available for managing Copilot authentication:

- **Copilot: Sign in to GitHub Copilot** — Starts the device code sign-in
- **Copilot: Sign out of GitHub Copilot** — Signs out and removes the stored credentials

#### Known Limitations

Because the CLI is an agent that takes a single prompt per turn rather than a message history, requests are mapped onto it with some loss of fidelity. A longer conversation is flattened into one role-labelled transcript, and tool calls and tool results from the history appear in it as text rather than as structured entries. Images are sent as inline attachments when they are base64-encoded; images referenced by URL are dropped and only noted as omitted. Structured output is not available on this path.

#### For Adopters and Downstream Projects

If you are building a downstream product on the Theia platform and want to include the Copilot integration, please refer to the [Adopting the Copilot Integration](/docs/theia_ai/#github-copilot-integration) section in the Theia AI documentation for important configuration requirements.

### ChatGPT Subscription

If you have a ChatGPT subscription, you can use the OpenAI models included in your plan without creating a separate OpenAI API key. The ChatGPT provider signs you in with your ChatGPT account and registers the models your plan grants with a `chatgpt/` prefix. They are offered alongside the API-key based `openai/` models described in the [OpenAI section](#openai-hosted-by-openai) and can be assigned to any agent in the [AI Configuration view](#ai-configuration).

**Please note:** This integration is experimental and the terms of your ChatGPT plan apply. The default Codex mode uses an undocumented endpoint that may change or stop working without notice.

Set `ai-features.chatGpt.authenticationMode` in user settings to select `codex` (the default) or `oss` (official OpenAI OSS authentication). In OSS mode, enable token sharing during authorization to use the models available to your account. Only one account can be signed in at a time. Changing modes signs you out; switching back does not restore your previous sign-in.

#### Signing In to ChatGPT

To sign in, click the **Sign in with ChatGPT** status bar item or run the command **ChatGPT: Sign in**. The Theia IDE opens the OpenAI authorization page in your browser. After you have authorized the access, the browser hands the authorization code back to the Theia IDE via a local callback on `http://localhost:1455/auth/callback`. If the Theia backend does not run on the same machine as your browser (for example, in a remote setup), or if this port is already in use, paste the full redirect URL into the input box that the Theia IDE offers. In OSS mode the URL must include `client_id`; a bare authorization code works only in Codex mode. The credentials are stored in your operating system's credential store and refreshed automatically.

Once signed in, the status bar shows your account, and clicking it lets you sign out again. You can also run **ChatGPT: Sign out**, which removes the stored credentials. ChatGPT models can only be used while you are signed in; while you are signed out, the **Providers & Models** category of the AI Configuration view shows the provider as not signed in and offers a **Sign in with ChatGPT** action.

<img src="../../ai-provider-chatgpt.png" alt="ChatGPT provider in the Providers & Models category of the AI Configuration view in the Theia IDE" style="max-width: 525px">

#### Configuring ChatGPT Models

By default, the Theia IDE queries the models available for your ChatGPT plan once you are signed in. If this query fails, for example because the endpoint cannot be reached, a built-in list of models is offered instead. To offer a fixed set of models, list their IDs in the `ai-features.chatGpt.modelOverrides` preference; leave it empty to use the discovered models again. Note that manually configured models still need to be included in your plan.

```json
{
    "ai-features.chatGpt.modelOverrides": [
        "model-id-1",
        "model-id-2"
    ]
}
```

Requests to ChatGPT models always use the streaming Responses API, and the responses are not stored by OpenAI. OpenAI's server-side web search is available as a selectable [capability](#agent-capabilities). Server-side compaction of long conversations follows the global chat setting by default; you can override it for ChatGPT models with `ai-features.chatGpt.serverSideCompaction` (`default`, `enabled`, or `disabled`) and adjust the input-token threshold with `ai-features.chatGpt.serverSideCompactionTokenThreshold`.

To disable the ChatGPT provider entirely, set `ai-features.chatGpt.enabled` to `false`. This removes its models and hides the status bar item, while your configured model list is preserved.

If you are building a downstream product and want to include the ChatGPT integration, please refer to the [ChatGPT Subscription Integration](/docs/theia_ai/#chatgpt-subscription-integration) section in the Theia AI documentation.

### OpenAI (Hosted by OpenAI)

To enable the use of OpenAI, you need to create an API key in your OpenAI API account (<https://platform.openai.com/>) and enter it in the settings AI-features => OpenAiOfficial (see the screenshot below).
**Please note:** By using this preference the Open AI API key will be stored in clear text on the machine running Theia. Use the environment variable `OPENAI_API_KEY` to set the key securely.
Please also note that creating an API key requires a paid subscription, and using these models may incur additional costs. Be sure to monitor your usage carefully to avoid unexpected charges. We have not yet optimized the AI assistants in the Theia IDE for token usage.

<img src="../../enter-openai-key.png" alt="Open AI configuration in the Theia IDE" style="max-width: 525px">

Once a key is configured, the available models are discovered from OpenAI, so newly released models can be used without further configuration. See [Model Discovery](#model-discovery) for the discovery status, the favorites shown in the chat input, and how to pin an explicit list instead.

Requests to official OpenAI models are sent via OpenAI's newer Responses API by default. If you need to fall back to the Chat Completions API, set `ai-features.openAiOfficial.useResponseApi` to `false`. This default only applies to the official OpenAI models; [OpenAI compatible models](#openai-compatible-models-eg-via-vllm) continue to use the Chat Completions API unless you set `useResponseApi` to `true` in their configuration.

### OpenAI Compatible Models (e.g. via VLLM)

As an alternative to using an official OpenAI account, Theia IDE also supports arbitrary models compatible with the OpenAI API (e.g., hosted via [VLLM](https://docs.vllm.ai/en/latest/)). This enables you to connect to self-hosted models with ease. To add a custom model, click on the link in the settings section and add your configuration like the following and check the [Readme](https://github.com/eclipse-theia/theia/tree/master/packages/ai-openai#custom-models) for all configuration options:

```json
{
   "ai-features.openAiCustom.customOpenAiModels": [
       {
           "model": "your-model-name",
           "url": "your-URL",
           "id": "your-unique-id", // Optional: if not provided, the model name will be used as the ID
           "apiKey": "your-api-key", // Optional: use 'true' to apply the global OpenAI API key
           "developerMessageSettings": "system" //Optional: Controls the handling of system messages: user, system, and developer will be used as a role, mergeWithFollowingUserMessage will prefix the following user message with the system message or convert the system message to user message if the next message is not a user message. skip will just remove the system message. Defaulting to developer.

        }
    ]
}
```

#### Custom HTTP Headers

Deployments that route LLM traffic through a gateway in front of the vendor API often require additional HTTP headers, for example for audit, attribution or routing, and reject requests that omit them. Custom model entries therefore accept an optional `headers` map whose entries are sent with every request to that endpoint, including the model metadata lookup:

```json
{
    "ai-features.anthropicCustom.customAnthropicModels": [
        {
            "model": "claude-sonnet-5",
            "url": "https://llm-gateway.internal/v1",
            "apiKey": "your-api-key",
            "headers": {
                "X-Audit-User-Type": "service",
                "X-Audit-User-Name": "theia"
            }
        }
    ]
}
```

The same field is available for `ai-features.openAiCustom.customOpenAiModels`. Changing a header value takes effect with the next request, no reload is needed. Only static values per model are supported; entries whose value is not a string are ignored.

### Mistral Models

Mistral models (including on "La Platforme") can be used via the OpenAI API and support the same feature set. Here is an example configuration:

```json
"ai-features.openAiCustom.customOpenAiModels": [
    {
        "model": "mistral-large-latest",
        "url": "https://api.mistral.ai/v1",
        "id": "Mistral",
        "apiKey": "YourAPIKey",
        "developerMessageSettings": "system"
    },
    {
        "model": "codestral-latest",
        "url": "https://codestral.mistral.ai/v1",
        "id": "Codestral",
        "apiKey": "YourAPIKey",
        "developerMessageSettings": "system"
    }
]
```

### Azure

All models hosted on Azure that are compatible with the OpenAI API are accessible via the [Provider for OpenAI Compatible Models](#openai-compatible-models-eg-via-vllm) provider. Note that some models hosted on Azure may require different settings for the system message, which are detailed in the [OpenAI Compatible Models](#openai-compatible-models-eg-via-vllm) section and the [Readme](https://github.com/eclipse-theia/theia/tree/master/packages/ai-openai#azure-openai).

If your Azure endpoint or the gateway in front of it does not use an API key (for example because it authenticates with a Microsoft Entra ID token or a subscription key header), omit `apiKey` from the model configuration and provide the required credentials via `headers` instead. Without a configured `apiKey`, no `api-key` header is sent at all, so the request is not rejected because of an invalid key:

```json
"ai-features.openAiCustom.customOpenAiModels": [
    {
        "model": "gpt-4o",
        "url": "https://your-gateway.example.com/openai",
        "deployment": "your-deployment",
        "apiVersion": "2024-10-21",
        "headers": { "Authorization": "Bearer <your-token>" }
    }
]
```

### Anthropic

To enable Anthropics AI models in the Theia IDE, create an API key in your Anthropics API account (<https://console.anthropic.com/>) and
enter it in the Theia IDE settings under AI-features => Anthropics.

**Please note:** The Anthropics API key will be stored in clear text. Use the environment variable `ANTHROPIC_API_KEY` to set the key securely.

Once a key is configured, the available Claude models are discovered from Anthropic; the preference `ai-features.anthropic.AnthropicModels` no longer exists. See [Model Discovery](#model-discovery) for the discovery status and how to pin an explicit list instead.

### Google AI

To enable Google AI models in the Theia IDE, create an API key in your Google AI account (<https://aistudio.google.com/>) and enter it in the Theia IDE settings under AI-features => Google AI.

**Please note:** The Google AI API key will be stored in clear text. Use the environment variable `GOOGLE_API_KEY` to set the key securely.

Once a key is configured, the available Gemini models are discovered from Google AI; the preference `ai-features.google.models` no longer exists. See [Model Discovery](#model-discovery) for the discovery status and how to pin an explicit list instead.

<img src="../../google-model-list.png" alt="Discovered Model List for Google provider in the AI configuration in the Theia IDE" style="max-width: 525px">

### Ollama

To connect to models hosted via [Ollama](https://ollama.com/), enter the corresponding URL, along with the available models, in the settings (as shown below).

<img src="../../ollama-setting.png" alt="Ollama configuration in the Theia IDE" style="max-width: 525px">

If Ollama takes longer to respond, increase `ai-features.ollama.requestTimeout`. The value is in milliseconds and defaults to `300000` (five minutes). Set it to `0` to disable the timeout.

When using Ollama, it is advisable to check for the optimal settings and prompts for the specific model
to be used. For example, the default context size for all Ollama models is 2048 tokens. Depending on
available VRAM, this parameter (`num_ctx`) should be raised, especially for more complex scenarios
involving the various Chat agents. See [below](#custom-request-settings) for details on this.

**Note: Some Ollama models also support an OpenAI compatible API. In this case, you can alternatively use the
[Theia AI provider for OpenAI Compatible Models](#openai-compatible-models-eg-via-vllm). But note that the
context window size `num_ctx` (default: 2048)
cannot be configured this way. If you need a different context window size, you should create your own
derived model in Ollama, in which you set the `num_ctx` parameter to the desired value via the Modelfile.**

### Hugging Face

**Note: The Hugging Face provider is currently experimental. Many hosting options and models on Hugging Face support using an OpenAI compatible API. In this case, we recommend using the [Theia AI provider for OpenAI Compatible Models](#openai-compatible-models-eg-via-vllm). The Hugging face provider only supports text generation at the moment for models not compatible with the OpenAI API.**

To enable Hugging Face as an AI provider, you need to create an API key in your Hugging Face account and enter it in the Theia IDE settings: AI-features => Hugging Face
**Please note:** By using this preference the Hugging Face API key will be stored in clear text on the machine running Theia. Use the environment variable `HUGGINGFACE_API_KEY` to set the key securely.
Note also that Hugging Face offers both paid and free-tier options (including "serverless"), and usage limits vary. Monitor your usage carefully to avoid unexpected costs, especially when using high-demand models.
Add or remove the desired Hugging Face models from the list of available models (see screenshot below). Please note that there is a copy button in the Hugging face UI to copy model IDs to the clipboard.

<img src="../../huggingface-models.png" alt="Hugging Face configuration in the Theia IDE" style="max-width: 525px">

### LlamaFile Models

**Note: The LlamaFile provider is currently experimental. Not all LlamaFile models may work out of the box, and some may require specific configurations.**

To configure a LlamaFile LLM in the Theia IDE, add the necessary settings to your configuration (see example below)

```json
{
   "ai-features.llamafile.llamafiles": [
       {
           "name": "modelname", //you can choose a name for your model
           "uri": "file:///home/.../YourModel.llamafile",
           "port": 30000 //you can choose a port to be used by llamafile
       }
   ]
}
```

Replace "name", "uri", and "port" with your specific LlamaFile details.

The Theia IDE also offers convenience commands to start and stop your LlamaFiles:

- Start a LlamaFile: Use the command "Start Llamafile", then select the model you want to start.
- Stop a LlamaFile: Use the "Stop Llamafile" command, then select the running Llamafile which you want to terminate.

Please make sure that your LlamaFiles are executable.
For more details on LlamaFiles, including a quickstart, see the official [Mozilla LlamaFile documentation](https://github.com/Mozilla-Ocho/llamafile).

### Custom Request Settings

You can define **custom request settings** for specific language models in the Theia IDE to tailor how models handle requests, based on their provider.

Add the settings in `settings.json`:

```json
"ai-features.modelSettings.requestSettings": [
    {
        "scope": {
            "providerId": "ollama",
            "modelId": "qwen3:14b"
        },
        "requestSettings": { "num_ctx": 40960 },
        "clientSettings": {
            "keepToolCalls": true,
            "keepThinking": false
        }
    },
    {
        "scope": {
            "providerId": "huggingface",
            "modelId": "Qwen/Qwen2.5-Coder-32B-Instruct",
        },
        {
            "requestSettings": { "max_new_tokens": 2048 },
        }
    }
]
```

#### Key Fields

- **`scope`**: any combination of `providerId`, `agentId`, and `modelId`. Describes the model(s) to which
  the settings should be applied. The models are matched based on specificity (agent: 100, model: 10, provider: 1 points). This way, e.g., settings to be applied to all or just one `ollama` model can be
  specified, depending on whether only the `providerId` is specified or also the `modelId` is given.
- **`requestSettings`**: Provider-specific options, such as token limits or stopping criteria. Check the
  documentation of the model provider for available values.
- **`clientSettings`**: Controls retention of reasoning and/or toolcall messages in the chat context.
  E.g., if `keepThinking` is set to `true`, the reasoning is kept in the context for follow-up chat messages. Else, earlier reasoning messages are removed (potentially saving input tokens).

#### Per-Chat Custom Request Settings

In addition to global custom request settings, Theia AI also supports an experimental feature that allows you to define custom request settings per individual chat session. This adds flexibility by enabling on-the-fly adjustments within a single conversation.

Open the chat view's overflow menu (the **…** button in the top-right of the chat view toolbar) and choose **Set Session Settings…** to open the dialog. Settings must currently be entered manually as JSON text. For example, you can adjust the temperature parameter for a particular session to make the language model more or less creative:

```json
{
"temperature": 1
}
```

The video below demonstrates how adjusting the temperature parameter for the Theia Code agent results in the generation of more imaginative code examples:

<video src="../../effect-of-temperature.webm" controls style="max-width: 100%;"></video>

This feature also unlocks the ability to use provider-specific parameters that are not yet exposed through dedicated UI controls. Future updates are expected to improve the default user interface, especially for commonly used settings.

### Reasoning

Many modern LLMs can be instructed to spend more or less effort "thinking" about a request before answering. The Theia IDE exposes this through a **reasoning selector** that appears in the chat input next to the chat mode selector — but only when the model assigned to the receiving agent supports reasoning. The selector is shown as a small lightbulb icon whose appearance reflects the currently selected level.

<img src="../../reasoning-selector.png" alt="Reasoning selector in the AI Chat input in the Theia IDE" style="max-width: 525px">

The available levels, ordered from no reasoning to maximum effort, are **None**, **Minimal**, **Low**, **Medium**, **High**, **Extra High**, and **Max**. In addition, **Auto** lets the provider or model decide, and **Off** omits an explicit reasoning effort from the request altogether, so that the provider's defaults or any raw values from [Custom Request Settings](#custom-request-settings) apply (on Ollama, **Off** disables thinking). Use **None** if you want to explicitly ask the model not to reason. Higher levels typically produce better answers on complex problems but increase latency and token usage.

The levels are provider-agnostic: each provider translates the chosen value to its native API at request time (for example Anthropic's adaptive or extended thinking and effort, OpenAI's `reasoning.effort`, or Gemini's `thinkingConfig`). Not every model supports every level, and the selector only offers the levels the current model actually supports. For Anthropic models, the supported efforts are derived from the model metadata reported by the provider, so **Extra High** and **Max** only appear for models that support them. For OpenAI models, the offered levels follow the capabilities of the respective model family; for instance, the GPT-5 family supports **None** and **Extra High**, while the o-series does not. Gemini 4 models always think, so neither **Off** nor **Minimal** is offered for them. If a requested level is not supported by the model (for example because it was configured as a default or remembered from a different model), it is mapped to the closest supported level at request time (e.g., **Extra High** falls back to **Max** or **High**). The configuration UI displays the effective level accordingly without changing your saved preferences.

When you change the level via the selector, the choice is automatically remembered for the receiving agent and restored the next time you open a session with that agent. To configure a default for a specific provider, model, or agent without touching the UI, add an entry to the `ai-features.reasoning.defaults` preference:

```json
"ai-features.reasoning.defaults": [
    { "scope": { "providerId": "anthropic" }, "reasoning": { "level": "medium" } },
    { "scope": { "modelId": "openai/gpt-5" }, "reasoning": { "level": "high" } },
    { "scope": { "agentId": "Coder" }, "reasoning": { "level": "low" } }
]
```

Entries are matched by scope specificity (agent: 100, model: 10, provider: 1 points). At request time the effective level is resolved as: a session override via the selector → a persisted per-agent selection → the most specific matching entry from `ai-features.reasoning.defaults` → the model's declared default. Whichever level the selector displays is what gets sent. A level a model does not support is mapped to the nearest one it does, so a request is not rejected because of it.

How much of the reasoning you get to see depends on the provider. OpenAI does not return the raw chain of thought, so on the Responses API the Theia IDE asks for reasoning summaries instead and streams those, giving you a condensed account of what the model considered.

While a model is reasoning, the chat shows a spinner labelled *Thinking* together with a live preview of the last few lines of the reasoning, so you can follow what the model is working on. As soon as the answer starts, the preview is replaced by the familiar collapsed *Thinking* block that you can expand to read the full reasoning. The same happens when you cancel a request while it is still thinking.

<img src="../../ai-thinking-ui.png" alt="Live preview of a reasoning model's thinking in the AI Chat of the Theia IDE" style="max-width: 525px">

The level-based translation takes precedence over raw values supplied via [Custom Request Settings](#custom-request-settings) for the same fields. If you need to set a provider-specific reasoning parameter manually through `ai-features.modelSettings.requestSettings`, set the corresponding reasoning level to `off` first so that the level-based translation does not overwrite your value.

### A Note on Workspace Trust

All AI features are gated by [Workspace Trust](/docs/workspace_trust/). In an untrusted workspace, the chat input, inline completion, and AI commands are disabled, workspace prompt templates are not loaded, and workspace-scoped AI preferences are ignored. The chat view shows an **AI Features are Restricted** message with a button that takes you to the trust dialog. See the dedicated [Workspace Trust](/docs/workspace_trust/#ai-features) page for the full list of AI restrictions and how to manage trust.

## Current Agents in the Theia IDE

This section provides an overview of the currently available agents in the Theia IDE. Agents marked as "Chat Agents" are available in the global chat, while others are directly integrated into UI elements, such as code completion. You can configure and deactivate agents in the AI Configuration view.

### Theia Coder (Chat Agent)

An AI assistant designed to assist software developers. This agent can access the users workspace, it can get a list of all available files and folders and retrieve their content. Furthermore, it can suggest modifications of files to the user. It can therefore assist the user with coding tasks or other tasks involving file changes. See the dedicated [Theia Coder Documentation](/docs/theia_coder) for more details.

The following video shows Theia Coder in action, including agent mode, plan mode with the Architect, task context, model aliases, and capabilities:

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/lxwe5l5dQqk?si=8ewufrRGOyqZWfM8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

### The Theia Agent

The **Theia Agent** is an experimental general-purpose chat agent. Select **Theia** in the agent picker or address it with `@Theia`. It uses the `default/code` model alias, follows project instructions in `AGENTS.md`, loads relevant skills, and can delegate parts of a task to specialist agents. Adding this agent does not change your default agent.

### Universal (Chat Agent)

This agent helps developers by providing concise and accurate answers to general programming and software development questions. It also serves as a fallback for generic user questions. By default, this agent does not have access to the current user context or workspace. However, you can add variables, such as `#selectedText`, to your requests to provide additional context.

### Orchestrator (Chat Agent)

This agent analyzes user requests against the descriptions of all available chat agents and selects the best-fitting agent to respond (using AI). The user's request is delegated to the selected agent without further confirmation. The Orchestrator is not activated by default, but you can select it as your default agent in the settings (see [Chat](#chat)).

### Command (Chat Agent)

This agent is aware of all commands available in the Theia IDE and the current tool the user is working with. Based on the user request, it can find the appropriate command and let the user execute it.

### Architect (Chat Agent)

An AI assistant designed to assist software developers with planning and analysis tasks. This agent can access the users workspace, it can get a list of all available files and folders and retrieve their content. It cannot modify files directly, but can create and manage implementation plans (task contexts). The Architect is ideal for answering questions about your project, planning new features, analyzing code architecture, and creating structured implementation plans that can be executed by the Coder agent.

The Architect agent supports two modes (see [Mode Selection](#mode-selection)):

- **Plan Mode** (default): An enhanced planning mode where the Architect follows a structured workflow (Understand → Explore → Design → Refine) and can directly create and manage task context files as implementation plans
- **Simple Mode**: A streamlined mode for quicker responses

Plan Mode is the default experience and is particularly powerful for complex development tasks. In this mode, the Architect explores your codebase, creates detailed implementation plans, and stores them as task context files that can be executed with the Coder agent. See the [Task Context](#task-context) section for more details on this workflow.

The following video shows the Architect's Plan Mode in action, along with agent mode, task context, model aliases, and capabilities:

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/lxwe5l5dQqk?si=8ewufrRGOyqZWfM8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

### Code Completion (Agent)

This agent provides inline code completion within the Theia IDE's code editor. The agent supports both manual and automatic modes for code completion. When 'Automatic Code Completion' is enabled (which is the default), the agent makes continuous requests to the underlying LLM while coding, providing suggestions as you type.
In manual mode (triggered via Ctrl+Alt+Space by default), users have greater control over when AI suggestions appear. Requests are canceled when moving the cursor.

Users can switch between modes in the settings ('AIFeatures'=>'CodeCompletion').

Please note that there are two prompt variants available for the code completion agent, you can select them in the 'AI Configuration view' => 'Code Completion' => 'Prompt Templates'.

You can also adapt the used prompt template to your personal preferences or to the LLM you want to use, see for example [how to use the Theia IDE with StarCoder](https://eclipsesource.com/blogs/2025/01/21/using-starcode-for-ai-code-completion-in-theia-ide/).

In the settings, you can specify 'Excluded File Extensions' for which the AI-powered code completion will be deactivated.

The setting 'Strip Backticks' will remove surrounding backticks that some LLMs might produce (depending on the prompt).

Finally, the setting 'Max Context Lines' allows you to configure the maximum number of lines used for AI code completion context. This setting can be adjusted to customize the size of the context provided to the model, which is especially useful when using smaller models with limited token capacity.

### Terminal Assistance (Agent)

This agent assists with writing and executing terminal commands. Based on the user's request, it suggests commands and allows them to be directly pasted and executed in the terminal. It can access the current directory, environment, and recent terminal output to provide context-aware assistance. You can open the terminal assistance agent via Ctrl+I in the terminal view.

### Commit Message (Agent)

This agent writes a git commit message from the staged changes of the selected repository. It is integrated into the Source Control view rather than the chat: as soon as there is something staged in a git repository, a sparkle button appears in the top-right corner of the commit message input. Clicking it reads the staged diff, generates a message and writes it into the input; clicking the now spinning button again cancels the run. If the input already contains text, you are asked whether to replace it. The same run can be started from the command palette with **AI: Generate Commit Message from Staged Changes**.

<video controls style="max-width: 650px">
  <source src="../../ai-generate-commit-msg.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>

The diff is read by the `getGitChanges` tool, which runs `git diff --cached` in the selected repository. On the first use the tool is still in its default *Confirm* mode, so a dialog asks whether to allow it; accepting sets it to *Always allow* so that subsequent runs start right away. See [Tool Call Confirmation UI](#tool-call-confirmation-ui) for how to change that later.

The agent is not a chat agent: it does not appear in the `@` mention list and cannot be addressed from the chat view. You can still configure it like any other agent in the [AI Configuration view](#ai-configuration) — assign a different model or adapt its prompt. Disabling it there keeps the button visible but disabled, with a tooltip pointing back to the configuration. With AI features turned off entirely, the commit input looks exactly as it does without the AI packages.

### App Tester (Chat Agent)

The App Tester is an AI-driven agent that helps you test browser-based applications. It performs end-to-end (E2E) testing by interacting directly with your running application in a browser, focusing on testing the application through its UI rather than generating unit tests for business logic.

**How to Use the App Tester:**

1. **Accessing the Agent:** Interact with the App Tester like any other chat agent by mentioning it in the chat interface.
2. **Launching Your Application:** Ensure your web application is running (e.g., on `localhost:3000`).
3. **Prompting the App Tester:** Formulate a natural language prompt addressing the agent. For example: "test my calculator app focus on multiplication only it is running on localhost 3000".
4. **Observing the Test Process:** The App Tester will open a browser and interact with your application autonomously, performing actions like inputting values and clicking buttons. It generates test cases on its own and informs you of any issues detected, comparing expected results with actual results.
5. **Reviewing Test Results:** Once testing is complete, the App Tester provides detailed test results describing what it found, including issues and discrepancies.
6. **Integrating with Code Fixing:** The detailed test results can be fed back to a coding agent (like "Theia Coder") to help automatically fix detected issues, creating a seamless workflow from testing to bug resolution.

**AppTester Modes:**

The App Tester offers mode variants that use different underlying technologies for browser interaction:

- **Default Mode (Chrome DevTools)**: Uses the Chrome DevTools MCP server for autonomous browser interaction. This is the recommended approach, providing robust and flexible testing capabilities directly within the IDE environment.
- **Playwright Variant**: Uses the Playwright MCP server for browser automation instead. If you use the App Tester for the first time in this mode and the Playwright MCP server is not yet installed, the agent will help you install it. To switch to this variant, change the prompt variant to `app-tester-system-playwright` in the [AI Configuration view](#ai-configuration).

**Automated Testing with the `/test-with-app-tester` Command:**

The `/test-with-app-tester` slash command enables an automated implement-and-test workflow when using Theia Coder in Agent Mode. After implementing your requested changes, Coder automatically delegates to the AppTester to verify the implementation. If tests don't pass, the agents can iterate to fix issues—creating a complete automated development loop.

To use this workflow:

1. Make sure Coder is in Agent Mode (see [Theia Coder Modes](/docs/theia_coder/#theia-coder-modes-edit-mode-and-agent-mode))
2. Include the slash command in your request, for example:
   > @Coder Add a reset button to my calculator app /test-with-app-tester
3. Coder will implement the changes and then automatically invoke AppTester to verify the implementation
4. If issues are found, Coder will attempt to fix them and re-test until the implementation passes

The following video shows the AppTester agent in action:

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/E0aWe48AH6s?si=5BNEwBK6nHbjaP9H" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

### Claude Code (Chat Agent)

Claude Code is Anthropic's AI coding assistant natively integrated into the Theia IDE. The following video provides an in-depth demo:

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/Rou4eiIPrK4?si=5BNEwBK6nHbjaP9H" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

**Prerequisites:**

Before using Claude Code in Theia IDE, you need to install the `@anthropic-ai/claude-agent-sdk` npm package:

```bash
npm install -g @anthropic-ai/claude-agent-sdk
```

This is the SDK that Theia uses to integrate with Claude Code. It bundles its own CLI internally and is independent of any standalone Claude Code CLI installation you may have (e.g. via `brew` or `apt`). Even if you already have the Claude Code CLI installed separately, you still need to install this package for the Theia integration to work.

Visit [https://www.claude.com/product/claude-code](https://www.claude.com/product/claude-code) for more details about Claude Code and the [Claude Agent SDK documentation](https://platform.claude.com/docs/en/agent-sdk/overview) for more information on the SDK.

**Configuration:**

If you want to use a specific Anthropic API key for Claude Code in Theia IDE, you can set it in one of two ways:

1. **Via Settings**: Set the preference key `ai-features.anthropic.AnthropicApiKey` in the Theia IDE settings
2. **Via Environment Variable**: Set the environment variable `ANTHROPIC_API_KEY`

Otherwise, Theia will fall back to the active authentication currently configured directly in Claude Code.

The Claude Code executable should be detected automatically. If the detection fails, you can manually configure the executable path in the preferences (`ai-features.claudeCode.executablePath`).

**Usage:**

Once configured, Claude Code is available in the chat view via the agent `@ClaudeCode`. Simply mention `@ClaudeCode` in your chat requests to interact with it.

For more information on configuring Claude Code's permissions, commands, MCP servers, hooks, and other advanced features, refer to the [Claude Code documentation](https://docs.claude.com/en/docs/claude-code/overview).

**Customization:**

You can customize the system message appendix that is passed to Claude Code through the Theia agent configuration in the AI Configuration view. This allows you to tailor Claude Code's behavior to your specific needs and workflows.

### AgentsMd (Chat Agent)

Project-specific context for the AI agents in the Theia IDE lives in an `AGENTS.md` file at the root of your workspace. `AGENTS.md` is an [open standard](https://agents.md/) that is also read by other agentic tools, so a project that already maintains one does not need a Theia-specific copy. The file serves as a knowledge base that helps AI assistants understand your project's architecture, conventions, build commands, and specific requirements.

How the file is used depends on the shape of your workspace. In a single-root workspace, the root `AGENTS.md` is always part of the context of the Coder, Architect, Explore, Code Reviewer, App Tester, and PR Review agents. Keep it concise, as its full content is sent with every request these agents make. In a multi-root workspace, nothing is loaded up front; instead, the agents are told which roots contain an `AGENTS.md` and read the relevant file on demand. Only `AGENTS.md` files directly in a workspace root are discovered; files with other names, such as `CLAUDE.md`, are not picked up automatically.

`AGENTS.md` is read as plain Markdown. Prompt template syntax such as `{{variable}}` or `~{tool}` is not resolved and ends up as literal text.

The AgentsMd agent (formerly called ProjectInfo) helps you create and maintain this file. When an instruction file such as `CLAUDE.md` or `.github/copilot-instructions.md` already exists in your project, the agent can consolidate its content into `AGENTS.md`.

**How to Use:**

When you first interact with the AgentsMd agent, it will ask you to choose your preferred working mode:

1. **Auto-exploration mode**: The agent explores your workspace automatically and creates an initial `AGENTS.md` based on what it discovers.
2. **Manual mode**: The agent guides you through each section, asking for your input and offering to answer questions for you.

**Structure:**

The suggested structure for the generated file can be reviewed in the prompt template `agents-md-template`, accessible in the agent settings under the AgentsMd agent. As `AGENTS.md` has no fixed schema, sections without project-specific content can simply be left out.

**Example Usage:**

Simply mention `@AgentsMd` in the chat and describe what you want to do:

- "Create an AGENTS.md for my workspace"
- "Update the AGENTS.md with our new testing guidelines"
- "Consolidate our CLAUDE.md into AGENTS.md"

#### Migrating from Project Info Files

Earlier versions of the Theia IDE stored project context in `.prompts/project-info.prompttemplate`. On startup, every trusted workspace root that still contains this file gets an `AGENTS.md` written from its content, and the original file is renamed to `.prompts/project-info.prompttemplate.bak`. A notification reports the result. An existing `AGENTS.md` is never overwritten, and you can repeat the migration at any time with the command **AI: Re-run AGENTS.md migration**, for example after adding a workspace root.

Settings stored for the former ProjectInfo agent in your user settings are carried over to the AgentsMd agent automatically. Settings stored in workspace or folder scope, as well as customized versions of the `project-info-system` prompt, are not renamed and need to be adapted by hand. If `project-info` prompt overrides exist in other locations, for example in a shared prompt directory, a notification lists them so you can move their content into the relevant `AGENTS.md`.

Prompts that still reference `{{prompt:project-info}}` keep working, as this fragment now resolves to the full content of the workspace's `AGENTS.md` files. It is deprecated, though; built-in agents use the new `agents-md` fragment instead.

#### The /remember Command

The `/remember` slash command provides a convenient way to capture important context from your conversation and add it to your `AGENTS.md`. This command is available when using the Architect or Coder agents.

During a conversation, you may correct the AI agent about project-specific details or provide clarifications about your codebase. The `/remember` command analyzes your conversation history and extracts these corrections and clarifications, then delegates to the AgentsMd agent to update `AGENTS.md`.

The command focuses specifically on information where you corrected the AI's assumptions or provided context it couldn't discover on its own. This helps prevent future AI interactions from making the same mistakes.

To use the command, simply type `/remember` after a conversation where you provided corrections or clarifications:
> @Coder /remember

You can also provide an optional topic hint to focus the extraction on a specific area:
> @Architect /remember testing conventions

The extracted information is then proposed as a change to your `AGENTS.md`, making it available for future AI interactions.

### GitHub (Chat Agent)

The GitHub agent enables you to interact with GitHub repositories, issues, pull requests, and other GitHub features directly from the Theia IDE. This agent uses the GitHub MCP (Model Context Protocol) server to provide comprehensive access to GitHub's functionality through natural language commands.
The GitHub agent automatically detects the current GitHub repository you're working with (if your workspace is a GitHub repository).

**Setup:**

When you first interact with the GitHub agent, it will check whether the GitHub MCP server is properly configured. If the server is not yet set up, the agent will guide you through the configuration process

**Example Usage:**

Simply mention `@GitHub` in the chat and describe what you want to do:

- "Create a new issue for the bug I found"
- "Show me the latest pull requests"
- "List all open issues with the 'bug' label"
- "Create a new branch for feature development"
- "Search for code containing authentication logic"

**Note:** The GitHub agent requires a valid GitHub Personal Access Token with appropriate permissions for the operations you want to perform. Make sure to follow GitHub's security best practices when creating and storing your access token.

The video below demonstrates the GitHub agent in action, embedded into a full workflow:

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/wX24lrQLS8Q?si=Xrha9b7wr1QEcenj" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

#### GitHub Slash Commands

Theia IDE provides dedicated slash commands for working with GitHub issues and pull requests directly from the chat. These commands are available for the Architect and Coder agents and allow them to delegate to the GitHub agent to retrieve comprehensive information about issues and pull requests before analyzing or implementing solutions.

**`/analyze-gh-ticket <ticket-number>`** (Architect agent)

This command retrieves all details about a GitHub issue, including the description, comments, and any referenced issues. The Architect agent then assesses whether the ticket can be solved by AI and either creates a detailed implementation plan or asks clarifying questions if the requirements are unclear.

To use it, mention the Architect agent and type the command:
> @Architect /analyze-gh-ticket 1234

**`/fix-gh-ticket <ticket-number>`** (Coder agent)

Similar to `/analyze-gh-ticket`, this command retrieves all issue details via the GitHub agent. Instead of creating a plan, the Coder agent directly implements the solution if the ticket is deemed implementable. If the requirements are ambiguous or information is missing, it will ask for clarification first.

To use it, mention the Coder agent and type the command:
> @Coder /fix-gh-ticket 1234

**`/address-gh-review <pr-number>`** (Coder agent)

This command retrieves all review comments from a pull request and categorizes them by type (code changes, style fixes, clarification questions, etc.). The Coder agent then either implements all safely addressable changes or asks for clarification on ambiguous comments before proceeding.

To use it, mention the Coder agent and type the command:
> @Coder /address-gh-review 5678

These commands require the GitHub MCP server to be configured with a valid access token. If the server is not yet set up, the GitHub agent will guide you through the configuration process.

### PR Reviewer (Chat Agent)

**Note: This agent is currently in alpha state and marked as such in the agent list.**

The PR Reviewer agent (`@pr-reviewer`) walks through a complete pull request review for you: it fetches the PR from GitHub, checks out the branch locally, builds the project, explores the relevant parts of the codebase, performs a structured review of the changes, and then guides you through the findings step by step. At the end, it can create a pending review on GitHub for you to inspect and submit manually.

The agent orchestrates several other agents and tools to do this. It delegates GitHub interactions to the [GitHub agent](#github-chat-agent), codebase exploration to a dedicated Explore agent, and uses the workspace tools to read files, check diagnostics and search the code. It does **not** submit the review on its own — the final submit step is always left to you.

The following video shows the PR Reviewer in action, more details below:

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/OeMimaDYzD8?si=sNH0apLRHZ_fe7fO" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

**Prerequisites:**

- The [GitHub agent](#github-chat-agent) must be configured and the GitHub MCP server must be running, since the PR Reviewer delegates all GitHub operations to it.
- The `gh` CLI is recommended for the local checkout step, but a raw `git` fallback is used if it is not available.
- Because the agent checks out the PR branch and builds the project locally, it will switch branches and may stash uncommitted changes. It always asks for confirmation before doing so and restores your original branch (and stashed changes) at the end.

**Usage:**

Mention the agent in the chat and reference the PR you want reviewed, for example:

> @pr-reviewer Review PR 1234

If you do not provide a PR number, the agent tries to detect the PR associated with the current branch via `gh pr view`, otherwise it asks you for the number.

The agent then walks through the review in clearly labelled phases (fetching PR information, local setup and build, codebase exploration, performing the review). It tracks its progress in a task context file (the "review plan") that opens in the editor and is updated as the review progresses, so you can follow along and intervene at any time.

**Interactive walkthrough:**

Once the review is prepared, the agent presents its findings in a multi-step wizard inside the chat. For each finding you can:

- Open the corresponding diff or file directly from the wizard step
- **Confirm** the finding (it is a real issue) or **Reject** it (the code is fine as-is)
- Add free-text comments that are passed back to the agent
- Skip findings or navigate back and forth between steps

After the walkthrough, the agent asks whether you want to create a pending review on GitHub. If you accept, it adds the confirmed findings as inline comments on a pending review which you can then inspect, edit, and submit through the GitHub UI. If you decline, the review plan stays in your workspace as a record of the analysis.

Finally, the agent restores your original branch and any stashed changes so your workspace is left in the same state as before the review.

## Chat

The Theia IDE provides a global chat interface where users can interact with all chat agents. If you do not explicitly mention an agent using the `@` symbol (e.g., `@Coder`), your request will be sent to the configured default agent. You can configure your preferred default agent in the settings under "AI Features" => "Chat: Default Agent". Press `@` in the chat to see a list of available chat agents and to talk to a specific agent directly.

<img src="../../general-chat.png" alt="General AI Chat in the Theia IDE" style="max-width: 525px">

Some agents produce special results, such as buttons (shown in the screenshot above) or code that can be directly inserted.

Each response is introduced by a header naming the agent, the model that answered and the current status. While you scroll through a long response, that header stays pinned at the top of the chat, so you always see which agent and model the text you are reading belongs to.

To keep long conversations manageable, you can collapse individual requests and responses. Click the chevron at the start of a message header (or focus it and press <kbd>Enter</kbd> or <kbd>Space</kbd>) to collapse the message to its header, and click it again to expand it. Because the header stays pinned to the top of the view while you scroll through a long message, you can collapse it from there without scrolling back up. A request that is currently being edited and a response that is still in progress cannot be collapsed, so that pending interactions such as tool confirmations or questions remain visible. When you search the conversation with Find in Chat (<kbd>Ctrl/Cmd</kbd>+<kbd>F</kbd>), collapsed messages containing a match are expanded automatically. The collapsed state is kept while the chat view is open, but is not saved with the chat session.

<img src="../../ai-chat-collapsible-section.png" alt="AI Chat view in the Theia IDE with collapsed and expanded messages" style="max-width: 525px">

### Chat Session History

The Theia IDE automatically preserves your chat sessions, allowing you to access your conversation history even after restarting the application.

To access your chat history, click the **"Show Chats..."** button in the chat view toolbar (located in the top area of the chat view). This opens a dialog displaying all available chat sessions, including both your currently active sessions and previously archived sessions.

<video src="../../chat-persistence.webm" controls style="max-width: 100%;"></video>

Chat sessions are automatically saved to disk as you interact with AI agents. The system stores up to 25 chat sessions by default. When this limit is reached, the oldest sessions are automatically deleted to make room for new ones. You can also manually delete sessions from the "Show Chats..." dialog if you no longer need them.

The persistence system preserves the complete state of your chat sessions, including:

- All messages and responses from different agents
- Message alternatives created through [editing chat requests](#editing-chat-requests)
- File changesets with functional apply, revert, and open operations

Chat sessions are stored in the `.theia/chatSessions/` directory within your user home directory.

#### Sessions View

Besides the "Show Chats..." dialog, the Theia IDE offers a dedicated **AI Sessions** view that gives you a persistent overview of your work with the AI. Instead of a flat history, it presents your sessions as a tree, split into an **Active** section for your current sessions and a **Restored** section for sessions brought back from a previous run. Sessions that spawned further sessions through delegation appear as collapsible nodes, with the sub-sessions they started nested underneath their parent, so a whole line of delegated work stays together and remains easy to follow later.

Expand a session to see the sub-sessions it delegated and collapse it again to keep the overview compact. Selecting a session reopens it in the chat view, which makes the Sessions view a convenient way to move between parallel lines of work without losing track of any of them. The view is part of the [AI First perspective](#ai-first-perspective), where it sits alongside the chat, but you can open it in any layout from the *View* menu.

If `ai-features.chat.toolConfirmationTimeout` is set to a positive value, a session with a pending tool approval shows a countdown badge. The deadline continues while you switch chats. When multiple approvals are pending, the badge shows the earliest deadline.

<img src="../../ai-session-view.png" alt="AI Sessions View in a Theia application" style="max-width: 525px" />

### AI First Perspective

The Theia IDE ships an *AI First* perspective that arranges the workbench around working with the AI. It places the AI Chat in the main area, the [Sessions view](#sessions-view) on the left, and the Explorer together with the Source Control view on the right, while collapsing the bottom area. The result is a layout in which the conversation with the agent is central and the views you most often need while collaborating with it are within reach.

Switch to it with the *Switch Perspective (Experimental)* command and return to your usual layout the same way. Perspectives are still experimental, so the command is only available from the command palette, see [Perspectives](/docs/perspectives) for details. As with any perspective, layout changes you make while the AI First perspective is active are remembered the next time you switch to it.

### Agent Notifications

Agents can notify you about two kinds of events: when they finish a task and when they need your input, for example a pending tool-call confirmation or a question an agent asked. This is useful for longer-running, autonomous workflows where you are not actively watching the chat.

You can configure how you are notified globally via the `ai-features.notifications.default` preference and per agent in the [AI Configuration view](#ai-configuration). Available notification styles include showing a message, raising an OS notification, and blinking, and you can also turn notifications off. Activating an OS notification focuses the relevant chat session. Notifications are suppressed while the chat that triggered them is already open and focused.

Independently of the notification style, the chat overview highlights any session that is waiting for your input with a bell icon, an attention-colored dot, a bold title, and a "Waiting for your input" tooltip. This takes precedence over the running indicator, so you can quickly spot which session is blocked on you.

### Starting Chat from the Editor

You can initiate AI chat sessions directly from the editor context. To start a session, right-click anywhere in a file - either at the cursor position or with a selection—and choose the "Ask AI" option. Alternatively, use the shortcut Ctrl+I to trigger the same action.

The context of the chat includes information about the current editor state, such as the selected range or the cursor location, which helps the AI provide more relevant responses. This approach is particularly useful when you need assistance with specific code segments.

<video src="../../start-chat-from-editor.webm" controls style="max-width: 100%;"></video>

The video above demonstrates how Theia Coder can be used to generate a test case for a specific function in a file, starting directly from the editor context.

### Agent Pinning

The *Agent Pinning* feature, reduces the need for repeated agent references.

- When you mention an agent in a prompt and no agent is pinned, the mentioned agent is automatically pinned.
- If an agent is already pinned, mentioning a different agent will **update** the pinned agent.
- You can manually unpin an agent through the chat interface if needed.

<video src="../../agent-pinning.webm" controls style="max-width: 100%;"></video>

</br>

### Mode Selection

Some agents offer multiple operational modes that change how they respond to requests. Mode selection provides quick access to switch between these modes directly in the chat input UI, without navigating to the settings or AI Configuration view.

When an agent supports modes, a mode selector dropdown appears in the chat input area. In the Theia IDE, the following agents provide mode selection:

- **Coder Agent**: Agent Mode (default since 1.70), Edit Mode, and Agent Mode (Next)
- **Architect Agent**: Plan Mode (default) and Simple Mode (see [Architect agent](#architect-chat-agent))

For details on what each mode does for these agents, see the [Theia Coder Documentation](/docs/theia_coder) and the Architect agent section.

**About "Next" Modes:** Some agents offer a "Next" variant of their modes (e.g., "Agent Mode (Next)" for the Coder agent). These variants contain the latest improvements that are still being validated in practice before becoming the default. If you want to use the most recent enhancements, we recommend trying the "Next" version. Once the improvements have been sufficiently validated, they will be promoted to the standard mode.

<div style="text-align:center; margin-top: 1rem; margin-bottom: 1rem;">
<video src="../../mode-switching.webm" width="75%" autoplay loop controls class="rounded-2"></video>
<p style="font-style: italic; margin-top: 0.5rem;">Mode selector dropdown in the chat input area allowing users to switch between agent modes.</p>
</div>

The mode selector initializes to reflect the current default prompt variant configured in the [AI Configuration view](#ai-configuration). When you select a different mode, it overrides the configured prompt variant for that session. You can also cycle through available modes using the `Ctrl+M` keyboard shortcut while focused on the chat input.

Mode selection is a convenience feature built on top of the existing [prompt variant](#view-and-modify-prompts) system. Agents can choose to expose certain prompt variants as easily accessible modes, making it more intuitive to switch between different behaviors during a conversation.

The following video demonstrates mode selection as part of a real workflow, including switching between agent mode, plan mode, and using capabilities:

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/lxwe5l5dQqk?si=8ewufrRGOyqZWfM8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

### Model Selection

Next to the mode and [reasoning](#reasoning) selectors in the chat input, a model selector lets you pick which language model handles the current chat. The selection applies only to that chat and does not change the agent's configured default or affect future conversations. The first entry, labelled *Default*, shows the resolved default model and switches back to it.

The selector lists your [favorite models](#favorite-models) rather than everything a provider offers, and ends with a *Manage models…* entry that opens the page where you decide which models appear here.

Your choice is remembered across workbench reloads, and each response carries a small badge recording which model produced it, next to the prompt-variant badge and matching the one shown in the [AI History](#ai-history) view. This makes it easy to see at a glance which model answered a given message, which is useful when you switch models within a conversation.

If a selected model becomes unavailable, for example because its provider API key was removed, it is shown in red with a strike-through and requests automatically fall back to the agent's configured model.

The model selector is only shown for agents that actually use a language model configured in the Theia IDE. Agents that bring their own model handling, such as [Claude Code](#claude-code-chat-agent), declare no language model requirements, so no model selector is displayed while one of them is selected.

### Agent Capabilities

Capabilities provide a way to extend what an agent can do for a specific request, without permanently changing its configuration. Rather than requiring you to understand the underlying mechanics — tool functions, MCP servers, prompt fragments, or delegation targets — Capabilities surface these building blocks as simple toggles you can switch on or off per request.

#### Capability Chips

Some agents advertise a set of optional capabilities directly in the chat input. When such an agent is selected or pinned, compact toggle chips appear in the input area. Each chip represents a named capability that is off by default; clicking it enables it for your next request. Clicking again disables it. The chip shows a brief description in a tooltip on hover.

For example, when using Theia Coder in Agent Mode, the following capability chips are available:

- **Shell Execution** — grants the agent access to shell commands. Coder will still prefer workspace tasks and dedicated file tools, and only fall back to shell execution when no better option exists.
- **GitHub** — enables GitHub interactions by delegating to the GitHub agent. With this active, Coder can read issues, create pull requests, query repositories, and more.
- **AppTester** — activates post-implementation UI testing by delegating to the AppTester agent. After completing an implementation, Coder will automatically hand off to AppTester to verify the result.
- **Memory** — lets the agent build up and consult a persistent knowledge base for the current workspace, so later sessions can build on earlier findings (see [Memory](#memory) below).

<div style="text-align:center; margin-top: 1rem; margin-bottom: 1rem;">
<video src="../../capabilities-coder-demo.webm" width="75%" autoplay loop controls class="rounded-2"></video>
<p style="font-style: italic; margin-top: 0.5rem;">Toggling Coder agent capabilities — Shell Execution, GitHub, and AppTester — directly in the chat input.</p>
</div>

Capability selections are remembered for the session: if you switch to a different chat and return, your last-used selections are restored. The tools icon in the chat toolbar shows a small blue dot whenever capabilities are actively selected, even when the chip row is hidden.

To persist your capability selections across sessions, click the save button in the expanded capabilities panel. This writes the current capability overrides and generic capability selections by default to your user `settings.json`, but also supports folder, and workspace scopes. You can also configure capability defaults directly in the [AI Configuration view](#ai-configuration), where overridden values are indicated with a blue bar (matching the style of the settings editor). A "Reset All to Defaults" button lets you clear all overrides at once.

See capabilities used in a real workflow in the following video:

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/lxwe5l5dQqk?si=8ewufrRGOyqZWfM8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

#### Memory

By default, every chat session starts from scratch: whatever an agent figured out about your project in one session is gone in the next. The **Memory** capability changes that. When enabled, the agent maintains a persistent, wiki-style knowledge base for the current workspace — short, single-concept articles about project facts, conventions, environment quirks and standing decisions — and consults it at the start of a task instead of rediscovering the same details every time.

The knowledge base is kept per workspace in Theia's workspace metadata store, so it does not clutter your project and is not accidentally committed. Prompts can refer to its location through the `{{memoryDirectory}}` variable, which resolves to the absolute path of the memory directory for the current workspace. This makes it possible to reference the knowledge base from your own [prompt fragments](#prompt-fragments) or [custom agents](#custom-agents) as well.

Memory is **opt-in** and off by default. Enable it per request via the Memory capability chip in the chat input, or turn it on permanently for an agent in the [AI Configuration view](#ai-configuration).

Keep in mind that the agent decides what is worth remembering. Reviewing the knowledge base occasionally is worthwhile, since an incorrect note will otherwise be carried into future sessions.

#### Generic Capabilities Panel

For advanced users who want full control over a request, the Generic Capabilities Panel provides a searchable overview of everything available: Skills, MCP server tools (grouped by server), built-in tool functions (grouped by provider), Prompt Fragments, Agent Delegation targets, and Variables.

Open the panel by clicking the tools icon in the chat input toolbar, or by pressing `Ctrl+Shift+.` (`Cmd+Shift+.` on Mac) while the chat input is focused.

<div style="text-align:center; margin-top: 1rem; margin-bottom: 1rem;">
<video src="../../generic-capability-demo.webm" width="75%" autoplay loop controls class="rounded-2"></video>
<p style="font-style: italic; margin-top: 0.5rem;">The Generic Capabilities Panel lets advanced users browse and select from all available Skills, MCP tools, functions, prompt fragments, and more.</p>
</div>

The tree supports keyboard navigation (arrow keys to move, `Enter` or `Space` to toggle, `Home`/`End` to jump). Items that the current agent already references in its prompt template are shown as disabled to prevent duplication. MCP server tools appear live as servers start and stop. Selected items are resolved at request time and appended to the agent's system message, so the LLM receives the enriched context without any permanent change to the agent configuration.

The panel state resets when you switch sessions. When you return to a session, the selections from the last sent request in that session are restored. To make your selections permanent, use the save icon to persist them to your settings, or edit the default selection of an agent directly in the agent's detail page of the [AI Configuration view](#ai-configuration).

#### Server Tools

Some providers can run certain tools on their own infrastructure rather than in the IDE. When the model assigned to an agent offers such tools, they appear in the [Generic Capabilities Panel](#generic-capabilities-panel) under a provider category with a **Server Tools** sub-group, and you can enable them per request like any other capability.

Currently available server tools include Anthropic's `web_fetch` and `web_search` and Gemini's `url_context` and `google_search`, which let the model fetch URLs or search the web without round-tripping to the IDE. Because they are executed by the provider, server tools are marked with a warning icon and are auto-approved, so there is no per-call confirmation. Their invocation and result are rendered distinctly from regular (client-side) tool calls.

Server-tool selections are remembered per provider: enabling a tool for one provider does not send it to another, and switching the agent's model to a different vendor keeps the selections separate.

### Image Support

Theia IDE (and Theia AI) supports adding images to chat sessions, which is especially useful when visual context is needed to solve problems or explain issues.

You can add images to chat sessions in several ways:

- Click the paperclip icon in the chat input area
- Drag and drop images directly into the chat
- Copy and paste images from your clipboard

When an image is included in your request, it will be sent to the LLM along with your text (if the selected model supports image inputs). This enables you to provide visual context that can help the AI understand and address your questions more effectively (see example screenshot below). [GitHub Copilot](#github-copilot) models accept images as well; note that only images embedded in the request are forwarded, images referenced by URL are omitted.

<video src="../../image-support.webm" controls style="max-width: 100%;"></video>

### Context Variables

You can augment your requests in the chat with context by using variables. For example, to refer to the currently selected text, use `#selectedText` in your request.

You can also pass context files into the chat to further specify the scope of your request. To do this, drag and drop a file into the chat view, or use the auto-completion feature by typing `#file` or directly typing `#<file-name>`.
Note that `#file:src/my-code.ts` in the user message is replaced to the workspace-relative path, alongside attaching the file to the context. This allows adding the file content to the context and then referring to the file in the chat input text efficiently in one go.

<img src="../../context-variables.png" alt="Attach Files to the Context" style="max-width: 525px">

Here are some example of the most frequently used variable, you can see the full list of available variables when typing `#` in the chat input field (see also how [Theia Coder](/docs/theia_coder) uses context variables):

- `#file:filePath` - Inserts the path to the specified file relative to the workspace root. After typing `#file:`, auto completed suggestions will help you specifiying a file. The suggestions are based on the recently opened files and on the file name you type.
- `#filePath` - Shortcut for `#file:filePath`; after typing `#` following by the file name you can directly start your search for the file you want to add and reference in your message.
- `#currentRelativeFilePath` – The relative path of the currently selected file (in the editor or explorer)
- `#currentRelativeDirPath` – The directory path of the currently selected file
- `#selectedText` – The currently highlighted text in the editor. Please note that this does not include the information from which file the selected text is coming from.
- `#productName` – The name of the product/application you are working in. Resolves to the IDE's configured application name, which is useful when adopters white-label Theia under a different product name. The built-in agent prompts also use this variable so they refer to the actual product.
- `#terminalCommand` – A command that was executed in the terminal together with its output. Without an argument it resolves to the last command in the most recently used terminal. With an integer argument (e.g. `#terminalCommand:2`) it resolves to the corresponding entry from the terminal's command history. When you type `#terminalCommand` and trigger the argument picker, choose a terminal and a command block to attach. The picker inserts a stable reference in the form `#terminalCommand:<terminal-id>/<block-id>`. This variable depends on the experimental command history of the integrated terminal. Enable `Terminal › Integrated: Enable Command History` for the best results; otherwise the variable falls back to the last 50 lines of the terminal buffer.
- `#openEditors` – The list of files currently open in the editor area, in tab order and including notebooks and custom editors contributed by VS Code extensions. Useful to point an agent at what you are working on without attaching each file individually.

To ask about a command directly from the integrated terminal, enable both experimental settings: `terminal.integrated.enableCommandHistory` and `terminal.integrated.enableCommandBlockActions`. Run a command, then open the ellipsis menu on its completed command block and choose **Ask AI about this Command** to bring the command and its output into chat. The same menu lets you copy the command or its output and jump to the start or end of the block.

#### Open Editors in Agent Prompts

The Universal, Architect and Coder agents know about your open editors out of the box. Their prompts include a built-in prompt fragment (`open-editors-hint`) that resolves the `openEditors` variable, so you can ask questions like "which files do I have open?" or refer to "the file I am looking at" without attaching anything manually. The fragment explicitly tells the agent that these files are contextual information only and may or may not be relevant, so the agent does not assume they relate to your request unless you say so.

Because this is a regular prompt fragment, you can add it to other agents — or remove it from the ones that have it — through [prompt customization](#view-and-modify-prompts) by editing the agent's prompt and adding or deleting `{{prompt:open-editors-hint}}`.

The variable resolves to a comma-separated list of quoted, workspace-relative paths. Each entry can carry a short state suffix in parentheses, so the agent can tell, for example, which file you are currently looking at and which files have unsaved changes:

```text
'demo/analysis.ipynb' (notebook), 'demo/logo.png' (custom editor: imagePreview.previewEditor), 'demo/README.md' (active, unsaved changes), 'demo/src/index.ts' (visible)
```

The possible states are `notebook` or `custom editor: <viewType>` for non-text editors, `active` for the current editor of the main area, `visible` for the selected tab of another editor group, `unsaved changes`, `read-only`, and `preview`. A file that is open in several editor groups is listed only once. Diff editors and Git revision views are not included.

**Hint:** The context file support in Theia IDE shown above is built on the generic context variable capabilities of the underlying Theia AI framework. It therefore can be customized and extended with tool-specific context variable types. See the [Theia AI documentation](/docs/theia_ai) for more details.

### Editing Chat Requests

Users can modify previously sent messages in the chat UI through the "Edit" option. This functionality is especially helpful for refining prompts if you are unhappy with the LLMs response, or experimenting with various phrasing without losing context or initiating a new conversation from the beginning.

When you edit a message, a new branch of conversation is created, preserving access to the original thread while continuing the dialogue based on your modifications.

To use this feature, click the edit icon located next to each message you send in the chat. Upon clicking, the original message opens for editing. Submitting the changes will transition the conversation to follow the newly edited message while maintaining access to prior versions.

Below is a screenshot depicting the edit button and options to switch between conversation branches:

<img src="../../edit-request.png" alt="Edit Chat Request in the Theia IDE" style="max-width: 525px" />

### Searching in a Chat Session

Long conversations are easier to navigate with the find bar. Focus the chat responses and press `Ctrl+F` (`Cmd+F` on macOS) to open it — in the chat input, `Ctrl+F` keeps its usual meaning. The bar shows how many matches were found and which one you are on, `Enter` and `Shift+Enter` walk through them and wrap around, and `Esc` closes the bar and returns the focus. As in the editor, you can restrict the search with the *Match Case*, *Whole Word* and *Regular Expression* toggles.

<img src="../../chat-find-bar.png" alt="Find bar over the AI chat responses in the Theia IDE" style="max-width: 525px">

Matches are determined from the session itself rather than from what is currently rendered, so turns that are scrolled out of view are found as well and revealing a match scrolls its turn into view. Matches inside code blocks are highlighted in their editor. The search covers your requests and the text, markdown, code and error output of the responses; tool calls, reasoning, delegated sub-chats and Mermaid diagrams are not searched.

### Token Usage (Experimental)

**Note:** The features described in this section are experimental. They depend on the language model provider reporting token counts, so they will not display anything for providers that do not. Both the indicator and the warning scale to the actual context window of the model assigned to the receiving agent (for example the real `maxInputTokens` reported by Anthropic and Google for their models, or the value declared in `openai-model-defaults.ts` for OpenAI models).

The Theia IDE can visualize and warn about a session's token usage right in the chat input.

#### Token Usage Indicator

When enabled, a compact circular progress ring appears next to the send button and fills proportionally to the session's current token usage. Hovering it shows a tooltip with a breakdown by input, output, and cached tokens. The chat input border tints yellow once usage crosses the configured warning threshold and red once usage reaches the assumed context window.

<img src="../../tokenusage-indicator.png" alt="Token Usage Indicator in the AI Chat input in the Theia IDE" style="max-width: 525px" />

To turn the indicator on, enable the preference:

```json
{
    "ai-features.chat.tokenUsageIndicator.enabled": true
}
```

#### Token Usage Warning

A dismissable notification can be shown when a session's usage crosses the warning threshold, offering quick actions to compact the current session (summarize-and-continue) or start a new chat. The warning fires once per threshold crossing and re-arms after usage drops below the threshold and crosses it again, for example after compacting.

To enable the warning and adjust the threshold:

```json
{
    "ai-features.chat.tokenUsageWarning.enabled": true,
    "ai-features.chat.tokenUsageWarning.defaultThresholdPercentage": 80
}
```

The threshold is a percentage (`1`–`100`, default `80`) of the active model's context window. The same percentage drives the indicator's yellow color band, so the visual cue and the notification stay aligned.

<img src="../../tokenusage-warning.png" alt="Token Usage Warning in the Theia IDE" style="max-width: 525px" />

### Mermaid Diagrams

Fenced ` ```mermaid ` code blocks in chat responses (and in the user-interaction tool) are rendered as diagrams that match the workbench theme. A title bar above each diagram lets you collapse it to a thumbnail, switch between the rendered diagram and its source, and zoom, pan and resize it. Because rendering is a general chat feature, any agent's response can include Mermaid diagrams. Some built-in agents, such as the Architect, Coder, and PR Reviewer, are additionally instructed to use them where they help illustrate architecture, implementations, or flows.

<img src="../../mermaid-diagram.png" alt="A rendered Mermaid diagram in an AI chat response in the Theia IDE" style="max-width: 525px" />

### External Content in Chat Responses

Model responses can reference resources on the internet, such as images or embedded pages. The Theia IDE does not load these automatically, because fetching them would contact the referenced server and could reveal that you opened the response, or expose your IP address, to a third party you did not choose to talk to.

Instead of loading the resource, the chat shows a placeholder that tells you which URL would be contacted. If you trust the source, you can allow the content, and the chat then loads and displays it. This keeps you in control of every outgoing request that a response would otherwise trigger on your behalf.

If you regularly trust content from certain hosts, you can pre-allow them permanently through the `ai-features.chat.allowedResourceUrls` preference, which takes a list of URL prefixes. Content whose URL starts with one of these prefixes is loaded right away, without asking for approval on every response.

### Warning Banner for Session Overrides

The [tool call confirmation](#tool-call-confirmation-ui) settings that normally protect you can be overridden for a single session, typically when a tool starts the Theia IDE with `--session-preference` flags (see [Session Preference Overrides](/docs/preferences/#session-preference-overrides)). Because such an override silently loosens the guardrails without touching your saved settings, the chat surfaces it with a persistent banner above the conversation, so you always know when a session is running in a relaxed configuration.

The banner itself is deliberately compact, showing only a short title that appears in one of two forms depending on what was overridden:

- **Theia AI Allow-All Mode** (shown in red): all tool calls are auto-approved and run without confirmation in this session.
- **AI Tool Confirmation Overrides** (shown in yellow): only specific tools are auto-approved.

Hover over the banner to see the details in its tooltip: a short explanation, a bullet list of every active override (for example *Default tool confirmation: always_allow*), and a note that the setting was applied via `--session-preference` and that restarting without the flag restores your saved settings. You can dismiss the banner with *Hide for this session*; if the set of active overrides changes afterwards, it reappears so a newly added or escalated override cannot go unnoticed.

<img src="../../ai-chat-banner.png" alt="The Theia AI Allow-All Mode warning banner shown above the AI chat" style="max-width: 525px">

## Task Context

Task Context is a powerful approach for structured, reproducible AI-assisted development in the Theia IDE. This feature transforms how you work with AI agents by externalizing your intent into dedicated files that serve as persistent, editable records of what you want the AI to accomplish.

### Set-up for Task Context

Task contexts will be stored as Mark Down files. You can set the directory in the settings (Setting id: `ai-features.promptTemplates.taskContextStorageDirector`), the default is: `.prompts/task-contexts`).

### Manually creating a Task Context File

Instead of starting with a chat prompt, create a dedicated task context file that externalizes your requirements:

1. Create a new file (e.g., `my_task.md`) in a dedicated directory (by default `.prompts/task-context/`)
2. Write your initial requirement in this file (e.g., "add a reset button to the token usage view")
3. Initiate a session with this file using the command `Task Context: Initiate Session`
4. Select your desired agent to link the chat session to your externalized prompt file
5. Just hit enter to start the request in the chat

This approach makes your prompt reproducible and allows you to refine it before sending it to the LLM.

### Planning with the Architect Agent

For complex tasks, it's highly beneficial to use a planning agent before a coding agent. The Architect agent uses Plan Mode by default to create structured implementation plans.

Plan Mode is an enhanced planning workflow where the Architect directly creates and manages implementation plans as task context files. To use it:

1. Start a chat with the `@Architect` agent — it opens in Plan Mode by default
2. Describe your task (e.g., "Plan adding a dark mode toggle to the application")
3. The Architect follows a structured workflow: **Understand** your requirements, **Explore** the codebase, **Design** a solution, and **Refine** the plan based on your feedback
4. The Architect creates a task context file directly, which opens in the editor for your review
5. You can ask the Architect to refine the plan, and it will update the task context file accordingly
6. When satisfied, use the "Execute with Coder" action that appears in the UI to implement the plan

<div style="text-align:center; margin-top: 1rem; margin-bottom: 1rem;">
<video src="../../plan-mode.webm" width="100%" autoplay loop controls class="rounded-2"></video>
<p style="font-style: italic; margin-top: 0.5rem;">Creating an implementation plan with the Architect agent and executing it with Theia Coder.</p>
</div>

Plan Mode supports multiple plans per session. Each plan you create gets its own "Execute with Coder" action in the UI, allowing you to work on several related plans and execute them independently.

**Tip:** Plan Mode also works well with the `/analyze-gh-ticket` slash command (e.g., `@Architect /analyze-gh-ticket 1234`) to analyze a GitHub issue and create an implementation plan for it.

### Implementing with the Coder Agent

After reviewing and refining the task context:

1. Review the plan and make any necessary adjustments
2. If modifications are needed, return to the planning agent and provide feedback
3. Use the "Update Task Context" action to incorporate changes
4. When the plan is finalized, trigger the Coder agent with the updated task context

Because the Coder agent is now working from a detailed and verified plan, it produces much higher quality results.

For more details about Task Context, visit [Structure AI Coding with Task Context](https://eclipsesource.com/blogs/2025/07/01/structure-ai-coding-with-task-context/).

The following video demonstrates the full Task Context workflow, including planning with the Architect agent and implementing with Theia Coder:

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/lxwe5l5dQqk?si=8ewufrRGOyqZWfM8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## AI Configuration

All AI-related settings live in a single **AI Configuration view**. It is organized as a master–detail view: a tree of categories on the left and a detail page for the selected entry on the right. The available categories are **General**, **Providers & Models**, **Model Aliases**, **Agents**, **Prompts & Skills**, **Variables**, **Tools**, **Token Usage** and **MCP Servers**. Theia extensions can also contribute their own categories, so adopters can surface custom AI settings in the same place.

There are several ways to open the AI Configuration view:

- press `Alt+A`
- choose **AI Configuration** from the **Manage** (gear) menu in the bottom-left corner, right below *Settings*
- click **Open AI Configuration** in the toolbar of the AI Chat view
- follow the **Open AI Configuration** link on the Welcome page
- run *Open AI Configuration* from the Command Palette

Since the AI configuration now sits with the rest of the application configuration rather than among the other views, it is intentionally no longer listed in the *View* menu.

AI preferences are no longer shown in the regular Settings UI; links and deep-links to `ai-features.*` settings route into this view instead, and the current category and item are reflected as breadcrumbs at the top.

The view behaves much like the Settings UI: individual settings are shown as rows with the appropriate control (toggle, select, number, list), and each row has a gear context menu to **Copy Setting ID** or **Reset Setting** back to its default. Structured settings that have no dedicated editor yet defer to `settings.json`.

The **Agents** category lets you review and adapt agent-specific settings. Agent badges indicate status such as **Alpha**, and the **Default** badge shows which agent is used when you start a chat without choosing one. Search for a badge label to find matching agents. Change the default with `ai-features.chat.defaultChatAgent`.

Select an agent to review its properties:

- **Enable Agent**: Disabled agents will no longer be available in the chat or UI elements. Disabled agents also won't make any requests to LLMs.
- **Edit Prompts**: Click "Edit" to open the prompt template editor, where you can customize the agent's prompts (see the section below). "Reset" will revert the prompt to its default.
- **Language Model**: Select which language model the agent sends its requests to. Some agents have multiple "purposes," allowing you to select a model for each purpose.
- **Variables and Functions**: Review the variables and functions used by an agent. Global variables are shared across agents and are listed in the **Variables** category. Agent-specific variables are declared and used exclusively by one agent.
- **Generic Capabilities**: Review and edit the [generic capabilities](#generic-capabilities-panel) that are enabled for the agent by default. The edit button in the section header opens the same capability tree as the chat input. Each change is saved immediately and applies to new requests in the chat. Capabilities that the agent's prompt already references are shown as locked.

<img src="../../ai-agent-generic-capabilities-edit.png" alt="Editing the generic capabilities of an agent in the AI Configuration view of the Theia IDE" style="max-width: 525px">

Many agents are bound to a **model alias** instead of a concrete model ID, which lets you point several agents at the same backing model from one place. The IDE ships with the following aliases:

- `default/universal`: conversational chat, default for the Universal agent and most general-purpose interactions.
- `default/code`: coding-focused tasks, default for the Coder agent.
- `default/code-completion`: inline code completion (kept separate so you can pin a smaller, latency-optimized model here).
- `default/summarize`: chat summarization, used for example when compacting a session.
- `default/fast`: cheaper or faster models for sub-tasks that do not require deep reasoning, such as exploration, basic tool calling, command lookup, `AGENTS.md` maintenance and chat-session naming.

Each built-in alias has a default model for each supported provider. Unless you choose a model yourself, Theia uses the first available default for that alias. The defaults can change as providers release new models.

You can configure which concrete model each alias resolves to in the **Model Aliases** category. Any agent that names the alias in its language-model requirements will automatically pick up your selection.

<img src="../../ai-configuration-view.png" alt="AI Configuration View in the Theia IDE" style="max-width: 800px">

### View and Modify Prompts

In the Theia IDE, you can open and edit prompts for all agents from the AI Configuration View. Prompts are shown in a text editor (see the screenshot below). Changes saved in the prompt editor will take effect with the next request made to the corresponding agent. You can reset a prompt to its default using the "Reset" button in the AI configuration view or the "Revert" toolbar item in the prompt editor (top-right corner).

<img src="../../prompt-editor.png" alt="Prompt Editor in the Theia IDE" style="max-width: 800px">

Note that some agents come with several prompt variants, you can choose the active variant in the drop down box. To create user-defined variants, browse to the prompt templates directory and create/copy a new file starting with the same id as the default prompt of an agent.

Variables and functions can be used in prompts. Variables are replaced with context-specific information at the time of the request (e.g., the currently selected text), while functions can trigger actions or retrieve additional information. You can find an overview of all global variables in the **Variables** category of the AI Configuration view and agent-specific variables in the agent's configuration.

Variables are used with the following syntax:

```
{{variableName}}
```

Tool functions are used with the following syntax:

```
~{functionName}
```

#### Deferred Tool Loading

When an agent has access to many tools, sending all of their definitions in the system prompt can consume a lot of tokens. To keep the prompt small, a tool can be marked for *deferred loading*: its definition is not sent upfront, and the model loads it on demand through the provider's built-in tool-search tool.

Mark a tool as deferred by prefixing its id with `?`:

- In the chat input: `~?toolId`
- In a prompt template: `~{?toolId}`

For MCP servers, setting `"deferLoading": true` on the server entry in `ai-features.mcp.mcpServers` defers all of that server's tools at once. Deferred loading takes effect with providers that offer a server-side tool-search tool (such as Anthropic and the OpenAI Responses API); other providers simply load the tools normally.

## Prompt Template and Fragment Locations

By default, custom prompts, prompt variants, and [prompt fragments](#prompt-fragments) are created and read from user-wide local directories that can be configured in the settings ("AI-Features"=>"Prompt Templates"). This setting is valid for all projects. In addition, users can configure workspace-specific directories and files (available as prompts and prompt fragments) to introduce project-specific adaptations and additions.

### Allow project specific prompt locations

Users can specify workspace-relative directories (settings "AI-Features"=>"Prompt Templates"), individual files, and relevant file extensions for prompt templates and fragments. Workspace-specific prompts have priority, so you can override the prompts of the available agents in a workspace-specific way. Furthermore, these workspace-specific templates are accessible via the prompt fragment variable (e.g., `#prompt:filename`) in both the chat interface and agent prompt editors.

This feature supports two main use cases:

1. **Augmenting prompts with project-specific information**: Developers can create dedicated prompt fragments to include domain knowledge, architectural decisions, or coding guidelines for specific tasks. When referenced via `#prompt:<fragment-id>`, this information can guide AI behavior and improve prompt relevance. For general project context that should be available to all agents, use an [`AGENTS.md` file](#agentsmd-chat-agent) instead.

2. **Creating reusable project-specific prompts**: Teams can maintain a collection of shortcut prompts for common actions like "generate a test according to specifics," enabling consistent and efficient communication with AI agents within a project. See an example for this use case in the previous section. As mentioned, you can also override the prompts of the default agents with project-specific versions.

## Prompt Fragments

Prompt fragments enable users to define reusable parts of prompts for recurring instructions given to an AI. These fragments can be referenced both in the chat interface (for one-time usage) and within the prompt templates of agents (to customize agents with reusable fragments). For example, users can define a prompt fragment that specifies a task, provides workspace context or coding guidelines, and then reuse it across multiple AI requests without having to repeat the full text.

Prompt fragment files (`.prompttemplate`) can optionally carry a human-readable `name` and `description` via YAML frontmatter at the top of the file:

```yaml
---
name: My Fragment
description: A short description shown as a tooltip
---
Your template content here...
```

When present in a prompt fragment used as a capability, the `name` is shown as the label in capability chips and in the agent configuration table instead of the raw fragment ID. The `description` appears as a tooltip on hover. The frontmatter is stripped before the content is sent to the LLM.

To support this functionality, Theia includes a special variable `#prompt:promptFragmentID` that takes the ID of a prompt fragment as an argument. In the following video, we demonstrate the usage of a prompt fragment to create a reusable workflow (documenting a file). We add a new directory to our workspace with a prompt template in it. We then make sure that the directory is configured as a location for prompt templates (also see [Prompt Template and Fragment Locations](#prompt-template-and-fragment-locations)). Now we can use the prompt fragment in the chat. We could also add it to the prompt template of an agent instead. Please note that for more complex workflows, Theia AI also makes it very easy to create custom agents from scratch (see [Custom Agents](#custom-agents)).

<video controls src="../../prompttemplates.webm" alt="Creating and using reusable prompt fragments for common workflows" style="max-width: 100%"></video>

Prompt fragments can recursively reference other fragments, variables, and tool functions, which is particularly useful for reusable additions to standard prompts, such as adding access to MCP servers.

## Slash Commands

Slash commands provide an intuitive way to execute pre-defined prompt templates directly in the AI chat interface. Instead of using the technical `#prompt:fragmentid` syntax, you can simply type `/commandname arguments` to invoke a command with a familiar, user-friendly interface.

<div style="text-align:center; margin-top: 1rem; margin-bottom: 1rem;">
<video src="../../slash-commands.webm" width="100%" autoplay loop controls class="rounded-2"></video>
<p style="font-style: italic; margin-top: 0.5rem;">Creating and using a simple slash command example.</p>
</div>

When you type a slash command, it inserts the corresponding pre-defined prompt fragment into your chat. Commands support argument substitution, allowing you to customize the prompt with specific values. The system includes autocomplete support directly in the chat input, making it easy to discover and use available commands.

### Using Slash Commands

To use a slash command:

1. Type `/` in the chat input to trigger autocomplete and see all available commands
2. Select a command from the list or continue typing its name
3. Add any required arguments after the command name (e.g., `/explain TypeScript generics`)
4. Press Enter to execute the command

Commands can be scoped to specific agents, ensuring that only relevant commands appear based on your current context. If you have an agent pinned or mention a specific agent (e.g., `@Universal`), only commands available for that agent will be shown in the autocomplete.

### Creating Custom Slash Commands

You can create your own custom slash commands by adding prompt templates with command metadata. Create a new file in your prompt templates directory (see [Prompt Template and Fragment Locations](#prompt-template-and-fragment-locations)) with the following structure:

```yaml
---
isCommand: true
commandName: mycommand
commandDescription: Description of what this command does
commandArgumentHint: [optional hint about expected arguments]
commandAgents:
  - Universal
  - Coder
---
Your prompt template content here.
You can use $ARGUMENTS for all arguments, or $1, $2, etc. for individual arguments.
```

**Metadata fields:**

- **`isCommand`**: Set to `true` to register this prompt template as a slash command
- **`commandName`**: The name users type after the slash (e.g., `mycommand` for `/mycommand`)
- **`commandDescription`**: A brief description shown in the autocomplete list
- **`commandArgumentHint`** (optional): Hint text shown to users about expected arguments
- **`commandAgents`** (optional): List of agent IDs that can use this command. If omitted, the command is available to all agents

**Argument placeholders:**

In your prompt template, you can use the following placeholders to access command arguments:

- **`$ARGUMENTS`**: Replaced with all arguments as a single string
- **`$1`, `$2`, `$3`, etc.**: Replaced with individual arguments by position
- Arguments containing spaces can be quoted: `/hello "John Doe"` treats "John Doe" as a single argument

**Example command:**

```yaml
---
isCommand: true
commandName: explain
commandDescription: Explain a programming concept
commandArgumentHint: concept to explain
commandAgents:
  - Universal
---
Please provide a clear and concise explanation of $ARGUMENTS.
Include examples where appropriate.
```

This creates a `/explain` command that can be used like `/explain TypeScript generics` or `/explain async/await`.

### Technical Note

Slash commands are syntactic sugar for prompt variable references. When you use a slash command, it is internally converted to the `#prompt:commandName|args` format, maintaining compatibility with the broader Theia AI architecture.

### Demonstration

The following video demonstrates the use and creation of slash commands.

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/wEZ3p4R-SfU?si=FBpYYDKMc-S2yVBJ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Custom Agents

Custom agents enable users to define new chat agents with custom prompts on the fly, allowing the creation of custom workflows and extending the Theia IDE with new capabilities. These agents are immediately available in the default chat. For simpler workflows, you might also consider using [Prompt Fragments](#prompt-fragments) instead.

Custom agents can either be global (stored in your global prompt directory) or workspace-specific. In a workspace, custom agents are discovered from the `.agents/` and `.prompts/` folders of each workspace root, independent of the `ai-features.promptTemplates.WorkspaceTemplateDirectories` preference. Workspace-specific custom agents take precedence when the same id is used.

To define a new custom agent, navigate to the AI Configuration View and click on "Add Custom Agent".

<img src="../../add-custom-agents.png" alt="Add a custom Agents in the Theia IDE" style="max-width: 400px">

New agents are created under `.agents/agents/<id>/agent.md` by default. If more than one suitable location exists (for example `.agents` and `.prompts`, or additional directories configured in settings, see [Prompt Template and Fragment Locations](#prompt-template-and-fragment-locations)), you can choose where to add the custom agent.

Next, an `agent.md` file is created for the new agent and opened in the editor. Each custom agent lives in its own folder named after the agent id, with the metadata defined in YAML frontmatter at the top of `agent.md`, followed by the prompt body:

```markdown
---
name: Obfuscator
description: This is an example agent. Please adapt the properties to fit your needs.
defaultLLM: default/universal
---
Obfuscate the following code so that no human can understand it anymore. Preserve the functionality.
```

- The **folder name** is the agent id (the single source of truth for the id).
- **name**: The display name of the agent.
- **description**: A brief explanation of what the agent does.
- **defaultLLM**: The language model used by default.
- The text after the frontmatter is the agent's default prompt. Additional prompt variants can be placed as `.prompttemplate` files in the same folder.

Editing or resetting a custom agent's prompt from the AI Configuration view targets the files inside this agent folder.

> **Migration:** Earlier versions stored custom agents in a shared `customAgents.yml` file. When such a file is found, the IDE offers to migrate it into the per-agent folder layout through a notification; no files are changed until you confirm with **Migrate**. After migrating, the original file is kept as `customAgents.yml.bak`. You can dismiss the prompt with **Don't Show Again**, or run the migration yourself at any time with the command **AI: Re-run custom-agent migration**.

Custom agents can be configured in the AI Configuration View just like other chat agents. You can enable/disable them, modify their prompt templates, and integrate variables and functions within these templates to enhance functionality.

The following demonstrations shows an example on how to create a custom agent:

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/F0ZK0kz9_yc?si=Bn2Rzlf1REYGY50a" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Agent-to-Agent Delegation

Agent-to-agent delegation is a powerful feature in Theia AI that enables one AI agent to delegate specific tasks to another specialized agent. This creates multi-agent workflows where each AI agent can focus on its dedicated responsibility, leading to better automation and specialization.

### How Agent-to-Agent Delegation Works

The delegation system allows agents to:

- **Delegate specialized tasks**: One agent can hand off specific work to another agent that's better suited for the task
- **Chain workflows**: Create complex, multi-step processes by connecting different agents
- **Maintain context**: The delegating agent can pass along necessary context and continue its work after delegation
- **Pass along a [Task Context](#task-context)**: When delegating, the delegating agent can hand over a specific task context so the receiving agent works against the same plan. This is what powers the "Execute with Coder" handoff from the Architect's Plan Mode — the Coder receives the implementation plan as part of its session.
- **Automate repetitive tasks**: Set up workflows where routine tasks are automatically handled by specialized agents

By default every delegation starts a fresh session, so the receiving agent has to be given all the context it needs in the request. A delegating agent can instead continue an earlier delegation: each result reports the id of the session it was produced in, and passing that id back with a follow-up request sends it into the same session. The receiving agent then still has its previous conversation and does not have to re-read files or re-derive context it already had, which is what makes review-and-fix loops between two agents efficient. Only sessions the delegating agent started itself can be resumed, and the request has to address the same agent. Since a resumed session keeps growing with every round, unrelated tasks should still start a new one.

To find a suitable delegation target, agents can use the `listAgents` tool function (add `~{listAgents}` to an agent's prompt). It lists the chat agents available for delegation with their descriptions and, like `listSkills`, accepts an optional keyword query to narrow down the result. This way, an agent can pick the right agent for a task without all agents being listed in its prompt.

### Monitoring and Canceling Delegations

Each delegation is shown as a collapsible entry in the response of the delegating agent. While a delegated request is still running, its entry header shows a **Cancel delegation** button. Clicking it stops only this delegation, while the delegating agent and any other delegations it started keep running. The delegating agent is informed that the delegation was canceled and can react accordingly, for example by trying a different approach or by asking you how to proceed. Canceled delegated sessions remain available, so they can still be used for follow-up requests.

<img src="../../add-cancel-delegation.png" alt="Running delegation in the AI Chat view of the Theia IDE with the Cancel delegation button" style="max-width: 525px">

### Using the Delegation Function

The following demonstrations shows an example on how to use the delegate function with a custom agent:

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/FSxw3VGw8T4?si=Nu1iFAXGOFxycPsp" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Repeated Tool Errors

When a tool repeatedly returns the same error for the same request, the tool loop guard first asks the agent to re-read stale files, then asks whether to continue, and finally stops the repeated calls. Configure it with `ai-features.chat.toolLoopGuard.enabled`, `.refreshThreshold`, `.promptThreshold`, and `.failThreshold`. The thresholds default to 3, 4, and 5 errors respectively; use `0` for the prompt threshold to skip the prompt. The agent must actually re-read a stale file before it can write to it.

## Agent Skills (Alpha)

Agent Skills provide a way to extend AI agents with reusable instructions and domain knowledge. Skills are defined in `SKILL.md` files that contain specialized guidance, workflows, or domain-specific knowledge that agents can leverage when responding to requests.

### What are Skills?

A skill is a directory containing a `SKILL.md` file with YAML frontmatter (defining name and description) and markdown content that provides instructions or knowledge for agents. For example, you might create a "code-review" skill that defines how code reviews should be performed in your project, or a "testing" skill that specifies your testing conventions and requirements.

Skills allow you to:

- Capture specific conventions and guidelines in a reusable format
- Provide domain-specific knowledge to AI agents
- Create consistent workflows that agents can follow
- Share specialized instructions across your team

The IDE discovers skills added to the default workspace and home skill directories while it is running, even if those directories did not exist at startup.

Keep supporting files inside the skill directory and reference them from `SKILL.md` with relative paths such as `references/style-guide.md`. The agent can load them even when the skill is stored outside the workspace. Absolute paths and paths that leave the skill directory are not supported.

### Using Skills

There are two ways to use skills in your AI chat requests:

**1. Slash Commands**

The easiest way to use a skill is via a slash command. Simply type `/skillName` in the chat input. For example, if you have a skill named `code-review`, type:

```
/code-review Please review the changes in my current file
```

The skill's instructions will be injected into the request, guiding the agent's response.

<div style="text-align:center; margin-top: 1rem; margin-bottom: 1rem;">
<video src="../../skill-example.webm" width="100%" autoplay loop controls class="rounded-2"></video>
<p style="font-style: italic; margin-top: 0.5rem;">Using a skill via slash command to perform a customized code review.</p>
</div>

**2. On-Demand Loading by Agents**

Agents can also load skills dynamically. When the `{{skills}}` variable is included in an agent's prompt, the agent receives a list of all available skills with their names and descriptions. The agent can then use the `getSkillFileContent` function to load the full content of any skill it determines would be helpful for the current request.

This approach is useful for agents that need to select the most appropriate skill based on the user's request, rather than requiring the user to specify a skill explicitly.

If you have many skills, listing all of them in every prompt can become costly. As an alternative to the `{{skills}}` variable, you can give an agent the `listSkills` tool function by adding `~{listSkills}` to its prompt. With it, the agent looks up skills on its own when it needs them. The tool returns the available skills as `- <name>: <description>` lines and accepts an optional query of space-separated keywords, in which case only skills whose name or description contains any of the keywords are returned, with the best matches first. The agent can then load a matching skill with `getSkillFileContent`.

### Creating Skills

To create a skill manually:

1. Create a directory for your skill in one of the skill directories (see [Skill Directories](#skill-directories))
2. The directory name must be lowercase kebab-case (e.g., `code-review`, `test-generation`)
3. Create a `SKILL.md` file inside the directory with the following structure:

```markdown
---
name: code-review
description: Provides guidelines for performing thorough code reviews focusing on quality, maintainability, and best practices.
---

# Code Review Skill

## Overview
This skill provides instructions for performing comprehensive code reviews.

## Review Checklist
1. **Code Quality**: Check for clean, readable, and maintainable code
2. **Error Handling**: Ensure proper error handling and edge cases
3. **Performance**: Look for potential performance issues
4. **Security**: Check for security vulnerabilities
5. **Testing**: Verify adequate test coverage

## Guidelines
- Be constructive and respectful in feedback
- Explain the reasoning behind suggestions
- Prioritize issues by severity
- Suggest improvements, not just point out problems
```

The YAML frontmatter (between the `---` markers) must include:

- **name**: Must be lowercase kebab-case and match the directory name exactly
- **description**: A brief description of the skill (max 1024 characters)

The markdown content after the frontmatter contains the actual instructions that will be provided to the agent.

### Skill Directories

Skills are discovered from multiple locations in the following priority order (first directory wins on duplicates):

1. **Workspace**: `.prompts/skills/` and `.agents/skills/` in your workspace root (project-specific skills)
2. **User-configured**: Directories listed in the `ai-features.skills.skillDirectories` preference
3. **Global**: `~/.theia/skills/` and `~/.agents/skills/` (user-wide defaults)

The `.agents/skills/` and `~/.agents/skills/` locations align with the `.agents` convention also used for [custom agents](#custom-agents). The CreateSkill agent defaults to creating new skills under `.agents/skills/`.

To add additional skill directories, configure the `ai-features.skills.skillDirectories` setting in your preferences. You can use `~` to reference your home directory:

```json
{
  "ai-features.skills.skillDirectories": [
    "~/my-skills",
    "/shared/team-skills"
  ]
}
```

You can view all discovered skills in the **Prompts & Skills** category of the [AI Configuration view](#ai-configuration). This category also shows all registered [slash commands](#slash-commands) and the agents they are scoped to — see the [Skills and Slash Commands view](#skills-and-slash-commands-view) section for details.

### CreateSkill Agent

The CreateSkill agent helps you create new project-specific skills through the AI chat interface. Instead of manually creating the directory structure and `SKILL.md` file, you can describe the skill you want and the agent will generate it for you.

To use the CreateSkill agent:

1. Mention the agent in the chat: `@CreateSkill`
2. Describe the skill you want to create
3. The agent will generate a properly structured `SKILL.md` file with appropriate frontmatter and content

For example:

```
@CreateSkill Create a skill for documenting TypeScript functions that includes JSDoc conventions and example formats
```

<div style="text-align:center; margin-top: 1rem; margin-bottom: 1rem;">
<video src="../../create-skill.webm" width="100%" autoplay loop controls class="rounded-2"></video>
<p style="font-style: italic; margin-top: 0.5rem;">Using the CreateSkill agent to create a new skill from a chat conversation.</p>
</div>

The CreateSkill agent supports two modes:

- **Default Mode**: Proposes the skill file as a changeset for you to review before applying
- **Agent Mode**: Writes the skill file directly to disk

**Note**: To use the CreateSkill agent, you need to add `.prompts/skills` to the list of skill directories in your configuration. This allows the agent to save newly created skills to your project's local skills directory.

## Skills and Slash Commands View

The **Prompts & Skills** category in the [AI Configuration view](#ai-configuration) provides an overview of two related concepts in a single place.

The upper **Skills** section lists all discovered skills with their name, description, and file location. Clicking **Open** opens the corresponding `SKILL.md` file directly in the editor so you can inspect or modify its content.

The lower **Slash Commands** section lists all registered slash commands available in the chat. Each row shows the command name (prefixed with `/`), its description, and the agents it is scoped to. Commands scoped to specific agents display the agent names as small chips; commands available to all agents are labelled *All agents*. This makes it easy to see at a glance which commands exist and where they can be used, without having to search through prompt template files.

## MCP Integration

The Theia IDE integrates the Model Context Protocol (MCP), enabling users to configure and utilize external services in their AI workflows.
*Please note: While this integration does not yet include MCP servers in any standard prompts, it already allows end users to explore the MCP ecosystem and discover interesting new use cases. In the future, we plan to provide ready-to-use prompts using MCP servers and support auto-starting configured servers.*

See also this comprehensive example on how to MCP in Theia:
👉 [Let AI commit (to) your work - With Theia AI, Git and MCP](https://eclipsesource.com/blogs/2025/03/05/theia-ai-git-and-mcp/)
And our introduction to MCP in Theia AI:
👉 [Introducing Anthropics's Model Context Protocol (MCP) for AI-Powered Tools in Theia AI and the Theia IDE](https://eclipsesource.com/blogs/2024/12/19/theia-ide-and-theia-ai-support-mcp/)

To learn more about MCP, see the [official announcement from Anthropic](https://www.anthropic.com/news/model-context-protocol).  
For a list of available MCP servers, visit the [MCP Servers Repository](https://github.com/modelcontextprotocol/servers).

### Configuring MCP Servers

To configure MCP servers, open the preferences and add entries to the `MCP Servers Configuration` section. Each server requires a unique identifier (e.g., `"brave-search"` or `"filesystem"`) and can be configured in one of two ways:

1. **Local MCP Server**: Specify a command to execute locally, with optional arguments and environment variables.
2. **Remote MCP Server**: Provide a server URL, with optional authentication token and header.

Both configurations support the `autostart` option (true by default), which automatically starts the respective MCP server whenever you restart your IDE. In your current session, however, you'll still need to **manually start it** using the `"MCP: Start MCP Server"` command (see below).

**Example Configuration:**

```json
{
  "brave-search": {
    "command": "npx",
    "args": [
      "-y",
      "@modelcontextprotocol/server-brave-search"
    ],
    "env": {
      "BRAVE_API_KEY": "YOUR_API_KEY"
    },
    "autostart": false
  },
  "filesystem": {
    "command": "npx",
    "args": [
      "-y",
      "@modelcontextprotocol/server-filesystem",
      "/Users/YOUR_USERNAME/Desktop"
    ],
    "env": {
      "CUSTOM_ENV_VAR": "custom-value"
    }
  },
  "git": {
    "command": "uv",
    "args": [
      "--directory",
      "/path/to/repo",
      "run",
      "mcp-server-git"
    ]
  },
  "git2": {
    "command": "uvx",
    "args": [
      "mcp-server-git",
      "--repository",
      "/path/to/otherrepo"
    ]
  },
  "jira": {
    "serverUrl": "YOUR_JIRA_MCP_SERVER_URL",
    "serverAuthToken": "YOUR_JIRA_MCP_SERVER_TOKEN"
  },
  "cloudflare": {
    "serverUrl": "https://demo-day.mcp.cloudflare.com/sse"
  }
}
```

**Note**: `uvx` comes preinstalled with `uv` and does not need to be installed manually. Running `pip install uvx` installs a deprecated tool unrelated to `uv`.

### Local Server Configuration Options

- **`command`**: The executable used to start the server (e.g., `npx`).
- **`args`**: An array of arguments passed to the command.
- **`env`**: An optional set of environment variables for the server.
- **`autostart`**: Whether to automatically start the server when the IDE starts (default: true).

**Note for Windows users:** On Windows, you need to start a command interpreter (e.g. cmd.exe) as the server command in order for path lookups to work as expected. The effective command line is then passed as an argument. For example:

```json
"filesystem": {
    "command": "cmd",
    "args": ["/C", "npx -y @modelcontextprotocol/server-filesystem /Users/YOUR_USERNAME/Desktop"],
    "env": {
      "CUSTOM_ENV_VAR": "custom-value"
    }
  }
```

### Remote Server Configuration Options

- **`serverUrl`**: The URL of the remote MCP server to connect to.
- **`serverAuthToken`**: Authentication token for the server (if required).
- **`serverAuthTokenHeader`**: The header name to use for authentication (if not provided, "Authorization" with "Bearer" will be used).
- **`oauth`**: Configuration for remote servers that require OAuth 2.1 authorization (see [OAuth for Remote MCP Servers](#oauth-for-remote-mcp-servers)).
- **`autostart`**: Whether to automatically start the connection to the remote server when the IDE starts (default: true).

### OAuth for Remote MCP Servers

Remote MCP servers that require OAuth 2.1 can be authorized directly from the IDE. Theia acts as a public client using PKCE and, when no static client ID is configured, registers dynamically with the authorization server. Enable it by adding an `oauth` block to the server entry in `ai-features.mcp.mcpServers`:

```json
"asana": {
  "serverUrl": "https://mcp.asana.com/sse",
  "oauth": {
    "enabled": true
  }
}
```

The `oauth` block supports `enabled` and, for servers that need them, the optional fields `clientId`, `scopes`, `authorizationServer` and `resource`. When you start such a server, the IDE opens your system browser to complete the sign-in, and the obtained tokens are stored in a credential store. The [MCP Configuration View](#mcp-configuration-view) shows each server's authentication status and provides **Sign in** and **Sign out** actions.

### Starting and Stopping MCP Servers

Theia provides commands to manage MCP servers:

- **Start MCP Server**: Use the command `"MCP: Start MCP Server"` to start a server. The system displays a list of available servers to select from.
- **Stop MCP Server**: Use the command `"MCP: Stop MCP Server"` to stop a running server.

When a server starts, a notification is displayed confirming the operation, and the functions made available.
You can also set a MCP server to 'autostart' in the settings (true by default), this will take effect on the next restart of your IDE.
Please note that in a browser deployment MCP servers are scoped per connection, i.e. if you manually start them, you need to start them once per browser tab.

When you remove a server from `ai-features.mcp.mcpServers`, the IDE now stops it cleanly and unregisters its tools and prompt fragments from the active session, so agent capabilities that referenced that server no longer show stale entries. The selections under `ai-features.agentSettings` are kept untouched on purpose: if you add the server back, agents that referenced its tools pick them up again automatically.

### Using MCP Server Functions

Once a server is running, its functions can be invoked in prompts using the following syntax:

```text
~{mcp_<server-name>_<function-name>}
```

- `mcp`: Prefix for all MCP commands.
- `<server-name>`: The unique identifier of the server (e.g., `brave-search`).
- `<function-name>`: The specific function exposed by the server (e.g., `brave_web_search`).

**Example:**

To use the `brave_web_search` function of the `brave-search` server, you can write:

```text
~{mcp_brave-search_brave_web_search}
```

This allows you to seamlessly integrate external services into your AI workflows within the Theia IDE.

### MCP Apps

Besides text and images, an MCP tool can return a small self-contained HTML document as its result — an *MCP app*. Theia renders such results directly in the chat, so a server can answer with an interactive chart, a table or a compact dashboard instead of a wall of text. If the server provides a title for the app, it is shown above the rendered content.

MCP apps are displayed in a sandboxed iframe with a restrictive content security policy. Scripts and inline styles are allowed so the app can be interactive, images may only come from data or blob URLs, and network access is blocked entirely: an app cannot call back to a server, load remote resources or exfiltrate anything from your session. The frame grows with its content up to a maximum height, after which it scrolls.

The language model itself does not receive the HTML. It only sees a short placeholder noting that an interactive app was displayed to you, along with its title. This keeps large app payloads from consuming the model's context window, but it also means the model cannot reason about what the app shows — if you want to discuss its content, describe or paste the relevant parts into the chat.

<img src="../../mcp-apps.png" alt="An MCP app rendered inline in an AI chat response in the Theia IDE" style="max-width: 525px">

### MCP Configuration View

In the AI Configuration view, the **MCP Servers** category provides an overview of all configured Model Context Protocol (MCP) server settings and their states: Running, Starting, Errored, and Not Running. You can start or stop any MCP server directly from the configuration interface.

The MCP Servers category also lets you manage your servers without editing the settings file manually. Use the **Add MCP Server** button at the top of the page to open a dialog where you can configure a new server. Each existing server has an **edit** (pencil) and a **delete** (trash) button next to its start/stop controls. Editing a server opens the same dialog pre-populated with the existing values; deleting prompts for confirmation before removing the entry from your preferences.

The dialog supports both server types:

- **Local (Command)**: Provide the executable command (e.g. `npx` or `uvx`), space-separated arguments, and optional environment variables in `KEY=value` format (one per line).
- **Remote (URL)**: Provide the server URL and, if required, an authentication token and a custom header name. Additional headers can be specified in `Header-Name=value` format (one per line).

Both types share an **Autostart** checkbox that controls whether the server starts automatically the next time the IDE launches.

Additionally, you can view all tools associated with each server. These tools can be easily copied for integration into chat-based interfaces or prompt templates. Options for copying tools include obtaining a consolidated prompt fragment representing all available tools, listing available tools to review or restrict used tools, or selecting individual tools for specific inclusion.

For more details, refer to the video demonstration below. In the video, the tools from two example servers, the MCP Git server and the MCP search server, are embedded into the chat. The video also illustrates how the search tool is incorporated into the universal agent's prompt, allowing it to perform searches upon request without explicit mention in the chat.

<video controls src="../../mcp-configuration.webm" alt="MCP Configuration View Demonstration" style="max-width: 100%"></video>

## AI Registry

The Theia IDE can surface curated AI artifacts from an **AI Registry**, a vendor-neutral registry for AI artifacts hosted at the Eclipse Foundation. These artifacts appear directly in the **Extensions** view, alongside Open VSX extensions, so you can discover and install approved MCP servers without editing your settings by hand.

**Note:** The AI Registry is an opt-in feature that adopters enable and point at a specific registry. It is available in the Theia IDE; custom Theia-based products may not include it or may configure it against a different registry.

Registry entries are identified by their type badges, and the Extensions view provides a new filter menu that lets you narrow results by type.

<span style="display: inline-flex; gap: 12px; flex-wrap: wrap;">
    <img src="../../extension-view-installed-types.png" alt="Extensions view showing AI Registry MCP Server and Skill entries with type badges alongside Open VSX extensions" style="max-width: 350px" />
    <img src="../../extension-view-search-filter.png" alt="Extensions view filter menu allowing results to be narrowed by type" style="max-width: 350px" />
</span>

### Installing MCP Servers from the Registry

1. Open the **Extensions** view.
2. Registry entries appear with an **MCP Servers** type badge, interleaved with regular extension results. Search by keyword (e.g. `github`) to narrow the list.
3. Click **Install** on an entry. An install dialog opens, pre-populated from the registry, where you can confirm the server id, toggle autostart, and enter an authentication token if the entry requires one.
4. After confirming, the server is written to your `ai-features.mcp.mcpServers` preference, ready to be started like any other MCP server (see [MCP Integration](#mcp-integration)).

The version shown on an MCP server card is the version of your installed entry or, if the registry approval pins one, the approved version. If neither is available, the card shows the latest version published in the MCP registry instead; its hover then reads `MCP registry: <version>` to make clear that this is not necessarily the version you have installed.

Installed registry servers keep a link back to their registry entry. The Extensions view reflects the current state of each entry through per-entry actions such as **Update** (the registry version changed), **Fix config** (your local configuration drifted from the approved one), **Link** / **Unlink** and **Uninstall**.

You can also add a local MCP server that is not part of the registry directly from the Extensions view toolbar via **Add local MCP config…**. Such manually added servers are managed in the [MCP Configuration View](#mcp-configuration-view) and are not shown as registry entries.

Registry entries can additionally be installed through `theia://install-mcp?id=<id>` deep links, which open the same install dialog. The URL scheme follows the product's configured scheme.

When a registry MCP entry advertises an OAuth configuration, the install dialog additionally prompts for the confidential-client **Client ID** and **Client Secret** and shows a read-only **Redirect URL** to register with the provider. **Install** stays disabled until both credentials are filled in; the remaining OAuth parameters (scopes, authorization server, resource) come from the registry entry and are not shown.

### Installing Skills from the Registry

The registry can also offer **Skills** (see [Agent Skills](#agent-skills-alpha)). Skill entries appear in the Extensions view with a mortar-board icon and a **Skills** type badge.

Installing a skill downloads its content into `~/.agents/skills/` on the machine running the backend and records a small sidecar file so the IDE can later detect updates and local changes. As with MCP servers, each skill entry shows context-aware actions: **Install**, **Update** (the registry content changed), **Fix Skill** (your local files drifted from the approved content), **Link** / **Unlink**, and **Uninstall**. Skills installed this way are immediately available like any other skill, for example via their slash command in the chat.

If skill downloads start hitting GitHub rate limits, set a GitHub token via the `ai-features.registry.githubToken` preference or the `GITHUB_TOKEN` environment variable to raise the limit. Skill entries can also be installed through `theia://install-skill?id=<id>` deep links.

### Installing Agent Plugins from the Registry

An **Agent Plugin** bundles several skills and MCP servers into a single artifact that an organization endorses as a unit. Instead of installing a handful of related skills and servers one by one, you install the plugin once and get everything it contains. The registry only points at the plugin's source; the content itself is fetched from that source.

Agent Plugins have their own section in the Extensions view and can be found by searching for `@agent-plugins`. Hovering a plugin card shows which skills it brings. Clicking **Install** opens a dialog that names the source, the endorsing organization and the contained skills, and warns you that a plugin's MCP servers can run arbitrary commands on your machine — so only install plugins from sources you trust.

When you confirm, the plugin is downloaded and verified against the content hash endorsed in the registry before it is installed into `~/.agents/plugins/`. If the content does not match, the installation is refused with a dialog rather than silently proceeding.

A plugin's skills become available under a qualified name, for example `bigquery-data-analytics:query-builder`, so they cannot collide with your own skills. Its MCP servers are added to your `ai-features.mcp.mcpServers` preference and keep a back-pointer to the plugin they came from. In the [AI Configuration view](#ai-configuration), skills and MCP servers that originate from a plugin show a *via ‹plugin›* link that reveals the plugin in the Extensions view.

Plugin cards offer the same context-aware actions as other registry entries — **Install**, **Update**, **Fix**, **Link** / **Unlink** and **Uninstall** — and participate in [automatic updates](#keeping-registry-entries-up-to-date) on the same terms. Editing files inside an installed plugin makes it *drifted*, which you can reset with **Fix**. Uninstalling removes the plugin, its data directory and its skills. Plugins can also be installed through `theia://install-plugin?id=<id>` deep links; the link carries only the plugin id, everything else is taken from your configured registry.

<img src="../../ai-registry-agent-plugins.png" alt="Agent Plugin entries in the Extensions view of the Theia IDE" style="max-width: 496px">

### Keeping Registry Entries Up to Date

Skills, MCP servers and agent plugins installed from the registry can be kept current automatically. The IDE checks the registry once per window load — there is no background polling — and then acts according to the `ai-features.registry.autoUpdate` preference, which offers three modes:

- **Off** — nothing happens automatically. You can still update any entry manually from its card in the Extensions view.
- **Ask** — you get a notification when updates are available, with actions to apply the update right away or to reveal the affected entries in the Extensions view. If several entries have updates, they are summarized in one notification with an **Update All** action.
- **On** — available updates are applied silently and reported in a single message.

The first time updates are found, the IDE asks once how you would like to handle them in the future, so you do not have to find the preference yourself. Your answer is stored and the question does not come back. The setting is user-scoped, so it applies to all your workspaces.

If you want a different policy for an individual entry, open the gear menu on its card in the Extensions view and choose an **Auto Update** mode there. The menu marks which mode is currently in effect and whether it is inherited from your default or set specifically for that entry; picking the default again removes the override rather than pinning the value. Overrides are stored in `ai-features.registry.autoUpdateOverrides` and are cleaned up when you uninstall the entry.

Local edits always take precedence: if you changed an installed skill or the configuration of an installed MCP server, the entry counts as *drifted* and is never updated automatically, even in **On** mode. Such entries offer **Fix** instead of **Update**, so your changes are never silently overwritten.

<img src="../../ai-registry-auto-update.png" alt="Auto Update submenu on a registry entry in the Extensions view" style="max-width: 525px">

## Tool Call Confirmation UI

The Theia IDE provides a flexible and user-configurable tool call confirmation system for agent interactions. This feature allows you to control, on a per-tool basis, whether a tool call should be:

- **Disabled**: The tool cannot be executed.
- **Confirm**: You are prompted for approval each time the tool is called.
- **Always Allow**: The tool is executed immediately without confirmation.

The global default for tools that do not have their own entry is **Confirm**. This is the safer default for agent workflows; you can flip it to *Always Allow* once you trust the agents and tools you work with.

### Configuration

1. Open the AI Configuration view and select the **Tools** category.
2. Set the global default on top. The selection is persisted in the dedicated preference `ai-features.chat.defaultToolConfirmation`.
3. For each tool, use the dropdown to set its mode (Disabled, Confirm, Always Allow). Per-tool entries are stored under `ai-features.chat.toolConfirmation` keyed by tool ID.
4. When a tool requires confirmation in the chat, you can choose to:
   - Allow once
   - Allow for the current session
   - Always allow (persists across sessions)
   - Deny once
   - Deny for the session
   - Always deny (disables the tool)

The confirmation dialog also shows the tool's description (when the tool provides one) and a collapsible **arguments** block. The summary line gives you a one-line preview of the arguments; expanding it reveals the formatted parameters, which is useful for tools like "create pull request" where the body and target really matter for the approve/deny decision.

### Keyboard Shortcuts and Bulk Approval

To reduce friction when working with the default *Confirm* mode:

- When a confirmation is pending, press `Ctrl+Enter` to approve or `Ctrl+Shift+Backspace` to deny the latest pending confirmation. The Allow button is focused automatically when a confirmation appears, and the shortcuts do nothing while no confirmation is waiting.
- The **Tools** tab offers an **Allow Default Tools** action that bulk-approves the built-in tools in a single step (setting them to *Always Allow*). It deliberately skips MCP tools, disabled tools, and tools that always require confirmation (such as shell execution), and it leaves the global default unchanged.

A one-time explanatory snippet is shown above the first confirmation in a chat, and the chat welcome page shows an info box about tool confirmation until you configure it (by changing the default or setting any per-tool mode).

> **Migration note:** The previous magic key `"*"` inside `ai-features.chat.toolConfirmation` is not honored. Migrate any global override to the new `ai-features.chat.defaultToolConfirmation` preference. Tools that explicitly require confirmation before being auto-approved (for example shell execution) still default to *Confirm* regardless of the global default, so you have to opt them in individually.

The following video demonstrates how to set a GitHub MCP server function to "confirm" mode, which then prompts the user for permission when an agent attempts to use it:

<video controls src="../../tool-functions-access-control.webm" alt="Tool Call Confirmation UI Demonstration" style="max-width: 100%"></video>

## Workspace Handling

This section covers how AI agents interact with your workspace, including multi-root workspaces and access to locations outside the workspace.

### Multi-Root Workspaces and AI Agents

The AI agents that ship with the IDE understand multi-root workspaces. The agents see all workspace roots, and paths in their tool calls and results use the convention `<rootName>/<relativePath>` (for example `client/src/index.ts`). In a single-root workspace, plain relative paths continue to work and you do not need to change anything.

A few user-visible consequences of the convention:

- File paths that the agent shows you, asks about, or writes back into changesets are prefixed with the workspace-root name. The Coder's change set entries and the Architect's task context files use the same convention, so plans created against a multi-root workspace stay unambiguous.
- When the same task or launch configuration name exists in more than one root, the agent asks you which root to use before executing it. You can also pass a `workspaceRoot` parameter yourself when invoking a task or launch via the agent.
- The shell-execution tool (`~shellExecute`) requires a `cwd` value. The agent resolves the working directory against the workspace roots, so providing the root name (e.g. `cwd: "server"`) or an absolute path always works.

### Allowing AI Tools to Read Files Outside the Workspace

By default, the read-only AI tools (`getFileContent`, `getWorkspaceFileList`, `getWorkspaceDirectoryStructure`, and `findFilesByPattern`) are restricted to your workspace roots. You can opt in to letting these tools read additional locations on your machine by listing them in the preference `ai-features.workspaceFunctions.allowedExternalPaths`. The list is empty by default, so without an explicit entry the tools stay workspace-only.

The preference accepts absolute paths or `file://` URIs. `~` is expanded to your home directory.

```json
{
    "ai-features.workspaceFunctions.allowedExternalPaths": [
        "~/reference-docs",
        "/shared/architecture-notes"
    ]
}
```

Once a directory is on the list, agents can pass an absolute path or `file://` URI to `getFileContent` and `getWorkspaceFileList`, or supply a `root` / `searchRoot` argument to `getWorkspaceDirectoryStructure` and `findFilesByPattern` to scope the call to that directory.

The scope check rejects path traversal (`/external/configs/../secrets`) and sibling-prefix matches (`/external/configs-other` is not covered by `/external/configs`). It does not canonicalize symbolic links, so only allow-list directories whose contents you trust.

Write tools (`writeFileContent`, `suggestFileContent`) and `getFileDiagnostics` remain strictly workspace-scoped regardless of this preference. The setting itself is also gated by [Workspace Trust](/docs/workspace_trust/): a workspace-scoped override is ignored while the workspace is untrusted, so an untrusted folder cannot widen the AI's reach beyond your user settings.

If you build your own agents on top of Theia AI, see the [Theia AI documentation](/docs/theia_ai/) for the developer-facing implications.

## Shell Execution Tool (Alpha)

The Shell Execution Tool (`shellExecute`) enables AI agents to run shell commands on the host system. This capability is particularly useful for autonomous agent workflows, such as running build commands, executing tests, or performing file system operations that go beyond simple file reading and writing.

**Note:** This feature is currently in alpha and must be explicitly enabled. It is not added to any agent by default.

### Enabling the Shell Execution Tool

To use the shell execution tool, you need to add it to an agent's available tools. You can do this in two ways:

1. **Per-request**: Include `~shellExecute` directly in your chat message to make it available for that specific request.
2. **Per-agent**: Modify the agent's prompt template to include `~{shellExecute}`, making it permanently available for that agent.

### How It Works

When the agent calls the shell execution tool, the confirmation dialog shows the command together with a short, agent-supplied **description** explaining what the command does. This makes approve/deny decisions easier and gives you a clearer audit trail of what the agent intended. Models occasionally omit the description; the dialog falls back to just the command in that case.

<img src="../../shellexecution-confirmation.png" alt="Shell execution confirmation dialog in the AI Chat in the Theia IDE" style="max-width: 525px">

The confirmation dialog presents smart split buttons for both Allow and Deny actions, each with pattern-based suggestions derived from the actual command.

The **Allow** split button offers a dropdown with options such as "Always allow `git *`" or "Always allow `git commit *`", ordered from broadest to most specific. Selecting a pattern adds it to the allowlist in your preferences, so future commands matching that pattern are approved automatically. Two additional options are available at the bottom of the dropdown: "Allow all shell commands for this chat…" (session-scoped) and "Always allow all shell commands…" (permanent). Both trigger a warning confirmation dialog before taking effect, since they grant broad permissions.

The **Deny** split button similarly offers pattern-based deny options, plus a **"Deny with reason…"** action. Choosing this reveals an inline text input directly in the confirmation dialog, where you can type a short explanation that is passed back to the agent as context.

A **"Configure shell command permissions"** link below the buttons opens the AI Tools configuration tab directly, keeping your full permission management one click away.

<div style="text-align:center; margin-top: 1rem; margin-bottom: 1rem;">
<video src="../../shell-permission-demo.webm" width="75%" autoplay loop controls class="rounded-2"></video>
<p style="font-style: italic; margin-top: 0.5rem;">The split buttons offer pattern-based suggestions like "Always allow git status *" alongside "Deny with reason" for direct agent feedback.</p>
</div>

Under the hood, the pattern analyzer parses compound shell commands and correctly handles quoted strings, pipe operators, and redirects, so suggestions are generated from the actual sub-commands rather than the raw command text.

### Features and Safeguards

The shell execution tool includes several safeguards to maintain user control:

- **Confirmation by default**: Even if your global tool confirmation setting is "Always Allow", the shell execution tool defaults to requiring confirmation. A warning dialog appears when you choose to auto-approve shell commands.
- **Configurable timeout**: Commands have a default timeout of 2 minutes, with a maximum of 10 minutes, preventing runaway processes.
- **Working directory support**: Commands can be executed in a specific directory, either absolute or relative to the workspace.
- **Output truncation**: Large outputs are automatically truncated to prevent context overflow, showing the first and last portions of the output with a note about omitted lines.
- **Cancellation support**: You can cancel running commands at any time, and commands are automatically terminated if you cancel the chat request.

### Command Allowlist and Denylist

Instead of auto-approving all shell commands globally, you can define an allowlist and a denylist of command patterns. Commands matching the allowlist are auto-approved, while all others still require confirmation. Commands matching the denylist are always denied without prompting.

To configure the lists:

1. Open the **AI Configuration** view and switch to the **Tools** tab.
2. In the shell command section, add patterns to the allowlist (e.g. `git log *`, `npm test`) or the denylist.

Patterns use `*` as a wildcard: `git log` matches only the exact command, `git log *` matches `git log` with any arguments (e.g. `git log --oneline`), and `* --version` matches any command ending with `--version`.

The denylist ships with default patterns for dangerous commands such as `sudo`, `eval`, `rm -rf /`, `ssh`, and shell re-invocation (`bash -c`, `python -c`, etc.). The denylist takes precedence over the allowlist.

The following additional safety rules apply:

- Commands containing dangerous patterns such as command substitution (`` `...` ``, `$(...)`) or process substitution (`<(...)`, `>(...)`) are **never** auto-approved, even if they match an allowlist entry.
- For concatenated commands (using `&&`, `||`, `;`, or `|`), **all** sub-commands must match the allowlist for the overall command to be auto-approved. Conversely, if **any** sub-command matches the denylist, the entire command is denied.
- Empty or whitespace-only patterns are rejected to prevent accidental match-all configurations.

### Use Cases

The shell execution tool is especially valuable in Agent Mode scenarios where the AI needs to:

- Run build commands and interpret compilation errors
- Execute test suites and analyze results
- Perform git operations
- Run linters or formatters
- Execute scripts as part of a development workflow

For more information about Agent Mode and autonomous workflows, see the [Theia Coder documentation](/docs/theia_coder/#agent-mode).

## SCANOSS

The Theia IDE (and Theia AI) integrates a code scanner powered by SCANOSS, enabling developers to analyze generated code for open-source compliance and licensing. This feature helps developers understand potential licensing implications when using generated code.

**Please note:** This feature sends a hash of suggested code snippets to the SCANOSS service hosted by the [Software Transparency Foundation](https://www.softwaretransparency.org/osskb) for analysis. While the service is free to use, very high usage may trigger rate limiting (unlikely for individual developers). Additionally, neither Theia nor SCANOSS can guarantee that no license implications exist, even if no issues are detected during the scan.

### Configure SCANOSS in the Theia IDE

1. Open the **Settings** panel in the Theia IDE.
2. Navigate to **SCANOSS Mode** under the **AI Features** section.
3. Select the desired mode:
   - **Off**: Disables SCANOSS completely.
   - **Manual**: Allows users to trigger scans manually via the SCANOSS button on generated code (via the [Theia Coder Agent](/docs/theia_coder/) or directly in the Chat view.
   - **Automatic**: Automatically scans generated code snippets in the Chat view.

### Manual Scanning

To manually scan a code snippet:

1. Generate a code in the AI Chat view or via the [Theia Coder Agent](/docs/theia_coder/).
2. Click the **SCANOSS** button in the toolbar of the code renderer embedded in the Chat view or above the changeset.
3. A result icon will appear:
   - A **warning icon** if a match is found.
   - A **green check mark** if no matches are found.
4. If a warning icon is displayed, click the **SCANOSS** button again to view detailed scan results in a popup window.

This screenshot shows a SCANOSS match for code generated in the chat view:

<img src="../../scanoss.png" alt="Scanning generated code snippets in the Theia AI chat view" style="max-width: 525px">

This screenshot shows a SCANOSS match for a code change made via the Theia Coder agent:

<img src="../../scanoss-coder.png" alt="Scanning generated code snippets in the Theia AI chat view" style="max-width: 525px">

### Automatic Scanning

In **Automatic** mode, SCANOSS scans code in the background whenever they are generated in the Chat view or via the [Theia Coder Agent](/docs/theia_coder/). Results are displayed immediately, indicating whether any matches are found.

### Understanding SCANOSS Results

After a scan is completed, SCANOSS provides a detailed summary, including:

- **Match Percentage**: The degree of similarity between the scanned snippet and the code in the database.
- **Matched File**: The file or project containing the matched code.
- **Licenses**: A list of licenses associated with the matched code, including links to detailed license terms.

## AI History

The AI History view allows you to review all communications between agents and underlying LLMs. Select the corresponding agent at the top to see all its requests in the section below.

<img src="../../history-view.png" alt="AI History View in the Theia IDE" style="max-width: 800px">

## Learn more

👉 [Introducing the AI-powered Theia IDE: AI-driven coding with full Control](https://eclipsesource.com/blogs/2025/03/13/introducing-the-ai-powered-theia-ide/)

👉 [Introducing Theia AI: The Open Framework for Building AI-native Custom Tools and IDEs](https://eclipsesource.com/blogs/2025/03/13/introducing-theia-ai/)

👉 [Download the AI-powered Theia IDE](/#theiaide)
