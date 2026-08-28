"use server";

import { bookingQueries, BookingRecord } from "@/server/db/queries/bookings";
import { voucherQueries, VoucherClaimRecord } from "@/server/db/queries/vouchers";

/**
 * Server Action xử lý Đặt Lịch Khám & Tư Vấn (Form 1)
 */
export async function createBookingAction(formData: {
  fullName: string;
  phone: string;
  service: string;
  branch: string;
  preferredDate?: string;
  preferredTime?: string;
  notes?: string;
}): Promise<{ success: boolean; error?: string; data?: BookingRecord }> {
  if (!formData.fullName?.trim() || !formData.phone?.trim()) {
    return { success: false, error: "Vui lòng nhập họ tên và số điện thoại." };
  }

  const result = await bookingQueries.create({
    fullName: formData.fullName.trim(),
    phone: formData.phone.trim(),
    service: formData.service,
    branch: formData.branch,
    preferredDate: formData.preferredDate || undefined,
    preferredTime: formData.preferredTime || undefined,
    notes: formData.notes?.trim() || undefined,
    status: "pending",
  });

  return result;
}

/**
 * Server Action xử lý Nhận Mã Ưu Đãi & Giữ Chỗ (Form 2)
 */
export async function claimVoucherAction(formData: {
  fullName: string;
  phone: string;
  voucherPackage: string;
  branch: string;
  voucherCode: string;
}): Promise<{ success: boolean; error?: string; data?: VoucherClaimRecord }> {
  if (!formData.fullName?.trim() || !formData.phone?.trim()) {
    return { success: false, error: "Vui lòng nhập họ tên và số điện thoại." };
  }

  const result = await voucherQueries.create({
    fullName: formData.fullName.trim(),
    phone: formData.phone.trim(),
    voucherPackage: formData.voucherPackage,
    branch: formData.branch,
    voucherCode: formData.voucherCode,
    status: "claimed",
  });

  return result;
}
