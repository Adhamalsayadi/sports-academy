export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} Mohammad Academy. جميع الحقوق محفوظة.
        </span>
        <span>
          موقع تجريبي للعرض على الاخ محمد – يمكن تعديله حسب رغبة الاخ محمد.
        </span>
      </div>
    </footer>
  );
}
