"use server";

import { AuthService, AuthResult } from "@/server/services/auth.service";

/**
 * Server Action xử lý Đăng nhập
 */
export async function loginUserAction(formData: {
  email: string;
  password: string;
}): Promise<AuthResult> {
  return await AuthService.login(formData.email, formData.password);
}

/**
 * Server Action xử lý Đăng ký (gửi mã OTP về email)
 */
export async function registerUserAction(formData: {
  email: string;
  password: string;
  fullName?: string;
}): Promise<AuthResult> {
  return await AuthService.register(
    formData.email,
    formData.password,
    formData.fullName
  );
}

/**
 * Server Action xử lý Xác thực mã OTP 6 số
 */
export async function verifyOtpAction(formData: {
  email: string;
  token: string;
  type?: "signup" | "email";
}): Promise<AuthResult> {
  return await AuthService.verifyOtp(
    formData.email,
    formData.token,
    formData.type || "signup"
  );
}

/**
 * Server Action Gửi lại mã OTP
 */
export async function resendOtpAction(formData: {
  email: string;
  type?: "signup" | "email_change";
}): Promise<{ success: boolean; error?: string }> {
  return await AuthService.resendOtp(
    formData.email,
    formData.type || "signup"
  );
}

/**
 * Server Action lấy user hiện tại
 */
export async function getCurrentUserAction() {
  return await AuthService.getCurrentUser();
}

/**
 * Server Action Đăng xuất
 */
export async function logoutUserAction() {
  return await AuthService.signOut();
}
