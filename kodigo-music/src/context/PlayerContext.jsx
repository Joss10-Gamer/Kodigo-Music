import React, { createContext, useContext, useMemo, useState } from 'react'

const PlayerContext = createContext(null)

export function PlayerProvider({ children }){
  const [queue, setQueue] = useState([])
  const [currentIndex, setCurrentIndex] = useState(-1)
  const [isPlaying, setIsPlaying] = useState(false)
  const current = currentIndex >=0 ? queue[currentIndex] : null

  function playTrack(track, queueList){
    if(queueList){ setQueue(queueList); setCurrentIndex(queueList.findIndex(t=>t.id===track.id)) }
    else{ setQueue([track]); setCurrentIndex(0) }
    setIsPlaying(true)
  }
  function toggle(){ setIsPlaying(p=>!p) }
  function next(){ setCurrentIndex(i => (i+1 < queue.length ? i+1 : 0)); setIsPlaying(true) }
  function prev(){ setCurrentIndex(i => (i-1 >= 0 ? i-1 : queue.length-1)); setIsPlaying(true) }

  const value = useMemo(()=>({queue,currentIndex,current,isPlaying,playTrack,toggle,next,prev}),[queue,currentIndex,current,isPlaying])
  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
}
export function usePlayer(){ return useContext(PlayerContext) }
