import { useLocation, useNavigate, useParams } from "react-router-dom";

export default function ResultPage() {
  const navigate = useNavigate();
  const { userId } = useParams();
  const location = useLocation();
  const moves = location.state?.moves ?? 0;

  return (
    <div className="page result text-center">
      <h1>🎉 Result</h1>
      <p>Congratulations! You've found all the pairs 💖</p>

      <div className="mt-4 space-x-2">
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          onClick={() => navigate(`/game/${userId}`,{ replace: true })}
        >
          🔁 Retry
        </button>
        <button
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          onClick={() => navigate("/", {replace: true})}
        >
          ⏮ Main menu
        </button>
      </div>
    </div>
  );
}

