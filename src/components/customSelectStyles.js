const customSelectStyles = {
    control: (base, state) => ({
      ...base,
      borderColor: state.isFocused ? '#4ade80' : base.borderColor, // ✅ viền xanh lá khi focus
      boxShadow: state.isFocused ? '0 0 0 1px #4ade80' : base.boxShadow,
      // ❌ xoá hover đổi màu
      '&:hover': {
        borderColor: base.borderColor, // giữ nguyên viền khi hover
      },
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isSelected
        ? '#4ade80'
        : state.isFocused
        ? '#bbf7d0'
        : undefined,
      color: state.isSelected || state.isFocused ? '#1f2937' : undefined,
    }),
    singleValue: (base, state) => ({
      ...base,
      color: state.data.value === '' ? '#9ca3af' : '#111827',
    }),
    dropdownIndicator: (base, state) => ({
      ...base,
      color: state.isFocused ? '#4ade80' : base.color,
      '&:hover': {
        color: base.color, // ❌ không đổi màu icon khi hover
      },
    }),
    indicatorSeparator: (base) => ({
      ...base,
      backgroundColor: '#4ade80',
    }),
  };
  
  export default customSelectStyles;
  