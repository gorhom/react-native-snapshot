import { createContext } from 'react'

type SnapshotContextType = {
  store: React.RefObject<Record<string, number>>
  register: (id: string, node: number) => void
  unregister: (id: string) => void
} | null

export const SnapshotContext = createContext<SnapshotContextType>(null)
