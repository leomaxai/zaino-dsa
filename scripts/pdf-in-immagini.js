ObjC.import('PDFKit'); ObjC.import('AppKit');
function run(argv){
  const [pdf, outDir, base] = argv;
  const doc = $.PDFDocument.alloc.initWithURL($.NSURL.fileURLWithPath(pdf));
  const out = [];
  for (let i = 0; i < doc.pageCount; i++){
    const page = doc.pageAtIndex(i);
    const b = page.boundsForBox($.kPDFDisplayBoxMediaBox);
    const sc = 1800 / Math.max(b.size.width, b.size.height);
    const w = Math.round(b.size.width*sc), h = Math.round(b.size.height*sc);
    const img = page.thumbnailOfSizeForBox($.NSMakeSize(w, h), $.kPDFDisplayBoxMediaBox);
    const rep = $.NSBitmapImageRep.imageRepWithData(img.TIFFRepresentation);
    const data = rep.representationUsingTypeProperties($.NSBitmapImageFileTypeJPEG, $({NSImageCompressionFactor: 0.85}));
    const p = `${outDir}/${base}-${i+1}.jpg`;
    data.writeToFileAtomically(p, true); out.push(p);
  }
  return out.join("\n");
}
