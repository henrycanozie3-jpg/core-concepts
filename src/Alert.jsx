

export const Alert = ( {children, type = "success"}) => {
    return <div style={{ backgroundColor: type==="success" ? "#10b981" : "#ef4444",
        color: "white",
        padding:"16px",
        borderRadius: "9px",
        marginBottom: "16px"
     } }>{children} </div>
};