export default function Programs() {
  const programs = [
    {
      title: "برنامج البراعم – U8 / U10",
      level: "مبتدئ",
      sessions: "3 حصص أسبوعياً",
      desc: "تعريف بالكرة، تنمية حب اللعبة، أساسيات التحكم، الجري، التوازن، والألعاب الصغيرة.",
    },
    {
      title: "برنامج تطوير المهارات – U12 / U14",
      level: "متوسط",
      sessions: "4 حصص أسبوعياً",
      desc: "تحسين التمرير، الاستلام والتسليم، المراوغة، واتخاذ القرار تحت الضغط.",
    },
    {
      title: "برنامج النخبة – U16 / U18",
      level: "متقدم",
      sessions: "5 حصص أسبوعياً",
      desc: "جرعات بدنية وتكتيكية عالية، مباريات تنافسية، وتجهيز لاختبارات الأندية.",
    },
    {
      title: "برنامج حراس المرمى",
      level: "متخصص",
      sessions: "3–4 حصص أسبوعياً",
      desc: "أساسيات الحراسة، رد الفعل، التمركز، والانطلاق السريع من المرمى.",
    },
    {
      title: "برنامج اللياقة لكرة القدم",
      level: "مفتوح",
      sessions: "دورات قصيرة",
      desc: "للراغبين في تحسين لياقتهم البدنية بأسلوب تمارين كرة القدم الممتعة.",
    },
    {
      title: "مخيمات صيفية ومعسكرات",
      level: "مواسم",
      sessions: "مواعيد محددة",
      desc: "مخيمات صيفية ومعسكرات خارجية وداخلية مع مباريات ودية وأنشطة متنوعة.",
    },
  ];

  return (
    <section className="section section-animated">
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">البرامج التدريبية</p>
          <h2 className="section-title">مسار واضح من البداية إلى الاحتراف</h2>
          <p className="section-subtitle">
            تم تصميم برامجنا لتناسب أعماراً ومستويات مختلفة، مع إمكانية نقل
            اللاعب من مجموعة لأخرى بناءً على مستواه وتطوره.
          </p>
        </div>

        <div className="cards-grid">
          {programs.map((p) => (
            <div key={p.title} className="card">
              <h3 className="card-title">{p.title}</h3>
              <p className="card-text">{p.desc}</p>
              <div className="program-meta">
                <span className="chip">المستوى: {p.level}</span>
                <span>{p.sessions}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
