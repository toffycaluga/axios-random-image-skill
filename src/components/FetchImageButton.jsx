const FetchImageButton = ({ onFetchImage, isLoading }) => {
  return (
    <button
      className="fetch-button"
      type="button"
      onClick={onFetchImage}
      disabled={isLoading}
    >
      {isLoading ? "Loading..." : "Fetch New Random Image"}
    </button>
  );
};

export default FetchImageButton;