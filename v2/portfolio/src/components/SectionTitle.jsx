function SectionTitle({ as: Element = 'h2', lines }) {
  return (
    <Element
      className="t"
      aria-label={lines.join('')}
      style={{ '--n': lines.length }}
    >
      {lines.map((line) => (
        <span className="l" aria-hidden="true" key={line}>
          {[...line].map((character, index) => (
            <span className="c" key={`${character}-${index}`}>
              {character}
            </span>
          ))}
        </span>
      ))}
    </Element>
  )
}

export default SectionTitle
