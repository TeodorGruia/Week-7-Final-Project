// Sam Goldberg
// 12/5/26
// Resources page
// This page will be have my resources for news and other information I've gathered
// This page uses the PageBanner and ResourceList components

import ResourceList from "../components/ResourceList";
import PageBanner from "../components/PageBanner";
export default function Resources() {
  return (
    <>
      <PageBanner title="My Resources" text=""></PageBanner>
      <div className="text-center" id="Resources">
        <ResourceList title="Chemical Engineering" url="https://www.bls.gov/ooh/architecture-and-engineering/chemical-engineers.htm" />
        <ResourceList title="Astronomy" url="https://www.bls.gov/ooh/architecture-and-engineering/chemical-engineers.htm" />
        <ResourceList title="Computer Programming" url="https://www.bls.gov/ooh/computer-and-information-technology/computer-programmers.htm" />
        <ResourceList title="Marie Curie" url="https://www.nobelprize.org/stories/women-who-changed-science/marie-curie/" />
        <ResourceList title="Neil deGrasse Tyson" url="https://neildegrassetyson.com/profile/" />
        <ResourceList title="Marie Tharp" url="https://blogs.egu.eu/geolog/2020/07/30/marie-tharp-an-inspiration-for-the-past-present-and-future/" />
        <ResourceList title="Oswald Avery" url="https://www.britannica.com/biography/Oswald-Avery" />
        <ResourceList title="Overview of Science" url="https://www.britannica.com/science/science" />
      </div>
    </>
  )
}
