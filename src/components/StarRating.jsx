function StarRating({ value, onChange, readonly }) {
  const stars = [1, 2, 3, 4, 5]

  return (
    <div className={`star-rating ${readonly ? 'readonly' : ''}`}>
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          className={`star ${star <= value ? 'filled' : ''}`}
          onClick={() => !readonly && onChange?.(star)}
          disabled={readonly}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={star <= value ? '#d4af37' : 'none'} stroke={star <= value ? '#d4af37' : '#444'} strokeWidth="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </button>
      ))}
    </div>
  )
}

export default StarRating
