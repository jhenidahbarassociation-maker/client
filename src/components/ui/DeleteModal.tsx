// DeleteModal.tsx
import { Button, Modal } from "antd";
import React from "react";
import ReusableModal from "./ReusableModal";
import { FaSpinner } from "react-icons/fa6";

interface DeleteModalProps {
  isOpen: boolean;
  title?: string;
  message?: string;
  onClose: () => void;
  onConfirm: () => void;
  loading?: boolean;
}

const DeleteModal: React.FC<DeleteModalProps> = ({
  isOpen,
  message = "",
  title = "",
  onClose,
  onConfirm,
  loading = false,
}) => {
  if (!isOpen) return null;

  return (
    <ReusableModal
      className="lg:w-4xl md:w-5xl w-[90%]"
      title={`Delete ${title}`}
      visible={isOpen}
      onClose={() => onClose()}
      content={
        <div>
          <p className="text-lg font-semibold">
            Are you sure you want to delete this{" "}
            <span className="text-primary">{title}</span>?
          </p>
          {message && <p className="text-sm py-2">{message}</p>}
          <div className="flex gap-5 justify-end items-center pt-3">
            <Button
              className="bg-red-500 text-white border-red-500 font-semibold"
              onClick={() => onClose()}
            >
              Cancel
            </Button>
            <Button
              className="border transition ease-in-out bg-primary duration-300 border-primary shadow-2xl  text-[#ffff] text-sm font-semibold px-4 md:px-5 py-2 flex items-center gap-1 text-center"
              onClick={onConfirm}
            >
              {loading ? (
                <span className="flex justify-center items-center gap-3">
                  Deleting <FaSpinner className="animate-spin text-lg" />
                </span>
              ) : (
                <span>Delete</span>
              )}
            </Button>
          </div>
        </div>
      }
    />
  );
};

export default DeleteModal;
