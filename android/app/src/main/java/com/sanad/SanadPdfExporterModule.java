package com.sanad;

import android.content.Intent;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Typeface;
import android.graphics.pdf.PdfDocument;
import android.text.Layout;
import android.text.StaticLayout;
import android.text.TextDirectionHeuristics;
import android.text.TextPaint;
import android.text.TextUtils;
import android.net.Uri;

import androidx.core.content.FileProvider;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReadableMap;
import com.facebook.react.bridge.ReadableArray;

import java.io.File;
import java.io.FileOutputStream;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

public class SanadPdfExporterModule extends ReactContextBaseJavaModule {
  private static final int PAGE_WIDTH = 595;
  private static final int PAGE_HEIGHT = 842;
  private static final int MARGIN = 44;
  private final ReactApplicationContext reactContext;

  public SanadPdfExporterModule(ReactApplicationContext context) {
    super(context);
    reactContext = context;
  }

  @Override
  public String getName() {
    return "SanadPdfExporter";
  }

  private Paint textPaint(float size, int color, boolean bold) {
    Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
    paint.setTypeface(Typeface.create(Typeface.SANS_SERIF, bold ? Typeface.BOLD : Typeface.NORMAL));
    paint.setTextSize(size);
    paint.setColor(color);
    return paint;
  }

  private StaticLayout layoutText(String text, float width, float size, boolean rtl, boolean bold) {
    TextPaint paint = new TextPaint(Paint.ANTI_ALIAS_FLAG);
    paint.setTypeface(Typeface.create(Typeface.SANS_SERIF, bold ? Typeface.BOLD : Typeface.NORMAL));
    paint.setTextSize(size);
    paint.setColor(Color.rgb(38, 62, 52));
    StaticLayout.Builder builder = StaticLayout.Builder.obtain(
        text == null ? "" : text,
        0,
        text == null ? 0 : text.length(),
        paint,
        Math.max(1, (int) width)
      )
      .setAlignment(rtl ? Layout.Alignment.ALIGN_OPPOSITE : Layout.Alignment.ALIGN_NORMAL)
      .setIncludePad(false)
      .setLineSpacing(1.5f, 1.0f)
      .setMaxLines(Integer.MAX_VALUE)
      .setTextDirection(rtl ? TextDirectionHeuristics.RTL : TextDirectionHeuristics.FIRSTSTRONG_LTR);
    return builder.build();
  }

  private void startPageOrLayout(PdfDocument document, Canvas canvas, Paint paint) {
  }

  private void drawWatermark(Canvas canvas, boolean rtl) {
    canvas.save();
    Paint paint = textPaint(24, Color.argb(55, 34, 102, 74), true);
    paint.setTypeface(Typeface.create(Typeface.SANS_SERIF, Typeface.BOLD));
    canvas.rotate(-35, PAGE_WIDTH / 2f, PAGE_HEIGHT / 2f);
    float textWidth = paint.measureText("DEMO - UNOFFICIAL");
    canvas.drawText("DEMO - UNOFFICIAL", (PAGE_WIDTH - textWidth) / 2f, PAGE_HEIGHT / 2f, paint);
    canvas.restore();
  }

  private void drawPageHeader(Canvas canvas, boolean rtl, String title, String referenceLabel, String referenceValue) {
    Paint green = textPaint(9, Color.rgb(34, 102, 74), true);
    canvas.drawText("SANAD", rtl ? PAGE_WIDTH - MARGIN : MARGIN, 28, green);
    StaticLayout titleLayout = layoutText(title, PAGE_WIDTH - (MARGIN * 2), 18, rtl, true);
    canvas.save();
    canvas.translate(MARGIN, 36);
    titleLayout.draw(canvas);
    canvas.restore();
  }

  private float drawLayout(Canvas canvas, StaticLayout layout, float x, float y) {
    canvas.save();
    canvas.translate(x, y);
    layout.draw(canvas);
    canvas.restore();
    return y + layout.getHeight();
  }

