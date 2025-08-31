import { type ComponentProps, useCallback, useMemo, useRef } from 'react'
import type { View } from 'react-native'
import { SnapshotContext } from '../contexts/SnapshotContext'

type SnapshotProviderProps = {} & ComponentProps<typeof View>

export function SnapshotProvider({ children }: SnapshotProviderProps) {
  //#region state
  const storeRef = useRef<Record<string, number>>({})
  //#endregion

  //#region methods
  const register = useCallback(function register(id: string, node: number) {
    console.log('SnapshotProvider::register', id, node)
    storeRef.current[id] = node
  }, [])
  const unregister = useCallback(function unregister(id: string) {
    console.log('SnapshotProvider::unregister', id)
    delete storeRef.current[id]
  }, [])
  //#endregion

  //#region variables
  const contextValue = useMemo(
    () => ({
      store: storeRef,
      register,
      unregister,
    }),
    [register, unregister]
  )
  //#endregion

  return (
    <SnapshotContext.Provider value={contextValue}>
      {children}
    </SnapshotContext.Provider>
  )
}
