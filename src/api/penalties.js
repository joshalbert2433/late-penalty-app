import { supabase } from "../supabaseClient";

// Fetch all penalties
export async function fetchPenalties() {
  const { data, error } = await supabase
    .from("late_penalties")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) console.error(error);
  return data || [];
}

// Add a new penalty
export async function addPenalty(type, amount) {
  const { data, error } = await supabase
    .from("late_penalties")
    .insert([{ type, amount }]);
  if (error) console.error(error);
  return data;
}

// Delete a penalty
export async function deletePenalty(id) {
  const { error } = await supabase
    .from("late_penalties")
    .delete()
    .eq("id", id);
  if (error) console.error(error);
}

// Update penalty by ID
export async function updatePenalty(id, type, amount) {
  const { data, error } = await supabase
    .from("penalties")
    .update({ type, amount })
    .eq("id", id)
    .select()
    .single(); // returns the updated row

  if (error) {
    console.error("updatePenalty error:", error);
    return null;
  }

  return data;
}
