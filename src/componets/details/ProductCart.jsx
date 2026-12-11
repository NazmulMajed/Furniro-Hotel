const ProductCart = ({ product }) => {
  const { image, title, description, price } = product;
  return (
    <div className="w-full max-w-[325px] p-5">
      <img
        className="h-[300px] w-full max-w-[285px] object-cover"
        src={image}
        alt={title}
      />
      <div className="h-[110px] w-full max-w-[285px] bg-[#F4F5F7] p-2">
        <h2 className="font-bold text-[24px]">{title}</h2>
        <p className="text-[16px] font">{description}</p>
        <h2 className="font-bold text-[20px] ">Rp {price}</h2>
      </div>
    </div>
  );
};

export default ProductCart;
