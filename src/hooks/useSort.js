import { useState, useMemo } from 'react';

/**
 * Custom hook to handle sorting of array data
 * @param {Array} items - data array
 * @param {Object} config - initial sort config { key, direction }
 * @returns {Object} - sorted items, sort config, and a function to set sort key
 */
const useSort = (items, config = null) => {
  const [sortConfig, setSortConfig] = useState(config);

  const sortedItems = useMemo(() => {
    if (!sortConfig?.key) return items;

    const sortableItems = [...items];
    sortableItems.sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];

      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    return sortableItems;
  }, [items, sortConfig]);

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  return { items: sortedItems, sortConfig, requestSort };
};

export default useSort;