import type { FC } from "react";
import {
  Alert,
  AlertTitle,
  AlertDescription,
  AlertBody,
  AlertActions,
} from "@/components/ui/alert.tsx";
import { Button } from "@/components/ui/button.tsx";
import type { ModalProps } from "@/components/blocks/modal/modal.types.ts";

const Modal: FC<ModalProps> = ({
  title,
  description,
  isOpen,
  setIsOpen,
  onClose,
  onConfirm,
  children,
  formId,
  isLoading = false,
}) => {
  const buttonType = formId ? "submit" : "button";
  return (
    <Alert open={isOpen} onClose={setIsOpen}>
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{description}</AlertDescription>
      <AlertBody>{children}</AlertBody>
      <AlertActions>
        <Button plain onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={onConfirm} type={buttonType} form={formId}>
          {isLoading ? "..." : "Confirm"}
        </Button>
      </AlertActions>
    </Alert>
  );
};

export { Modal };
