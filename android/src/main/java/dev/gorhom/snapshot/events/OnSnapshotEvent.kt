package dev.gorhom.snapshot.events

import com.facebook.react.bridge.WritableMap
import com.facebook.react.uimanager.events.Event

class OnSnapshotEvent(
  surfaceId: Int,
  viewId: Int,
  private val payload: WritableMap
) : Event<OnSnapshotEvent>(surfaceId, viewId) {
  override fun getEventName() = "onSnapshot"
  override fun getEventData() = payload
}
