import React from 'react'

function BGvideo({
    classes
}) {
  return (
    <>
      {
        /** 
         * A video is running in the background covering the whole screen.  
        */
      }
      <div className={`absolute top-0 left-0 -z-1000 pointer-events-none ${ classes }`}>
        <video
          className="w-full h-full object-cover object-center"
          src="/media/videos/hero_section_video.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Dark scrim so foreground text stays readable */}
        <div className="absolute inset-0 bg-black/70" />
      </div>
    </>
  )
}

export default BGvideo