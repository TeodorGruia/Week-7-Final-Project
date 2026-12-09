// Sam Goldberg
// 12/5/26
// Career Gallery
// Component 2 of 5
// This is the table for the Famous Scientists page

export default function FamousScientists() {
    return (
        <>
            <div className="container">

                <table className="table">
                    <thead className="table-success">
                        <tr>
                            <th>Science</th>
                            <th>Scientist</th>
                            <th>Short Bio</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Chemistry</td>
                            <td>Marie Curie</td>
                            <td>Marie Curie was born in Warsaw Poland and was famous for her research on radiation. She was also the head of her own lab, the Radium Instaitute. This lab is now called the Curie Institute.</td>
                        </tr>
                        <tr>
                            <td>AstroPhysics</td>
                            <td>Neil deGrasse Tyson</td>
                            <td>Neil deGrasse Tyson was born in New York City and recieved both a Physics degree and an Astrophysics degree. His Physics degree came from Harvard and his Astrophysics degree came from Columbia. He has worked under President Bush for implementing space exporation policies and writes books for public consumption.</td>
                        </tr>
                        <tr>
                            <td>Biology</td>
                            <td>Oswalk Avery</td>
                            <td>Oswald was born in Canada, but moved to New York City at the age of 10. He famously proved through mice infected by <em>Streptococcus pneumoniae</em>, that genes are DNA.</td>
                        </tr>
                        <tr>
                            <td>Geology</td>
                            <td>Marie Tharp</td>
                            <td>Marie Tharp is the reason why we have maps of our ocean floors. Her contributions would help prove the exsistence of plate techtonics. Women in science in the 1970s were treated harshly and becuase of this, her work was not immediately recognized. </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}