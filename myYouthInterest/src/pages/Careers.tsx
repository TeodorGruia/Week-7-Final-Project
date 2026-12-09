// Sam Goldberg
// 12/5/26
// Career Gallery page
// This page will showcase careers in science. This page uses the PageBanner and CareerGallery components

import CareerGallery from "../components/CareerGallery";
import PageBanner from "../components/PageBanner";
export default function Careers() {
  return (
    <>
      <PageBanner title="Science Career Gallery" text="A gallery of difference science careers"></PageBanner>
      <div className="text-center mt-5" id="Gallery">
        <CareerGallery />
      </div>


    </>


  );
}