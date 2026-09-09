import { createClient } from "@/lib/supabase/server";
import type { DoctorPatientRecord } from "@/data/doctorProfileData";

export interface CreatePatientInput {
  fullName: string;
  phone: string;
  email: string;
  gender: "Nam" | "Nữ";
  dateOfBirth?: string;
  service: string;
  stage?: string;
  progressPercentage?: number;
  oralHealthScore?: number;
  nextAppointment?: string;
  medicalHistory?: string;
  diagnosis?: string;
}

export const patientQueries = {
  /**
   * Lấy danh sách toàn bộ hồ sơ bệnh nhân từ Supabase
   */
  async getAllPatients(): Promise<DoctorPatientRecord[]> {
    try {
      const supabase = await createClient();

      // 1. Lấy danh sách profiles bệnh nhân
      const { data: profiles, error: pErr } = await supabase
        .from("profiles")
        .select("*")
        .eq("role", "patient")
        .order("created_at", { ascending: false });

      if (pErr || !profiles || profiles.length === 0) {
        return [];
      }

      // 2. Lấy hồ sơ điều trị gần nhất của từng bệnh nhân
      const patientIds = profiles.map((p) => p.id);
      const { data: treatments } = await supabase
        .from("treatment_records")
        .select("*")
        .in("patient_id", patientIds)
        .order("created_at", { ascending: false });

      // 3. Lấy lịch hẹn tái khám gần nhất
      const { data: appointments } = await supabase
        .from("appointments")
        .select("*")
        .in("patient_id", patientIds)
        .order("appointment_date", { ascending: true });

      // Ghép thành DoctorPatientRecord chuẩn
      return profiles.map((prof, index) => {
        const latestTreatment = treatments?.find((t) => t.patient_id === prof.id);
        const nextApt = appointments?.find((a) => a.patient_id === prof.id && a.status !== "cancelled");

        const yearCode = new Date().getFullYear();
        const patientCode = `SERENE-BN-${(1000 + index + 1)}`;

        return {
          id: prof.id,
          patientCode,
          fullName: prof.full_name || prof.email?.split("@")[0] || "Bệnh nhân",
          phone: prof.phone || "",
          email: prof.email || "",
          gender: (prof.gender === "female" ? "Nữ" : "Nam") as "Nam" | "Nữ",
          dateOfBirth: prof.date_of_birth || "2000-01-01",
          service: latestTreatment?.service_type || "Khám Tổng Quát & Lập Phác Đồ",
          stage: latestTreatment?.stage_name || "Tiếp nhận điều trị",
          progressPercentage: 50,
          currentStep: latestTreatment?.stage_name || "Giai đoạn 1",
          totalSteps: "Hoàn tất phác đồ",
          nextAppointment: nextApt
            ? `${nextApt.appointment_date} (${nextApt.start_time})`
            : "Chưa đặt lịch",
          oralHealthScore: 90,
          status: "active" as const,
          statusText: "Đang điều trị",
          medicalHistory: prof.medical_history || "Không có tiền sử đặc biệt",
          diagnosis: latestTreatment?.clinical_notes || "Theo dõi định kỳ",
        };
      });
    } catch (err) {
      console.warn("DB Warning: [patientQueries.getAllPatients] -", err);
      return [];
    }
  },

  /**
   * Tạo hồ sơ bệnh nhân mới vào Supabase
   */
  async createPatient(input: CreatePatientInput): Promise<{ success: boolean; error?: string; data?: DoctorPatientRecord }> {
    try {
      const supabase = await createClient();
      const {
        data: { user: currentUser },
      } = await supabase.auth.getUser();

      const doctorId = currentUser?.id || null;
      const patientId = crypto.randomUUID();
      const cleanPhone = input.phone.trim();
      const cleanEmail = input.email.trim().toLowerCase();
      const cleanName = input.fullName.trim();

      // 1. Lưu Profile bệnh nhân
      const { error: profErr } = await supabase.from("profiles").upsert({
        id: patientId,
        full_name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        gender: input.gender === "Nữ" ? "female" : "male",
        date_of_birth: input.dateOfBirth || "2000-01-01",
        medical_history: input.medicalHistory?.trim() || null,
        role: "patient",
        updated_at: new Date().toISOString(),
      });

      if (profErr) {
        console.warn("Could not insert profile, trying treatment record anyway:", profErr.message);
      }

      // 2. Lưu Treatment Record (Bệnh án điều trị)
      const stageName = input.stage?.trim() || "Giai đoạn 1 (Khởi tạo)";
      const { error: treatErr } = await supabase.from("treatment_records").insert([
        {
          patient_id: patientId,
          doctor_id: doctorId,
          service_type: input.service,
          stage_name: stageName,
          clinical_notes: input.diagnosis?.trim() || "Bác sĩ tiếp nhận hồ sơ điều trị mới",
          treatment_date: new Date().toISOString().split("T")[0],
        },
      ]);

      if (treatErr) {
        console.warn("Treatment record note:", treatErr.message);
      }

      // 3. Lưu Lịch hẹn tái khám (nếu có)
      if (input.nextAppointment && input.nextAppointment.trim()) {
        const aptDate = input.nextAppointment.includes(" ")
          ? input.nextAppointment.split(" ")[0]
          : input.nextAppointment;
        const aptTime = input.nextAppointment.includes(" ")
          ? input.nextAppointment.split(" ")[1]
          : "09:30";

        await supabase.from("appointments").insert([
          {
            patient_id: patientId,
            doctor_id: doctorId,
            branch: "SERENE Hoàn Kiếm - 12B Tràng Tiền, Hà Nội",
            appointment_date: aptDate.includes("-") ? aptDate : new Date().toISOString().split("T")[0],
            start_time: aptTime,
            purpose: `Tái khám ${input.service} - ${stageName}`,
            status: "scheduled",
          },
        ]);
      }

      const patientCode = `SERENE-BN-${Math.floor(1000 + Math.random() * 9000)}`;
      const createdRecord: DoctorPatientRecord = {
        id: patientId,
        patientCode,
        fullName: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
        gender: input.gender,
        dateOfBirth: input.dateOfBirth || "2000-01-01",
        service: input.service,
        stage: stageName,
        progressPercentage: input.progressPercentage || 10,
        currentStep: stageName,
        totalSteps: "Theo phác đồ chuyên sâu",
        nextAppointment: input.nextAppointment || "05/09/2026 (09:30)",
        oralHealthScore: input.oralHealthScore || 90,
        status: "active",
        statusText: "Đang điều trị",
        medicalHistory: input.medicalHistory || "Bình thường",
        diagnosis: input.diagnosis || "Bác sĩ tiếp nhận điều trị mới",
      };

      return { success: true, data: createdRecord };
    } catch (err) {
      console.error("DB Error: [patientQueries.createPatient] -", err);
      return { success: false, error: err instanceof Error ? err.message : "Lỗi lưu hồ sơ vào cơ sở dữ liệu." };
    }
  },
};
