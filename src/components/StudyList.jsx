function StudyList({ items, selectedId, onSelect }) {
  return (
    <ul>
      {items.map(item => (
        <li
          key={item.id}
          className={item.id === selectedId ? 'active' : ''}
          onClick={() => onSelect(item.id)}
        >
          <h3>{item.title}</h3>
          {item.id === selectedId && <p>선택된 항목입니다.</p>}
          <p>{item.desc}</p>
          <p>{item.category}</p>
        </li>
      ))}
    </ul>
  );
}

export default StudyList;
