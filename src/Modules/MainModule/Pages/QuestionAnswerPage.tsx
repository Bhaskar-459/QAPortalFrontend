import { useParams } from "react-router-dom"
import { useSelector } from "react-redux";
import { useGetThreadByIdQuery } from "../../ThreadApi";
import { useState } from "react";
import Answer from "../Components/Answer";
import type { AnswerType } from "../../../config/Types/QAThreadTypes";
import styles from '../Styles/QuestionAnswerPage.module.css';
import PostAnswerComponent from "../Components/PostAnswerComponent";
import EditQuestionComponent from "../Components/EditQuestionComponent";
import { WriteAccess } from "../../../config/Enums";

const QuestionAnswerPage = () => {
  let QuestionId = useParams().id;
  const userId = useSelector((state: any) => state.UserId)
  const writeAccess = useSelector((state: any) => state.UserWriteAccess.WriteAccess);
  const [editQuestion, setEditQuestion] = useState(false);

  const id = QuestionId ? parseInt(QuestionId) : null;

  if (!id) {
    return <div className={styles.invalidId}>Invalid Question ID</div>;
  }

  const token = localStorage.getItem("token") ?? undefined;
  const { data, error, isLoading } = useGetThreadByIdQuery({ id, token });

  if (isLoading) return <div className={styles.loading}>Loading question...</div>;
  if (error) return <div className={styles.error}>Error loading question</div>;
  
  const QAdata = data?.data;

  return (
    <div className={styles.container}>
      {/* Question Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>{QAdata.question}</h1>
        
        {/* Edit Question Button - Only show for question owner */}
        {(userId.UserId === QAdata.askedBy.id) && (
          <>
            <button 
              className={styles.editButton}
              onClick={() => setEditQuestion(true)}
            >
              ✏️ Edit Question
            </button>
            {editQuestion && (
              <EditQuestionComponent
                Question={QAdata.question}
                questionId={id}
                setShowEditComp={setEditQuestion}
              />
            )}
          </>
        )}

        {/* Meta Information */}
        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <strong>👤 Asked By:</strong> {QAdata.askedBy.username ?? 'Unknown'}
          </span>
          <span className={styles.metaItem}>
            <strong>📅 Created:</strong> {new Date(QAdata.createdAt).toLocaleString()}
          </span>
        </div>
        
        {/* Status Badges */}
        <div className={styles.status}>
          {QAdata.isModified && (
            <span className={styles.statusBadge}>✎ Modified</span>
          )}
          {QAdata.isEnded && (
            <span className={styles.statusBadge}>🔒 Closed for Answers</span>
          )}
        </div>
      </div>

      {/* Post Answer Component */}
      <div>
        {writeAccess === WriteAccess.ReadWrite && (!QAdata.isEnded) &&
          <PostAnswerComponent questionId={id} isEnded={QAdata.isEnded} />
        }
      </div>

      {/* Answers Section */}
      <div className={styles.answersSection}>
        <h2 className={styles.answersTitle}>
          💬 Answers ({QAdata.answers.length})
        </h2>
        
        {QAdata.answers.length > 0 ? (
          <div className={styles.answerList}>
            {QAdata.answers.map((ans: AnswerType, idx: number) => (
              <Answer key={idx} answer={ans} />
            ))}
          </div>
        ) : (
          <p className={styles.noAnswers}>
            No answers yet. Be the first to answer this question!
          </p>
        )}
      </div>
    </div>
  )
}

export default QuestionAnswerPage;