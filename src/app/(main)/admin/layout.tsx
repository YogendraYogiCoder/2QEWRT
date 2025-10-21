// This layout can be used to protect the admin routes
// and provide a specific context or layout for the admin section.
// For now, it just renders its children.
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
