import React, { useMemo, useState } from 'react';
import { get } from 'lodash';
import { Box, Typography, Tooltip, IconButton, Dialog, DialogTitle, DialogContent } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import CloseIcon from '@mui/icons-material/Close';
import config from 'config';

// ── helpers ────────────────────────────────────────────────────────────────────

const getFileUrl = (value) => {
  if (!value) return null;
  if (typeof value === 'string') return value;
  return value.url || value.attachmentUrl || value.documentUrl || value.fileUrl || null;
};

const getFileName = (value) => {
  if (!value) return 'attachment';
  if (typeof value === 'string') return value.split('/').pop() || 'attachment';
  return (
    value.attachmentFileName || value.name || (value.url || value.attachmentUrl || value.documentUrl || '').split('/').pop() || 'attachment'
  );
};

const getFileType = (filename, url) => {
  const name = (filename || url || '').toLowerCase();
  if (/\.(jpg|jpeg|png|gif|webp|bmp|svg)$/i.test(name)) return 'image';
  if (/\.pdf$/i.test(name)) return 'pdf';
  return 'other';
};

// ── component ──────────────────────────────────────────────────────────────────

const AttachmentValue = ({ item, data }) => {
  const value = get(data, item.fieldName) ?? get(data, item.altFieldName);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [previewName, setPreviewName] = useState('');
  const [previewType, setPreviewType] = useState('other');

  const fileUrl = useMemo(() => getFileUrl(value), [value]);
  const fileName = useMemo(() => getFileName(value), [value]);
  const fileType = useMemo(() => getFileType(fileName, fileUrl), [fileName, fileUrl]);

  const handleNameClick = () => {
    if (!fileUrl) return;
    setPreviewUrl(fileUrl);
    setPreviewName(fileName);
    setPreviewType(fileType);
    setPreviewOpen(true);
  };

  const handleClosePreview = () => {
    setPreviewOpen(false);
    setPreviewUrl(null);
    setPreviewName('');
  };

  const [blobUrl, setBlobUrl] = useState(null);

  React.useEffect(() => {
    const fetchFile = async () => {
      if (!previewUrl) return;

      // If it's already a blob url, just use it
      if (previewUrl.startsWith('blob:')) {
        setBlobUrl(previewUrl);
        return;
      }

      try {
        const res = await fetch(`${config.backendIp}/document/s3/preview?key=${encodeURIComponent(previewUrl)}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem(import.meta.env.REACT_APP_TOKEN)}`
          }
        });

        if (!res.ok) {
          console.error('Failed to load file');
          return;
        }

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        setBlobUrl(url);
      } catch (error) {
        console.error(error);
      }
    };

    if (previewOpen) {
      fetchFile();
    }

    return () => {
      if (blobUrl && !blobUrl.startsWith('blob:') && blobUrl !== previewUrl) {
        URL.revokeObjectURL(blobUrl);
        setBlobUrl(null);
      }
    };
  }, [previewOpen, previewUrl]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      {/* Label */}
      <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
        {item.label}
      </Typography>

      {fileUrl ? (
        <>
          {/* File name chip */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <DescriptionIcon sx={{ fontSize: 18, color: '#64748B' }} />
            <Tooltip title={fileName} placement="top">
              <Typography
                onClick={handleNameClick}
                variant="subtitle2"
                sx={{
                  fontWeight: 500,
                  fontSize: '0.85rem',
                  maxWidth: 260,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  color: '#1193F4',
                  cursor: 'pointer',
                  '&:hover': { textDecoration: 'underline' }
                }}
              >
                {fileName}
              </Typography>
            </Tooltip>
          </Box>
        </>
      ) : (
        <Typography variant="subtitle1" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          -
        </Typography>
      )}

      {/* ---- File Preview Dialog ---- */}
      <Dialog
        open={previewOpen}
        onClose={handleClosePreview}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '12px',
            overflow: 'hidden',
            maxHeight: '90vh'
          }
        }}
      >
        <DialogTitle
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 16px',
            borderBottom: '1px solid #E2E8F0',
            backgroundColor: '#F8FAFC'
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
            <DescriptionIcon sx={{ color: '#64748B', flexShrink: 0 }} />
            <Tooltip title={previewName} placement="bottom">
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 600,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  maxWidth: '400px'
                }}
              >
                {previewName}
              </Typography>
            </Tooltip>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Tooltip title="Close">
              <IconButton size="small" onClick={handleClosePreview} sx={{ color: '#64748B' }}>
                <CloseIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </DialogTitle>

        <DialogContent
          sx={{
            padding: 0,
            backgroundColor: '#1a1a2e',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '400px'
          }}
        >
          {!blobUrl ? (
            <Typography sx={{ color: 'white' }}>Loading preview...</Typography>
          ) : previewType === 'image' ? (
            <Box
              component="img"
              src={blobUrl}
              alt={previewName}
              sx={{
                maxWidth: '100%',
                maxHeight: '75vh',
                objectFit: 'contain',
                display: 'block',
                margin: 'auto'
              }}
            />
          ) : previewType === 'pdf' ? (
            <Box
              component="iframe"
              src={blobUrl}
              title={previewName}
              sx={{
                width: '100%',
                height: '75vh',
                border: 'none',
                display: 'block'
              }}
            />
          ) : (
            <Box sx={{ textAlign: 'center' }}>
              <Typography sx={{ color: 'white', mb: 2 }}>{"Couldn't preview file. Try downloading instead"}</Typography>
              <Box
                component="a"
                href={blobUrl}
                download={previewName || previewUrl?.split('/')?.pop()}
                sx={{
                  display: 'inline-block',
                  padding: '8px 16px',
                  backgroundColor: '#1193F4',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Download
              </Box>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default AttachmentValue;
