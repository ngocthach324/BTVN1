"use client";

import React from "react";
import { Sparkles, Scan, Activity, Cpu, ShieldCheck, CheckCircle2 } from "lucide-react";

export function TechnologySection() {
  const technologies = [
    {
      icon: Scan,
      title: "Máy Quét Kỹ Thuật Số iTero 5D Plus",
      origin: "Align Technology - Hoa Kỳ",
      desc: "Lấy dấu toàn hàm 3D sắc nét chỉ trong 60 giây. Tích hợp công nghệ NIRI phát hiện sâu kẽ răng sớm mà không cần tia X.",
    },
    {
      icon: Activity,
      title: "Chụp Phim 3D CT Cone Beam OP 3D Pro",
      origin: "KaVo Dental - Đức",
      desc: "Độ phân giải siêu cao liều tia X cực thấp, khảo sát chính xác mật độ xương hàm, vị trí xoang và đường đi của dây thần kinh.",
    },
    {
      icon: Cpu,
      title: "Phần Mềm Digital Smile Design (DSD)",
      origin: "Bản quyền Châu Âu",
      desc: "Mô phỏng nụ cười theo tỷ lệ vàng khuôn mặt, nhân tướng học và đường cười tự nhiên. Khách hàng trực tiếp duyệt mẫu răng trước khi làm.",
    },
    {
      icon: ShieldCheck,
      title: "Hệ Thống Vô Trùng Autoclave Class B",
      origin: "Melag - Đức",
      desc: "Quy trình hấp sấy tiệt trùng chân không khép kín 6 bước, tiêu diệt 100% vi khuẩn, virus và mầm bệnh theo tiêu chuẩn Châu Âu EN 13060.",
    },
  ];

  return (
    <section id="technology" className="py-24 bg-[#FAF7F2] border-t border-[#EAE3D9] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#385A48] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            Công Nghệ & Cơ Sở Vật Chất
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232926] tracking-tight">
            Trang Thiết Bị <span className="text-[#385A48] italic font-normal">Chuyển Giao Trực Tiếp Từ Châu Âu</span>
          </h2>
          <p className="text-base sm:text-lg text-[#616E65]">
            Đầu tư đồng bộ 100% máy móc và trang thiết bị nha khoa nhập khẩu từ các thương hiệu dẫn đầu tại Đức, Thụy Sĩ và Hoa Kỳ.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <div
                key={index}
                className="p-8 rounded-3xl bg-white border border-[#E5DDD3] hover:border-[#385A48]/30 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-[#EBF2ED] text-[#385A48] flex items-center justify-center">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A6A3A] bg-[#F7F1E8] px-3 py-1 rounded-full">
                      {tech.origin}
                    </span>
                  </div>

                  <h3 className="font-serif-luxury text-2xl font-bold text-[#232926]">
                    {tech.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5C6861] leading-relaxed">
                    {tech.desc}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-[#F0EAE1] flex items-center gap-2 text-xs font-semibold text-[#385A48]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Được Bộ Y Tế kiểm định và cấp phép lưu hành</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Environment Relax Banner */}
        <div className="mt-14 p-8 rounded-3xl bg-[#F0E9DF] border border-[#E0D7CB] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h4 className="font-serif-luxury text-xl font-bold text-[#274133]">
              Không Gian Thư Giãn Chuẩn Khách Sạn Nghỉ Dưỡng
            </h4>
            <p className="text-xs sm:text-sm text-[#5A665E] max-w-2xl">
              Phòng chờ riêng tư với quầy trà thảo mộc hữu cơ, hương tinh dầu bưởi & ngọc lan tây thiên nhiên xua tan hoàn toàn cảm giác căng thẳng khi đi khám răng.
            </p>
          </div>
          <div className="flex-shrink-0 flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-[#385A48] animate-ping" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#385A48]">
              Phòng khám chuẩn xanh
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
