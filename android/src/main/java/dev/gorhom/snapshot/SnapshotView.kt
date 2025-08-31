package dev.gorhom.snapshot

import android.content.Context
import android.graphics.Bitmap
import androidx.core.graphics.drawable.toDrawable
import com.facebook.react.views.view.ReactViewGroup

class SnapshotView(context: Context?) : ReactViewGroup(context) {
  fun setBackgroundBitmap(bitmap: Bitmap, context: Context) {
    val drawable = bitmap.toDrawable(context.resources)
    background = drawable
  }
}
