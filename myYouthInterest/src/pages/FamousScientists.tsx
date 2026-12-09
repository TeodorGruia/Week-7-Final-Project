// Sam Goldberg
// 12/5/26
// Career page
// This page is for the Science Types table, with different scientists and their bios. 
// This page uses the PageBanner and FamousScientists components

import PageBanner from "../components/PageBanner";
import FamousScientists from "../components/FamousScientists";
export default function FamousScientistsPage() {
  return (
    <>
      <PageBanner title="Famous Scientists" text="These scientists made major contributions"></PageBanner>
      <FamousScientists />
    </>


  );
}