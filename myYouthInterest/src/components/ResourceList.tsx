// Sam Goldberg
// 12/5/26
// Career Gallery
// Component 5 of 5
// This is the resource link template

interface ResourceListProps {
    title: string;
    url: string;
}
export default function ResourceList({ title, url }: ResourceListProps) {
    return (
        <>
            <h3 className="fs-4">{title}</h3>
            <a className="fs-4" href={url} target="_blank" rel="noopener noreferrer">
                Link
            </a>
        </>
    )
}
