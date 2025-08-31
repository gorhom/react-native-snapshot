import { useCallback, useContext } from 'react'
import { SnapshotContext } from '../contexts/SnapshotContext'
import SnapshotModule from '../modules/NativeSnapshot'

export function useSnapshot() {
  //#region context
  const context = useContext(SnapshotContext)
  //#endregion

  if (context === null) {
    throw (
      'Could not find SnapshotContext!\n Please ensure to add `SnapshotProvider`' +
      'at the root of your application.'
    )
  }

  //#region methods
  const snapshotById = useCallback(
    function snapshotById(sourceId: string, targetId: string) {
      const sourceNode = context.store.current[sourceId]
      if (!sourceNode) {
        // @todo add error message
        return
      }

      const targetNode = context.store.current[targetId]
      if (!targetNode) {
        // @todo add error message
        return
      }

      SnapshotModule.snapshot(sourceNode, targetNode)
    },
    [context.store]
  )
  const snapshotByNode = useCallback(function snapshotByNode(
    sourceNode: number,
    targetNode: number
  ) {
    SnapshotModule.snapshot(sourceNode, targetNode)
  }, [])

  const snapshotScreen = useCallback(function snapshot() {}, [])
  //#endregion

  return {
    snapshotById,
    snapshotByNode,
    snapshotScreen,
  }
}
