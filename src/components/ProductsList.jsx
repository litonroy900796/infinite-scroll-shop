import React, { useEffect, useRef, useState } from "react";
import Product from "./Product";

const productsPerPage = 12;

function ProductsList() {
  const [products, setProducts] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(0);
  const scrollRef = useRef(null);
  console.log(products);

  useEffect(() => {
    const fetchMoreProducts = async () => {
      const response = await fetch(
        `https://dummyjson.com/products?limit=${productsPerPage}&skip=${
          page * productsPerPage
        }`
      );
      const data = await response.json();

      if (data.products.length === 0) {
        setHasMore(false);
        return;
      }

      setProducts((prev) => [...prev, ...data.products]);
      setPage((prev) => prev + 1);
    };

    const observer = new IntersectionObserver((entries) => {
      const item = entries[0];
      if (item.isIntersecting && hasMore) {
        fetchMoreProducts();
      }
    });

    if (scrollRef.current) {
      observer.observe(scrollRef.current);
    }

    return () => observer.disconnect();
  }, [hasMore, page]);

  return (
    <div>
      <div className="grid pt-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((p) => (
          <Product key={p.id} product={p} />
        ))}
      </div>

      <div ref={scrollRef} className="text-center mx-auto text-xl font-bold">
        {hasMore ? "Loading more..." : "No more products"}
      </div>
    </div>
  );
}

export default ProductsList;
