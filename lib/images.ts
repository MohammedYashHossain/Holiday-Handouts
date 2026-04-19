export function getTeamAvatarSrc(member: {
  name: string;
  photoUrl?: string;
}) {
  if (member.photoUrl) return member.photoUrl;
  const params = new URLSearchParams({
    name: member.name,
    background: "d1fae5",
    color: "065f46",
    size: "256",
    bold: "true",
  });
  return `https://ui-avatars.com/api/?${params.toString()}`;
}
