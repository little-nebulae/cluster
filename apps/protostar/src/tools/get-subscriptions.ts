import { type } from "arktype";

export const SUBSCRIPTION_STATUS_ENUM = {
  ACTIVE: "active",
  INACTIVE: "inactive",
} as const;

export const GetSubscriptionsToolInputSchema = type({
  filter: type({
    status: type
      .enumerated(
        SUBSCRIPTION_STATUS_ENUM.ACTIVE,
        SUBSCRIPTION_STATUS_ENUM.INACTIVE,
        "all",
      )
      .default("all"),
    source: type({
      system: type("boolean").default(true),
      sandbox: type("boolean").default(true),
      discord: type("boolean").default(true),
    }).default(() => ({})),
  }).default(() => ({})),
});
