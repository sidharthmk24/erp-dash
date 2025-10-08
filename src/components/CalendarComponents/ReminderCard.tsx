"use client";
import React from "react";

export type CalendarEvent = {
  id: string;
  date: Date; // single-day event anchor
  title: string;
  subtitle?: string;
  color: string; // theme color
  tone?: "light" | "solid";
  icon?: string; // optional emoji/text icon
  avatarSrc?: string; // optional avatar image for hover panel
  accentColor?: string; // optional darker accent for left strip
  subtitleColor?: string; // optional subtitle text color
  iconPath?: string; // optional svg path to color via CSS mask
  iconColor?: string; // explicit color to paint the masked svg

};

// Darken/lighten a hex color by a factor (-1..1)
function shadeHex(hex: string, factor: number) {
  const m = hex?.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!m) return hex;
  const to = (i: number) => {
    const v = Math.max(0, Math.min(255, Math.round(parseInt(m[i], 16) * (1 + factor))));
    return v.toString(16).padStart(2, "0");
  };
  return `#${to(1)}${to(2)}${to(3)}`;
}

export default function ReminderCard({ ev, side = "right" }: { ev: CalendarEvent; side?: "left" | "right" }) {
  const textColor = "#202020";
  const pillBg = ev.tone === "light" ? ev.color : ev.color; // for light, pass a light tint (e.g., #F2EAFE)
  const pillText = ev.tone === "light" ? "#202020" : "#202020";
  // Derive an accent if not provided so the left strip is always visible
  const derivedAccent = React.useMemo(() => {
    if (ev.accentColor) return ev.accentColor;
    // darken base color by ~18% for contrast
    return shadeHex(ev.color, -0.18);
  }, [ev.accentColor, ev.color]);
  // Keep icon and subtitle colors identical: iconColor takes priority, then subtitleColor, then accent
  const subtitleClr = (ev.iconColor || ev.subtitleColor || derivedAccent);
  const hasAvatar = Boolean(ev.avatarSrc);

  const iconMaskStyle: any = ev.iconPath
    ? {
        WebkitMaskImage: `url(${ev.iconPath})`,
        maskImage: `url(${ev.iconPath})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        backgroundColor: ev.iconColor || subtitleClr,
      }
    : undefined;

  return (
    <div className="group/card relative">
      <div
        className="relative rounded-lg  w-full px-3 py-3 shadow-sm  border overflow-hidden"
        style={{ background: pillBg, borderColor: "#EDEDED" }}
      >
        {/* Left rounded accent strip for all variants */}
        <div
          aria-hidden
          className="absolute left-0 top-0 h-full  w-[8px] rounded-l-[12px]"
          style={{ background: derivedAccent }}
        />

        <div className="flex items-start gap-2">
          {/* Title and subtitle */}
          <div className="min-w-0 ms-1">
            <div className="text-[14px] leading-3 font-normal tracking-wider  " style={{ color: textColor }}>
              {ev.title}
            </div>
            {ev.subtitle && (
              <div className="mt-1 flex items-center gap-2 min-w-0">
                {/* icon priority: iconPath -> emoji/text -> img path */}
                {ev.iconPath ? (
                  <span className="h-4 w-4 inline-block flex-shrink-0" style={iconMaskStyle} />
                ) : ev.icon ? (
                  ev.icon.startsWith("/svgs/") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={ev.icon} alt="" className="h-4 w-4 flex-shrink-0" />
                  ) : (
                    <span className="text-[10px]" style={{ color: subtitleClr }}>{ev.icon}</span>
                  )
                ) : null}
                <span className="text-[10px]" style={{ color: subtitleClr }}>{ev.subtitle}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Hover side panel */}
      <div
        className={
          `pointer-events-none absolute top-1/2 z-20 -translate-y-1/2 opacity-0 transition-opacity duration-150 group-hover/card:opacity-100 ` +
          (side === 'left' ? 'right-full mr-2' : 'left-full ml-2')
        }
      >
        <div
          className="relative rounded-lg bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)] border"
          style={{ borderColor: "#ECECEC" }}
        >
          <div className="px-3 py-2 min-w-[200px]">
            <div className="flex items-center gap-2">
              {hasAvatar && (
                <div className="h-8 w-8 rounded-full overflow-hidden border" style={{ borderColor: ev.color }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ev.avatarSrc as string} className="h-full w-full object-cover" />
                </div>
              )}
              <div className="min-w-0">
                <div className="text-[13px] font-semibold text-[#202020] ">{ev.title}</div>
                {ev.subtitle && (
                  <div className="mt-1 flex items-center gap-2">
                    {ev.iconPath ? (
                      <span className="h-4 w-4 inline-block flex-shrink-0" style={iconMaskStyle} />
                    ) : ev.icon ? (
                      ev.icon.startsWith("/svgs/") ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={ev.icon} alt="" className="h-4 w-4 flex-shrink-0" />
                      ) : (
                        <span className="text-[10px]" style={{ color: subtitleClr }}>{ev.icon}</span>
                      )
                    ) : null}
                    <span className="text-[11px]" style={{ color: subtitleClr }}>{ev.subtitle}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
