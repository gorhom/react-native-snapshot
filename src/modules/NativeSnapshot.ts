import type { TurboModule } from 'react-native'
import { TurboModuleRegistry } from 'react-native'

export interface Spec extends TurboModule {
  snapshot(source: number, target: number): void
  snapshotScreen(target: number): void
}

export default TurboModuleRegistry.getEnforcing<Spec>('Snapshot')
