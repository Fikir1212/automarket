export function timeAgo(date: Date): string {
  const now = new Date();
  const seconds = Math.floor((now.getTime() - new Date(date).getTime()) / 1000);

  if (seconds < 60) return "አሁን";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `ከ${minutes} ደቂቃ በፊት`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `ከ${hours} ሰዓት በፊት`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `ከ${days} ቀን በፊት`;

  const weeks = Math.floor(days / 7);
  if (weeks < 4) return `ከ${weeks} ሳምንት በፊት`;

  const months = Math.floor(days / 30);
  if (months < 12) return `ከ${months} ወር በፊት`;

  const years = Math.floor(days / 365);
  return `ከ${years} ዓመት በፊት`;
}