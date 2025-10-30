
import QuestionsComponent from '../Components/QuestionsComponent'

const HomePage = ({ isLoggedIn  } : { isLoggedIn: boolean }) => {
  return (
    <>
      <QuestionsComponent isLoggedIn={isLoggedIn} />
    </>
  )
}

export default HomePage