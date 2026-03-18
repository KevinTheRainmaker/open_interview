import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

const supabase = createClientComponentClient();

const getCompanyFocusPoints = async (organizationId: string, companyName: string) => {
  try {
    const { data, error } = await supabase
      .from("company_focus")
      .select("focus_points")
      .eq("organization_id", organizationId)
      .eq("company_name", companyName)
      .single();

    if (error) {
      return "";
    }

    return data?.focus_points || "";
  } catch (error) {
    console.error(error);
    return "";
  }
};

const upsertCompanyFocusPoints = async (
  organizationId: string,
  companyName: string,
  focusPoints: string,
) => {
  try {
    const { data, error } = await supabase
      .from("company_focus")
      .upsert(
        {
          organization_id: organizationId,
          company_name: companyName,
          focus_points: focusPoints,
        },
        { onConflict: "organization_id,company_name" },
      )
      .select();

    if (error) {
      console.error(error);
      return null;
    }

    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const CompanyFocusService = {
  getCompanyFocusPoints,
  upsertCompanyFocusPoints,
};
