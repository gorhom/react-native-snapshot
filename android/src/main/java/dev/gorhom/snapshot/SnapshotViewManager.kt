package dev.gorhom.snapshot

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.view.View
import androidx.core.graphics.createBitmap
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.UIManager
import com.facebook.react.module.annotations.ReactModule
import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext
import com.facebook.react.uimanager.UIManagerHelper
import com.facebook.react.uimanager.ViewManagerDelegate
import com.facebook.react.uimanager.common.UIManagerType
import com.facebook.react.viewmanagers.SnapshotViewManagerDelegate
import com.facebook.react.viewmanagers.SnapshotViewManagerInterface

@ReactModule(name = SnapshotViewManager.NAME)
class SnapshotViewManager(private val reactContext: ReactApplicationContext) : SimpleViewManager<SnapshotView>(),
  SnapshotViewManagerInterface<SnapshotView> {

  companion object {
    const val NAME = "SnapshotView"
  }
  private val mDelegate: ViewManagerDelegate<SnapshotView>

  init {
    mDelegate = SnapshotViewManagerDelegate(this)
  }

  //#region SimpleViewManager
  override fun getDelegate(): ViewManagerDelegate<SnapshotView>? {
    return mDelegate
  }

  override fun getName(): String {
    return NAME
  }

  public override fun createViewInstance(context: ThemedReactContext): SnapshotView {
    return SnapshotView(context)
  }
  //#endregion

  //#region SnapshotViewManagerDelegate
  override fun snapshot(view: SnapshotView, sourceNode: Int) {
    val uiManager: UIManager = UIManagerHelper.getUIManager(reactContext,
      UIManagerType.FABRIC)
      ?: return
    val sourceView: View = uiManager.resolveView(sourceNode) ?: return

    val bitmap = SnapshotHelper.snapshotView(sourceView)
    view.setBackgroundBitmap(bitmap, reactContext)
  }

  override fun snapshotScreen(view: SnapshotView) {
    val rootView: View = reactContext.currentActivity?.window?.decorView?.rootView ?: return

    val bitmap = SnapshotHelper.snapshotView(rootView)
    view.setBackgroundBitmap(bitmap, reactContext)
  }
  //#endregion

}
