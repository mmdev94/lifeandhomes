import { useState } from "react";
import { nanoid } from "nanoid";

const useModalUtils = (prefix = "") => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return {
    isOpen,
    setIsOpen,
    openModal,
    closeModal,
    modalTitleId: prefix + nanoid() + "_modalTitle",
    modalFormId: prefix + nanoid() + "_modalForm",
  };
};

export { useModalUtils };
