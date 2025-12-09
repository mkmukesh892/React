export default function CoreConcept(props) {
    const {title, description, image} = props;
    return (
        <li>
            <img src={image} alt={image}/>
            <h2>{title}</h2>
            <p>{description}</p>
        </li>
    )
}