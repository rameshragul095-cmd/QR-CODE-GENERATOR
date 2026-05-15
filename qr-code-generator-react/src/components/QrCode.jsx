import { useState } from "react";
import "./QrCode.css"; 
function QrCode() {
  const [img, setImg] = useState("");
  const [loading, setLoading] = useState(false);
  const [qrData, setQrData] = useState("https://youtube.com/");
  const [qrSize, setQrSize] = useState("150");

  async function generateQR() {
    setLoading(true);
    try {
      const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(
        qrData
      )}`;
      setImg(url);
    } catch (error) {
      console.error("Error generating QR code", error);
    } finally {
      setLoading(false);
    }
  }

  function downloadQR() {
    fetch(img)
      .then((response) => response.blob())
      .then((blob) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "qrcode.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch((error) =>
        console.error("Error downloading QR code", error)
      );
  }

  // ✅ RETURN IS INSIDE FUNCTION
  return (
    <div className="page">
      <div className="card">
        <h1>QR CODE GENERATOR</h1>

        {loading && <p>Please wait...</p>}

        {img && (
          <img
            src={img}
            className="qr-code-image"
            alt="QR Code"
          />
        )}

        <label className="input-label">Data for QR code:</label>
        <input
          type="text"
          value={qrData}
          onChange={(e) => setQrData(e.target.value)}
          
        />

        <label className="input-label">Image size (e.g., 150):</label>
        <input
          type="text"
          value={qrSize}
          onChange={(e) => setQrSize(e.target.value)}
        />

        <div className="button-group">
          <button
            className="generate-button"
            disabled={loading}
            onClick={generateQR}
          >
            Generate QR Code
          </button>

          <button
            className="download-button"
            onClick={downloadQR}
          >
            Download QR Code
          </button>
        </div>

        <p className="footer">
          Designed By RAMESH 
    
          
        </p>
      </div>
    </div>
  );
}

export default QrCode;
