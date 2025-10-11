import Image from "next/image";

export const metadata = {
  title: "Home",
  description: "This is home page",
};

const HomePage = async () => {
  const res = await fetch("http://localhost:5000/watches", {
    next: { revalidate: 30 },
  });
  const watches = await res.json();

  throw new Error("error from home page");
  return (
    <div>
      <h2 className="text-4xl text-center font-bold">This is Home Page</h2>
      <div className="flex justify-between">
        {watches.slice(0, 4).map((watch) => (
          <div key={watch.id} className="card bg-base-100 w-96 p-5 shadow-sm">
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

export default HomePage;
