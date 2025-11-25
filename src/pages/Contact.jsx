import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section section-animated">
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">تواصل معنا</p>
          <h2 className="section-title">جاهزون للرد على استفساراتك</h2>
          <p className="section-subtitle">
            يمكنك تعبئة النموذج التالي، وسنتواصل معك لتأكيد موعد تجربة مجانية
            للطفل في أحد البرامج المناسبة لعمره ومستواه.
          </p>
        </div>

        <div className="contact-grid">
          <form onSubmit={handleSubmit}>
            <div className="form-field">
              <label className="label">اسم ولي الأمر</label>
              <input
                className="input"
                required
                placeholder="اكتب اسمك الكامل"
              />
            </div>

            <div className="form-field">
              <label className="label">اسم اللاعب</label>
              <input
                className="input"
                required
                placeholder="اسم الطفل / اللاعب"
              />
            </div>

            <div className="form-field">
              <label className="label">عمر اللاعب</label>
              <input
                type="number"
                className="input"
                required
                min="5"
                max="20"
                placeholder="مثال: 10"
              />
            </div>

            <div className="form-field">
              <label className="label">رقم الجوال</label>
              <input
                className="input"
                required
                placeholder="05xxxxxxxx"
                pattern="^05[0-9]{8}$"
              />
            </div>

            <div className="form-field">
              <label className="label">البرنامج المفضّل</label>
              <select className="select" defaultValue="">
                <option value="" disabled>
                  اختر البرنامج
                </option>
                <option>البراعم U8 / U10</option>
                <option>تطوير المهارات U12 / U14</option>
                <option>النخبة U16 / U18</option>
                <option>برنامج حراس المرمى</option>
                <option>غير متأكد – أحتاج استشارة</option>
              </select>
            </div>

            <div className="form-field">
              <label className="label">رسالتك (اختياري)</label>
              <textarea
                className="textarea"
                placeholder="اكتب أي ملاحظات إضافية مثل الأيام المناسبة لك أو مستوى اللاعب الحالي..."
              />
            </div>

            <button type="submit" className="btn btn-primary">
              إرسال الطلب
            </button>

            {submitted && (
              <p
                style={{
                  marginTop: "0.8rem",
                  color: "#4ade80",
                  fontSize: "0.85rem",
                }}
              >
                تم استلام طلبك (نموذج تجريبي). لاحقاً.
              </p>
            )}
          </form>

          <div>
            <div className="card">
              <h3 className="card-title">معلومات التواصل</h3>
              <p className="card-text">
                يمكن تخصيص هذه البيانات حسب رغبة الاخ محمد
              </p>
              <p className="card-text">
                <strong>الموقع:</strong> الرياض – حي يُتفق عليه مع الاخ محمد
              </p>
              <p className="card-text">
                <strong>الجوال:</strong> 05xxxxxxxx
              </p>
              <p className="card-text">
                <strong>واتساب:</strong> رابط مباشر يتم إضافته هنا
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
