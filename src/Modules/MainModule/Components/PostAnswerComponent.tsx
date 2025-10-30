import { usePostAnswerMutation } from "../../ThreadApi";
import { useState } from "react";
import styles from '../Styles/PostAnswerComponent.module.css';

interface PostAnswerComponentProps {
    questionId: number;
    isEnded: boolean;
    ParentAnswerId?: number;
}

const PostAnswerComponent = ({ questionId, isEnded }: PostAnswerComponentProps) => {
    const [postAnswer, { isLoading }] = usePostAnswerMutation();
    const [answer, setAnswer] = useState("");
    
    const handlePostAnswer = async (answer: string) => {
        if (!answer.trim()) {
            alert("Please enter an answer");
            return;
        }
        
        try {
            await postAnswer({ questionId, answer }).unwrap();
            setAnswer("");
            alert("Answer posted successfully!");
        } catch (error) {
            console.error("Failed to post answer:", error);
            // alert("Error posting answer. Please try again.");
        }
    };

    if (isEnded) {
        return (
            <div className={styles.closedMessage}>
                This question is closed for new answers.
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <p className={styles.title}>Post your answer:</p>
            <input 
                type="text" 
                placeholder="Write your answer here..." 
                value={answer} 
                onChange={(e) => setAnswer(e.target.value)}
                className={styles.input}
            />
            <button 
                onClick={() => handlePostAnswer(answer)}
                disabled={isLoading || !answer.trim() || isEnded}
                className={styles.button}
            >
                {isLoading ? 'Posting...' : 'Post Answer'}
            </button>
        </div>
    );
}

export default PostAnswerComponent;