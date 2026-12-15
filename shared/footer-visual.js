/* Shared footer slots: use the same complete catalog on every page.
   Keep this file identical in both preview repositories. */
(() => {
  "use strict";
  const catalog = [["事業、資産、家族のことを、<br>一つの方針で考える", "事業が成長すると、資産の使い方、<span class=\"k2-footer-phrase\">子どもの教育</span>、<span class=\"k2-footer-phrase\">次世代</span>への承継など、別々に見える判断が関わり合います。<span class=\"k2-footer-phrase\">何を選ぶか</span>を決める前に、<span class=\"k2-footer-phrase\">本人と家族</span>がどのような人生を望むのかを考えることが大切です。<span class=\"k2-footer-phrase\">次のガイドでは、</span><span class=\"k2-footer-phrase\">会社売却</span>、子どもの<span class=\"k2-footer-phrase\">海外教育</span>、<span class=\"k2-footer-phrase\">事業承継</span>の三つの場面から、<span class=\"k2-footer-phrase\">ファミリーオフィス</span>の役割をお伝えします。"], ["日本という前提だけで、<br>人生を設計していないか", "事業、資産、家族の将来を考えるとき、私たちは無意識のうちに、日本の制度や常識を前提にしていることがあります。しかし、収入を得る市場、資産を保有する国、家族が暮らす場所、子どもが教育を受ける環境は、日本だけに限られません。<span class=\"k2-footer-phrase\">次のガイドでは、</span>世界に目を向けることで広がる人生の<span class=\"k2-footer-phrase\">選択肢</span>について考えます。"], ["人生の選択肢を一つの設計に", "世界に目を向けることで、事業、資産、家族の<span class=\"k2-footer-phrase\">選択肢</span>は広がります。しかし、それらを個別に選ぶだけでは、<span class=\"k2-footer-phrase\">人生全体</span>の方針は定まりません。<span class=\"k2-footer-phrase\">次のガイドでは、</span>さまざまな専門家の知識や国際的な<span class=\"k2-footer-phrase\">選択肢</span>を、どのように一つの人生設計につなげるのかを考えます。"], ["考えを深めるために、<br>疑問をひとつずつ。", "事業と<span class=\"k2-footer-phrase\">家族の希望</span>が食い違うとき、海外の<span class=\"k2-footer-phrase\">選択肢</span>をどう比べるか。何から決めればよいか。ガイドを読んで生まれる疑問は、<span class=\"k2-footer-phrase\">優先順位</span>や専門家との<span class=\"k2-footer-phrase\">役割分担</span>、<span class=\"k2-footer-phrase\">設計書</span>の使い方にも及びます。次の「<span class=\"k2-footer-phrase\">よくある質問</span>」で、そうした疑問を<span class=\"k2-footer-phrase\">一つひとつ</span>整理します。"], ["資産の、その先にある<br>人生を設計する。", "<p>自ら築いてきた資産も、受け継いできた資産も、これから築いていく資産も。その価値は、金額だけで決まるものではありません。</p><p>どのような人生を送り、家族とどのような時間を過ごし、次の世代に何を残していくのか。</p><p>K2 Family Officeは、事業、資産、家族、教育、海外戦略を一つの全体像として捉え、世界を視野に入れながら、あなたとご家族のこれからを考えます。</p><p class=\"k2-footer-signoff\">専門家を増やすのではない。<br>すべてを、一つの意思決定につなぐ。</p>"]];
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
    const observer = new ResizeObserver(() => {
      if (inner.getBoundingClientRect().width !== previousWidth) measure();
    });
    observer.observe(inner);
    window.addEventListener('resize', measure, {passive:true});
  }
})();
