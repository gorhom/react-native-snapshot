package dev.gorhom.snapshot

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.annotations.ReactModule

@ReactModule(name = SnapshotModule.NAME)
class SnapshotModule(reactContext: ReactApplicationContext) :
  NativeSnapshotSpec(reactContext) {

  override fun getName(): String {
    return NAME
  }

  override fun snapshot(source: Double, target: Double) {

  }

  override fun snapshotScreen(target: Double) {

  }

  companion object {
    const val NAME = "Snapshot"
  }
}
