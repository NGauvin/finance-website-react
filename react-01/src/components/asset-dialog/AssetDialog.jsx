import "./AssetDialog.css";
import {useState} from "react";
import DetailsDialog from "./details-dialog/DetailsDialog";
import EditDialog from "./edit-dialog/EditDialog";
import DeleteDialog from "./delete-dialog/DeleteDialog";

const AssetDialog = (props) => {
    const [showContent, setShowContent] = useState("details");

    const showDetails = () => {
        setShowContent("details");
    };

    const showEdit = () => {
        setShowContent("edit");
    };

    const showDelete = () => {
        setShowContent("delete");
    };

    return (
        <div className="asset-dialog">
            <div className="dialog-box">
                <button className="dialog-close" aria-label="Close" onClick={props.close_dialog}>&times;</button>

                {showContent === "details" ? (
                    <DetailsDialog
                        name={props.name}
                        img_name={props.img_name}
                        category={props.category}
                        risk={props.risk}
                        typicalReturn={props.typicalReturn}
                        liquidity={props.liquidity}
                        description={props.description}
                        show_edit={showEdit}
                        show_delete={showDelete} />
                ) : showContent === "edit" ? (
                    <EditDialog
                        _id={props._id}
                        name={props.name}
                        img_name={props.img_name}
                        category={props.category}
                        risk={props.risk}
                        typicalReturn={props.typicalReturn}
                        liquidity={props.liquidity}
                        description={props.description}
                        update_asset={props.update_asset}
                        show_details={showDetails} />
                ) : (
                    <DeleteDialog
                        _id={props._id}
                        name={props.name}
                        remove_asset={props.remove_asset}
                        show_details={showDetails} />
                )}
            </div>
        </div>
    );
};

export default AssetDialog;
