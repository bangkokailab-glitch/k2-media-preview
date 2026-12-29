/* Shared footer slots: use the same complete catalog on every page.
   Keep this file identical in both preview repositories. */
(() => {
  "use strict";
  const catalog = [["ファミリーオフィス設計", "自分と家族にとって大切なことを、一つの方針へ。事業・資産・教育・生活を見渡し、優先順位と実行の時期を「ファミリーオフィス設計書」にまとめます。"], ["事業、資産、家族のことを、<br>一つの方針で考える", "事業が成長すると、資産の使い方、子どもの教育、次世代への承継など、別々に見える判断が関わり合います。何を選ぶかを決める前に、本人と家族がどのような人生を望むのかを考えることが大切です。次のガイドでは、会社売却、子どもの海外教育、事業承継の三つの場面から、ファミリーオフィスの役割をお伝えします。"], ["人生の選択肢を一つの設計に", "世界に目を向けることで、事業、資産、家族の選択肢は広がります。しかし、それらを個別に選ぶだけでは、人生全体の方針は定まりません。<br/>次のガイドでは、さまざまな専門家の知識や国際的な選択肢を、どのように一つの人生設計につなげるのかを考えます。"], ["日本という前提だけで、<br>人生を設計していないか", "事業、資産、家族の将来を考えるとき、私たちは無意識のうちに、日本の制度や常識を前提にしていることがあります。しかし、収入を得る市場、資産を保有する国、家族が暮らす場所、子どもが教育を受ける環境は、日本だけに限られません。次のガイドでは、世界に目を向けることで広がる人生の選択肢について考えます。"], ["考えを深めるために、<br/>疑問をひとつずつ。", "事業と家族の希望が食い違うとき、海外の選択肢をどう比べるか、何から決めればよいか。ガイドを読んで生まれる疑問を、一つひとつ整理します。"]];
  for (const section of document.querySelectorAll('.k2-footer-visual')) {
    const inner = section.querySelector('.k2-footer-inner');
    const ruler = document.createElement('div');
    ruler.className = 'k2-footer-measure';
    ruler.setAttribute('aria-hidden', 'true');
    ruler.inert = true;
    for (const [heading, description] of catalog) {
      const title = document.createElement('div');
      title.className = 'k2-footer-title';
      title.innerHTML = heading;
      const body = document.createElement('div');
      body.className = 'k2-footer-description';
      body.innerHTML = description;
      ruler.append(title, body);
    }
    inner.append(ruler);
    let previousWidth = -1;
    const measure = () => {
      const width = inner.getBoundingClientRect().width;
      if (!width) return;
      const titleHeight = Math.max(...Array.from(ruler.querySelectorAll('.k2-footer-title'), e => e.getBoundingClientRect().height));
      const bodyHeight = Math.max(...Array.from(ruler.querySelectorAll('.k2-footer-description'), e => e.getBoundingClientRect().height));
      section.style.setProperty('--k2-title-height', titleHeight + 'px');
      section.style.setProperty('--k2-description-height', bodyHeight + 'px');
      previousWidth = width;
      section.dataset.footerReady = 'true';
    };
    measure();
    if (document.fonts) document.fonts.ready.then(measure);
    // Do not resize the observed block in the same layout pass on rotation.
    let frame = 0;
    const requestMeasure = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    };
    const observer = new ResizeObserver(() => {
      if (inner.getBoundingClientRect().width !== previousWidth) requestMeasure();
    });
    observer.observe(inner);
    window.addEventListener('resize', requestMeasure, {passive:true});
  }
})();
