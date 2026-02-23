import dayjs from "dayjs";
import { supabase } from "../supabaseClient";

/**
 * Fetch all users
 * @returns Array of users
 */
export async function fetchUsers() {
  const { data, error } = await supabase.from("users").select("*").order("id", { ascending: true });
  if (error) console.error("fetchUsers error:", error);
  return data || [];
}

/**
 * Add a new user
 * @param {string} name - User full name
 * @param {string} email - Optional email
 * @returns Created user record
 */
export async function addUser(name, email = null) {
  const { data, error } = await supabase
    .from("users")
    .insert([{ name, email }])
    .select()
    .single();
  if (error) console.error("addUser error:", error);
  return data;
}

/**
 * Assign a penalty to a user with incident date
 * @param {number} user_id
 * @param {number} penalty_id
 * @param {string} incident_date - ISO string or timestamp
 */
export async function assignPenalty(user_id, penalty_id, incident_date = null) {
  // Supabase accepts "YYYY-MM-DD" for timestamp columns
  const insertObj = {
    user_id,
    penalty_id,
    incident_date: incident_date || dayjs().format("YYYY-MM-DD"),
  };

  const { data, error } = await supabase
    .from("user_penalties")
    .insert([insertObj]);

  if (error) console.error("assignPenalty error:", error);
  return data;
}



/**
 * Fetch penalties assigned to users
 * Includes user name and penalty type/amount
 */
export async function fetchUserPenalties() {
  const { data, error } = await supabase
    .from("user_penalties")
    .select(`
      id,
      user:user_id (id, name),
      penalty:penalty_id (id, type, amount),
      incident_date,
      assigned_at,
      paid,
      paid_at
    `)
    .order("assigned_at", { ascending: false });

  if (error) console.error("fetchUserPenalties error:", error);
  return data || [];
}

/**
 * Update paid status for an assigned penalty
 * @param {number} id - user_penalties.id
 * @param {boolean} paid
 */
export async function updateUserPenaltyPaid(id, paid) {
  const updateObj = {
    paid,
    paid_at: paid ? dayjs().toISOString() : null,
  };

  const { data, error } = await supabase
    .from("user_penalties")
    .update(updateObj)
    .eq("id", id)
    .select()
    .single();

  if (error) console.error("updateUserPenaltyPaid error:", error);
  return data;
}


/**
 * Optional: Delete a user's assigned penalty
 * @param {number} id - user_penalties.id
 */
export async function deleteUserPenalty(id) {
  const { error } = await supabase
    .from("user_penalties")
    .delete()
    .eq("id", id);
  if (error) console.error("deleteUserPenalty error:", error);
}

