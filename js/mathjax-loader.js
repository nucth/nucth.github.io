(function () {
  // 页面上已经有 MathJax 脚本就不再重复加载，避免和主题自带的版本冲突
  if (document.querySelector('script[src*="MathJax"]') || document.querySelector('script[src*="tex-mml-chtml"]')) return;

  // MathJax 3 的配置，必须在下面加载脚本之前设置
  // 默认行内只有 \(...\)，这里把 $...$ 加回来，否则 $x^2$ 不渲染
  window.MathJax = {
    tex: {
      inlineMath: [['$', '$'], ['\\(', '\\)']],
      displayMath: [['$$', '$$'], ['\\[', '\\]']],
      processEscapes: true,
      tags: 'ams'
    }
  };

  var s = document.createElement("script");
  s.type = "text/javascript";
  s.async = true;
//不用 latest，固定一个版本更稳
  s.src = "https://lib.baomitu.com/mathjax/3.2.2/es5/tex-mml-chtml.min.js";
  document.head.appendChild(s);
})();
