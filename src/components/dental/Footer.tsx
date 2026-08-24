"use client";

import React from "react";
import { Sparkles, Phone, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#243B2E] text-[#FAF7F2] pt-16 pb-12 border-t border-[#385A48]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#385A48]/50">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#385A48] flex items-center justify-center text-white shadow-md">
                <Sparkles className="w-5 h-5 text-[#C5A880]" />
              </div>
              <div>
                <span className="font-serif-luxury text-2xl font-bold tracking-tight text-white">
                  SERENE
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-[#C6DACB] ml-2 px-1.5 py-0.5 rounded bg-[#385A48]">
                  Dental Spa
                </span>
              </div>
            </div>
            <p className="text-xs text-[#C6DACB] leading-relaxed">
              Hệ thống nha khoa thẩm mỹ nghỉ dưỡng chuẩn Thụy Sĩ hàng đầu Việt Nam. Nơi hội tụ công nghệ số đỉnh cao và không gian điều trị thư giãn, không đau buốt.
            </p>
            <div className="pt-2 text-xs text-[#A9BDB0] space-y-1">
              <p>Giấy phép hoạt động BYT số: <strong>08924/BYT-GPHĐ</strong></p>
              <p>Phụ trách chuyên môn: <strong>ThS. BS. Nguyễn Hoàng Nam</strong></p>
            </div>
          </div>

          {/* Col 2: Hanoi Branch */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h4 className="font-serif-luxury text-lg font-bold text-[#FAF7F2] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C5A880]" />
              Chi Nhánh Hà Nội
            </h4>
            <p className="text-[#C6DACB]">
              Tòa nhà Serene Tower, 68 Phố Tràng Thi, P. Hàng Bông, Q. Hoàn Kiếm, TP. Hà Nội
            </p>
            <p className="text-[#C6DACB] flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#C5A880]" /> (024) 3888 6868
            </p>
            <p className="text-[#C6DACB] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#C5A880]" /> 08:30 - 20:00 (Thứ 2 - CN)
            </p>
          </div>

          {/* Col 3: HCMC Branch */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h4 className="font-serif-luxury text-lg font-bold text-[#FAF7F2] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C5A880]" />
              Chi Nhánh TP. HCM
            </h4>
            <p className="text-[#C6DACB]">
              128 Đường Nguyễn Du, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh
            </p>
            <p className="text-[#C6DACB] flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#C5A880]" /> (028) 3999 8989
            </p>
            <p className="text-[#C6DACB] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#C5A880]" /> 08:30 - 20:00 (Thứ 2 - CN)
            </p>
          </div>

          {/* Col 4: Quick Links */}
          <div className="lg:col-span-2 space-y-3 text-xs">
            <h4 className="font-serif-luxury text-lg font-bold text-[#FAF7F2]">
              Dịch Vụ Chính
            </h4>
            <ul className="space-y-2 text-[#C6DACB]">
              <li><a href="#services" className="hover:text-white transition-colors">Dán Sứ Veneer</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Niềng Răng Invisalign</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Trồng Răng Implant</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Tẩy Trắng Răng Laser</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Nhổ Răng Khôn êm ái</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#A9BDB0] gap-4">
          <p>© 2026 SERENE Dental Spa. Tất cả quyền được bảo lưu.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Chính sách bảo mật</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Điều khoản dịch vụ</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Chính sách bảo hành</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
