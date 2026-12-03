// Trasforma una pagina HTML di mappa in un PDF A4 orizzontale da stampare (motore WebKit di macOS).
// Uso: osascript -l JavaScript strumenti/html-in-pdf.js <mappa.html> <uscita.pdf> [pagine]
// La pagina HTML deve avere ogni pagina grande 1190x842 px (A4 orizzontale), una sotto l'altra.
ObjC.import('WebKit'); ObjC.import('AppKit'); ObjC.import('PDFKit');
const W = 1190.55, H = 841.89;
function spin(cond, max){ const t0 = Date.now(); while(!cond() && Date.now() - t0 < max) $.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(0.05)); }
function run(argv){
  const [src, out] = argv, pages = parseInt(argv[2] || "1");
  $.NSApplication.sharedApplication;
  const wv = $.WKWebView.alloc.initWithFrameConfiguration($.NSMakeRect(0, 0, W, H * pages), $.WKWebViewConfiguration.alloc.init);
  const url = $.NSURL.fileURLWithPath(src);
  wv.loadFileURLAllowingReadAccessToURL(url, url.URLByDeletingLastPathComponent);
  spin(() => !wv.isLoading, 20000);
  spin(() => false, 1500); // tempo per i font
  const doc = $.PDFDocument.alloc.init;
  for (let p = 0; p < pages; p++){
    const cfg = $.WKPDFConfiguration.alloc.init;
    cfg.rect = $.NSMakeRect(0, H * p, W, H);
    let data = null, done = false;
    wv.createPDFWithConfigurationCompletionHandler(cfg, (d, e) => { data = d; done = true; });
    spin(() => done, 20000);
    if (!data || data.isNil()) throw new Error("PDF non creato, pagina " + (p + 1));
    const one = $.PDFDocument.alloc.initWithData(data);
    doc.insertPageAtIndex(one.pageAtIndex(0), doc.pageCount);
  }
  doc.writeToFile(out);
  return out + " (" + doc.pageCount + " pagine)";
}
