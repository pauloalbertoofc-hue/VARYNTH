export type Subject = { name: string; weight: number };
export type Session = { name: string; minutes: number };

export function buildWeeklyPlan(subjects: Subject[], minutes: number[], duration: number): Session[][] {
  const valid = subjects.filter(s => s.name.trim() && Number.isFinite(s.weight) && s.weight > 0).map(s => ({ ...s, name: s.name.trim() }));
  if (!valid.length || minutes.length !== 7 || !Number.isInteger(duration) || duration < 1 || duration > 720 || minutes.some(m => !Number.isInteger(m) || m < 0 || m > 720)) {
    throw new Error("Informe disciplinas e horários válidos.");
  }
  const allocated = valid.map(() => 0);
  return minutes.map(total => {
    const sessions: Session[] = [];
    for (let remaining = total; remaining > 0;) {
      let best = 0;
      for (let i = 1; i < valid.length; i++) {
        if (allocated[i] / valid[i].weight < allocated[best] / valid[best].weight) best = i;
      }
      const length = Math.min(remaining, duration);
      sessions.push({ name: valid[best].name, minutes: length });
      allocated[best] += length;
      remaining -= length;
    }
    return sessions;
  });
}
