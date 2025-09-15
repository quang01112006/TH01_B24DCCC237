export default function Item({ items }) {
  return (
    <>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}
          <button>Delete</button></li>
          
        ))}

      </ul>
    </>
  );
}
