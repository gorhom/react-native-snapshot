import { useShowcaseTheme } from '@gorhom/showcase-template'
import { useMemo } from 'react'
import { View } from 'react-native'

export function Divider() {
  const { colors } = useShowcaseTheme()

  const style = useMemo(
    () => ({
      height: 1,
      backgroundColor: colors.border,
      marginVertical: 24,
    }),
    [colors]
  )

  return <View style={style} />
}
