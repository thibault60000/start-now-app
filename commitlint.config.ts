import type { UserConfig } from "@commitlint/types";

// Define a UserConfig object for commitlint configuration
const Configuration: UserConfig = {
  // Extend the default commitlint configuration with conventional commits
  extends: ["@commitlint/config-conventional"],
};

// Export the Configuration object as the default export
export default Configuration;
