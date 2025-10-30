import { usePostQuestionMutation } from '../../ThreadApi';
import { useState } from 'react';
import styles from '../Styles/PostQuestionComponent.module.css';
// import { GoogleGenAI } from "@google/genai";

const PostQuestionComponent = () => {
  const [postQuestion, { isLoading }] = usePostQuestionMutation();
  const [question, setQuestion] = useState("");
  // const genAI = new GoogleGenAI({
  //   apiKey: import.meta.env.VITE_GOOGLE_GENAI_API_KEY,
  // });

  const handlePostQuestion = async (question: string) => {
    if (!question.trim()) {
      alert("Please enter a question");
      return; 
    }
    
    try {
      await postQuestion({ question }).unwrap();
      setQuestion("");
      alert("Question posted successfully!");
    } catch (error) {
      console.error("Failed to post question:", error);
      alert("Error posting question. Please try again.");
    }
  };

  return (
    <div className={styles.container}>
      <p className={styles.title}>Post a new question:</p>
      <input 
        type="text" 
        placeholder="Write your question here..." 
        value={question} 
        onChange={(e) => setQuestion(e.target.value)}
        className={styles.input}
      />
      <button 
        onClick={() => handlePostQuestion(question)}
        disabled={isLoading || !question.trim()}
        className={styles.button}
      >
        {isLoading ? 'Posting...' : 'Post Question'}
      </button>
    </div>
  )
}

export default PostQuestionComponent;