import { useState, useEffect } from "react";
import LightGallery from "lightgallery/react";
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";
import "lightgallery/css/lg-autoplay.css";
import "lightgallery/css/lg-fullscreen.css";
import "lightgallery/css/lg-share.css";
import "lightgallery/css/lg-rotate.css";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";
import lgAutoplay from "lightgallery/plugins/autoplay";
import lgFullscreen from "lightgallery/plugins/fullscreen";
import lgShare from "lightgallery/plugins/share";
import lgRotate from "lightgallery/plugins/rotate";

export function Gallery() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch("https://backend-sb4n.vercel.app/images")
      .then((res) => res.json())
      .then((data) => setImages(data))
      .catch((err) => console.error(err));
  }, []);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    await fetch("https://backend-sb4n.vercel.app/upload", {
      method: "POST",
      body: formData,
    });

    // Refresh image list
    const res = await fetch("https://backend-sb4n.vercel.app/images");
    const data = await res.json();
    setImages(data);
  };

  return (
    <div className="App">
      <h2 style={{ color: "#fff", textAlign: "center" }}>My Image Gallery</h2>

      {/* Upload button */}
      <div style={{ textAlign: "center", margin: "15px 0" }}>
        <label
          style={{
            backgroundColor: "#444",
            color: "white",
            padding: "10px 20px",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Upload Image
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            style={{ display: "none" }}
          />
        </label>
      </div>

      <LightGallery
        speed={500}
        plugins={[lgThumbnail, lgZoom, lgAutoplay, lgFullscreen, lgRotate, lgShare]}
      >
        {images.map((image) => (
          <a href={image.src} key={image._id}>
            <img alt={image.name} src={image.src} />
          </a>
        ))}
      </LightGallery>
    </div>
  );
}
