import Image from "next/image";

const ProductsPage = async () => {
  const res = await fetch("http://localhost:5000/watches", {
    cache: "no-store",
  });
  const watches = await res.json();
  return (
    <div>
      <div className="grid grid-cols-3 p-5">
        {watches.map((watch) => (
          <div key={watch.id} className="card bg-base-100 p-5 shadow-sm">
            <figure>
              <Image
                src={watch.image}
                alt="product image"
                height={500}
                width={500}
              ></Image>
            </figure>
            <div className="card-body">
              <h2 className="card-title">{watch.title}</h2>
              <p>{watch.shortDescription}</p>
              <h4>Price: {watch.price}</h4>
              <div className="card-actions justify-center">
                <button className="btn btn-primary">Details</button>
                <button className="btn btn-accent">Buy Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
