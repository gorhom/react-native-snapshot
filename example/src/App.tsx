import { ShowcaseApp } from '@gorhom/showcase-template'
import { StyleSheet } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { description, version } from '../../package.json'
import { screens } from './screens'

const author = {
  username: 'Mo Gorhom',
  url: 'https://gorhom.dev',
}

export default () => (
  <GestureHandlerRootView style={styles.container}>
    <ShowcaseApp
      name="Snapshot"
      description={description}
      version={version}
      author={author}
      data={screens}
    />
  </GestureHandlerRootView>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})
