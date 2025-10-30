import { useState } from 'react';
import { useEditQuestionMutation } from '../../ThreadApi';

interface EditQuestionProps {
    Question: string;
    questionId: number;
    setShowEditComp : (show: boolean) => void;
        
    }


const EditQuestionComponent = ({ Question, questionId , setShowEditComp }: EditQuestionProps) => {
    const [questionEdit, setQuestionEdit] = useState(Question);
    const [editQuestion, { isLoading }] = useEditQuestionMutation();

    const handleEditQuestion = async () => {
        try {
            await editQuestion({ questionId, question: questionEdit }).unwrap();
            alert('Question edited successfully!');
            setQuestionEdit("")
            setShowEditComp(false)
        } catch (error) {
            console.error('Failed to edit question:', error);
            alert('Error editing question. Please try again.');
        }
    };

    return (
        <span>
            <input
                type="text"
                value={questionEdit}
                onChange={(e) => setQuestionEdit(e.target.value)}
                placeholder="Edit your question"
                title="Edit Question"
                disabled={isLoading}
            />
            <button onClick={handleEditQuestion}>
                EDIT
            </button>
        </span>
    );
};

export default EditQuestionComponent;