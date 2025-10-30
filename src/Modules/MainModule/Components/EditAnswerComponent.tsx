import { useState } from 'react';
import { useEditAnswerMutation } from '../../ThreadApi';

interface EditAnswerProps {
    Answer: string;
    AnswerId: number;
    setShowEditComp : (show:boolean) => void
}

const EditAnswerComponent = ({ Answer, AnswerId ,setShowEditComp }: EditAnswerProps) => {
    const [AnswerEdit, setAnswerEdit] = useState(Answer);
    const [editAnswer, { isLoading }] = useEditAnswerMutation();

    const handleEditAnswer = async () => {
        try {
            await editAnswer({ answerId: AnswerId, answer: AnswerEdit }).unwrap();
            alert('Answer edited successfully!');
            setAnswerEdit("")
            setShowEditComp(false);
        } catch (error) {
            console.error('Failed to edit Answer:', error);
            alert('Error editing Answer. Please try again.');
        }
    };

    return (
        <span>
            <input
                type="text"
                value={AnswerEdit}
                onChange={(e) => setAnswerEdit(e.target.value)}
                placeholder="Edit your Answer"
                title="Edit Answer"
                disabled={isLoading}
            />
            <button onClick={handleEditAnswer}>
                Edit Answer
            </button>
        </span>
    );
};

export default EditAnswerComponent;