import { NavLink } from "react-router-dom";

export default function Home() {
  return (
    <div className="section hero section-animated">
      <div className="container hero-inner">
        <div>
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            <span>أكاديمية احترافية لصناعة نجوم المستقبل</span>
          </div>
          <h1 className="hero-title">
            نصنع <span className="highlight">لاعبي الغد</span> بأعلى المعايير
            التدريبية العالمية.
          </h1>
          <p className="hero-subtitle">
            أكاديمية متخصصة في تطوير مهارات كرة القدم للأطفال واليافعين من عمر 6
            إلى 18 سنة، ببرامج تدريبية متدرجة، جهاز فني معتمد، وبنية تحتية معدّة
            للاحتراف.
          </p>

          <div className="hero-actions">
            <NavLink to="/contact" className="btn btn-primary">
              احجز تجربة مجانية الآن
            </NavLink>
            <NavLink to="/programs" className="btn btn-outline">
              استعرض البرامج التدريبية
            </NavLink>
          </div>

          <div className="hero-meta">
            <div className="hero-stat-pill">
              <span className="hero-stat-number">+8 سنوات</span>
              <span>خبرة تدريبية</span>
            </div>
            <div className="hero-stat-pill">
              <span className="hero-stat-number">+320 لاعب</span>
              <span>تخرّج من الأكاديمية</span>
            </div>
            <div className="hero-stat-pill">
              <span className="hero-stat-number">شراكات</span>
              <span>مع أندية محلية</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-pitch">
            <div className="pitch-player">
              <span className="pitch-player-tag">U10 • مهارات أساسية</span>
              <span className="pitch-player-name">مجموعة البراعم</span>
              <span className="pitch-player-meta">
                تركيز على التحكم بالكرة، التوازن، وبناء حب اللعبة.
              </span>
            </div>
            <div className="pitch-player">
              <span className="pitch-player-tag">U14 • تكتيك متقدم</span>
              <span className="pitch-player-name">مجموعة المنافسة</span>
              <span className="pitch-player-meta">
                خطط لعب، تمركز داخل الملعب، وتطوير الذكاء التكتيكي.
              </span>
            </div>
            <div className="pitch-player">
              <span className="pitch-player-tag">U18 • طريق الاحتراف</span>
              <span className="pitch-player-name">مجموعة النخبة</span>
              <span className="pitch-player-meta">
                إعداد بدني ونفسي متكامل وتجهيز للاختبارات في الأندية.
              </span>
            </div>
            <div className="pitch-player">
              <span className="pitch-player-tag">حراس المرمى</span>
              <span className="pitch-player-name">برنامج خاص</span>
              <span className="pitch-player-meta">
                رد الفعل، تمركز، لعب بالقدم، وقراءة مسار الكرة.
              </span>
            </div>
          </div>

          <div className="hero-ribbon">
            <span>5 حصص تدريبية أسبوعياً • ملاعب معشّبة بالكامل</span>
            <span style={{ fontWeight: 600 }}>جاهزون لاستقبال دفعة جديدة</span>
          </div>
        </div>
      </div>

      {/* مميزات سريعة */}
      <div className="container section-animated">
        <div className="cards-grid">
          <div className="card">
            <div className="card-header-icon">⚽</div>
            <h3 className="card-title">مناهج تدريبية معتمدة</h3>
            <p className="card-text">
              خطط تدريب مبنية على مناهج عالمية لتطوير المراحل السنية المختلفة مع
              متابعة فردية لكل لاعب.
            </p>
            <span className="chip">تقارير شهرية للأولياء</span>
          </div>

          <div className="card">
            <div className="card-header-icon">📊</div>
            <h3 className="card-title">قياس مستوى وتطور مستمر</h3>
            <p className="card-text">
              اختبارات دورية للسرعة، القوة، والمهارات الفنية مع مؤشرات واضحة
              لتطور اللاعب خلال الموسم.
            </p>
            <span className="chip">لوحة متابعة داخل لوحة الإدارة</span>
          </div>

          <div className="card">
            <div className="card-header-icon">🏟️</div>
            <h3 className="card-title">بيئة آمنة ومحفزة</h3>
            <p className="card-text">
              ملاعب مجهزة، طاقم إداري متعاون، وأنشطة ترفيهية ومسابقات لزرع روح
              الفريق والثقة بالنفس.
            </p>
            <span className="chip">مراقبة حضور وانصراف</span>
          </div>
        </div>

        <div className="stats-strip">
          <div className="stats-item">
            <span className="stats-label">الموقع</span>
            <span className="stats-value">
              الرياض – حي تجريبي (يُحدّد لاحقاً)
            </span>
          </div>
          <div className="stats-item">
            <span className="stats-label">أيام التدريب</span>
            <span className="stats-value">من الأحد إلى الخميس</span>
          </div>
          <div className="stats-item">
            <span className="stats-label">الفترات</span>
            <span className="stats-value">فترة مسائية • مجموعات صغيرة</span>
          </div>
        </div>
      </div>
    </div>
  );
}
