export default function Button(props) {
    return (
        <button className="button" id={props.id}>{props.text}</button>
    );
}