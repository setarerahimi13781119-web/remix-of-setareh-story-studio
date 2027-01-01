import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/coffee-rituals")({
  beforeLoad: () => {
    throw redirect({
      to: "/work/$projectId",
      params: { projectId: "moodbean" },
      replace: true,
    });
  },
});
