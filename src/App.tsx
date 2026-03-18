import { useEffect, useState } from "react";
import "./App.css";

const imageUrls = [
  "https://picsum.photos/id/1005/400/400",
  "https://picsum.photos/id/1011/400/400",
  "https://picsum.photos/id/1012/400/400",
  "https://picsum.photos/id/1013/400/400",
  "https://picsum.photos/id/1014/400/400",
  "https://picsum.photos/id/1015/400/400",
  "https://picsum.photos/id/1016/400/400",
  "https://picsum.photos/id/1018/400/400",
  "https://picsum.photos/id/1020/400/400",
  "https://picsum.photos/id/1024/400/400",

  "https://picsum.photos/id/1025/400/400",
  "https://picsum.photos/id/1027/400/400",
  "https://picsum.photos/id/1033/400/400",
  "https://picsum.photos/id/1035/400/400",
  "https://picsum.photos/id/1037/400/400",
  "https://picsum.photos/id/1041/400/400",
  "https://picsum.photos/id/1047/400/400",
  "https://picsum.photos/id/1050/400/400",
  "https://picsum.photos/id/1052/400/400",
  "https://picsum.photos/id/1053/400/400",

  "https://picsum.photos/id/1054/400/400",
  "https://picsum.photos/id/1056/400/400",
  "https://picsum.photos/id/1060/400/400",
  "https://picsum.photos/id/1062/400/400",
  "https://picsum.photos/id/1066/400/400",
  "https://picsum.photos/id/1067/400/400",
  "https://picsum.photos/id/1070/400/400",
  "https://picsum.photos/id/1074/400/400",
  "https://picsum.photos/id/1080/400/400",
  "https://picsum.photos/id/1081/400/400",

  "https://picsum.photos/id/1082/400/400",
  "https://picsum.photos/id/1084/400/400",
  "https://picsum.photos/id/1085/400/400",
  "https://picsum.photos/id/1089/400/400",
  "https://picsum.photos/id/109/400/400",
  "https://picsum.photos/id/110/400/400",
  "https://picsum.photos/id/111/400/400",
  "https://picsum.photos/id/112/400/400",
  "https://picsum.photos/id/113/400/400",
  "https://picsum.photos/id/114/400/400",

  "https://picsum.photos/id/115/400/400",
  "https://picsum.photos/id/116/400/400",
  "https://picsum.photos/id/117/400/400",
  "https://picsum.photos/id/118/400/400",
  "https://picsum.photos/id/119/400/400",
  "https://picsum.photos/id/120/400/400",
  "https://picsum.photos/id/121/400/400",
  "https://picsum.photos/id/122/400/400",
  "https://picsum.photos/id/123/400/400",
  "https://picsum.photos/id/124/400/400"
];

const themes = ["dark", "neon", "pastel", "sunset", "cyber"];
const shapes = ["rounded", "circle", "blob", "glass"];

function shuffle(array: string[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

function randomItem(arr: string[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function App() {
  const [images, setImages] = useState<string[]>([]);
  const [theme, setTheme] = useState(randomItem(themes));
  const [shape, setShape] = useState(randomItem(shapes));

  useEffect(() => {
    setImages(shuffle(imageUrls));
  }, []);

  // Random UI switch every 5 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setTheme(randomItem(themes));
      setShape(randomItem(shapes));
      setImages(shuffle(imageUrls));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`container ${theme}`}>
      {images.slice(0, 25).map((url, index) => (
        <img
          key={index}
          src={url}
          className={`floating-image ${shape}`}
          style={{
            top: `${Math.random() * 85}%`,
            left: `${Math.random() * 85}%`,
            animationDelay: `${Math.random() * 2}s`,
            position: "absolute"
          }}
          alt=""
        />
      ))}
    </div>
  );
}

export default App;