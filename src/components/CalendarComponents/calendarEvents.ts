import { CalendarEvent } from "./ReminderCard";

// Return events for a given year and month (0-indexed month)
export function getMonthEvents(year: number, month: number): CalendarEvent[] {
  const mk = (d: number) => new Date(year, month, d);

  return [
    {
      id: "ev1",
      date: mk(1),
      title: "Nativity of Mary",
      subtitle: "Optional Holiday",
      tone: "light",
      color: "#F5F1FF", // light pill background
      accentColor: "#BFA2FF", // left strip + subtitle color
      subtitleColor: undefined,
      iconPath: "/svgs/events/building.svg",
      iconColor: "#4E4BA9",
      panelType: "info",
    },
    {
      id: "ev2",
      date: mk(5),
      title: "Onam & Eid",
      subtitle: "Office-wide Holiday",
      tone: "light",
      color: "#F5F1FF",
      accentColor: "#BFA2FF",
      iconPath: "/svgs/events/building.svg",
      iconColor: "#4E4BA9",
      // avatarSrc: "/images/profileLogo.png",
      panelType: "info",
    },
    {
      id: "ev3",
      date: mk(9),
      title: "Prithvi CS",
      subtitle: "Employee Birthday",
      tone: "solid",
      color: "#CFF7E8",
      iconPath: "/svgs/events/cake.svg",
      accentColor: "#9FFBEA",
      iconColor: "#35C799",
      avatarSrc: "/images/profile-Img.png",
      panelType: "editable",
    },
    {
      id: "ev4",
      date: mk(8),
      title: "Woo- Wednesday",
      subtitle: "For All Employees",
      tone: "solid",
      color: "#CFFBFF",
      iconPath: "/svgs/events/star.svg",
      accentColor: "#82F4FE",
        iconColor: "#19C6EC",
      // avatarSrc: "/images/profileLogo.png",
      panelType: "info",
    },
    {
      id: "ev5",
      date: mk(6),
      title: "Shreelakshmi",
      subtitle: "Internship Ending Soon",
      tone: "solid",
      color: "#FEEBEC",
      // Same bell icon reused with different color (red for ending)
      iconPath: "/svgs/events/bell.svg",
      accentColor: "#FEB0CD",
      iconColor: "#E33939",
      avatarSrc: "/images/profile-Img.png",
      panelType: "editable",
    },
    {
      id: "ev6",
      date: mk(10),
      title: "Reminder",
      subtitle: "Check your mail for time slot details",
      tone: "solid",
      color: "#FFF5C1",
      accentColor: "#FFEB80",
      // Same bell icon reused with different color (yellow for reminder)
      iconPath: "/svgs/events/bell.svg",
      iconColor: "#FD9B00",
      // avatarSrc: "/images/profile-Img.png",
    },
  ];
}



