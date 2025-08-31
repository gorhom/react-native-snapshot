import type { ViewProps } from 'react-native'
import type { Int32 } from 'react-native/Libraries/Types/CodegenTypes'
import codegenNativeCommands from 'react-native/Libraries/Utilities/codegenNativeCommands'
import codegenNativeComponent, {
  type NativeComponentType,
} from 'react-native/Libraries/Utilities/codegenNativeComponent'

export interface NativeProps extends ViewProps {}

interface NativeCommands {
  snapshot: (
    viewRef: React.ElementRef<NativeComponentType<NativeProps>>,
    sourceNode: Int32
  ) => void
  snapshotScreen(
    viewRef: React.ElementRef<NativeComponentType<NativeProps>>
  ): void
}

export const Commands: NativeCommands = codegenNativeCommands<NativeCommands>({
  supportedCommands: ['snapshot', 'snapshotScreen'],
})

export default codegenNativeComponent<NativeProps>('SnapshotView')
