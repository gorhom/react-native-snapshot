package dev.gorhom.snapshot.events

import com.facebook.react.bridge.WritableMap
import com.facebook.react.uimanager.events.Event

class OnErrorEvent(
  surfaceId: Int,
  viewId: Int,
  private val payload: WritableMap
) : Event<OnErrorEvent>(surfaceId, viewId) {
  override fun getEventName() = "onError"
  override fun getEventData() = payload
}
