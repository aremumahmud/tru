export default function MapEmbed({ address, className = 'map-embed' }) {
  const src = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`

  return (
    <div className={className}>
      <iframe
        title={`Map showing ${address}`}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  )
}
