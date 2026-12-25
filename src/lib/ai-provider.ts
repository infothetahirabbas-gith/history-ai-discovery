// AI provider boundary. No provider key is configured yet, so the assistant
// runs honest local search over site content (see components/tools.tsx).
// When AI_PROVIDER_API_KEY is set in the environment, implement the provider
// call here and return generated answers with citations to site pages.
// Never fabricate answers when no provider is connected.
export const aiConfigured = Boolean(process.env.AI_PROVIDER_API_KEY);
