export default function AuthShell({ title, sub, children }) {
  return (
    <div className="container auth">
      <h1>{title}</h1>
      <p className="fine">{sub}</p>
      {children}
    </div>
  )
}
