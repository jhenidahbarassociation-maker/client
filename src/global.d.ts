declare module "react-qr-barcode-scanner" {
  import React from "react";

  interface BarcodeScannerComponentProps {
    onUpdate: (err: any, result: any) => void;
    onError?: (error: any) => void;
    width?: number | string;
    height?: number | string;
    facingMode?: string;
    delay?: number;
    videoConstraints?: MediaTrackConstraints;
    stopStream?: boolean;
    videoRef?: React.RefObject<HTMLVideoElement>;
  }

  const BarcodeScannerComponent: React.FC<BarcodeScannerComponentProps>;
  export default BarcodeScannerComponent;
}
