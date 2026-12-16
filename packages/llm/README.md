# @elfy/llm

The only package that talks to a language model. A thin wrapper over the Vercel AI SDK (`ai`) with OpenRouter as the gateway; guardrails, caching and logging get added here later.

The model comes from the `ELFY_MODEL` environment variable (an OpenRouter model id). When it is not set, the default is `deepseek/deepseek-v4.1-flash-1214`.
