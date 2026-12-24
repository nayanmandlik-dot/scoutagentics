const number = new Intl.NumberFormat('en-US');

/** "🔥 65": how many times a post has been read. Nothing is shown while WordPress does not give the count. */
export default function Views({ count }: { count?: number }) {
  if (count === undefined) return null;
  return (
    <span className="b-views">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 21.500c3.900 0 6.800-2.600 6.800-6.400 0-3.200-1.900-5.600-3.900-7.500-.4 1.900-1.400 3.100-2.900 3.600.5-2.900-1-6-3.900-7.900.2 3.100-1.300 5.100-2.700 6.900-1.100 1.400-2.200 3-2.200 4.900 0 3.800 2.900 6.400 6.800 6.400z" />
      </svg>
      {number.format(count)}
      <span className="b-sr"> views</span>
    </span>
  );
}
