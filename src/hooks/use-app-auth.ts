"use client";

import { isDemoMode } from "@/lib/demo";
import { useClerk, useOrganization } from "@clerk/nextjs";

const demoUser = {
  id: "demo-user",
  emailAddresses: [{ emailAddress: "demo@example.com" }],
};

const demoOrganization = {
  id: "demo-org",
  name: "Demo Corp",
  imageUrl: "",
};

export const useAppAuth = () => {
  if (isDemoMode) {
    return { user: demoUser as any, organization: demoOrganization as any };
  }

  const { user } = useClerk();
  const { organization } = useOrganization();

  return { user, organization };
};
