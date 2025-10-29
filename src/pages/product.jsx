import React, { useState, useEffect } from 'react';
import styles from "./../assets/css/product.module.css";
const Products = [
  {
    id: 1,
    title: 'Mother of Rome',
    author: 'Randall Klein',
    price: 44,
    image: 'https://blacks.themerex.net/wp-content/uploads/2025/02/3prod-copyright-630x984.jpg',
    brand: 'Penguin',
    category: 'History',
    stock: true
  },
  {
    id: 2,
    title: 'The Secret Deep',
    author: 'Melissa Broder',
    price: 42,
    image: 'https://blacks.themerex.net/wp-content/uploads/2025/02/5prod-copyright-630x984.jpg',
    brand: 'HarperCollins',
    category: 'Fantasy',
    stock: true
  },
  {
    id: 3,
    title: 'Girls Who Burn',
    author: 'Jonathan Swift',
    price: 38,
    image: 'https://blacks.themerex.net/wp-content/uploads/2025/02/7prod-copyright-630x984.jpg',
    brand: 'Random House',
    category: 'Thriller',
    stock: true
  },
  {
    id: 4,
    title: 'Black Door',
    author: 'Zac Brewer',
    price: 46,
    image: 'https://blacks.themerex.net/wp-content/uploads/2025/02/9prod-copyright-630x984.jpg',
    brand: 'Macmillan',
    category: 'Fantasy',
    stock: false
  },
  {
    id: 5,
    title: 'Echoes of Tomorrow',
    author: 'Clara Bennett',
    price: 51,
    image: 'https://i5.walmartimages.com/seo/Echoes-of-Tomorrow-Paperback-9798223118435_3fb844c8-cda8-4325-95e7-c0dfce083966.391126c88a0921f4e63cc4db3f480392.jpeg',
    brand: 'Penguin',
    category: 'Sci-Fi',
    stock: true
  },
  {
    id: 6,
    title: 'The Lost Kingdom',
    author: 'Arthur Doyle',
    price: 49,
    image: 'https://m.media-amazon.com/images/I/71rrPVH-xFL._AC_UF1000,1000_QL80_.jpg',
    brand: 'HarperCollins',
    category: 'Adventure',
    stock: true
  },
  {
    id: 7,
    title: 'Whispers in the Snow',
    author: 'Fiona Hart',
    price: 35,
    image: 'https://m.media-amazon.com/images/I/91Hdw1BbtoL._UF1000,1000_QL80_.jpg',
    brand: 'Random House',
    category: 'Romance',
    stock: false
  },
  {
    id: 8,
    title: 'The Clockmaker’s Paradox',
    author: 'Noah Everett',
    price: 57,
    image: 'https://m.media-amazon.com/images/I/61vHgUh3XFL._UF350,350_QL50_.jpg',
    brand: 'Macmillan',
    category: 'Mystery',
    stock: true
  }
];


export default function ProductList() {
  const [filters, setFilters] = useState({
    keyword: '',
    category: '',
    brand: '',
    minPrice: '',
    maxPrice: ''
  });

  const [filteredData, setFilteredData] = useState(Products);

  useEffect(() => {
    let filtered = Products.filter(p => {
      const matchKeyword = p.title.toLowerCase().includes(filters.keyword.toLowerCase());
      const matchCategory = filters.category ? p.category === filters.category : true;
      const matchBrand = filters.brand ? p.brand === filters.brand : true;
      const matchPrice =
        (!filters.minPrice || p.price >= parseFloat(filters.minPrice)) &&
        (!filters.maxPrice || p.price <= parseFloat(filters.maxPrice));
      return matchKeyword && matchCategory && matchBrand && matchPrice;
    });
    setFilteredData(filtered);
  }, [filters]);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className={styles.productPage}>

      <div className={styles.filterBar}>
        <input
          type="text"
          name="keyword"
          placeholder="Tìm kiếm theo tên..."
          value={filters.keyword}
          onChange={handleChange}
        />
        <select name="category" value={filters.category} onChange={handleChange}>
          <option value="">Tất cả danh mục</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Thriller">Thriller</option>
          <option value="History">History</option>
          <option value="Adventure">Adventure</option>
          <option value="Romance">Romance</option>
          <option value="Mystery">Mystery</option>
        </select>

        <select name="brand" value={filters.brand} onChange={handleChange}>
          <option value="">Tất cả thương hiệu</option>
          <option value="Penguin">Penguin</option>
          <option value="Macmillan">Macmillan</option>
          <option value="Random House">Random House</option>
          <option value="HarperCollins">HarperCollins</option>
        </select>

        <input
          type="number"
          name="minPrice"
          placeholder="Giá từ"
          value={filters.minPrice}
          onChange={handleChange}
        />
        <input
          type="number"
          name="maxPrice"
          placeholder="Đến"
          value={filters.maxPrice}
          onChange={handleChange}
        />
      </div>

      <div className={styles.productGrid}>
        {filteredData.map(p => (
          <div key={p.id} className={styles.productCard}>
            <div className={styles.imgContainer}>
              {!p.stock && <span className={styles.outOfStock}>OUT OF STOCK</span>}
              <img src={p.image} alt={p.title} />
            </div>
            <h3>{p.title}</h3>
            <p className={styles.author}>{p.author}</p>
            <p className={styles.price}>${p.price.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}