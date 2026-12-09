// Sam Goldberg
// 12/5/26
// Career Gallery page
// This is the database from which the career gallery information is pulled

import chemeng from './images/chemicaleng.jpg';
import astro from './images/astronomer.jpg';
import prog from './images/programmer.jpg';
export const careerList = [
  {
    Career: "Chemical Engineer",
    Skills: "Chemistry, Biology, Math (Higher level)",
    Tasks: "Research chemical processes, Develop new processes, fix issues in chemical processes",
    Url: chemeng,
    Alt: "A picture of a person looking at chemicals through a test tube"
  },
  {
    Career: "Astronomer",
    Skills: "Physics, Math (Higher-Level), Classical Mechanics",
    Tasks: "Write theories and test them regarding space, create new processes and scientific equipment, publish research",
    Url: astro,
    Alt: "A picture of a person looking at chemicals through a test tube"
  },
  {
    Career: "Programmer",
    Skills: "Mather (Higher-Level) Coding languages, Hardware fundementals",
    Tasks: "write and test code, develop and enforce coding practices, write documentation",
    Url: prog,
    Alt: "A picture of a person pointing to a screen of code while another person looks"
  }

]

