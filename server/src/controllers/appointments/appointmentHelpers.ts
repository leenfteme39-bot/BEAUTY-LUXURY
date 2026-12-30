
const TIME_ZONE = "Asia/Jerusalem";
export const OPENING_HOUR = 10;
export const CLOSING_HOUR = 19;

export const getIsraelDateParts = (date: Date) => {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  const parts = formatter.formatToParts(date);

  const getPart = (type: string) =>
    parts.find((part) => part.type === type)?.value;

  return {
    year: Number(getPart("year")),
    month: Number(getPart("month")),
    day: Number(getPart("day")),
    weekday: getPart("weekday"),
    hour: Number(getPart("hour")),
    minute: Number(getPart("minute")),
  };
};

export const israelTimeToUTC = (
  date: string,
  time: string
) => {
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);

  const desiredUTC = Date.UTC(
    year,
    month - 1,
    day,
    hour,
    minute
  );

  let result = new Date(desiredUTC);

  for (let i = 0; i < 3; i++) {
    const parts = getIsraelDateParts(result);

    const representedUTC = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute
    );

    result = new Date(
      result.getTime() + desiredUTC - representedUTC
    );
  }

  return result;
};

export const getIsraelDayRange = (date: string) => {
  const start = israelTimeToUTC(date, "00:00");

  const [year, month, day] = date.split("-").map(Number);

  const nextDate = new Date(
    Date.UTC(year, month - 1, day + 1)
  );

  const nextDateString = [
    nextDate.getUTCFullYear(),
    String(nextDate.getUTCMonth() + 1).padStart(2, "0"),
    String(nextDate.getUTCDate()).padStart(2, "0"),
  ].join("-");

  const end = israelTimeToUTC(nextDateString, "00:00");

  return { start, end };
};
