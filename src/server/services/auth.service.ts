import { createClient } from "@/lib/supabase/server";
import type { AuthResult } from "@/types";

export type { AuthResult };

export class AuthService {
  /**
   * Đăng nhập người dùng bằng email và mật khẩu
   */
  static async login(email: string, password: string): Promise<AuthResult> {
    const cleanEmail = email?.trim().toLowerCase();

    if (!cleanEmail || !password) {
      return { success: false, error: "Vui lòng nhập đầy đủ email và mật khẩu." };
    }

    try {
      const supabase = await createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });

      if (error) {
        if (error.message.includes("Invalid login credentials")) {
          return { success: false, error: "Email hoặc mật khẩu không chính xác." };
        }
        if (error.message.includes("Email not confirmed")) {
          return {
            success: false,
            requiresOtp: true,
            error: "Tài khoản chưa xác thực email. Vui lòng nhập mã OTP để kích hoạt.",
          };
        }
        return { success: false, error: error.message || "Đăng nhập không thành công." };
      }

      if (!data.user) {
        return { success: false, error: "Không tìm thấy thông tin tài khoản." };
      }

      // Tự phục hồi Profile nếu lỡ bị xóa trong bảng public.profiles
      const { data: existingProfile } = await supabase
        .from("profiles")
        .select("full_name, role")
        .eq("id", data.user.id)
        .maybeSingle();

      const userName =
        existingProfile?.full_name ||
        (data.user.user_metadata?.full_name as string) ||
        data.user.email?.split("@")[0] ||
        "Bệnh nhân";

      const userRole = (existingProfile?.role as "patient" | "doctor" | "admin") || "patient";

      if (!existingProfile) {
        await supabase.from("profiles").upsert({
          id: data.user.id,
          email: data.user.email,
          full_name: userName,
          phone: data.user.phone || null,
          role: "patient",
        });
      }

