// Sam Goldberg
// 12/5/26
// Career Gallery
// Component 4 of 5
// This is the banner that shows up on every page to create uniformity

interface Banner {
    title: string;
    text: string;
}

export default function PageBanner({ title, text }: Banner) {
    return (
        <>
            <div className="container-fluid p-3 bg-success text-muted text-center">
                <h1>{title}</h1>
                <p className="fs-3">{text}</p>
            </div>
        </>
    )
}
