import {
  SnapshotableView,
  SnapshotProvider,
  SnapshotView,
  type SnapshotViewMethods,
} from '@gorhom/snapshot'
import { useCallback, useContext, useRef } from 'react'
import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import { SnapshotContext } from '../../src/contexts/SnapshotContext'

function App() {
  //#region refs
  const targetRef = useRef<SnapshotViewMethods>(null)
  const sourceRef = useRef<View>(null)
  const context = useContext(SnapshotContext)
  //#endregion

  const handleSnapshotByIdPress = useCallback(function handleScreenshotPress() {
    targetRef.current?.snapshotById('text-box')
  }, [])

  const handleSnapshotByRefPress = useCallback(
    function handleScreenshotPress() {
      targetRef.current?.snapshotByRef(sourceRef)
    },
    []
  )

  const handleSnapshotFullScreenPress = useCallback(
    function handleScreenshotPress() {
      // const targetNode = findNodeHandle(targetRef.current);
      const sourceNode = context?.store.current['text-box']
      if (!sourceNode) {
        console.log('sourceNode not found')
        return
      }

      targetRef.current?.snapshotScreen()
      console.log('snapshot screen')
      // SnapshotModule.snapshot(sourceNode, targetNode);
    },
    []
  )

  return (
    <View style={styles.container}>
      {/* <SnapshotView
        ref={targetRef}
        style={styles.previewFullScreen}
      /> */}
      <View style={styles.boxContainer}>
        <SnapshotableView id="text-box" style={styles.box1}>
          <Text style={styles.text}>
            leporsom is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the. 1500s, when an unknown printer took a galley of type
            and scrambled it to
          </Text>
        </SnapshotableView>
        <View ref={sourceRef} style={styles.box2}>
          <Text style={styles.text}>
            leporsom is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the. 1500s, when an unknown printer took a galley of type
            and scrambled it to
          </Text>
        </View>
        <SnapshotView ref={targetRef} id="to" style={styles.previewBox} />
      </View>
      <Button title="Snapshot By Id" onPress={handleSnapshotByIdPress} />
      <Button title="Snapshot By Ref" onPress={handleSnapshotByRefPress} />
      <Button title="Snapshot Screen" onPress={handleSnapshotFullScreenPress} />
      <TextInput style={{ height: 50, width: 200 }} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: 'grey',
  },
  boxContainer: {
    gap: 10,
    flexDirection: 'row',
  },
  box1: {
    width: 60,
    height: 60,
    borderColor: 'white',
    borderWidth: StyleSheet.hairlineWidth,
    backgroundColor: 'blue',
    borderRadius: 12,
    overflow: 'hidden',
    boxSizing: 'content-box',
  },
  box2: {
    width: 60,
    height: 60,
    borderColor: 'white',
    borderWidth: StyleSheet.hairlineWidth,
    backgroundColor: 'red',
    borderRadius: 12,
    overflow: 'hidden',
    boxSizing: 'content-box',
  },
  previewBox: {
    width: 60,
    height: 60,
    backgroundColor: 'red',
  },
  text: {
    position: 'absolute',
    fontSize: 10,
    lineHeight: 10,
    color: 'white',
  },
  previewFullScreen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',

    // transform: [{ scale: 0.5 }],
    transformOrigin: 'top center',
  },
})

export default () => (
  <SnapshotProvider>
    <App />
  </SnapshotProvider>
)
