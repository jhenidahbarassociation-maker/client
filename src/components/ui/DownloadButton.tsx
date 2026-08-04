"use client";

import { Button } from "antd";
import { DownloadIcon } from "lucide-react";

const DownloadButton = ({ href }: { href: string }) => {
  const downloadFileName = href.substring(href.lastIndexOf("/") + 1);

  return (
    <a className="inline-block mt-3" download={downloadFileName} href={href}>
      <Button
        style={{ border: "none", backgroundColor: "#197659", color: "white" }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.backgroundColor = "#155e4d")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.backgroundColor = "#197659")
        }
      >
        Download <DownloadIcon className="w-4 h-4" />
      </Button>
    </a>
  );
};

export default DownloadButton;
