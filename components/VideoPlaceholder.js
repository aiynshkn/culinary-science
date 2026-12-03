import Image from "next/image";

// The big photo with a player bar, like your Canva video screen.
// The play button opens a YouTube search for the recipe in a new tab.
// To show a real video instead, replace this with:
//   <iframe src="https://www.youtube.com/embed/VIDEO_ID" className="aspect-video w-full" allowFullScreen />
export default function VideoPlaceholder({ recipe }) {
  const youtube = `https://www.youtube.com/results?search_query=${encodeURIComponent(recipe.name + " recipe")}`;

  return (
    <a href={youtube} target="_blank" rel="noopener noreferrer" className="group relative mt-2 block overflow-hidden">
      <Image src={recipe.image} alt={recipe.name} width={400} height={240} className="h-52 w-full object-cover" />

      {/* Play button in the middle */}
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/60 transition group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-white" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>

      {/* Player bar along the bottom */}
      <Image src="/images/icons/video-player-bar.png" alt="" width={400} height={20} className="absolute bottom-0 left-0 h-auto w-full" />
    </a>
  );
}
