import { ActionButton } from "./ActionButton";

 export const Newsletter = () => {

    const handleSendMessage = () => {
        alert("Sending your Message");
    };
    return (
        <div>
            <h2> Subscribe to Newsletter </h2>
            <ActionButton text = "Subscribe" onClick={handleSendMessage} />
        </div>
    );
 };