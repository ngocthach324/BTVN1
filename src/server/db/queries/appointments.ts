import { createClient } from "@/lib/supabase/server";
import type { AppointmentRecord } from "@/types";

export { AppointmentRecord };

export const appointmentQueries = {
  /**
   * Lấy danh sách lịch hẹn tái khám của một bệnh nhân
   */
  async getByPatientId(patientId: string) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("appointments")
        .select(`
          *,
          doctor:profiles!doctor_id(full_name, avatar_url, role)
        `)
        .eq("patient_id", patientId)
        .order("appointment_date", { ascending: true });

      if (error) throw error;
      return { success: true, data };
    } catch (err) {
      console.warn("DB Warning: [appointmentQueries.getByPatientId] -", err instanceof Error ? err.message : err);
      return { success: false, data: [] };
    }
  },

  /**
   * Bác sĩ / Admin tạo lịch hẹn tái khám mới cho bệnh nhân
   */
  async create(data: Partial<AppointmentRecord>) {
    try {
      const supabase = await createClient();
      const { data: result, error } = await supabase
        .from("appointments")
        .insert([
          {
            patient_id: data.patientId,
            doctor_id: data.doctorId,
            branch: data.branch,
            appointment_date: data.appointmentDate,
            start_time: data.startTime,
            end_time: data.endTime,
            appointment_type: data.appointmentType || "follow_up",
            purpose: data.purpose,
            dentist_notes: data.dentistNotes,
            status: data.status || "scheduled",
          },
        ])
        .select()
        .single();

      if (error) throw error;
      return { success: true, data: result };
    } catch (err) {
      console.warn("DB Warning: [appointmentQueries.create] -", err instanceof Error ? err.message : err);
      return { success: false, error: "Không thể tạo lịch hẹn tái khám lúc này." };
    }
  },
};
