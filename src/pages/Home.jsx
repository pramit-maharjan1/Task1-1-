import Header from "../components/Header"
import Cards from "../components/Cards"

import First from "../assets/First.png"
import Second from "../assets/Second.png"
import Third from "../assets/Third.png"
import Fourth from "../assets/Fourth.png"

function Home() {
  return (
    <div className="container">

      <Header />

      <div className="cards-container">

        <Cards
          title="Start with Clarity"
          subtitle="Step into a better learning path."
          description="Overwhelmed by too many learning options? SkillShikshya provides a clear roadmap from the start."
          color="#F25F5C"
          image={First}
        />

        <Cards
          title="Learn by Doing"
          subtitle="Practical skills, real projects."
          description="Hands-on projects and real-world scenarios help you build mastery."
          color="#5F8F98"
          image={Second}
        />

        <Cards
          title="Get Mentored & Supported"
          subtitle="You're not learning alone."
          description="A community of mentors and learners provide insights and support."
          color="#6E64A9"
          image={Third}
        />

        <Cards
          title="Achieve & Showcase"
          subtitle="Build your portfolio."
          description="Completed projects build your portfolio and demonstrate your skills."
          color="#B58E68"
          image={Fourth}
        />

      </div>

    </div>
  )
}

export default Home