"use server";

import { patientQueries, CreatePatientInput } from "@/server/db/queries/patients";
import type { DoctorPatientRecord } from "@/data/doctorProfileData";

/**
 * Server Action: Bác sĩ Tạo Hồ Sơ Bệnh Nhân Mới (Lưu vào Supabase profiles & treatment_records)
 */
export async function createPatientAction(
  formData: CreatePatientInput
): Promise<{ success: boolean; error?: string; data?: DoctorPatientRecord }> {
  if (!formData.fullName?.trim() || !formData.phone?.trim()) {
    return { success: false, error: "Vui lòng nhập đầy đủ Họ tên và Số điện thoại bệnh nhân." };
  }

  return await patientQueries.createPatient(formData);
}

/**
 * Server Action: Lấy danh sách hồ sơ bệnh nhân từ Supabase
 */
export async function getPatientsAction(): Promise<{ success: boolean; data: DoctorPatientRecord[] }> {
  const list = await patientQueries.getAllPatients();
  return { success: true, data: list };
}
