import ProductCard from "./shared/ProductCard";

const About = () => {
  const products = [
    {
      image: "https://helios-i.mashable.com/imagery/articles/06SL3sozIiDC0jomBWBitwt/hero-image.fill.size_1248x702.v1783427356.webp",
      productName: "iPhone 18 Pro Max",
      description:
        "The iPhone 18 Pro Max offers exceptional performance with its A15 Bionic chip, stunning Super Retina XDR display, and advanced camera features for breathtaking photos.",
      specialPrice: 165000,
      price: 180000,
      about:true,
    },
    {
      image: "https://images.fonearena.com/blog/wp-content/uploads/2025/09/Samsung-Galaxy-S24-Snapdragon-8-Gen-3-1024x627.jpg",
      productName: "Samsung Galaxy S24",
      description:
        "Experience the brilliance of the Samsung Galaxy S21 with its vibrant AMOLED display, powerful camera, and sleek design that fits perfectly in your hand.",
      specialPrice: 64000,
      price: 74000,
      about:true,

    },
    {
      image: "https://cdn.mos.cms.futurecdn.net/qhD6T2yGPPGSwFXiLhXaaJ.jpg",
      productName: "Google Pixel 6",
      description:
        "The Google Pixel 6 boasts cutting-edge AI features, exceptional photo quality, and a stunning display, making it a perfect choice for Android enthusiasts.",
      price: 599,
      specialPrice: 400,
      about:true,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-slate-800 text-4xl font-bold text-center mb-12">
        About Us
      </h1>
      <div className="flex flex-col lg:flex-row justify-between items-center mb-12">
        <div className="w-full md:w-1/2 text-center md:text-left">
          <p className="text-lg mb-4">
            Welcome to our e-commerce store! We are dedicated to providing the
            best products and services to our customers. Our mission is to offer
            a seamless shopping experience while ensuring the highest quality of
            our offerings.
          </p>
        </div>
        <div className="w-full md:w-1/2 mb-6 md:mb-0">
          <img
            src="https://images.unsplash.com/photo-1758873269117-d5845126928a?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="About Us"
            className="w-full h-auto rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105"
          ></img>
        </div>
      </div>

      <div className="py-7 space-y-8">
        <h1 className="text-slate-800 text-4xl font-bold text-center">
          Our Products
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => {
            return (
              <ProductCard
                key ={i}
                productName = {product.productName}
                image = {product.image}
                description = {product.description}
                quantity = {product.quantity}
                price = {product.price}
                discount = {product.discount}
                specialPrice = {product.specialPrice}
                about={product.about}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default About;
