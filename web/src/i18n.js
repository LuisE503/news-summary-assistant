export const translations = {
  en: {
    appTitle: "News Summary Assistant",
    tagline: "Cut through the noise. Get instant, AI-powered summaries of any news article.",
    inputPlaceholder: "Paste a news article URL here...",
    summarizeBtn: "Summarize Article",
    summarizingBtn: "Analyzing...",
    summaryTitle: "Key Takeaways",
    sourceReadMore: "Read original at",
    authors: "By",
    published: "Published on",
    errorInvalidUrl: "Please enter a valid URL (http:// or https://).",
    errorApi: "Failed to extract summary. The website might be blocking access or the content is not a standard article.",
    recentSummaries: "Recent Summaries",
    noRecent: "No recent summaries yet. Try summarizing a link above!"
  },
  es: {
    appTitle: "Asistente de Noticias",
    tagline: "Ve al grano. Obtén resúmenes instantáneos de cualquier artículo de noticias.",
    inputPlaceholder: "Pega la URL de un artículo de noticias aquí...",
    summarizeBtn: "Resumir Artículo",
    summarizingBtn: "Analizando...",
    summaryTitle: "Puntos Clave",
    sourceReadMore: "Leer original en",
    authors: "Por",
    published: "Publicado el",
    errorInvalidUrl: "Ingresa una URL válida (http:// o https://).",
    errorApi: "Error al extraer el resumen. El sitio podría estar bloqueando el acceso o el contenido no es un artículo estándar.",
    recentSummaries: "Resúmenes Recientes",
    noRecent: "Aún no hay resúmenes recientes. ¡Intenta resumir un enlace arriba!"
  },
  fr: {
    appTitle: "Assistant d'Actualités",
    tagline: "Allez à l'essentiel. Obtenez des résumés instantanés de n'importe quel article.",
    inputPlaceholder: "Collez l'URL d'un article ici...",
    summarizeBtn: "Résumer l'Article",
    summarizingBtn: "Analyse en cours...",
    summaryTitle: "Points Clés",
    sourceReadMore: "Lire l'original sur",
    authors: "Par",
    published: "Publié le",
    errorInvalidUrl: "Veuillez entrer une URL valide (http:// ou https://).",
    errorApi: "Échec de l'extraction. Le site bloque peut-être l'accès ou le contenu n'est pas un article standard.",
    recentSummaries: "Résumés Récents",
    noRecent: "Aucun résumé récent. Essayez de résumer un lien ci-dessus !"
  },
  de: {
    appTitle: "Nachrichten-Assistent",
    tagline: "Kommen Sie auf den Punkt. Erhalten Sie sofortige Zusammenfassungen von Artikeln.",
    inputPlaceholder: "Fügen Sie hier eine Artikel-URL ein...",
    summarizeBtn: "Artikel Zusammenfassen",
    summarizingBtn: "Analysiere...",
    summaryTitle: "Wichtigste Erkenntnisse",
    sourceReadMore: "Original lesen bei",
    authors: "Von",
    published: "Veröffentlicht am",
    errorInvalidUrl: "Bitte geben Sie eine gültige URL ein (http:// oder https://).",
    errorApi: "Zusammenfassung fehlgeschlagen. Die Website blockiert möglicherweise den Zugriff.",
    recentSummaries: "Kürzliche Zusammenfassungen",
    noRecent: "Noch keine kürzlischen Zusammenfassungen. Versuchen Sie es oben mit einem Link!"
  },
  pt: {
    appTitle: "Assistente de Notícias",
    tagline: "Vá direto ao ponto. Obtenha resumos instantâneos de qualquer artigo de notícias.",
    inputPlaceholder: "Cole o URL de um artigo de notícias aqui...",
    summarizeBtn: "Resumir Artigo",
    summarizingBtn: "Analisando...",
    summaryTitle: "Principais Pontos",
    sourceReadMore: "Ler original em",
    authors: "Por",
    published: "Publicado em",
    errorInvalidUrl: "Insira um URL válido (http:// ou https://).",
    errorApi: "Falha ao extrair o resumo. O site pode estar bloqueando o acesso.",
    recentSummaries: "Resumos Recentes",
    noRecent: "Nenhum resumo recente ainda. Tente resumir um link acima!"
  },
  zh: {
    appTitle: "新闻摘要助手",
    tagline: "直击要点。即刻获取任何新闻文章的智能摘要。",
    inputPlaceholder: "在此粘贴新闻文章的 URL...",
    summarizeBtn: "生成摘要",
    summarizingBtn: "分析中...",
    summaryTitle: "核心要点",
    sourceReadMore: "阅读原文于",
    authors: "作者",
    published: "发布于",
    errorInvalidUrl: "请输入有效的 URL (http:// 或 https://)。",
    errorApi: "提取摘要失败。网站可能阻止了访问，或者内容不是标准文章。",
    recentSummaries: "最近摘要",
    noRecent: "暂无最新摘要。尝试在上方总结链接！"
  },
  ja: {
    appTitle: "ニュース要約アシスタント",
    tagline: "要点をすぐに把握。あらゆるニュース記事の要約を即座に取得します。",
    inputPlaceholder: "ここにニュース記事のURLを貼り付けてください...",
    summarizeBtn: "要約する",
    summarizingBtn: "分析中...",
    summaryTitle: "主なポイント",
    sourceReadMore: "元の記事を読む",
    authors: "著者",
    published: "公開日",
    errorInvalidUrl: "有効なURL（http:// または https://）を入力してください。",
    errorApi: "要約の抽出に失敗しました。サイトがアクセスをブロックしているか、記事の形式ではありません。",
    recentSummaries: "最近の要約",
    noRecent: "最近の要約はまだありません。上のリンクから要約を試してください！"
  }
};

export const getBrowserLanguage = () => {
  const saved = localStorage.getItem('finflow_lang'); // Reusing user pref key mentally for consistency
  if (saved && translations[saved]) return saved;
  
  const browserLang = navigator.language.split('-')[0];
  return translations[browserLang] ? browserLang : 'en';
};

export const t = (lang, key) => {
  return translations[lang]?.[key] || translations['en'][key] || key;
};
