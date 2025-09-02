import { SnapshotProvider } from '@gorhom/snapshot'
import type { FC } from 'react'

export const withProvider = (Component: FC) => () => (
  <SnapshotProvider>
    <Component />
  </SnapshotProvider>
)
