import React, { useCallback } from 'react';
import { TextField, Tooltip, Box } from '@mui/material';
import { OpenInNew, FolderOpen, ContentCopy, Edit } from '@mui/icons-material';
import { toast } from 'sonner';

const RedirectField = React.memo(({
  item,
  value,
  data,
  editable,
  getEditableStyles,
  onRedirect
}) => {
  const handleClick = useCallback(async (event) => {
    event?.preventDefault?.();
    if (!value) return;

    const copyToClipboard = async (text) => {
      try {
        await navigator.clipboard.writeText(text);
        toast.info("Copied to clipboard", { autoClose: 1000 });
      } catch (err) {
        console.error("Failed to copy: ", err);
        toast.error("Failed to copy to clipboard");
      }
    };

    switch (item.type) {
      case "copyAndRedirect":
        await copyToClipboard(value);
        if (item.url) window.open(item.url, "_blank", "noopener,noreferrer");
        break;
      case "redirect":
        if (onRedirect) onRedirect(item, value, data);
        break;
      case "directLink":
        window.open(value, "_blank", "noopener,noreferrer");
        break;
      case "prefixedRedirect":
        if (item.prefix) window.open(`${item.prefix}${value}`, "_blank", "noopener,noreferrer");
        break;
      case "copyOnly":
        await copyToClipboard(value);
        break;
      default:
        break;
    }
  }, [item, value, data, onRedirect]);

  const getIcon = () => {
    switch (item.type) {
      case "redirect":
        return <FolderOpen sx={{ marginLeft: '6px', fontSize: 18 }} />;
      case "copyOnly":
        return <ContentCopy sx={{ marginLeft: '6px', fontSize: 18 }} />;
      default:
        return <OpenInNew sx={{ marginLeft: '6px', fontSize: 18 }} />;
    }
  };

  const getColor = () => {
    if (item.type === "copyOnly") return "";
    if (item.type === "redirect") return "#466685";
    return "#147bdb";
  };

  return (
    <TextField
      label={item.label}
      variant="outlined"
      fullWidth
      readOnly={!editable}
      multiline={!!item.multiline}
      InputLabelProps={{ shrink: true }}
      InputProps={{
        readOnly: !editable,
        startAdornment: value && (
          <Tooltip title={item.type === "copyOnly" ? `Copy ${item.label}` : item.hint || 'Redirect'}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
                fontWeight: 500,
                color: getColor(),
              }}
              onClick={handleClick}
            >
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {value}
              </span>
              {getIcon()}
            </Box>
          </Tooltip>
        ),
      }}
      sx={getEditableStyles}
    />
  );
});

export default RedirectField;
