import React from "react";
import { Button, Modal } from "antd";

interface ReusableModalProps {
  title: string;
  content: React.ReactNode;
  visible: boolean;
  onClose: () => void;
  footer?: React.ReactNode;
  showCancelButton?: boolean;
  showConfirmButton?: boolean;
  onConfirm?: () => void;
  className?: string;
  modalWidth?: string;
}

const ReusableModal: React.FC<ReusableModalProps> = ({
  title,
  content,
  visible,
  onClose,
  footer,
  showCancelButton = false,
  showConfirmButton = false,
  onConfirm,
  className,
  modalWidth,
}) => {
  return (
    <Modal
      width={modalWidth}
      open={visible}
      onCancel={onClose}
      footer={footer || false}
      className={` ${className || ""}`}
    >
      <div className={` w-full `}>
        <h2 className="text-xl w-full font-semibold text-white bg-primary py-3 px-4">
          {title}
        </h2>
        <div className="text-gray-600 p-4">{content}</div>
      </div>
      <div className="flex justify-end gap-2 pb-5 pr-4">
        {showCancelButton && (
          <Button
            onClick={onClose}
            className="bg-red-500 rounded-lg text-white font-semibold border-red-500"
          >
            Cancel
          </Button>
        )}
        {showConfirmButton && (
          <Button
            type="primary"
            onClick={() => {
              if (onConfirm) onConfirm();
              onClose();
            }}
            className="bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold"
          >
            Confirm
          </Button>
        )}
      </div>
    </Modal>
  );
};

export default ReusableModal;
