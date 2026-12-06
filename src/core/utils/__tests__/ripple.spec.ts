import { afterEach, describe, expect, it } from 'vitest'
import { installRipple } from '../ripple'

describe('installRipple', () => {
  let uninstall: () => void = () => {}

  afterEach(() => {
    uninstall()
    document.body.innerHTML = ''
  })

  function press(el: Element) {
    el.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, clientX: 10, clientY: 10 }))
  }

  it('adds a ripple to a .btn, also when the press starts on a child', () => {
    document.body.innerHTML = '<button class="btn"><span id="label">Go</span></button>'
    uninstall = installRipple()
    press(document.getElementById('label')!)
    const ripple = document.querySelector('.btn .ripple')
    expect(ripple).not.toBeNull()
    expect(ripple!.getAttribute('aria-hidden')).toBe('true')
  })

  it('removes the ripple when its animation ends', () => {
    document.body.innerHTML = '<a class="btn-icon" href="#">x</a>'
    uninstall = installRipple()
    press(document.querySelector('.btn-icon')!)
    document.querySelector('.ripple')!.dispatchEvent(new Event('animationend'))
    expect(document.querySelector('.ripple')).toBeNull()
  })

  it('ignores disabled buttons and other elements', () => {
    document.body.innerHTML = '<button class="btn" disabled>Go</button><button id="plain">x</button>'
    uninstall = installRipple()
    press(document.querySelector('.btn')!)
    press(document.getElementById('plain')!)
    expect(document.querySelector('.ripple')).toBeNull()
  })

  it('stops after uninstall', () => {
    document.body.innerHTML = '<button class="btn">Go</button>'
    installRipple()()
    press(document.querySelector('.btn')!)
    expect(document.querySelector('.ripple')).toBeNull()
  })
})
