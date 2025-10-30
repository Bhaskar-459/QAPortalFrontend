import { useGetAllQuestionsQuery } from "../../BaseApi";
import type { QuestionType } from "../../../config/Types/QAThreadTypes";
import Question from "./Question";
import styles from "../Styles/QuestionsComponent.module.css";
import PostQuestionComponent from "./PostQuestionComponent";
import { useSelector } from "react-redux";
import { WriteAccess } from "../../../config/Enums";
import { useState } from "react";

const QuestionsComponent = ({
  isLoggedIn,
  showComments = false,
}: {
  isLoggedIn: boolean;
  showComments?: boolean;
}) => {
  const [filter, setFilter] = useState<string>();
  const { data, error, isLoading } = useGetAllQuestionsQuery();
  const writeAccess = useSelector(
    (state: any) => state.UserWriteAccess.WriteAccess
  );
  const userIdObj = useSelector((state: any) => state.UserId);

  if (isLoading) return <div>Loading.mmm..</div>;
  if (error) return <div>Error loading questions</div>;

  var questions = data?.data || [];

  if (filter) {
    const filteredQuestions = questions.filter(
      (question: QuestionType) => !filter || question.question.includes(filter)
    );
    questions = filteredQuestions;
  }

  const userId = userIdObj.UserId;

  return (
    <div className={styles.container}>
      <input
        type="text"
        placeholder="Filter questions..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className={styles.filterInput}
      />

      <h2>All Questions</h2>
      {isLoggedIn && writeAccess === WriteAccess.ReadWrite && (
        <PostQuestionComponent />
      )}
      {questions.length > 0 ? (
        questions.map((question: QuestionType) => (
          <Question
            key={question.id}
            question={question}
            isLoggedIn={isLoggedIn}
            showCommentsProp={question.askedBy.id === userId || showComments}
          />
        ))
      ) : (
        <p>No questions found</p>
      )}
    </div>
  );
};

export default QuestionsComponent;
