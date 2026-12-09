import { ReactNode } from 'react';

export type Props = {
  isOpen: boolean;
  isSubmitting: boolean;
  modalHeader: string;
  title?: string;
  body?: string;
  confirmText: string;
  cancelText: string;
  onSubmit: (formData: { title: string; body: string }) => void;
  onClose: () => void;
  children?: ReactNode;
};
