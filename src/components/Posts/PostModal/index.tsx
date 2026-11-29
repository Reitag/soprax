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
    !modalTitle.trim() || !modalBody.trim() || (modalTitle === title && modalBody === body);

  const handleSubmit = () => {
    if (!modalTitle.trim() || !modalBody.trim()) return;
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
          value={modalBody}
          onChange={(event) => setModalBody(event.target.value)}
        />
      </DialogContent>
      <DialogActions>
        {children && <Box sx={{ mr: 'auto', pl: 1 }}>{children}</Box>}
        <Button onClick={onClose}>{cancelText}</Button>
        <Button variant="contained" onClick={handleSubmit} disabled={isConfirmDisabled}>
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PostModal;
