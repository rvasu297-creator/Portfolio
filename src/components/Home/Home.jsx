
import useReveal from '../../hooks/useReveal.js'
import './Home.css'

function Home() {
  const [ref, visible] = useReveal()

  return (
    <section id="home" className="home">
      <div
        ref={ref}
        className={`home__inner reveal reveal-up ${visible ? 'reveal-in' : ''}`}
      >
        <div className="home__right">
          <p className="home__eyebrow">I am Vasunthara</p>

          <h1 className="home__title">
            <span className="home__title-line home__title-line--top">
              <span className="home__title-fresher">FRESHER</span>{' '}
              <span className="home__title-full">FULL</span>{' '}
              <span className="home__title-stack">STACK</span>
            </span>

            <span className="home__title-dev">DEVELOPER</span>
          </h1>

          <p className="home__intro">
            I'm a motivated Full Stack Developer with knowledge of frontend and backend development. I enjoy creating simple and responsive web applications and am looking forward to starting my career, improving my skills, and contributing to a professional team.
          </p>

          <div className="home__actions">
            <a href="#contact" className="home__cta">
              Hire Me
            </a>

            <a
              href="#projects"
              className="home__cta home__cta--outline"
            >
              View My Projects
            </a>
          </div>
        </div>

        <div className="home__left">
          <div className="home__photo-wrap">
            <img
              src="/images/photo.png"
              alt="Vasunthara"
              className="home__photo"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
