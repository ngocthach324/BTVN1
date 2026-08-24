"use client";

import React, { useState } from "react";
import { Sparkles, Phone, CheckCircle2, ShieldCheck } from "lucide-react";

export function BookingSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    service: "veneer",
    branch: "hanoi",
    date: "",
    time: "morning",
    note: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) return;
    setSubmitted(true);
  };

  return (
    <section id="booking" className="py-24 bg-[#F9F6F0] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-[#E5DDD3] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Clinic Value Proposition */}
          <div className="lg:col-span-5 bg-[#2D4737] text-white p-8 sm:p-12 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#385A48] text-[#FAF7F2] text-xs font-bold tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
                Đăng Ký Tư Vấn Trực Tuyến
              </div>
              <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold leading-tight">
                Khám & Chụp Phim 3D Hoàn Toàn Miễn Phí
              </h3>
              <p className="text-xs sm:text-sm text-[#C6DACB] leading-relaxed">
                Đội ngũ bác sĩ chuyên khoa I tại SERENE sẽ trực tiếp thăm khám, phân tích phim chụp và thiết kế nụ cười 3D chi tiết cho bạn.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#EAF1EC]">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A880] flex-shrink-0" />
                  <span>Miễn phí chụp phim CT Cone Beam 3D trị giá 1.500.000đ</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#EAF1EC]">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A880] flex-shrink-0" />
                  <span>Tư vấn phác đồ điều trị 1:1 cùng Thạc sĩ - Bác sĩ</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#EAF1EC]">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A880] flex-shrink-0" />
                  <span>Hưởng trọn ưu đãi giảm 20% các dịch vụ thẩm mỹ</span>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#23382B] border border-[#3A5945] space-y-2">
              <p className="text-xs uppercase tracking-wider text-[#C5A880] font-bold flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" /> Hotline Hỗ Trợ 24/7
              </p>
              <a href="tel:19008888" className="font-serif-luxury text-2xl font-bold text-white block hover:text-[#C5A880] transition-colors">
                1900 8888
              </a>
              <p className="text-[11px] text-[#A3B8AA]">
                Hoặc nhắn tin trực tiếp qua Zalo / Facebook Messenger
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form */}
          <div className="lg:col-span-7 p-8 sm:p-12 bg-white flex flex-col justify-center">
            {submitted ? (
              <div className="text-center py-12 space-y-5 animate-in fade-in zoom-in duration-300">
                <div className="w-16 h-16 rounded-full bg-[#EBF2ED] text-[#385A48] flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h4 className="font-serif-luxury text-3xl font-bold text-[#232926]">
                  Đặt Lịch Thành Công!
                </h4>
                <p className="text-xs sm:text-sm text-[#5C6861] max-w-md mx-auto leading-relaxed">
                  Cảm ơn <strong>{formData.fullName}</strong>. Chuyên viên y tế của SERENE Dental Spa sẽ liên hệ lại qua số điện thoại <strong>{formData.phone}</strong> trong vòng 10 phút để xác nhận lịch hẹn của bạn.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-[#FAF7F2] text-[#385A48] border border-[#E5DDD3] hover:bg-[#385A48] hover:text-white font-semibold text-xs tracking-wider uppercase transition-colors"
                  >
                    Đặt Lịch Thêm
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                  <h4 className="font-serif-luxury text-2xl font-bold text-[#232926]">
                    Thông Tin Đặt Hẹn
                  </h4>
                  <p className="text-xs text-[#70675D]">
                    Vui lòng điền thông tin bên dưới, chúng tôi sẽ liên hệ xác nhận ngay.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                      Họ và Tên *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ví dụ: Nguyễn Văn An"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                      Số Điện Thoại *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Ví dụ: 0912 345 678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                      Dịch Vụ Quan Tâm
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] transition-colors"
                    >
                      <option value="veneer">Dán Sứ Veneer Không Mài</option>
                      <option value="invisalign">Niềng Răng Trong Suốt Invisalign</option>
                      <option value="implant">Cấy Ghép Implant Thụy Sĩ</option>
                      <option value="whitening">Tẩy Trắng Răng Laser Zoom</option>
                      <option value="wisdom-tooth">Nhổ Răng Khôn Siêu Âm Piezotome</option>
                      <option value="general-care">Khám Tổng Quát & Lấy Cao Răng</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                      Chọn Chi Nhánh
                    </label>
                    <select
                      value={formData.branch}
                      onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] transition-colors"
                    >
                      <option value="hanoi">SERENE - Hoàn Kiếm, Hà Nội</option>
                      <option value="hcm">SERENE - Quận 1, TP. Hồ Chí Minh</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                      Ngày Mong Muốn
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                      Khung Giờ
                    </label>
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] transition-colors"
                    >
                      <option value="morning">Buổi Sáng (08:30 - 12:00)</option>
                      <option value="afternoon">Buổi Chiều (13:30 - 17:30)</option>
                      <option value="evening">Buổi Tối (17:30 - 20:00)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                    Ghi Chú Hoặc Tình Trạng Răng (Tùy chọn)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Mô tả ngắn gọn về tình trạng răng của bạn..."
                    value={formData.note}
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] transition-colors"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#385A48] hover:bg-[#274133] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-[#385A48]/25 transition-all duration-200"
                  >
                    Xác Nhận Đặt Lịch & Nhận Ưu Đãi Miễn Phí
                  </button>
                  <p className="text-[11px] text-[#7A857E] text-center mt-2 flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#385A48]" />
                    Cam kết bảo mật tuyệt đối thông tin khách hàng
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
