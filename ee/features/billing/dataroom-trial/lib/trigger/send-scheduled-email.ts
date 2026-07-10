const noop = {
  trigger: async (_payload: unknown, _options?: unknown) => {
    console.log("[stub] dataroom trial email task skipped");
    return { id: "stub-run-id" };
  },
};

export const sendDataroomTrialInfoEmailTask = noop;
export const sendDataroomTrial24hReminderEmailTask = noop;
export const sendDataroomTrialExpiredEmailTask = noop;
