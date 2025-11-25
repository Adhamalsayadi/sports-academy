export default function About() {
  return (
    <section className="section section-animated">
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">عن الأكاديمية</p>
          <h2 className="section-title">رؤية واضحة.. ورسالة واحدة</h2>
          <p className="section-subtitle">
            نعمل على صناعة جيل واعٍ كروياً، قوي بدنياً، وواثق من نفسه داخل وخارج
            الملعب، من خلال بيئة تدريبية محترفة وممتعة في نفس الوقت.
          </p>
        </div>

        <div className="cards-grid">
          <div className="card">
            <h3 className="card-title">رؤيتنا</h3>
            <p className="card-text">
              أن نكون الوجهة الأولى لتطوير المواهب الكروية في المنطقة، وأن نكون
              حلقة وصل بين الموهبة والأندية والمنتخبات.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">رسالتنا</h3>
            <p className="card-text">
              تقديم برامج تدريبية متكاملة تجمع بين الجانب الفني، البدني، الذهني،
              والتربوي بطرق حديثة وممتعة.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">قيمنا</h3>
            <p className="card-text">
              الاحترافية، الالتزام، الاحترام، العمل الجماعي، والتحسين المستمر في
              كل ما نقدمه للاعبين وأولياء الأمور.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
