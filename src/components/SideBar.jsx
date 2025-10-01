import "../index.css";
import close from "./close.png";

function SideBar({ locations, setLocations, setZoomTo }) {
  function deleteNote(index) {
    const updatedNotes = locations.filter((_, i) => i !== index);
    setLocations(updatedNotes);
    localStorage.setItem("mapLocations", JSON.stringify(updatedNotes));
  }

  return (
    <div className="sideBar">
      <h1
        style={{
          textAlign: "center",
          width: "100%",
          borderBottom: "3px solid rgba(10, 235, 10, 0.6)",
          padding: "10px",
        }}
      >
        Notes
      </h1>
      {locations?.length > 0 ? (
        locations.map((note, index) => {
          return (
            <div
              key={index}
              style={{
                position: "relative",
                textAlign: "center",
                margin: "10px",
                padding: "30px 10px",
                backgroundColor: "white",
                borderRadius: "10px",
                boxShadow:
                  "0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)",
                cursor: "pointer",
              }}
              onClick={() => setZoomTo({ position: note.position })}
            >
              <h3 className="notesNumber">Notes {index + 1}</h3>

              <div
                style={{
                  position: "absolute",
                  top: "5px",
                  right: "5px",
                  cursor: "pointer",
                }}
              >
                <img
                  src={close}
                  alt="إغلاق"
                  style={{ width: "30px", height: "30px" }}
                  className="image"
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent zooming when clicking the close button
                    deleteNote(index);
                  }}
                />
              </div>

              <div className="locationDetailsSidebar">
                <h3>Location:</h3>
                <p className="locationSidebar">{note.position[0].toFixed(6)}</p>
                <p className="locationSidebar">{note.position[1].toFixed(6)}</p>
              </div>

              <p className="notesContent">
                {note.notes ? note.notes : "No Notes Added"}
              </p>
            </div>
          );
        })
      ) : (
        <p
          style={{
            textAlign: "center",
            margin: "20px",
            fontSize: "16px",
            color: "#555",
            opacity:"0.8"
          }}
        >
        No Notes Yet, Click On The Map To Add Notes!
        </p>
      )}
    </div>
  );
}

export default SideBar;
