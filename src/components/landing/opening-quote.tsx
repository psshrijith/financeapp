import { Pressable } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useNextQuote } from '@/hooks/use-next-quote';
import { Txt } from '../ui/txt';

/** A new quote every time the app opens. Tap it to read the next one. */
export function OpeningQuote() {
  const { quote, showNext } = useNextQuote();
  if (!quote) return null;

  return (
    <Pressable onPress={showNext} accessibilityRole="button" accessibilityHint="Shows the next quote" className="max-w-[330px] self-start">
      {/* The key makes each new quote fade in. */}
      <Animated.View key={quote.text} entering={FadeIn.duration(400)}>
        <Txt tone="onBrand">{`“${quote.text}”`}</Txt>
        <Txt variant="small" tone="onBrand" className="mt-1">{quote.author}</Txt>
      </Animated.View>
    </Pressable>
  );
}
