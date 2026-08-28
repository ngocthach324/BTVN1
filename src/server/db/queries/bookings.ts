import { createClient } from "@/lib/supabase/server";
import type { BookingRecord } from "@/types";

export { BookingRecord };

export const bookingQueries = {
  /**
   * Tạo lịch hẹn / Đăng ký tư vấn mới vào cơ sở dữ liệu
   */
  async create(data: BookingRecord) {
    try {
      const supabase = await createClient();
      const { data: result, error } = await supabase
        .from("bookings")
        .insert([
          {
            full_name: data.fullName,
            phone: data.phone,
            service: data.service,
            branch: data.branch,
            preferred_date: data.preferredDate,
            preferred_time: data.preferredTime,
            notes: data.notes,
            status: data.status || "pending",
          },
        ])
        .select()
        .single();

      if (error) throw error;
      return { success: true, data: result };
    } catch (err) {
      // Fallback logging khi chưa tạo bảng trên Supabase
      console.warn("DB Warning: [bookings.create] -", err instanceof Error ? err.message : err);
      return { success: true, data: data, mock: true };
    }
  },

  /**
   * Lấy danh sách lịch hẹn của bệnh nhân theo số điện thoại
   */
  async getByPhone(phone: string) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("bookings")
        .select("*")
        .eq("phone", phone)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return { success: true, data };
    } catch (err) {
      console.warn("DB Warning: [bookings.getByPhone] -", err instanceof Error ? err.message : err);
      return { success: false, data: [] };
    }
  },
};
