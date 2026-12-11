import { useEffect, useRef } from 'react'

export default function PhotoDialog({ photo, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return

    if (photo) dialog.showModal()
    else dialog.close()
  }, [photo])

  return (
    <dialog className="modal" ref={ref} onClose={onClose}>
      <button className="close" aria-label="Fechar" onClick={() => ref.current?.close()}>
        ×
      </button>
      <div className="mono">Arquivo fotográfico</div>
      <h2>{photo?.title}</h2>
      {photo?.image && <img className="dialog-photo" src={photo.image} alt={photo.alt || photo.title || ''} />}
      <p>{photo?.description}</p>
      <a className="pill" href="#contato" onClick={() => ref.current?.close()}>
        Solicitar orçamento <i>↗</i>
      </a>
    </dialog>
  )
}
