import { useState } from 'react';

const education = [
  {
    title: 'B.Tech - Computer Science Engineering (Data Science)',
    school: 'Pallavi Engineering College, Hayathnagar, Telangana',
    meta: 'Expected 2026 | CGPA: 7.18/10'
  },
  {
    title: 'Intermediate (MPC)',
    school: 'Narayana Junior College, Kandukur, Andhra Pradesh',
    meta: 'Completed 2022 | Marks: 618/1000'
  },
  {
    title: 'SSC',
    school: 'Nagarjuna High School, Kandukur, Andhra Pradesh',
    meta: 'Completed 2020 | CGPA: 10.0/10'
  }
];

const skills = [
  ['Programming', 'Python, SQL'],
  ['Data Science & ML', 'NumPy, Scikit-learn, TensorFlow (Basics), Classification, Regression'],
  ['Computer Vision', 'OpenCV (Basics), CNN'],
  ['Databases', 'MySQL, MongoDB'],
  ['Tools', 'Git, GitHub, Jupyter Notebook, VS Code, Excel'],
  ['Data Analysis', 'Data Cleaning, EDA']
];

function App() {
  const [imageLoaded, setImageLoaded] = useState(true);

  return (
    <div className="app-shell">
      <div className="ambient ambient-left" aria-hidden="true" />
      <div className="ambient ambient-right" aria-hidden="true" />

      <header className="hero panel">
        <div className="hero-grid">
          <div>
            <p className="kicker">B.Tech CSE (Data Science)</p>
            <h1>Shaik Yasin Arafath</h1>
            <p className="lead">
              Motivated and detail-oriented student focused on AI-powered software, machine learning,
              and computer vision solutions.
            </p>
            <div className="chips">
              <span>Kandukur, Andhra Pradesh</span>
              <span>Expected Graduation: 2026</span>
              <span>CGPA: 7.18/10</span>
            </div>
          </div>

          <div className="photo-wrap" aria-label="Profile photo">
            {imageLoaded ? (
              <img
                className="profile-photo"
                src="/photo.jpeg"
                alt="Shaik Yasin Arafath"
                onError={() => setImageLoaded(false)}
              />
            ) : (
              <div className="photo-fallback">SYA</div>
            )}
          </div>
        </div>
      </header>

      <main className="layout">
        <section className="panel profile">
          <h2>Profile</h2>
          <p>
            I am a Computer Science Engineering (Data Science) student with a strong foundation in
            Python, SQL, machine learning, and deep learning. I enjoy transforming ideas into
            practical, end-to-end AI systems.
          </p>
        </section>

        <section className="panel education">
          <h2>Education</h2>
          <div className="timeline">
            {education.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.school}</p>
                <p>{item.meta}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="panel skills">
          <h2>Skills</h2>
          <div className="skill-grid">
            {skills.map(([name, value]) => (
              <article key={name}>
                <h3>{name}</h3>
                <p>{value}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="panel project">
          <h2>Highlighted Project</h2>
          <h3>Automated Image Classification using CNN & OCR</h3>
          <p className="stack">
            Python, TensorFlow/Keras, OpenCV, Tesseract OCR, NumPy, Matplotlib
          </p>
          <ul>
            <li>Developed a CNN-based image classification system for automatic categorization.</li>
            <li>Integrated OCR to extract text from images before classification.</li>
            <li>Handled preprocessing, augmentation, training, evaluation, and visualization.</li>
            <li>Built an end-to-end AI solution with deep learning and computer vision.</li>
          </ul>
        </section>

        <section className="panel extras">
          <h2>Certifications & Strengths</h2>
          <div className="tri-grid">
            <article>
              <h3>Certifications</h3>
              <p>Python for Everybody</p>
              <p>Deep Learning Specialization</p>
            </article>
            <article>
              <h3>Strengths</h3>
              <p>Self-Motivated, Quick Learner, Problem Solving, Team Player, Hardworking</p>
            </article>
            <article>
              <h3>Languages</h3>
              <p>English, Telugu, Hindi</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="panel contact">
        <h2>Contact</h2>
        <p><strong>Phone:</strong> +91 7075435928</p>
        <p><strong>Email:</strong> shaikarafath459@gmail.com</p>
        <p><strong>Address:</strong> 9-4-36/A, Budida Palem, Kandukur, SPSR Nellore, Andhra Pradesh - 523105</p>
      </footer>
    </div>
  );
}

export default App;
