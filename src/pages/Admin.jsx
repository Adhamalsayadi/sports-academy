export default function Admin() {
  return (
    <section className="section section-animated">
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">لوحة الإدارة (عرض تجريبي)</p>
          <h2 className="section-title">نموذج مقترح لتحكم الإدارة بالمحتوى</h2>
          <p className="section-subtitle">هذه الصفحة لعرض فكرة عامة</p>
        </div>

        <div className="admin-layout">
          <aside className="admin-sidebar">
            <div className="admin-tag">القائمة الجانبية</div>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                fontSize: "0.88rem",
              }}
            >
              <li>• لوحة المعلومات</li>
              <li>• إدارة اللاعبين</li>
              <li>• المجموعات والبرامج</li>
              <li>• حضور وغياب</li>
              <li>• طلبات التسجيل</li>
              <li>• إدارة الموقع (النصوص والصور)</li>
            </ul>
          </aside>

          <main className="admin-main">
            <h3 style={{ marginTop: 0, marginBottom: "0.9rem" }}>
              لوحة معلومات سريعة
            </h3>
            <div className="cards-grid" style={{ marginBottom: "1.4rem" }}>
              <div className="card">
                <h4 className="card-title">إجمالي اللاعبين</h4>
                <p className="card-text"></p>
                <span className="chip">+120 لاعب نشط</span>
              </div>
              <div className="card">
                <h4 className="card-title">طلبات جديدة</h4>
                <p className="card-text">
                  عرض سريع لأحدث طلبات التسجيل من خلال نموذج التواصل.
                </p>
                <span className="chip">7 طلبات هذا الأسبوع</span>
              </div>
              <div className="card">
                <h4 className="card-title">مواعيد اليوم</h4>
                <p className="card-text">
                  حصص تدريبية مجدولة حسب الفئة العمرية والملعب.
                </p>
                <span className="chip">3 حصص مسائية</span>
              </div>
            </div>

            <p style={{ color: "#9ca3af", fontSize: "0.88rem" }}>
              ملاحظة: هذه الصفحة لعرض الفكرة فقط. عند اعتماد المشروع يمكن بناء
              لوحة كاملل{" "}
            </p>
            <ul
              style={{
                color: "#9ca3af",
                fontSize: "0.86rem",
                marginTop: "0.5rem",
                paddingInlineStart: "1.2rem",
              }}
            >
              <li>إضافة / تعديل / حذف اللاعبين.</li>
              <li>توزيع اللاعبين على مجموعات وبرامج تدريب مختلفة.</li>
              <li>تسجيل حضور وغياب اللاعبين.</li>
              <li>إدارة نصوص وصور الموقع (الصفحة الرئيسية، البرامج، إلخ).</li>
            </ul>
          </main>
        </div>
      </div>
    </section>
  );
}
