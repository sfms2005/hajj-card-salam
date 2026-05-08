"use client";

/** مسارات ثابتة من `public/` — ملاحظة حساسية الاسم: happy_logo.PNG */
export const STATION_MAHMAL_LOGO_SRC = "/Alsalam-Gold.png";
export const STATION_HAPPY_LOGO_SRC = "/happy_logo.PNG";

/** تخصيص اختياري لمواضع/قياسات الشعارات لكل بطاقة */
export type StationLogoLayoutTweak = {
  happyTop?: string;
  mahmalTop?: string;
  happyCorner?: string;
  mahmalCorner?: string;
  happyImg?: string;
  mahmalImg?: string;
};

/**
 * المحمل يمين، Happiness Team يسار.
 * المواضع والأحجام كنِسَب من البطاقة؛ يمكن تجاوزها بـ `tweak`.
 */
export function StationCardLogos({
  tweak,
}: {
  tweak?: StationLogoLayoutTweak;
}) {
  const happyTop = tweak?.happyTop ?? "top-[24%]";
  // شعار السلام (376×479 ≈ 0.78:1) قائم الاتجاه، فالحد الأقصى للارتفاع هو
  // القيد الفعّال؛ نُحافظ على نفس المركز البصري للشعار السابق (≈ 25% من اليمين،
  // ≈ 31% من الأعلى) مع نفس قياسات الارتفاع لتجانس الحضور البصري.
  const mahmalTop = tweak?.mahmalTop ?? "top-[24.5%]";
  const happyCorner =
    tweak?.happyCorner ?? "left-[12.5%] sm:left-[13.5%]";
  const mahmalCorner =
    tweak?.mahmalCorner ?? "right-[25.5%] sm:right-[26%]";
  const happyImg =
    tweak?.happyImg ??
    "max-h-[12.9%] max-w-[42%] sm:max-h-[13.3%] sm:max-w-[42%]";
  const mahmalImg =
    tweak?.mahmalImg ??
    "max-h-[13%] max-w-[30%] sm:max-h-[13.4%] sm:max-w-[30%]";

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[35]"
    >
      <img
        src={STATION_HAPPY_LOGO_SRC}
        alt=""
        decoding="async"
        draggable={false}
        className={`pointer-events-none absolute ${happyTop} ${happyCorner} h-auto w-auto object-contain ${happyImg}`}
      />
      <img
        src={STATION_MAHMAL_LOGO_SRC}
        alt=""
        decoding="async"
        draggable={false}
        className={`pointer-events-none absolute ${mahmalTop} ${mahmalCorner} h-auto w-auto object-contain ${mahmalImg}`}
      />
    </div>
  );
}
