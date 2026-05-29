export default function Footer() {
  return (
    <footer className="text-center py-10 px-5 text-[var(--color-text-muted)] text-xs tracking-wider">
      <p>&copy; {new Date().getFullYear()} 山海的帧 · 用镜头记录山海</p>
    </footer>
  );
}
