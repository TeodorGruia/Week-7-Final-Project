// Sam Goldberg
// 12/5/26
// Career Gallery
// Component 3 of 5
// This is the table for the guestlist, which includes a delete button for every row


import { useState } from 'react'
type Guest = { fullName: string, major: string };
export default function GuestTable() {
    //Create states for guests and major
    const [addNew, setAddNew] = useState<Guest>({ fullName: '', major: '' })
    const [guests, setGuests] = useState<Guest[]>([]);
    //Allow the removal of rows by index
    const handleDelete = (indexToDelete: number) => {
        setGuests(guests.filter((_, index) => index !== indexToDelete));
    };
    //Form submit button to enter data, Full name and major
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!addNew.fullName || !addNew.major) return;
        const newGuest: Guest = { fullName: addNew.fullName, major: addNew.major };
        setGuests([...guests, newGuest]);
        clearForm();

    }
    //Deletes the form entries after clicking submit
    const clearForm = () => {
        setAddNew({ fullName: '', major: '' });
        //Code for adding the form data regarding full name and major into the table as well as adding a delete button 
        //on each row for deletion. The first containter includes the form fields and button. The second container
        //builds the row.
    }
    return (
        <>
            <div>
                <div className="container">
                    <div className="row">
                        <div className="col-sm-12">
                            <form id="userForm" onSubmit={handleSubmit}>
                                <label htmlFor="fullName" className="m-3">Full Name</label>
                                <input id="fullName" name="fullName" type="text" required
                                    onChange={(e) => setAddNew({ fullName: e.target.value, major: addNew.major })}
                                    value={addNew.fullName}
                                />
                                <label htmlFor="major" className="m-3">Major</label>
                                <input id="major" name="major" type="text" required
                                    onChange={(e) => setAddNew({ fullName: addNew.fullName, major: e.target.value })}
                                    value={addNew.major}
                                />
                                <button form="userForm" type="submit" className="btn btn-sm btn-success m-3"> Submit</button>

                            </form>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-sm-12">
                            <table id="tblFans" className="table text-start">
                                <thead>
                                    <tr className="table-success">
                                        <th>Full Name</th>
                                        <th>Major</th>
                                        <th>Delete</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {guests.map((guest, index) => (
                                        <tr key={index}>
                                            <td>{guest.fullName}</td>
                                            <td>{guest.major}</td>
                                            <td>
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-danger"
                                                    onClick={() => handleDelete(index)}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    )


                                    )}

                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>


        </>
    )

}