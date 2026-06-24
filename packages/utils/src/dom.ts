export function onIntersection(
  el: Element,
  callback: (entry: IntersectionObserverEntry) => void,
  options?: IntersectionObserverInit
): IntersectionObserver {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(callback)
  }, options)
  observer.observe(el)
  return observer
}

export function onResize(
  el: Element,
  callback: (entry: ResizeObserverEntry) => void
): ResizeObserver {
  const observer = new ResizeObserver((entries) => {
    entries.forEach(callback)
  })
  observer.observe(el)
  return observer
}

export function getRect(el: Element): DOMRect {
  return el.getBoundingClientRect()
}
