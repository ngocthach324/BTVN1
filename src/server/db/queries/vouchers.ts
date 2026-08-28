import { createClient } from "@/lib/supabase/server";
import type { VoucherClaimRecord } from "@/types";

export { VoucherClaimRecord };

export const voucherQueries = {
  /**
   * Lưu thông tin nhận mã ưu đãi từ Form 2 vào bảng voucher_claims
   */
  async create(data: VoucherClaimRecord) {
    try {
      const supabase = await createClient();
      const { data: result, error } = await supabase
        .from("voucher_claims")
        .insert([
          {
            full_name: data.fullName,
            phone: data.phone,
            voucher_package: data.voucherPackage,
            voucher_code: data.voucherCode,
            branch: data.branch,
            status: data.status || "claimed",
          },
        ])
        .select()
        .single();

      if (error) throw error;
      return { success: true, data: result };
    } catch (err) {
      console.warn("DB Warning: [voucherQueries.create] -", err instanceof Error ? err.message : err);
      return { success: true, data: data, mock: true };
    }
  },

  /**
   * Lấy danh sách mã ưu đãi của khách hàng theo số điện thoại
   */
  async getByPhone(phone: string) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("voucher_claims")
        .select("*")
        .eq("phone", phone)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return { success: true, data };
    } catch (err) {
      console.warn("DB Warning: [voucherQueries.getByPhone] -", err instanceof Error ? err.message : err);
      return { success: false, data: [] };
    }
  },
};
