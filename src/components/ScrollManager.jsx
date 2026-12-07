import { useMotionScrollRestoration } from '../animations/reactMotion'

/** Reset scroll on route change (or jump to #hash targets). */
export default function ScrollManager() {
  useMotionScrollRestoration()
  return null
}
