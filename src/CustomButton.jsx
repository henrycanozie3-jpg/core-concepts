export const CustomButton = () => {
    const handleClick  = (e) => {
        console.log("Clicked element", e.target);
         console.log("Click coordinate", e.clientX, e.clientY);
         console.log("Which mouse button?");
        alert("Thanks for liking!")
    };
    return <button onClick={handleClick}>Like</button>;
};