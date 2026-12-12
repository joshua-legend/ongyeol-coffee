function Eyebrow({ children, marked = false }) {
  return (
    <p className="eyebrow">
      {marked && <span aria-hidden="true" />}
      {children}
    </p>
  )
}

export default Eyebrow
