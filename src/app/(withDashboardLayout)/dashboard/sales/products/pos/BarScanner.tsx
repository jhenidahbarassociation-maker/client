"use client";

import React, { useState, useEffect, useRef } from "react";
import BarcodeScannerComponent from "react-qr-barcode-scanner";

type BarcodeScannerProps = {
  setIsScannerModal: React.Dispatch<React.SetStateAction<boolean>>;
  handleScanner: (id: string) => void;
  scannerLastId: string;
  setScannerLastId: (id: string) => void;
};

const BarScanner = ({
  setIsScannerModal,
  handleScanner,
  scannerLastId,
  setScannerLastId,
}: BarcodeScannerProps) => {
  const [data, setData] = useState<string | null>(null); // Store scanned data
  const lastScannedId = useRef<string | null>(null); // Use useRef to store the last scanned id
  const videoRef = useRef<HTMLVideoElement | null>(null); // Reference for the video element to stop stream

  // Close the modal once the scanning is done and reset data
  useEffect(() => {
    if (data) {
      setIsScannerModal(false);
      setData(null); // Reset the data state to trigger re-render only once
    }

    // Stop the camera when the modal is closed or if scanning was successful
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop()); // Stop all tracks of the stream
      }
    };
  }, [data, setIsScannerModal]);

  const handleScanUpdate = (err: any, result: any) => {
    if (result && result.text !== lastScannedId.current) {
      lastScannedId.current = result.text; // Update the last scanned id
      setData(result.text || "No readable text found");
      handleScanner(result.text); // Pass the scanned id

      setScannerLastId(result.text);
      // Stop the camera after successful scan
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop()); // Stop all tracks of the stream
      }
    }
  };

  console.log("state current state ==> ", typeof scannerLastId);

  return (
    <div>
      <h1>Barcode Scanner</h1>
      <BarcodeScannerComponent
        onUpdate={handleScanUpdate}
        onError={(cameraError: any) => {
          console.error("Camera Error: ", cameraError);
        }}
        width={500}
        height={500}
        videoConstraints={{
          facingMode: "environment", // Use the back camera
        }}
        stopStream={true} // Optionally stop the stream when component unmounts
      />
      {data && (
        <div>
          <h2>Scanned Data:</h2>
          <p>{data}</p>
        </div>
      )}
    </div>
  );
};

export default BarScanner;
