// Sam Goldberg
// 12/5/26
// Career Gallery page
// This is the guest list, the interactive table with a way to add and remove records
// This page uses the PageBanner and GuestTable components

import PageBanner from "../components/PageBanner";
import GuestTable from "../components/GuestTable";

export default function GuestList() {
    return (
        <>
            <PageBanner title="Guest List" text="Add your full name and your major"></PageBanner>
            <GuestTable />
        </>
    )
}