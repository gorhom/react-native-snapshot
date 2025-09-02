import { ShowcaseButton, ShowcaseLabel } from '@gorhom/showcase-template'

type ButtonProps = {
  children: string
  onPress?: () => void
}

export function Button({ children, onPress }: ButtonProps) {
  return (
    <ShowcaseButton onPress={onPress!}>
      <ShowcaseLabel>{children}</ShowcaseLabel>
    </ShowcaseButton>
  )
}
