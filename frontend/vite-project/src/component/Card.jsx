function Card({ title, description, catagory, onAdd }) {
  return (
    <div className="h-60 w-80 bg-amber-500 text-white p-6 m-4 rounded-md">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p>{description}</p>
      <p className="font-semibold mt-2">{catagory}</p>

      <button
        onClick={onAdd}
        className="mt-4 bg-green-600 px-4 py-2 rounded hover:bg-green-700"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default Card;
