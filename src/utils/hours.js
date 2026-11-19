const DAY_INDEX = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

export function formatTime(minutes) {
  const h24 = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  const suffix = h24 >= 12 ? 'pm' : 'am';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return m === 0 ? `${h12} ${suffix}` : `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function formatRange(entry) {
  return entry.open == null ? 'Closed' : `${formatTime(entry.open)} to ${formatTime(entry.close)}`;
}

/** Works out whether the shop is open right now, using the shop's own time zone. */
export function getOpenStatus(now, hours, timeZone) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type) => parts.find((p) => p.type === type)?.value;
  const dayIndex = DAY_INDEX[get('weekday')];
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const byJsDay = (js) => hours.find((e) => e.js === js);
  const today = byJsDay(dayIndex);

  if (today.open != null && minutes >= today.open && minutes < today.close) {
    return { isOpen: true, dayIndex, label: `Open now, closes ${formatTime(today.close)}` };
  }
  for (let step = 0; step < 8; step += 1) {
    const js = (dayIndex + step) % 7;
    const entry = byJsDay(js);
    if (entry.open == null) continue;
    if (step === 0 && minutes >= entry.open) continue;
    const when = step === 0 ? 'today' : step === 1 ? 'tomorrow' : entry.day;
    return { isOpen: false, dayIndex, label: `Closed now, opens ${when} at ${formatTime(entry.open)}` };
  }
  return { isOpen: false, dayIndex, label: 'Closed now' };
}
