<template>
  <NuxtLayout>
    <slot />
  </NuxtLayout>
</template>

<script lang="ts" setup>
useZkSyncWithdrawalsStore().updateWithdrawalsIfPossible(); // init store to update withdrawals

const portalRuntimeConfig = usePortalRuntimeConfig();
if (portalRuntimeConfig.gitRepoUrl && portalRuntimeConfig.gitCommitHash) {
  logger.log(`=== App source: ${portalRuntimeConfig.gitRepoUrl}/commit/${portalRuntimeConfig.gitCommitHash} ===`);
}
</script>
