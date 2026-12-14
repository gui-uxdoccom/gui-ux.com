/**
 * A rolling counter. `pattern` uses # for a digit column and any other
 * character as a separator, e.g. "###,###" or "#.#". The returned function
 * takes a whole number and rolls each column to its digit; unused leading
 * columns and separators collapse.
 */
export function makeOdometer(el: HTMLElement, pattern: string, minDigits = 1) {
  el.textContent = ''
  const parts: { wrap: HTMLElement; stack?: HTMLElement }[] = []
  for (const ch of pattern) {
    const wrap = document.createElement('span')
    if (ch === '#') {
      wrap.className = 'od-col'
      const stack = document.createElement('span')
      stack.className = 'od-stack'
      for (let d = 0; d < 10; d++) {
        const digit = document.createElement('span')
        digit.textContent = String(d)
        stack.append(digit)
      }
      wrap.append(stack)
      parts.push({ wrap, stack })
    } else {
      wrap.className = 'od-sep'
      wrap.textContent = ch
      parts.push({ wrap })
    }
    el.append(wrap)
  }
  const columns = parts.filter((p) => p.stack).length

  return (value: number) => {
    const digits = String(Math.max(0, Math.round(value))).padStart(minDigits, '0')
    const pad = columns - digits.length
    let seen = 0
    let started = false
    for (const part of parts) {
      if (part.stack) {
        const i = seen - pad
        seen++
        const on = i >= 0
        part.wrap.classList.toggle('off', !on)
        if (on) {
          started = true
          part.stack.style.transform = `translateY(${-Number(digits[i]) * 10}%)`
        }
      } else {
        part.wrap.classList.toggle('off', !started)
      }
    }
  }
}
