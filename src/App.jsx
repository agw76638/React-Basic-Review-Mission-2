import { useState } from 'react';
import reactData from './data/data.json';
import StudyInfo from './components/StudyInfo';
import StudyList from './components/StudyList';
import './App.css';

const categories = ['all', 'concept', 'library', 'hook'];

function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [category, setCategory] = useState('all');

  const onSelect = (id) => {
    setSelectedId(id);
  };

  const filteredItems =
    category === 'all'
      ? reactData
      : reactData.filter(item => item.category === category);

  return (
    <>
      <h1>React Basic Review Mission 2</h1>
      <p>전체 학습 항목 수:{reactData.length}</p>
      <section>
        <h2>첫 번째 데이터 출력</h2>
        <hr />
        <StudyInfo
          title={reactData[0].title}
          desc={reactData[0].desc}
          category={reactData[0].category}
        />
      </section>
      <section>
        <h2>학습목록</h2>
        <div>
          {categories.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)}>
              {cat === 'all' ? '전체' : cat}
            </button>
          ))}
        </div>
        <StudyList items={filteredItems} selectedId={selectedId} onSelect={onSelect} />
      </section>
    </>
  );
}

export default App;