      return {
        success: true,
        user: {
          id: data.user.id,
          email: data.user.email,
          fullName: userName,
          role: userRole,
        },
      };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Lỗi kết nối máy chủ khi đăng nhập.";
      return { success: false, error: msg };
    }
  }

  /**
   * Đăng ký tài khoản bệnh nhân mới & gửi mã xác thực OTP qua email
   */
  static async register(
    email: string,
    password: string,
    fullName?: string
  ): Promise<AuthResult> {
    const cleanEmail = email?.trim().toLowerCase();
    const cleanName = fullName?.trim() || "";

    if (!cleanEmail || !password) {
      return { success: false, error: "Vui lòng điền đầy đủ thông tin đăng ký." };
    }

    if (password.length < 6) {
      return { success: false, error: "Mật khẩu phải có tối thiểu 6 ký tự." };
    }

    try {
      const supabase = await createClient();

      // 1. Kiểm tra nhanh trong bảng profiles
      const { data: existingProfile } = await supabase
        .from("profiles")
        .select("id")
        .eq("email", cleanEmail)
        .maybeSingle();

      if (existingProfile) {
        return {
          success: false,
          error: "Email này đã được đăng ký tài khoản. Vui lòng chuyển sang Đăng nhập.",
        };
      }

      // 2. Tiến hành đăng ký với Supabase Auth
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: {
            full_name: cleanName || cleanEmail.split("@")[0],
          },
        },
      });

      if (error) {
        if (
          error.message.includes("already registered") ||
          error.message.includes("User already registered") ||
          error.message.includes("user_already_exists")
        ) {
          return {
            success: false,
            error: "Email này đã được đăng ký trước đó. Vui lòng chuyển sang Đăng nhập.",
          };
        }
        if (
          error.message.includes("Error sending confirmation email") ||
          error.message.includes("sending confirmation") ||
          error.message.includes("smtp") ||
          error.message.includes("SMTP") ||
          error.message.includes("email rate limit") ||
          error.message.includes("Email rate limit")
        ) {
          return {
            success: false,
            error:
              "Không thể gửi email xác thực lúc này. Vui lòng thử lại sau ít phút hoặc liên hệ hỗ trợ.",
          };
        }
        return { success: false, error: error.message || "Đăng ký không thành công." };
      }

      if (!data.user) {
        return { success: false, error: "Không thể tạo tài khoản lúc này. Vui lòng thử lại." };
      }

      // 3. Nếu Supabase trả về identities rỗng -> Đã có tài khoản
      if (data.user.identities && data.user.identities.length === 0) {
        return {
          success: false,
          error: "Email này đã được đăng ký trước đó. Vui lòng chuyển sang Đăng nhập.",
        };
      }

      // 4. Nếu Supabase có session hoặc user đã được auto-confirmed (tắt Confirm email)
      const isAutoConfirmed = Boolean(
        data.session || (data.user.confirmed_at && data.user.identities && data.user.identities.length > 0)
      );

      if (isAutoConfirmed) {
        return {
          success: true,
          requiresOtp: false,
          message: "Đăng ký tài khoản thành công!",
          user: {
            id: data.user.id,
            email: data.user.email,
            fullName:
              (data.user.user_metadata?.full_name as string) ||
              cleanName ||
              cleanEmail.split("@")[0] ||
              "Bệnh nhân",
          },
        };
      }

      // Trả về cờ requiresOtp để giao diện chuyển sang màn hình nhập mã OTP
      return {
        success: true,
        requiresOtp: true,
        message: "Mã xác thực OTP đã được gửi đến email của bạn.",
        user: {
          id: data.user.id,
          email: data.user.email,
          fullName:
            (data.user.user_metadata?.full_name as string) ||
            cleanName ||
            cleanEmail.split("@")[0] ||
            "Bệnh nhân",
        },
      };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Lỗi kết nối máy chủ khi đăng ký.";
      return { success: false, error: msg };
    }
  }

  /**
   * Xác thực mã OTP 6 số gửi về email khi đăng ký tài khoản
   */
  static async verifyOtp(
    email: string,
    token: string,
    type: "signup" | "email" = "signup"
  ): Promise<AuthResult> {
    const cleanEmail = email?.trim().toLowerCase();
    const cleanToken = token?.trim();

    if (!cleanEmail || !cleanToken) {
      return { success: false, error: "Vui lòng nhập đầy đủ mã OTP 6 số." };
    }

    try {
      const supabase = await createClient();
      const { data, error } = await supabase.auth.verifyOtp({
        email: cleanEmail,
        token: cleanToken,
        type,
      });

      if (error) {
        if (
          error.message.includes("Token has expired") ||
          error.message.includes("otp_expired") ||
          error.message.includes("invalid") ||
          error.message.includes("Token is invalid") ||
          error.message.includes("Token doesn't match")
        ) {
          return { success: false, error: "Mã OTP không chính xác hoặc đã hết hạn. Vui lòng kiểm tra lại." };
        }
        return { success: false, error: error.message || "Xác thực mã OTP không thành công." };
      }

      if (!data.user) {
        return { success: false, error: "Không thể xác thực tài khoản lúc này." };
      }

      // Đảm bảo tạo/cập nhật bản ghi trong profiles khi verify OTP
      const userName =
        (data.user.user_metadata?.full_name as string) ||
        data.user.email?.split("@")[0] ||
        "Bệnh nhân";

      await supabase.from("profiles").upsert({
        id: data.user.id,
        email: data.user.email,
        full_name: userName,
        phone: data.user.phone || null,
        role: "patient",
      });

      return {
        success: true,
        requiresOtp: false,
        message: "Xác thực tài khoản thành công!",
        user: {
          id: data.user.id,
          email: data.user.email,
          fullName: userName,
        },
      };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Lỗi kết nối máy chủ khi xác thực OTP.";
      return { success: false, error: msg };
    }
  }

  /**
   * Gửi lại mã xác thực OTP về email
   */
  static async resendOtp(
    email: string,
    type: "signup" | "email_change" = "signup"
  ): Promise<{ success: boolean; error?: string }> {
    const cleanEmail = email?.trim().toLowerCase();
    if (!cleanEmail) {
      return { success: false, error: "Vui lòng cung cấp email nhận mã." };
    }

    try {
      const supabase = await createClient();
      const { error } = await supabase.auth.resend({
        type,
        email: cleanEmail,
      });

      if (error) {
        return { success: false, error: error.message || "Không thể gửi lại mã OTP lúc này." };
      }

      return { success: true };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Lỗi kết nối khi gửi lại mã OTP.";
      return { success: false, error: msg };
    }
  }

  /**
   * Lấy thông tin người dùng hiện tại trên Server (an toàn, xác thực token)
   */
  static async getCurrentUser() {
    try {
      const supabase = await createClient();
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();
      if (error || !user) return null;
      return user;
    } catch {
      return null;
    }
  }

  /**
   * Đăng xuất - xóa cookie phiên làm việc trên server
   */
  static async signOut() {
    try {
      const supabase = await createClient();
      await supabase.auth.signOut();
      return { success: true };
    } catch {
      return { success: false };
    }
  }
}
