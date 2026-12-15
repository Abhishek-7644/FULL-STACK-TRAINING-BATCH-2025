// Legacy JSON Server/localStorage migration has been retired.
// The current project uses only the hosted MockAPI `/users` and
// `/myaccountdata` resources. Shopping data must not be migrated back into
// browser storage or a separate `/orders` endpoint.
export async function migrateLegacyData() {
  throw new Error(
    "Legacy localStorage migration is disabled. Use the configured MockAPI resources instead.",
  );
}
