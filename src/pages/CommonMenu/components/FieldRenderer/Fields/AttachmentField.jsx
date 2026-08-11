import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Grid,
  Typography,
  Tooltip,
  Popover,
  Input,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton as MuiIconButton
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import DescriptionIcon from '@mui/icons-material/Description';
import CloseIcon from '@mui/icons-material/Close';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { toast } from 'sonner';
import config from 'config';

const style = {
  drewerfileupload3: {
    border: '2px dashed #B8C7D6',
    borderRadius: '8px',
    backgroundColor: '#F8FAFC',
    padding: '20px',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    minHeight: '120px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    '&:hover': {
      borderColor: '#1193F4',
      backgroundColor: '#F0F9FF'
    }
  },
  docbox: {
    display: 'inline-block',
    backgroundColor: '#E2E8F0',
    borderRadius: '4px',
    padding: '2px 8px',
    marginBottom: '10px'
  },
  mbtypo: {
    fontSize: '11px',
    fontWeight: 'bold',
    color: '#64748B'
  },
  drewerfileupload1: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  cloudimg: {
    fontSize: '28px',
    color: '#1193F4',
    marginBottom: '5px'
  },
  dragtypo: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#1E293B',
    marginBottom: '2px'
  },
  detailtypo: {
    fontSize: '11px',
    color: '#64748B',
    textAlign: 'center'
  },
  inputboxstyle: {
    display: 'none'
  },
  errorbox: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: '#D32F2F',
    marginTop: '6px'
  },
  captionicon: {
    fontSize: '16px'
  },
  errormsg: {
    fontSize: '11px'
  },
  drewerfileupload2: {
    border: '1px solid #E2E8F0',
    borderRadius: '6px',
    padding: '8px 12px',
    backgroundColor: '#FFFFFF',
    display: 'flex',
    alignItems: 'center'
  },
  drawerfileshow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: '4px',
    padding: '6px',
    marginRight: '8px',
    color: '#64748B'
  },
  uploadfilename: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#1E293B',
    maxWidth: '120px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },
  uploadedfilesize: {
    fontSize: '11px',
    color: '#64748B'
  },
  cusQuotesbtnBox2: {
    display: 'flex',
    alignItems: 'center'
  },
  confirmbuttonsave: {
    cursor: 'pointer',
    color: '#94A3B8',
    '&:hover': {
      color: '#64748B'
    }
  }
};

