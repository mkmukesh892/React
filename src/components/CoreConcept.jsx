export default function CoreConcept({title, description, image}) {
    console.log('CORE CONCEPT');
    return (
        <li>
            <img src={image} alt={image}/>
            <h2>{title}</h2>
            <p>{description}</p>
        </li>
    )
}