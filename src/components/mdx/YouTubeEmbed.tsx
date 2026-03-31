export default function YouTubeEmbed({ id, title = "Video" }: { id: string; title?: string }) {
  return (
    <div className="my-8 not-prose">
      <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-[var(--border)] shadow-lg">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
          className="absolute top-0 left-0 w-full h-full"
        />
      </div>
      {title && (
        <p className="text-sm text-center text-[var(--muted-foreground)] mt-3">{title}</p>
      )}
    </div>
  );
}
