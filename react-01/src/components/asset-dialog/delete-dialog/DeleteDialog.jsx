import "./DeleteDialog.css";
import {useState} from "react";
import { API_BASE_URL } from "../../../config";

const DeleteDialog = (props) => {
    const [result, setResult] = useState("");

    const deleteAssetOnServer = async () => {
        setResult("Sending....");

        try {
            const response = await fetch(`${API_BASE_URL}/api/assets/${props._id}`, {
                method: "DELETE"
            });

            if (response.status === 200) {
                setResult("Asset class deleted.");

                //wait a moment so the message can be read, then remove the card
                setTimeout(()=>{
                    props.remove_asset(props._id);
                }, 1500);
            } else {
                setResult("Error: " + await response.text());
            }
        } catch (error) {
            setResult("Could not reach the server. Please try again.");
        }
    };

    return (
        <div className="delete-dialog">
            <h2>Delete {props.name}?</h2>
            <p>This will remove the asset class from the list for everyone. This cannot be undone.</p>

            <div className="delete-buttons">
                <button className="btn btn-outline" onClick={props.show_details}>Cancel</button>
                <button className="btn btn-delete" onClick={deleteAssetOnServer}>Delete</button>
            </div>

            <p className="result">{result}</p>
        </div>
    );
};

export default DeleteDialog;
