function Cards({ title, subtitle, description, color, image }) {
  return (
    <div className="card" style={{ backgroundColor: color }}>

      <div className="cardImage">
        <img src={image} alt="card visual" />
      </div>

      <div className="cardText">
        <h2>{title}</h2>
        <h4>{subtitle}</h4>
        <p>{description}</p>
      </div>

    </div>
  )
}

export default Cards