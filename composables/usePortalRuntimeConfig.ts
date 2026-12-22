export const usePortalRuntimeConfig = () => {
  const runtimeConfig = window && window["##runtimeConfig"];

  // Important: before adding new env variables, make sure to list them as public in `nuxt.config.ts`
  return {
    nodeType: runtimeConfig?.nodeType || (process.env.NODE_TYPE as undefined | "memory" | "dockerized" | "hyperchain"),
    walletConnectProjectId: runtimeConfig?.walletConnectProjectId || process.env.WALLET_CONNECT_PROJECT_ID,
    ankrToken: runtimeConfig?.ankrToken || process.env.ANKR_TOKEN,
    sentryDSN: runtimeConfig?.sentryDSN || process.env.SENTRY_DSN,
    sentryENV: runtimeConfig?.sentryENV || process.env.SENTRY_ENV,
    screeningApiUrl: runtimeConfig?.screeningApiUrl || process.env.SCREENING_API_URL,
    hyperchainsConfig: runtimeConfig?.hyperchainsConfig,
    gitCommitHash: runtimeConfig?.gitCommitHash || process.env.GIT_COMMIT_HASH,
    gitRepoUrl: runtimeConfig?.gitRepoUrl || process.env.GIT_REPO_URL,
  };
};
