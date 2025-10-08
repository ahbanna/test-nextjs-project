const DynamicSingleProductPage = ({ params }) => {
  return (
    <div>
      <h2 className="text-4xl text-center font-bold">
        Product Name: {params.productId}
      </h2>
    </div>
  );
};

export default DynamicSingleProductPage;
