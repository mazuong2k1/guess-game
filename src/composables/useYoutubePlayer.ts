import { ref } from 'vue'

declare global {
  interface Window {
    YT: any
    onYouTubeIframeAPIReady: () => void
  }
}

export function useYoutubePlayer() {
  const player = ref<any>(null)
  const ready = ref(false)

  function loadApi() {
    if (window.YT) return Promise.resolve()

    return new Promise<void>((resolve) => {
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      document.body.appendChild(tag)

      window.onYouTubeIframeAPIReady = () => resolve()
    })
  }

  async function createPlayer(el: HTMLElement, videoId: string) {
    await loadApi()

    return new Promise<void>((resolve) => {
      player.value = new window.YT.Player(el, {
        videoId,
        playerVars: {
          controls: 0,
          disablekb: 1,
          rel: 0
        },
        events: {
          onReady: () => {
            ready.value = true
            resolve()
          }
        }
      })
    })
  }

  function playSegment(start: number, duration: number) {
    if (!player.value) return

    player.value.seekTo(start, true)
    player.value.playVideo()

    setTimeout(() => {
      player.value.pauseVideo()
    }, duration * 1000)
  }

  function stop() {
    player.value?.stopVideo()
  }

  return {
    createPlayer,
    playSegment,
    stop
  }
}
