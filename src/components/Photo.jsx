import { useState } from "react";

function Photo({ src, alt }) {
  const [visible, setVisible] = useState(false);

  const showOnScreen = (e) => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    });
    observer.observe(e.target);
  };

  return (
    <img
      className={visible ? "photo visible" : "photo"}
      src={src}
      alt={alt}
      onLoad={showOnScreen}
      onError={() => setVisible(true)}
    />
  );
}

export default Photo;
