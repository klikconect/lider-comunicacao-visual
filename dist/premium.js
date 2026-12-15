const heroSupport = document.querySelector('.hero h1')?.nextElementSibling;
if (heroSupport && heroSupport.tagName === 'P') heroSupport.textContent = 'Transformamos ideias em comunicação visual que chama atenção. Impressão de qualidade e soluções sob medida para o seu negócio ir mais longe.';
const benefits = document.querySelector('.hero-benefits');
if (benefits) benefits.innerHTML = '<span class="hero-benefit"><b>✺</b> Qualidade<br>de impressão</span><span class="hero-benefit"><b>◒</b> Agilidade<br>na entrega</span><span class="hero-benefit"><b>♢</b> Atendimento<br>personalizado</span>';
const heroEyebrow = document.querySelector('.hero .eyebrow');
if (heroEyebrow) heroEyebrow.innerHTML = '📍 COMUNICAÇÃO VISUAL EM JUAZEIRO DO NORTE – CE <i></i>';
const hero = document.querySelector('.hero');
if (hero && !document.querySelector('.about-section')) {
  hero.insertAdjacentHTML('afterend', '<section class="about-section"><div class="about-media"><img src="images/hero-home.jpg" alt="Produção da Líder Comunicação Visual"><span>Imagem provisória</span></div><div class="about-copy"><div class="eyebrow">QUEM SOMOS</div><h2>Experiência que transforma ideias em presença.</h2><p>A Líder Comunicação Visual é especialista em impressão de lonas para fachadas, adesivos, crachás e projetos personalizados com alta definição e acabamento profissional.</p><p>Produzimos fachadas, envelopamento de frotas, adesivagem de freezers e geladeiras, adesivos para vitrines, portas de vidro, rótulos e etiquetas. Também fabricamos crachás em PVC e troféus em acrílico e MDF com corte a laser de precisão.</p><p>Unimos tecnologia, materiais resistentes e entrega ágil para destacar sua marca em Juazeiro do Norte e região.</p><div class="about-meta"><strong>12+</strong><span>anos de experiência<br>e milhares de projetos realizados</span></div><a class="cta" data-whatsapp href="#">Solicitar orçamento</a></div></section>');
}
const tickerTrack = document.querySelector('.premium-ticker-track');
if (tickerTrack) tickerTrack.innerHTML = '<span>IMPRESSÃO QUE MARCA</span><b>✦</b><span>SUA MARCA EM DESTAQUE</span><i>•</i><span>IDEIAS QUE GANHAM FORMA</span><b>✦</b><span>QUALIDADE EM CADA DETALHE</span><i>•</i><span>COMUNICAÇÃO QUE CONECTA</span><b>✦</b><span>FEITO SOB MEDIDA</span><i>•</i><span>VISIBILIDADE PARA SEU NEGÓCIO</span><b>✦</b><span>CORES QUE VENDEM</span><i>•</i><span>ACABAMENTO PREMIUM</span><b>✦</b><span>AGILIDADE NA ENTREGA</span><i>•</i><span>DA IDEIA À REALIDADE</span><b>✦</b><span>CRIATIVIDADE EM MOVIMENTO</span><i>•</i><span>IMPRESSÃO QUE MARCA</span><b>✦</b><span>SUA MARCA EM DESTAQUE</span><i>•</i><span>IDEIAS QUE GANHAM FORMA</span><b>✦</b><span>QUALIDADE EM CADA DETALHE</span><i>•</i><span>COMUNICAÇÃO QUE CONECTA</span><b>✦</b><span>FEITO SOB MEDIDA</span><i>•</i><span>VISIBILIDADE PARA SEU NEGÓCIO</span><b>✦</b><span>CORES QUE VENDEM</span><i>•</i><span>ACABAMENTO PREMIUM</span><b>✦</b><span>AGILIDADE NA ENTREGA</span><i>•</i><span>DA IDEIA À REALIDADE</span><b>✦</b><span>CRIATIVIDADE EM MOVIMENTO</span></div>';
document.head.insertAdjacentHTML('beforeend', `<style>
.premium-ticker ~ .section {
  background: #f7f8f5;
  color: #0c1726;
  padding-top: 78px;
  padding-bottom: 90px;
}
.premium-ticker ~ .section .eyebrow { color: #9b6d00; }
.premium-ticker ~ .section h2 { color: #0c1726; }
.premium-ticker ~ .section .card {
  background: #fff;
  color: #0c1726;
  border: 1px solid rgba(12,23,38,.12);
  box-shadow: 0 14px 35px rgba(12,23,38,.10);
}
.premium-ticker ~ .section .card p { color: #536172; }
.premium-ticker ~ .section .card .cta { background: #0c1726; color: #fff; border-color: #0c1726; }
.premium-ticker-track span { color: #ffd000; }
.premium-ticker-track .premium-stat { color: #f4f6f8; letter-spacing: .05em; }
.premium-ticker-track .premium-stat b { color: #ffd000; font-size: 18px; margin-right: 6px; }
.hero-benefits .premium-stat b { color: #ffd000; font-size: 18px; margin-right: 6px; }
.hero .copy p { max-width: 430px; }
.hero-benefits { left: 50%; right: auto; transform: translateX(-50%); width: min(680px, 84%); justify-content: center; gap: 18px; background: transparent; border-top: 0; padding: 14px 0 20px; }
.hero-benefits .premium-stat { flex: 1; min-width: 220px; text-align: center; padding: 13px 20px; border: 1px solid rgba(255,255,255,.18); border-radius: 10px; background: rgba(255,255,255,.09); box-shadow: inset 0 1px 0 rgba(255,255,255,.08), 0 10px 28px rgba(0,0,0,.18); backdrop-filter: blur(8px); }
.hero-benefits .premium-stat { color: #ffd000; font-size: 15px; font-weight: 700; }
.hero-benefit { display: inline-flex; align-items: center; gap: 9px; color: #fff; font-size: 13px; line-height: 1.25; text-align: left; padding: 0 24px; border-right: 1px solid rgba(255,255,255,.35); }
.hero-benefit:last-child { border-right: 0; }
.hero-benefit b { color: #ffd000; font-size: 27px; font-weight: 400; }
.about-section { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 72px; align-items: center; max-width: 1180px; margin: 0 auto; padding: 96px 6%; background: #f7f8f5; color: #0c1726; }
.about-media { position: relative; min-height: 430px; border-radius: 18px; overflow: hidden; box-shadow: 0 24px 55px rgba(12,23,38,.16); }
.about-media img { width: 100%; height: 100%; min-height: 430px; object-fit: cover; display: block; filter: saturate(.9); }
.about-media:after { content: ''; position: absolute; inset: 0; background: linear-gradient(145deg, rgba(12,23,38,.03), rgba(12,23,38,.34)); pointer-events: none; }
.about-media span { position: absolute; z-index: 1; bottom: 18px; left: 18px; background: rgba(12,23,38,.76); color: #fff; border: 1px solid rgba(255,255,255,.18); border-radius: 999px; padding: 8px 13px; font-size: 11px; }
.about-copy .eyebrow { color: #9b6d00; }
.about-copy h2 { color: #0c1726; font-size: clamp(30px,3vw,48px); line-height: 1.05; margin: 12px 0 22px; }
.about-copy p { color: #536172; font-size: 15px; line-height: 1.65; margin: 0 0 12px; }
.about-meta { display: flex; align-items: center; gap: 14px; margin: 25px 0; }
.about-meta strong { color: #c79600; font-size: 42px; line-height: 1; }
.about-meta span { color: #0c1726; font-size: 13px; line-height: 1.35; }
.about-copy .cta { background: #0c1726; color: #fff; border-color: #0c1726; }
@media (max-width:800px) {
  .premium-ticker ~ .section { padding-top: 56px; padding-bottom: 64px; }
  .hero .copy { background: linear-gradient(90deg, rgba(7,11,16,.99) 0%, rgba(7,11,16,.93) 58%, rgba(7,11,16,.62) 82%, transparent 100%); }
  .hero .copy p { max-width: 88%; color: #f1f3f5; }
  .hero-benefits { left: 50%; right: auto; width: 94%; gap: 8px; padding: 10px 0 16px; }
  .hero-benefits .premium-stat { min-width: 0; padding: 11px 6px; font-size: 11px; }
  .hero-benefits .premium-stat b { font-size: 18px; margin-right: 3px; }
  .hero-benefits { padding: 10px 0 16px; gap: 0; }
  .hero-benefit { flex: 1; padding: 0 7px; gap: 4px; font-size: 9px; border-right-color: rgba(255,255,255,.24); }
  .hero-benefit b { font-size: 19px; }
  .about-section { display: block; padding: 64px 6% 70px; }
  .about-media, .about-media img { min-height: 270px; }
  .about-copy { padding-top: 38px; }
  .about-copy h2 { font-size: 32px; }
  .about-copy p { font-size: 14px; }
}
</style>`);
