import "./LoadingScreen.css";

const LoadingScreen = () => {
  return (
    <div className="loading-container">
      <img src="https://res.cloudinary.com/dawcadg7s/image/upload/v1764916651/o6mkugxgvjzfdp3hujyv.png" alt="PMAK Kenya Logo" className="loading-logo" />
      <div className="loading-spinner"></div>
    </div>
  );
};

export default LoadingScreen;
