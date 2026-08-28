import { createClient } from "@/lib/supabase/server";
import type { UserProfile } from "@/types";

export { UserProfile };

export const userQueries = {
  /**
   * Lấy thông tin hồ sơ bệnh nhân từ bảng profiles
   */
  async getProfile(userId: string): Promise<UserProfile | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      if (error) return null;
      return data as UserProfile;
    } catch {
      return null;
    }
  },

  /**
   * Cập nhật thông tin hồ sơ bệnh nhân
   */
  async updateProfile(userId: string, updates: Partial<UserProfile>) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("profiles")
        .upsert({ id: userId, ...updates, updated_at: new Date().toISOString() })
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (err) {
      console.warn("DB Warning: [users.updateProfile] -", err instanceof Error ? err.message : err);
      return { success: false, error: "Không thể cập nhật hồ sơ lúc này." };
    }
  },
};
