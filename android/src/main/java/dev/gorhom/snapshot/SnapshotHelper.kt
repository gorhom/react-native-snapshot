package dev.gorhom.snapshot

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.view.View
import androidx.core.graphics.createBitmap

/**
 * A helper object for capturing snapshots of Views.
 */
object SnapshotHelper {

  /**
   * Captures a snapshot of the given View and returns it as a Bitmap.
   * The resulting bitmap is trimmed to remove any transparent borders.
   * @param source The View to capture.
   * @return A Bitmap representing the snapshot of the View.
   */
  fun snapshotView(source: View): Bitmap {
    val bitmap = createBitmap(source.width, source.height)
    bitmap.eraseColor(Color.TRANSPARENT)
    val canvas = Canvas(bitmap)
    canvas.drawColor(Color.TRANSPARENT)
    source.draw(canvas)
    return trimBitmap(bitmap)
  }

  /**
   * Trims the transparent borders from a Bitmap.
   * @param source The Bitmap to trim.
   * @return A new Bitmap with transparent borders removed, or the original Bitmap if no trimming was necessary.
   */
  private fun trimBitmap(source: Bitmap): Bitmap {
    var firstX = 0
    var firstY = 0
    var lastX = source.getWidth()
    var lastY = source.getHeight()
    val pixels = IntArray(source.getWidth() * source.getHeight())
    source.getPixels(pixels, 0, source.getWidth(), 0, 0, source.getWidth(), source.getHeight())
    loop@ for (x in 0..<source.getWidth()) {
      for (y in 0..<source.getHeight()) {
        if (pixels[x + (y * source.getWidth())] != Color.TRANSPARENT) {
          firstX = x
          break@loop
        }
      }
    }
    loop@ for (y in 0..<source.getHeight()) {
      for (x in firstX..<source.getWidth()) {
        if (pixels[x + (y * source.getWidth())] != Color.TRANSPARENT) {
          firstY = y
          break@loop
        }
      }
    }
    loop@ for (x in source.getWidth() - 1 downTo firstX) {
      for (y in source.getHeight() - 1 downTo firstY) {
        if (pixels[x + (y * source.getWidth())] != Color.TRANSPARENT) {
          lastX = x
          break@loop
        }
      }
    }
    loop@ for (y in source.getHeight() - 1 downTo firstY) {
      for (x in source.getWidth() - 1 downTo firstX) {
        if (pixels[x + (y * source.getWidth())] != Color.TRANSPARENT) {
          lastY = y
          break@loop
        }
      }
    }
    return Bitmap.createBitmap(source, firstX, firstY, lastX - firstX, lastY - firstY)
  }
}
