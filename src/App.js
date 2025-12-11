import { useState } from "react";

function App() {
  const items = [
    { id: 1, title: "Section 1", content: "Content of section 1" },
    { id: 2, title: "Section 2", content: "Content of section 2" },
    { id: 3, title: "Section 3", content: "Content of section 3" },
  ];
  let [openId, setOpenId] = useState(null);
  function toggleItem(id) {
    return setOpenId(openId === id ? null : id);
  }
  return (
    <div>
      {items.map((item) => {
        return (
          <div key={item.id}>
            <h3 onClick={() => toggleItem(item.id)}>{item.title}</h3>;
            {openId === item.id && <p>{item.content}</p>}
          </div>
        );
      })}
    </div>
  );
}

export default App;
