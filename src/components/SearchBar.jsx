import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import styles from '../styles/SearchBar.module.css'; // استيراد ملف CSS Module

const SearchBar = ({ searchTerm, setSearchTerm, children }) => {
  const [term, setTerm] = useState(searchTerm);

  useEffect(() => {
    setTerm(searchTerm);
  }, [searchTerm]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchTerm(term.trim());
  };

  return (
    <form onSubmit={handleSubmit} className={styles.searchForm} role="search">
      <div className={styles.poda}>
        <div className={styles.glow} aria-hidden="true" />
        <div className={styles.darkBorderBg} aria-hidden="true" />
        <div className={styles.white} aria-hidden="true" />
        <div className={styles.border} aria-hidden="true" />

        <div className={styles.main}>
          <div className={styles.searchIcon} aria-hidden="true">
            <FaSearch />
          </div>
          <input
            type="text"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="ابحث عن كورس..."
            className={styles.input}
          />
          {children ? <div className={styles.filterSlot}>{children}</div> : null}
        </div>
      </div>
    </form>
  );
};

export default SearchBar;
