import { useRef } from 'react';
import { NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { useApp } from '@/src/context/app-context';

export function useHideChatbotOnScroll() {
  const { setIsChatbotVisible } = useApp();
  const prevOffset = useRef(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const currentOffset = event.nativeEvent.contentOffset.y;
    if (currentOffset > prevOffset.current + 10) {
      setIsChatbotVisible(false);
    } else if (currentOffset < prevOffset.current - 10) {
      setIsChatbotVisible(true);
    }
    prevOffset.current = currentOffset;
  };

  return handleScroll;
}
