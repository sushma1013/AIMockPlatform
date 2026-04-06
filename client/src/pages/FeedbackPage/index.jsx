import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
// import toast, getInterview properly

const FeedbackPage = () => {
  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const loadFeedback = async () => {
      try {
        const data = await getInterview(id);

        if (!data.feedback) {
          toast.error("No feedback available for this interview.");
          navigate("/");
          return;
        }

        setInterview(data);
      } catch (error) {
        toast.error("Failed to load feedback");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    loadFeedback();
  }, [id, navigate]);

  // ✅ IMPORTANT: RETURN JSX
  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Feedback Page</h1>
      <pre>{JSON.stringify(interview, null, 2)}</pre>
    </div>
  );
};

export default FeedbackPage; // ✅ MUST ADD