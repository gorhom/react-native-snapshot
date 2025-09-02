package dev.gorhom.snapshot

import android.view.View
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContext
import com.facebook.react.bridge.UIManager
import com.facebook.react.module.annotations.ReactModule
import com.facebook.react.uimanager.PixelUtil
import com.facebook.react.uimanager.PixelUtil.pxToDp
import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext
import com.facebook.react.uimanager.UIManagerHelper
import com.facebook.react.uimanager.ViewManagerDelegate
import com.facebook.react.uimanager.common.UIManagerType
import com.facebook.react.viewmanagers.SnapshotViewManagerDelegate
import com.facebook.react.viewmanagers.SnapshotViewManagerInterface
import dev.gorhom.snapshot.events.OnErrorEvent
import dev.gorhom.snapshot.events.OnSnapshotEvent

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

  override fun recycleView(reactContext: ThemedReactContext, view: SnapshotView): SnapshotView? {
    view.recycleView()
    return super.recycleView(reactContext, view)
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
    val sourceView: View = uiManager.resolveView(sourceNode) ?: run {
      emitErrorEvent(view, "failed to locate source node ($sourceNode)!")
      return
    }

    val (bitmap, width, height) = SnapshotHelper.snapshotView(sourceView)
    view.setBackgroundBitmap(bitmap, reactContext)
    emitSnapshotEvent(view, width, height)
  }

  override fun snapshotScreen(view: SnapshotView) {
    val rootView: View = reactContext.currentActivity?.window?.decorView?.rootView ?: return

    val (bitmap, width, height) = SnapshotHelper.snapshotView(rootView)
    view.setBackgroundBitmap(bitmap, reactContext)
    emitSnapshotEvent(view, width, height)
  }
  //#endregion

  //#region private
  private fun emitSnapshotEvent(view: SnapshotView, width: Int, height: Int) {
    val reactContext = reactContext as ReactContext
    val surfaceId = UIManagerHelper.getSurfaceId(reactContext)
    val eventDispatcher = UIManagerHelper.getEventDispatcherForReactTag(reactContext, view.id) ?: return
    val payload =
      Arguments.createMap().apply {
        putDouble("width", width.pxToDp().toDouble())
        putDouble("height", height.pxToDp().toDouble())
      }
    val event = OnSnapshotEvent(surfaceId, view.id, payload)
    eventDispatcher.dispatchEvent(event)
  }

  private fun emitErrorEvent(view: SnapshotView, message: String) {
    val reactContext = reactContext as ReactContext
    val surfaceId = UIManagerHelper.getSurfaceId(reactContext)
    val eventDispatcher = UIManagerHelper.getEventDispatcherForReactTag(reactContext, view.id) ?: return
    val payload =
      Arguments.createMap().apply {
        putString("message", message)
      }
    val event = OnErrorEvent(surfaceId, view.id, payload)
    eventDispatcher.dispatchEvent(event)
  }
  //#endregion
}
