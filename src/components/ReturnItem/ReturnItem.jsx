function ReturnItem({ product }) {

  return (
    <div className="return-item">

      <h3>{product.name}</h3>

      <button>
        Solicitar devolución
      </button>

    </div>
  )

}

export default ReturnItem