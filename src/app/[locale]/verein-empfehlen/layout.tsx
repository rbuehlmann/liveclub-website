// Only pre-built addresses: otherwise every bot request such as /alfa.php is
// rendered as a 404 and stored on the server's disk.
export const dynamicParams = false;

export default function RecommendClubLayout({ children }: { children: React.ReactNode }) {
  return children;
}
