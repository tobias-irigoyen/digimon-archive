import { useState, useEffect, useCallback } from "react";
import { apiConecttion } from "../services/api";

export const Button = ({ label = "Click me" }: { label?: string }) => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState(label);
  const [posts, setPosts] = useState<any[]>([]);

  const sum = () => setCount(count + 1);

  const upperCaseButton = useCallback(() => {
    setText((pp) => pp.toUpperCase());
  }, []);

  
  /*const showConsoleLog = () => {
        console.log('Button clicked')
    }*/

  /* Es como un watcher de vue.js, lo que hace es que si el dato que está dentro del array
    tiene una variación, ejecuta la sentencia declarada arriba.
    Si paso el array vacío, observa el componente entero
   */
  useEffect(() => {
    const fetchData = async () => {
      const data = await apiConecttion();
      setPosts(data);
    };

    fetchData();
  }, []);

  return (
    <>
      <button onClick={upperCaseButton}>Uppercase text</button>
      <button onClick={sum}>
        {label} {text} {count}
      </button>

      <hr />

      {posts.map((post) => (
        <p key={post.id}>{post.body}</p>
      ))}
    </>
  );
};
