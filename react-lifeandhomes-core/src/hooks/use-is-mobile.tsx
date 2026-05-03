import { useMediaQuery } from '@uidotdev/usehooks'

/**
 * A hook to determine if the device is mobile based on window width.
 * It sets `isMobile` to true if the width is less than 768 pixels.
 *
 * Uses the useMediaQuery hook from @uidotdev/usehooks.
 */
export function useIsMobile() {
  // The useMediaQuery hook returns true if the media query matches
  // Here we check if the screen width is less than 768px
  return useMediaQuery('(max-width: 767px)')
}
