import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { MbtiType, SubmittedAnswer } from "@/types/mbti";

export const RESULTS_TABLE = "mbti_results";

export async function submitMbtiResult(
  mbtiType: MbtiType,
  answers: SubmittedAnswer[],
) {
  const supabase = createBrowserSupabaseClient();
  const { error } = await supabase
    .from(RESULTS_TABLE)
    .insert({ mbti_type: mbtiType, answers });

  if (error) {
    console.error("Failed to save MBTI result:", error.message);
  }
}

export async function getParticipantCount(): Promise<number> {
  const supabase = createServerSupabaseClient();
  const { count, error } = await supabase
    .from(RESULTS_TABLE)
    .select("*", { count: "exact", head: true });

  if (error) {
    console.error("Failed to fetch participant count:", error.message);
    return 0;
  }

  return count ?? 0;
}
