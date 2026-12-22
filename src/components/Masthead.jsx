const base = import.meta.env.BASE_URL

export default function Masthead() {
  return (
    <header className="flap">
      <div className="flap__inner">
        <img className="flap__logo" src={base + 'logo.svg'} width={2913} height={1004} alt="ماجيقو Magigoût" />
      </div>
    </header>
  )
}
