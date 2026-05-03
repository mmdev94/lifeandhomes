import type { PropsWithChildren } from "react";

interface ModalProps extends PropsWithChildren {
  formId?: string;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onConfirm?: () => void;
  onClose?: () => void;
  title: string;
  description: string;
  actionLabel?: string;
  isLoading?: boolean;
}

export type { ModalProps };
