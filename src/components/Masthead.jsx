const base = import.meta.env.BASE_URL

export default function Masthead() {
  return (
    <header className="flap">
      <div className="flap__inner">
        <img className="flap__logo" src={base + 'logo.webp'} width={720} height={252} alt="ماجيقو Magigoût" />
      </div>
    </header>
  )
}
