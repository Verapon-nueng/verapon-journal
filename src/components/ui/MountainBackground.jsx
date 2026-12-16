import mountainBg from '@/assets/mountain-bg.jpg'

// พื้นหลังภูเขาแบบรูปภาพ ติดอยู่กับที่ข้างหลังเนื้อหาทั้งหน้า
export function MountainBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <img src={mountainBg} alt="" className="h-full w-full object-cover object-[center_45%]" />
      {/* ไล่เฉดดำโปร่งแสงทับรูป: บนจางให้เห็นภูเขา ล่างเข้มให้อ่านบทความง่าย */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/45 to-black/80" />
    </div>
  )
}
