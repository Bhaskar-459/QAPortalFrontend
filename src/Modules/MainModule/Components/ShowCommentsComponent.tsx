import { useGetCommentsByThreadIdQuery } from '../../ThreadApi';
const ShowCommentsComponent = ({ questionId }: { questionId: number }) => {
        const { data } = useGetCommentsByThreadIdQuery(questionId);
        
        const comments = data?.data || [];
        console.log("Comments Data", comments);

        if (!data) {
            return <div>Loading comments...</div>;
        }
        return (
            <div>
                {comments.length === 0 ? (
                    <p>No comments available.</p>
                ) : (
                    <ul>
                        {comments.map((comment: any) => (
                            <li key={comment.id}>
                                <p>{comment.content}</p>
                                
                            </li>
                        ))}
                    </ul>
                )}
                <p>To get your question verified, please modify it according to the feedback provided in the comments.</p>
            </div>
        )
        
    }
export default ShowCommentsComponent;