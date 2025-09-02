import { SnapshotView, type SnapshotViewMethods } from '@gorhom/snapshot'
import { useCallback, useRef } from 'react'
import { findNodeHandle, StyleSheet, View } from 'react-native'
import { Button } from '../components/Button'
import { Divider } from '../components/Divider'
import { Text } from '../components/Text'
import { withProvider } from '../utils/withProvider'

function SnapshotByNodeExample({}) {
  //#region refs
  const sourceRef = useRef<View>(null)
  const snapshotRef = useRef<SnapshotViewMethods>(null)
  //#endregion

  //#region callbacks
  const handleSnapshotPress = useCallback(() => {
    const sourceNode = findNodeHandle(sourceRef.current)
    if (!sourceNode) {
      return
    }

    snapshotRef.current?.snapshotByNode(sourceNode)
  }, [])
  //#endregion

  return (
    <View style={styles.container}>
      <Button onPress={handleSnapshotPress}>Snapshot</Button>

      <View ref={sourceRef} style={[styles.card]} collapsable={false}>
        <Text variant="h1">Your Content Here!</Text>
        <Text variant="p">
          Nunc eu porta urna. Nulla facilisi. Curabitur facilisis sed justo a
          tincidunt. Fusce condimentum purus at enim faucibus molestie. In
          consectetur ligula ex, quis lacinia urna varius in.
        </Text>
      </View>
      <Divider />
      <SnapshotView
        id="test"
        ref={snapshotRef}
        style={[styles.card, styles.snapshotView]}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    height: 250,
  },
  snapshotView: {
    borderColor: 'white',
    borderStyle: 'dashed',
  },
})

export default withProvider(SnapshotByNodeExample)
