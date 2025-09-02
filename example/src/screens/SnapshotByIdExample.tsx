import {
  SnapshotableView,
  SnapshotView,
  type SnapshotViewMethods,
} from '@gorhom/snapshot'
import { useCallback, useRef, useState } from 'react'
import { PixelRatio, StyleSheet, View } from 'react-native'
import { Button } from '../components/Button'
import { Divider } from '../components/Divider'
import { Text } from '../components/Text'
import { withProvider } from '../utils/withProvider'

function SnapshotByIdExample({}) {
  //#region refs
  const snapshotRef = useRef<SnapshotViewMethods>(null)
  //#endregion

  //#region callbacks
  const handleSnapshotPress = useCallback(() => {
    snapshotRef.current?.snapshotById('source')
  }, [])
  //#endregion

  const [layout, setLayout] = useState({ width: 'auto', height: 'auto' })

  return (
    <View style={styles.container}>
      <Button onPress={handleSnapshotPress}>Snapshot</Button>

      <SnapshotableView id="source" style={[styles.card]}>
        <Text variant="h1">Your Content Here!</Text>
        <Text variant="p">
          Nunc eu porta urna. Nulla facilisi. Curabitur facilisis sed justo a
          tincidunt. Fusce condimentum purus at enim faucibus molestie. In
          consectetur ligula ex, quis lacinia urna varius in.
        </Text>
      </SnapshotableView>
      <Divider />
      <SnapshotView
        id="test"
        ref={snapshotRef}
        onError={(payload) => console.log(payload)}
        onSnapshot={(payload) => {
          console.log('onSnapshot', payload.nativeEvent)
          setLayout({
            // width: payload.nativeEvent.width / PixelRatio.get(),
            // height: payload.nativeEvent.height / PixelRatio.get(),

            width: payload.nativeEvent.width,
            height: payload.nativeEvent.height,
          })
        }}
        style={[
          styles.snapshotView,
          { width: layout.width, height: layout.height },
        ]}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {},
  snapshotView: {
    borderColor: 'white',
    borderStyle: 'dashed',
    borderWidth: 1,
  },
})

export default withProvider(SnapshotByIdExample)
