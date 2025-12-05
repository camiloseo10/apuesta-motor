'use client'

import { useEffect, useRef, useState } from 'react'

interface UseLazyLoadOptions {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

export function useLazyLoad({
  threshold = 0.1,
  rootMargin = '50px',
  triggerOnce = true
}: UseLazyLoadOptions = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const [hasTriggered, setHasTriggered] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry && entry.isIntersecting) {
          setIsIntersecting(true)
          if (triggerOnce) {
            setHasTriggered(true)
            observer.unobserve(element)
          }
        } else if (!triggerOnce) {
          setIsIntersecting(false)
        }
      },
      {
        threshold,
        rootMargin
      }
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [threshold, rootMargin, triggerOnce])

  const shouldLoad = triggerOnce ? hasTriggered || isIntersecting : isIntersecting

  return { ref, isIntersecting, shouldLoad }
}

interface LazyLoadProps {
  children: React.ReactNode
  fallback?: React.ReactNode
  className?: string
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

export function LazyLoad({
  children,
  fallback = <div className="h-32 bg-muted animate-pulse rounded" />,
  className,
  threshold,
  rootMargin,
  triggerOnce
}: LazyLoadProps) {
  const { ref, shouldLoad } = useLazyLoad({
    ...(threshold !== undefined && { threshold }),
    ...(rootMargin !== undefined && { rootMargin }),
    ...(triggerOnce !== undefined && { triggerOnce })
  })

  return (
    <div ref={ref} className={className}>
      {shouldLoad ? children : fallback}
    </div>
  )
}