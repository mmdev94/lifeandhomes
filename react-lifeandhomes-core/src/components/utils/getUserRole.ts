const getUserRole = (role: string): string => {
  switch (role) {
    case "agent_subscriber":
      return "Agent";
    default:
      return "Unknown Role";
  }
};

export { getUserRole };
