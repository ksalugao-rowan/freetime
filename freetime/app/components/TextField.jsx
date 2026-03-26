export default function TextField(props) {
    return ( 
        <div className="textfield">
            <label>
                {props.label} 
                <input type={props.type} id={props.id}/>
            </label>
        </div>
    ); 
}