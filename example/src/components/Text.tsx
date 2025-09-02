import { ShowcaseLabel, useShowcaseTheme } from '@gorhom/showcase-template'
import { useMemo } from 'react'
import { type TextProps as RNTextProps, type TextStyle } from 'react-native'

type TextProps = {
  variant: 'h1' | 'p'
} & RNTextProps

export function Text({ variant, children }: TextProps) {
  const { colors } = useShowcaseTheme()

  const style = useMemo<TextStyle>(
    () => ({
      color: variant === 'h1' ? colors.text : colors.secondaryText,
      fontWeight: variant === 'h1' ? '900' : '300',
      fontSize: variant === 'h1' ? 46 : 18,
      textTransform: variant === 'h1' ? 'uppercase' : 'none',
      marginBottom: variant === 'h1' ? 8 : 'auto',
    }),
    [variant, colors]
  )

  return <ShowcaseLabel style={style}>{children}</ShowcaseLabel>
}
