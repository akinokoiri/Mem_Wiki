import test from 'node:test'
import assert from 'node:assert/strict'
import { observeVideo } from '../.vitepress/theme/visible-video.js'

function fixture() {
  const page = new EventTarget()
  page.hidden = false
  const video = new EventTarget()
  Object.assign(video, { paused: true, src: '', plays: 0, loads: 0, events: [] })
  video.play = () => {
    video.plays++
    video.paused = false
    video.events.push('play')
    return Promise.resolve()
  }
  video.pause = () => {
    if (!video.paused) video.events.push('pause')
    video.paused = true
  }
  video.removeAttribute = name => { if (name === 'src') video.src = '' }
  video.load = () => video.loads++
  const flush = () => {
    while (video.events.length) video.dispatchEvent(new Event(video.events.shift()))
  }
  let observer
  class Observer {
    constructor(callback) { this.callback = callback; observer = this }
    observe(target) { assert.equal(target, video) }
    disconnect() { this.disconnected = true }
  }
  const stop = observeVideo(video, '/demo.webm', { Observer, page })
  const enter = visible => observer.callback([{ isIntersecting: visible }])
  const hide = hidden => { page.hidden = hidden; page.dispatchEvent(new Event('visibilitychange')) }
  return { video, page, stop, flush, enter, hide, get observer() { return observer } }
}

test('offscreen video has no source; entry starts playback and exit pauses it', () => {
  const f = fixture()
  assert.equal(f.video.src, '')
  f.enter(false)
  assert.equal(f.video.plays, 0)
  f.enter(true)
  f.flush()
  assert.equal(f.video.src, '/demo.webm')
  assert.equal(f.video.paused, false)
  f.enter(false)
  f.flush()
  assert.equal(f.video.paused, true)
  f.enter(true)
  f.flush()
  assert.equal(f.video.plays, 2)
  f.stop()
})

test('manual pause survives scrolling and tab visibility; manual play enables auto-resume again', () => {
  const f = fixture()
  f.enter(true)
  f.flush()
  f.video.pause()
  f.flush()
  f.enter(false)
  f.enter(true)
  f.hide(true)
  f.hide(false)
  assert.equal(f.video.plays, 1)
  f.video.play()
  f.flush()
  f.hide(true)
  f.flush()
  f.hide(false)
  f.flush()
  assert.equal(f.video.plays, 3)
  f.stop()
})

test('queued pause events after rapid scrolling do not become a manual pause', () => {
  const f = fixture()
  f.enter(true)
  f.flush()
  f.enter(false)
  f.enter(true)
  f.flush()
  f.enter(false)
  f.flush()
  f.enter(true)
  assert.equal(f.video.plays, 3)
  f.stop()
})

test('hidden pages defer activation and disposed observers cannot restart media', () => {
  const f = fixture()
  f.hide(true)
  f.enter(true)
  assert.equal(f.video.src, '')
  f.hide(false)
  f.flush()
  assert.equal(f.video.plays, 1)
  f.stop()
  assert.equal(f.observer.disconnected, true)
  assert.equal(f.video.paused, true)
  assert.equal(f.video.src, '')
  assert.equal(f.video.loads, 1)
  f.enter(true)
  f.hide(false)
  assert.equal(f.video.plays, 1)
})

test('autoplay rejection is handled and native controls can still start playback', async () => {
  const f = fixture()
  const play = f.video.play
  f.video.play = () => Promise.reject(new Error('NotAllowedError'))
  f.enter(true)
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(f.video.src, '/demo.webm')
  f.video.play = play
  await f.video.play()
  f.flush()
  assert.equal(f.video.paused, false)
  f.stop()
})

test('reduced-motion defers autoplay on entry until the reader explicitly plays', () => {
  const page = new EventTarget()
  page.hidden = false
  const video = new EventTarget()
  Object.assign(video, { paused: true, src: '', plays: 0, loads: 0, events: [] })
  video.play = () => {
    video.plays++
    video.paused = false
    video.events.push('play')
    return Promise.resolve()
  }
  video.pause = () => {
    if (!video.paused) video.events.push('pause')
    video.paused = true
  }
  video.removeAttribute = name => { if (name === 'src') video.src = '' }
  video.load = () => video.loads++
  let observer
  class Observer {
    constructor(callback) { this.callback = callback; observer = this }
    observe() {}
    disconnect() {}
  }
  const stop = observeVideo(video, '/demo.webm', { Observer, page, reducedMotion: true })
  observer.callback([{ isIntersecting: true }])
  assert.equal(video.src, '/demo.webm')
  assert.equal(video.plays, 0)
  assert.equal(video.paused, true)
  video.play()
  while (video.events.length) video.dispatchEvent(new Event(video.events.shift()))
  assert.equal(video.plays, 1)
  assert.equal(video.paused, false)
  stop()
})