  @ReactMethod
  public void generateIncidentSummary(ReadableMap document, Promise promise) {
    PdfDocument pdfDocument = null;
    try {
      String locale = document.hasKey("locale") ? document.getString("locale") : "fr";
      boolean rtl = "ar".equals(locale);
      String title = document.getString("title");
      String generatedLabel = document.getString("generatedLabel");
      String generatedDate = document.getString("generatedDate");
      String referenceLabel = document.getString("referenceLabel");
      String referenceValue = document.getString("referenceValue");
      String personalRecordLabel = document.hasKey("personalRecordLabel")
          ? document.getString("personalRecordLabel")
          : "Personal record";

      File dir = new File(reactContext.getCacheDir(), "sanad-p17");
      if (!dir.exists() && !dir.mkdirs()) throw new IllegalStateException("Unable to create PDF cache directory.");
      for (File existing : dir.listFiles()) {
        if (existing.isFile() && existing.getName().endsWith(".pdf")) existing.delete();
      }
      String stamp = new SimpleDateFormat("yyyyMMdd-HHmmss", Locale.US).format(new Date());
      File output = new File(dir, "sanad-incident-" + referenceValue.replace("#", "").replaceAll("[^0-9]", "") + "-" + stamp + ".pdf");

      pdfDocument = new PdfDocument();
      PdfDocument.PageInfo pageInfo = new PdfDocument.PageInfo.Builder(PAGE_WIDTH, PAGE_HEIGHT, 1).create();
      PdfDocument.Page page = pdfDocument.startPage(pageInfo);
      Canvas canvas = page.getCanvas();
      Paint divider = textPaint(1, Color.rgb(207, 220, 212), false);

      drawPageHeader(canvas, rtl, title, referenceLabel, referenceValue);
      float y = 58;

      Paint smallGreen = textPaint(10, Color.rgb(34, 102, 74), true);
      float referenceWidth = PAGE_WIDTH - (MARGIN * 2);
      StaticLayout referenceLayout = layoutText(referenceLabel + ": " + referenceValue, referenceWidth, 10, rtl, true);
      y = drawLayout(canvas, referenceLayout, MARGIN, y);
      y += 6;
      StaticLayout generatedLayout = layoutText(generatedLabel + ": " + generatedDate, referenceWidth, 9, rtl, false);
      y = drawLayout(canvas, generatedLayout, MARGIN, y);
      y += 12;
      StaticLayout personalRecordLayout = layoutText(personalRecordLabel, referenceWidth, 9, rtl, true);
      y = drawLayout(canvas, personalRecordLayout, MARGIN, y);
      y += 12;

      ReadableArray sections = document.getArray("sections");
      int pageNumber = 1;
      for (int s = 0; s < sections.size(); s++) {
        ReadableMap section = sections.getMap(s);
        String heading = section.getString("heading");
        ReadableArray lines = section.getArray("lines");

        if (y > PAGE_HEIGHT - 120) {
          drawWatermark(canvas, rtl);
          Paint footer = textPaint(8, Color.rgb(100, 112, 106), false);
          canvas.drawText(String.valueOf(pageNumber), PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 20, footer);
          pdfDocument.finishPage(page);
          pageNumber++;
          pageInfo = new PdfDocument.PageInfo.Builder(PAGE_WIDTH, PAGE_HEIGHT, pageNumber).create();
          page = pdfDocument.startPage(pageInfo);
          canvas = page.getCanvas();
          y = 44;
          drawPageHeader(canvas, rtl, title, referenceLabel, referenceValue);
          y = 58;
        }

        canvas.drawText("", MARGIN, y, divider);
        StaticLayout headingLayout = layoutText(heading, PAGE_WIDTH - (MARGIN * 2), 13, rtl, true);
        y = drawLayout(canvas, headingLayout, MARGIN, y);
        y += 8;

        for (int i = 0; i < lines.size(); i++) {
          ReadableMap line = lines.getMap(i);
          String label = line.getString("label");
          String value = line.getString("value");
          String combined = label + ": " + value;
          StaticLayout lineLayout = layoutText(combined, PAGE_WIDTH - (MARGIN * 2), 10, rtl, false);
          int height = lineLayout.getHeight();
          if (y + height + 12 > PAGE_HEIGHT - 44) {
            drawWatermark(canvas, rtl);
            Paint footer = textPaint(8, Color.rgb(100, 112, 106), false);
            canvas.drawText(String.valueOf(pageNumber), PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 20, footer);
            pdfDocument.finishPage(page);
            pageNumber++;
            pageInfo = new PdfDocument.PageInfo.Builder(PAGE_WIDTH, PAGE_HEIGHT, pageNumber).create();
            page = pdfDocument.startPage(pageInfo);
            canvas = page.getCanvas();
            y = 44;
            drawPageHeader(canvas, rtl, title, referenceLabel, referenceValue);
            y = 58;
          }
          y = drawLayout(canvas, lineLayout, MARGIN, y);
          y += 7;
        }
        y += 10;
      }

      if (y > PAGE_HEIGHT - 140) {
        drawWatermark(canvas, rtl);
        Paint footer = textPaint(8, Color.rgb(100, 112, 106), false);
        canvas.drawText(String.valueOf(pageNumber), PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 20, footer);
        pdfDocument.finishPage(page);
        pageNumber++;
        pageInfo = new PdfDocument.PageInfo.Builder(PAGE_WIDTH, PAGE_HEIGHT, pageNumber).create();
        page = pdfDocument.startPage(pageInfo);
        canvas = page.getCanvas();
        y = 44;
        drawPageHeader(canvas, rtl, title, referenceLabel, referenceValue);
        y = 58;
      }

      StaticLayout limitationHeading = layoutText(document.getString("limitationsHeading"), PAGE_WIDTH - (MARGIN * 2), 13, rtl, true);
      y = drawLayout(canvas, limitationHeading, MARGIN, y);
      y += 8;
      ReadableArray limitations = document.getArray("limitations");
      for (int i = 0; i < limitations.size(); i++) {
        StaticLayout limitation = layoutText("• " + limitations.getString(i), PAGE_WIDTH - (MARGIN * 2), 9, rtl, false);
        int height = limitation.getHeight();
        if (y + height + 12 > PAGE_HEIGHT - 44) {
          drawWatermark(canvas, rtl);
          Paint footer = textPaint(8, Color.rgb(100, 112, 106), false);
          canvas.drawText(String.valueOf(pageNumber), PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 20, footer);
          pdfDocument.finishPage(page);
          pageNumber++;
          pageInfo = new PdfDocument.PageInfo.Builder(PAGE_WIDTH, PAGE_HEIGHT, pageNumber).create();
          page = pdfDocument.startPage(pageInfo);
          canvas = page.getCanvas();
          y = 44;
          drawPageHeader(canvas, rtl, title, referenceLabel, referenceValue);
          y = 58;
        }
        y = drawLayout(canvas, limitation, MARGIN, y);
        y += 7;
      }

      drawWatermark(canvas, rtl);
      Paint footer = textPaint(8, Color.rgb(100, 112, 106), false);
      canvas.drawText(String.valueOf(pageNumber), PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 20, footer);
      pdfDocument.finishPage(page);

      try (FileOutputStream stream = new FileOutputStream(output)) {
        pdfDocument.writeTo(stream);
      }
      pdfDocument.close();
      pdfDocument = null;
      promise.resolve(output.getAbsolutePath());
    } catch (Exception error) {
      if (pdfDocument != null) pdfDocument.close();
      promise.reject("SANAD_PDF_GENERATION_ERROR", error.getMessage(), error);
    }
  }

  @ReactMethod
  public void sharePdf(String filePath, Promise promise) {
    try {
      File file = new File(filePath);
      if (!file.isFile()) throw new IllegalArgumentException("PDF file is unavailable.");
      Uri uri = FileProvider.getUriForFile(reactContext, "com.sanad.fileprovider", file);
      Intent share = new Intent(Intent.ACTION_SEND);
      share.setType("application/pdf");
      share.putExtra(Intent.EXTRA_STREAM, uri);
      share.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
      Intent chooser = Intent.createChooser(share, "SANAD");
      chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
      reactContext.startActivity(chooser);
      promise.resolve(true);
    } catch (Exception error) {
      promise.reject("SANAD_PDF_SHARE_ERROR", error.getMessage(), error);
    }
  }

  @ReactMethod
  public void cleanupPdf(String filePath, Promise promise) {
    try {
      File file = new File(filePath);
      if (file.isFile() && file.delete()) promise.resolve(true);
      else promise.resolve(false);
    } catch (Exception error) {
      promise.reject("SANAD_PDF_CLEANUP_ERROR", error.getMessage(), error);
    }
  }
}
