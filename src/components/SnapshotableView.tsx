import { type ComponentProps, useContext, useEffect, useRef } from 'react'
import { findNodeHandle, View } from 'react-native'
import { SnapshotContext } from '../contexts/SnapshotContext'

export type SnapshotableViewProps = {
  id: string
} & ComponentProps<typeof View>

export function SnapshotableView({
  id,
  children,
  ...rest
}: SnapshotableViewProps) {
  //#region refs
  const ref = useRef<View>(null)
  //#endregion

  //#region hooks
  const context = useContext(SnapshotContext)
  //#endregion

  //#region effects
  useEffect(() => {
    if (!ref.current) {
      console.warn('SnapshotableView::viewRef not found')
      return
    }

    const viewNode = findNodeHandle(ref.current)
    if (!viewNode) {
      console.warn('SnapshotableView::viewNode not found', { viewNode })
      return
    }

    context?.register(id, viewNode)
    return () => {
      context?.unregister(id)
    }
  }, [id, context])
  //#endregion
  return (
    <View ref={ref} {...rest} collapsable={false}>
      {children}
    </View>
  )
}
