// Sam Goldberg
// 12/5/26
// Home page
// This page will be the home page and and will showcase what my interest was as a child
// This page uses the PageBanner component
import scilab from '../assets/images/ScienceLab.jpg';
import PageBanner from "../components/PageBanner";
export default function Home() {
  return (
    <>
      <PageBanner title="My Childhood Interest: Science" text=""></PageBanner>

      <div className="container mt-5">
        <div className="row">
          <div className="col-sm-4">
            <h3>What is Science?</h3>
            <p>Science involves the study of the physical world. There are many branches of science, including Chemistry, Biology, and Physics. Chemistry is the study of chemicals, Biology studies life, and Physics studies movement.</p>
          </div>
          <div className="col-sm-4">
            <h3>Why was I interested in Science?</h3>
            <p>When I was young, I would read books about science. I wanted to have a lab filled with microscopes, beakers, and robots. I have to credit <em>Dexter's Laboratory</em>, for getting me into science.</p>
          </div>
          <div className="col-sm-4">
            <h3>How did I get into Science?</h3>
            <p>My intention in college was to major in Computer Science. However, a bad grade and an urgent need to move quickly through community college forced me to pivot to Criminal Justice. During the COVID lockdown, I was able to study IT fundementals from Google and I got my first IT job shortly afterwards. </p>
          </div>
        </div>
        <div className="row">
          <div className="col-sm-4">

          </div>
          <div className="col-sm-4">
            <img
              src={scilab} className="rounded mx-auto d-block"
              alt="Science lab with two microscopes on a table along with three magnifying glasses , calculators, and a tablet"
              style={{ maxWidth: '400px', height: 'auto', display: 'block', marginTop: '12px' }}>
            </img>
          </div>
          <div className="col-sm-4">

          </div>
        </div>
      </div>


    </>


  );
}