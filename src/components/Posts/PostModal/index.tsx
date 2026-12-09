import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material';
import { useEffect, useState, type FC } from 'react';
import { Props } from './types';

const PostModal: FC<Props> = ({
  isOpen,
  isSubmitting,
  modalHeader,
  title = '',
  body = '',
  confirmText,
  cancelText,
  onSubmit,
  onClose,
  children,
}) => {
  const [modalTitle, setModalTitle] = useState(title);
  const [modalBody, setModalBody] = useState(body);

  useEffect(() => {
    if (isOpen) {
      setModalTitle(title);
      setModalBody(body);
    }
  }, [isOpen, title, body]);

  const isConfirmDisabled =
    isSubmitting ||
    !modalTitle.trim() ||
    !modalBody.trim() ||
    (modalTitle === title && modalBody === body);

  const handleSubmit = () => {
    if (isConfirmDisabled) return;
    onSubmit({ title: modalTitle, body: modalBody });
  };

  return (
    <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{modalHeader}</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label="Post title"
          fullWidth
          variant="outlined"
          disabled={isSubmitting}
          value={modalTitle}
          onChange={(event) => setModalTitle(event.target.value)}
        />
        <TextField
          margin="dense"
          label="Post content"
          fullWidth
          multiline
          rows={4}
          variant="outlined"
          disabled={isSubmitting}
          value={modalBody}
          onChange={(event) => setModalBody(event.target.value)}
        />
      </DialogContent>
      <DialogActions>
        {children && <Box sx={{ mr: 'auto', pl: 1 }}>{children}</Box>}
        <Button onClick={onClose} disabled={isSubmitting}>
          {cancelText}
        </Button>
        <Button variant="contained" onClick={handleSubmit} disabled={isConfirmDisabled}>
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PostModal;