const formatFileSize = (bytes) => {
  if (!bytes) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const getCurrentDateTime = () => {
  return new Date().toLocaleString();
};

const formatDate = (dateString) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '-';
  const day = date.getDate();
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = monthNames[date.getMonth()];
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

const AttachmentField = React.memo(({ item, value, onChange, editable, setFieldValue }) => {
  const [errorValid, setErrorValid] = useState(false);
  const [filePopoverOpen, setFilePopoverOpen] = useState(false);
  const [fileAnchorEl, setFileAnchorEl] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [previewName, setPreviewName] = useState('');
  const [previewType, setPreviewType] = useState('other');

  // Store preview metadata keyed by a unique id (here we use the generated uploadedUrl placeholder)
  const previewMapRef = useRef({});

  const [renderKey, setRenderKey] = useState(0);

  const prevValueStringRef = useRef('');

  useEffect(() => {
    const valString = value ? (typeof value === 'object' ? JSON.stringify(value) : String(value)) : '';

    if (value && valString !== prevValueStringRef.current) {
      const items = Array.isArray(value) ? value : [value];
      let added = false;

      if (prevValueStringRef.current) {
        previewMapRef.current = {};
      }

      items.forEach((val, i) => {
        if (!val) return;
        const url = typeof val === 'string' ? val : val.url || val.documentUrl || val.attachmentUrl;
        const name = typeof val === 'string' ? url.split('?')[0].split('/').pop() : val.name || val.attachmentFileName || 'Attachment';
        if (url) {
          const previewId = `initial-${i}`;
          previewMapRef.current[previewId] = {
            attachmentFileName: name,
            url: url
          };
          added = true;
        }
      });
      prevValueStringRef.current = valString;
      if (added) {
        setRenderKey((prev) => prev + 1);
      }
    }
  }, [value]);

  const isSingleObject = item?.isSingleObject === true;

  // Normalise entry for UI preview from previewMapRef (no documentUrl needed)
  const displayedList = Object.values(previewMapRef.current).map((preview) => ({
    attachmentFileName: preview.attachmentFileName,
    attachmentFileSize: preview.attachmentFileSize,
    attachedOn: preview.attachedOn,
    url: preview.blobUrl || preview.url,
    fileObject: preview.fileObject
  }));

  const doumentLength = displayedList.length;

  const handleDragOver = (e) => {
    e.preventDefault();
  };
  const handleDragEnter = (e) => {
    e.preventDefault();
  };
  const handleDragLeave = (e) => {
    e.preventDefault();
  };
  const handleDrop = (e) => {
    e.preventDefault();
    if (!editable) return;
    processFiles(e.dataTransfer.files);
  };
  const handleFileChange = (e) => {
    if (!editable) return;
    processFiles(e.target.files);
  };

  const ARRAY_BUFFER_CHUNK_SIZE = 0x8000;

  const arrayBufferToBase64 = (buffer) => {
    const bytes = new Uint8Array(buffer);
    const chunks = [];

    for (let index = 0; index < bytes.length; index += ARRAY_BUFFER_CHUNK_SIZE) {
      const chunk = bytes.subarray(index, index + ARRAY_BUFFER_CHUNK_SIZE);
      chunks.push(String.fromCharCode.apply(null, chunk));
    }

    return btoa(chunks.join(''));
  };

  const readFileAsBinaryBuffer = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        const result = reader.result;
        if (!(result instanceof ArrayBuffer)) {
          reject(new Error('Failed to read file.'));
          return;
        }

        resolve(arrayBufferToBase64(result));
      };

      reader.onerror = () => reject(reader.error || new Error('Failed to read file.'));
      reader.readAsArrayBuffer(file);
    });

  const processFiles = async (files) => {
    if (!files || files.length === 0) return;

    const max_size = 10 * 1024 * 1024; // 10MB
    const file = files[0]; // Process only the first file

    if (file.size > max_size) {
      setErrorValid(true);
      setTimeout(() => setErrorValid(false), 3000);
      return;
    }

    const base64Buffer = await readFileAsBinaryBuffer(file);

    setFieldValue('attachmentBuffer', base64Buffer);
    setFieldValue('attachmentName', file.name);
    setFieldValue('attachmentType', file.type || 'application/octet-stream');

    // Clear previous previews to maintain single attachment display
    Object.values(previewMapRef.current).forEach((p) => {
      if (p?.blobUrl) URL.revokeObjectURL(p.blobUrl);
    });
    previewMapRef.current = {};

    // Store new preview metadata for UI
    const previewId = `${file.name}-${Date.now()}`;
    previewMapRef.current[previewId] = {
      attachmentFileName: file.name,
      attachmentFileSize: file.size,
      attachedOn: new Date().toISOString(),
      blobUrl: URL.createObjectURL(file),
      fileObject: file
    };

    setRenderKey((prev) => prev + 1);
  };

  const handleDelete = (indexToDelete) => {
    if (!editable) return;
    const keys = Object.keys(previewMapRef.current);
    const keyToRemove = keys[indexToDelete];
    if (keyToRemove) {
      const preview = previewMapRef.current[keyToRemove];
      if (preview?.blobUrl) URL.revokeObjectURL(preview.blobUrl);
      delete previewMapRef.current[keyToRemove];
    }
    // Clear backend fields if no previews left
    if (Object.keys(previewMapRef.current).length === 0) {
      setFieldValue('attachmentBuffer', undefined);
      setFieldValue('attachmentName', undefined);
      setFieldValue('attachmentType', undefined);
      setFieldValue(item.fieldName, undefined);
    }

    setRenderKey((prev) => prev + 1);
  };

  const getFileType = (filename, url) => {
    const name = (filename || url || '').toLowerCase();
    if (/\.(jpg|jpeg|png|gif|webp|bmp|svg)$/i.test(name)) return 'image';
    if (/\.pdf$/i.test(name)) return 'pdf';
    return 'other';
  };

  const handleFileComponentClick = (data) => {
    let url = null;
    let name = data?.attachmentFileName || 'attachment';

    if (data.fileObject) {
      url = URL.createObjectURL(data.fileObject);
    } else if (data.url || data.attachmentUrl || data.documentUrl) {
      url = data.url || data.attachmentUrl || data.documentUrl;
    }

    if (url) {
      const type = getFileType(name, url);
      setPreviewUrl(url);
      setPreviewName(name);
      setPreviewType(type);
      setPreviewOpen(true);
    } else {
      toast.info('No preview available for this file');
    }
  };

  const handleClosePreview = () => {
    setPreviewOpen(false);
    setPreviewUrl(null);
    setPreviewName('');
  };

  const [blobUrl, setBlobUrl] = useState(null);

  useEffect(() => {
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

  const handleFilePopoverToggle = (event) => {
    setFileAnchorEl(event.currentTarget);
    setFilePopoverOpen((prev) => !prev);
  };

  const handleFilePopoverClose = () => {
    setFileAnchorEl(null);
    setFilePopoverOpen(false);
  };

  return (
    <Grid item xs={12} xl={12} lg={12} md={12} sm={12} style={{ marginBottom: '15px', marginTop: '10px' }}>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', marginBottom: 1 }}>
        {item.label}
      </Typography>
      <Grid container spacing={2}>
        {editable && (
          <Grid
            sx={{ marginBottom: '10px' }}
            item
            xs={doumentLength > 0 ? 6 : 12}
            xl={doumentLength > 0 ? 6 : 12}
            lg={doumentLength > 0 ? 6 : 12}
            md={doumentLength > 0 ? 6 : 12}
            sm={doumentLength > 0 ? 6 : 12}
          >
            <Box
              sx={style.drewerfileupload3}
              onClick={() => document.getElementById(`files-${item.fieldName}`).click()}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
            >
              <Box sx={style.docbox}>
                <Typography sx={style.mbtypo}>10 MB max</Typography>
              </Box>
              <Box sx={style.drewerfileupload1}>
                <CloudUploadIcon sx={style.cloudimg} />
                <Typography sx={style.dragtypo}>Drag files or Browse</Typography>
                <Typography sx={style.detailtypo}>PDF, JPEG, PNG, DOC, XLS, XLSX</Typography>
                <Box sx={style.inputboxstyle}>
                  <Input
                    disableUnderline
                    type="file"
                    id={`files-${item.fieldName}`}
                    inputProps={{
                      accept: '.pdf,.xlsx,.xls,image/png,image/jpg,image/jpeg',
                      multiple: !isSingleObject
                    }}
                    onChange={handleFileChange}
                  />
                </Box>
                {errorValid && (
                  <Box sx={style.errorbox}>
                    <ReportProblemIcon sx={style.captionicon} />
                    <Typography sx={style.errormsg}>File size exceeds limit</Typography>
                  </Box>
                )}
              </Box>
            </Box>
          </Grid>
        )}

        <Grid
          item
          xs={editable ? (doumentLength > 0 ? 6 : false) : 12}
          xl={editable ? (doumentLength > 0 ? 6 : false) : 12}
          lg={editable ? (doumentLength > 0 ? 6 : false) : 12}
          md={editable ? (doumentLength > 0 ? 6 : false) : 12}
          sm={editable ? (doumentLength > 0 ? 6 : false) : 12}
        >
          <Box sx={{ columnCount: 1 }}>
            {displayedList.slice(0, 2).map((data, index) => (
              <Grid container spacing={2} key={index}>
                <Grid item xs={12} mb={1}>
                  <Box sx={{ ...style.drewerfileupload2, width: '100%' }}>
                    <Grid container spacing={1} alignItems="center">
                      <Grid item xs={8}>
                        <Box sx={{ display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
                          <Box sx={style.drawerfileshow}>
                            <DescriptionIcon sx={{ width: 23, height: 23 }} />
                          </Box>
                          <Box sx={{ minWidth: 0, cursor: 'pointer' }} onClick={() => handleFileComponentClick(data)}>
                            <Tooltip title={data?.attachmentFileName} placement="bottom" arrow>
                              <Typography sx={style.uploadfilename}>{data?.attachmentFileName}</Typography>
                            </Tooltip>
                            <Box sx={{ display: 'flex', gap: '8px' }}>
                              <Typography sx={style.uploadedfilesize}>{formatFileSize(data?.attachmentFileSize)}</Typography>
                              <Typography sx={style.uploadedfilesize}>
                                {data?.attachedOn ? formatDate(data.attachedOn) : getCurrentDateTime()}
                              </Typography>
                            </Box>
                          </Box>
                        </Box>
                      </Grid>
                      <Grid item xs={4} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                        {editable && <CloseIcon sx={style.confirmbuttonsave} onClick={() => handleDelete(index)} />}
                      </Grid>
                    </Grid>
                  </Box>
                </Grid>
              </Grid>
            ))}

            {doumentLength > 2 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', mt: 1 }}>
                <Box sx={{ fontSize: '12px', color: '#64748B' }}>{`Uploaded: ${doumentLength} files`}</Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box onClick={handleFilePopoverToggle} sx={{ color: '#1193F4', cursor: 'pointer', fontWeight: 500, fontSize: '12px' }}>
                    View details
                  </Box>
                  <Box onClick={handleFilePopoverToggle} sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                    {filePopoverOpen ? (
                      <ExpandLessIcon sx={{ color: '#1193F4', fontSize: '17px' }} />
                    ) : (
                      <ExpandMoreIcon sx={{ color: '#1193F4', fontSize: '17px' }} />
                    )}
                  </Box>
                </Box>

                <Popover
                  open={filePopoverOpen}
                  anchorEl={fileAnchorEl}
                  onClose={handleFilePopoverClose}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left'
                  }}
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'left'
                  }}
                >
                  <Box sx={{ p: 2, maxHeight: 280, overflowY: 'auto' }}>
                    {displayedList.slice(2).map((data, index) => (
                      <Box key={index}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <DescriptionIcon sx={{ fontSize: 18, color: '#64748B' }} />
                          <Tooltip title={data?.attachmentFileName} arrow placement="top">
                            <Typography
                              onClick={() => handleFileComponentClick(data)}
                              sx={{
                                fontSize: 13,
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                maxWidth: '160px',
                                cursor: 'pointer'
                              }}
                            >
                              {data?.attachmentFileName || `File ${index + 3}`}
                            </Typography>
                          </Tooltip>
                          {editable && (
                            <CloseIcon
                              onClick={() => handleDelete(index + 2)}
                              sx={{ fontSize: 16, color: 'gray', cursor: 'pointer', marginLeft: 'auto' }}
                            />
                          )}
                        </Box>
                        {index !== displayedList.slice(2).length - 1 && (
                          <Box sx={{ width: '100%', borderBottom: '1px solid #E2E8F0', my: 1 }} />
                        )}
                      </Box>
                    ))}
                  </Box>
                </Popover>
              </Box>
            )}
          </Box>
        </Grid>
      </Grid>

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
              <MuiIconButton size="small" onClick={handleClosePreview} sx={{ color: '#64748B' }}>
                <CloseIcon fontSize="small" />
              </MuiIconButton>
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
    </Grid>
  );
});

export default AttachmentField;
