import { Footer, Header } from "../components";
import { Hero } from "../composites";
import TaskBoard from "../composites/TaskBoard";

const Homepage = () => {
  return (
    <div>
      <Header />
      <Hero />
      <TaskBoard/>
      <Footer />
    </div>
  );
};

export default Homepage;
