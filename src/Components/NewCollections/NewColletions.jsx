import React, { useEffect, useState } from "react";
import "./NewColletions.css"; 
import Item from "../Item/Item";

const NewColletions = () => {
  const [new_collections, setNew_Collections] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/newcollections")
      .then((response) => response.json())
      .then((data) => {setNew_Collections(data)});
  }, []);

  return (
    <div className="new-colletions">
      <h1>NEW COLLECTIONS</h1>
      <hr />
      <div className="colletions">
        {new_collections.map((item, i) => {
          return (
            <Item
              key={i}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          );
        })}
      </div>
    </div>
  );
};

export default NewColletions;
