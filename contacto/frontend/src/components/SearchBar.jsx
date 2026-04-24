import { useState, useEffect, useRef } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import { debounce } from '../utils/helpers.js';

function SearchBar({ onSearch, placeholder = 'Search contacts…' }) {
  const [value, setValue] = useState('');
  const debouncedSearch = useRef(debounce(onSearch, 350)).current;

  function handleChange(e) {
    setValue(e.target.value);
    debouncedSearch(e.target.value);
  }

  function handleClear() {
    setValue('');
    onSearch('');
  }

  return (
    <div style={{ position: 'relative', flex: 1, maxWidth: '480px' }}>
      <FiSearch
        size={18}
        style={{
          position: 'absolute', left: '14px', top: '50%',
          transform: 'translateY(-50%)',
          color: 'var(--gray-400)', pointerEvents: 'none'
        }}
      />
      <input
        className="c-input"
        style={{ paddingLeft: '42px', paddingRight: value ? '42px' : '16px' }}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
      />
      {value && (
        <button
          onClick={handleClear}
          style={{
            position: 'absolute', right: '12px', top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--gray-400)',
            display: 'flex', alignItems: 'center',
            transition: 'var(--tr)'
          }}
        >
          <FiX size={16} />
        </button>
      )}
    </div>
  );
}

export default SearchBar;