import React, { useContext, useImperativeHandle, useRef } from 'react'
import { findNodeHandle, type View } from 'react-native'
import { SnapshotContext } from '../contexts/SnapshotContext'
import SnapshotViewNative, {
  Commands,
  type NativeProps,
} from './SnapshotViewNativeComponent'

/**
 * Defines the set of methods available for capturing snapshots within the SnapshotView component.
 *
 * @remarks
 * These methods provide various ways to capture snapshots of UI elements or the entire screen,
 * using different references such as node handles, unique IDs, or React refs.
 */
export type SnapshotViewMethods = {
  /**
   * Captures a snapshot of a view identified by its native node handle.
   *
   * @param sourceNode - The native node handle of the view to snapshot.
   */
  snapshotByNode: (sourceNode: number) => void
  /**
   * Captures a snapshot of a view identified by a unique string ID.
   *
   * @param sourceId - The unique identifier of the view to snapshot.
   */
  snapshotById: (sourceId: string) => void
  /**
   * Captures a snapshot of a view using a React ref to the target view.
   *
   * @param sourceRef - A React ref object pointing to the view to snapshot.
   */
  snapshotByRef(sourceRef: React.RefObject<any>): void
  /**
   * Captures a snapshot of the entire screen.
   */
  snapshotScreen: () => void
}

export type SnapshotViewProps = {
  id?: string
  ref?: React.RefObject<SnapshotViewMethods | null>
} & NativeProps

export function SnapshotView({
  id,
  ref: providedRef,
  // @ts-ignore
  children: _children,
  ...props
}: SnapshotViewProps): React.FC<SnapshotViewProps> {
  //#region ref
  const ref = useRef<View>(null)
  //#endregion

  //#region context
  const context = useContext(SnapshotContext)
  //#endregion

  //#region effects
  useImperativeHandle(
    providedRef,
    () => ({
      snapshotById: (sourceId: string) => {
        if (!ref.current) {
          return
        }

        if (!sourceId) {
          console.warn('sourceId is required')
          return
        }

        const sourceNode = context?.store.current[sourceId]

        if (!sourceNode) {
          console.warn(`No node found for id: ${sourceId}`)
          return
        }

        Commands.snapshot(ref.current, sourceNode)
      },
      snapshotByNode: (sourceNode: number) => {
        if (!ref.current) {
          return
        }
        Commands.snapshot(ref.current, sourceNode)
      },
      snapshotByRef: (sourceRef: React.RefObject<View | null>) => {
        if (!ref.current || !sourceRef.current) {
          return
        }

        const sourceNode = findNodeHandle(sourceRef.current)
        if (!sourceNode) {
          console.warn('No node found for the provided ref')
          return
        }

        Commands.snapshot(ref.current, sourceNode)
      },
      snapshotScreen: () => {
        if (!ref.current) {
          return
        }
        Commands.snapshotScreen(ref.current)
      },
    }),
    [context]
  )
  //#endregion

  // @ts-ignore
  return <SnapshotViewNative ref={ref} {...props} />
}
