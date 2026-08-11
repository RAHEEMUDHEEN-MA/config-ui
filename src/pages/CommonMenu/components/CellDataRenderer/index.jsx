import React from 'react';
import { Tooltip } from '@mui/material';
import { formatAmountWithComma } from 'utils/formatAmount';
import { formatDateWithTime, formatTimeOnly, formatDate } from 'utils/formatDateTime';
import { getShortForm } from 'utils/getShortForm';
// import Priority from 'ui-component/Priority';
import { highlightText } from 'utils/highlightText';
import formatDateTime from 'utils/formatDateTime';
import Status from 'ui-components/Common/Status';
import { isLocalDeployment } from 'utils/isLocalDeployment';


const CellDataRenderer = ({ column, row, searchTerm, searchField }) => {

    const value = row[column.fieldName] || row[column.altFieldName]

    const shouldHighlight = searchTerm && searchField?.fieldName === column.fieldName;


    const itemVisibility = (item, selectedData) => {
        if (!item.visibleOnly) return true;
        const field = item.visibleOnly.field;
        const equals = item.visibleOnly.equals;
        const presence = item.visibleOnly.presence
        let isVisible = true
        if (equals) {
            isVisible = selectedData[field] === equals;
        }
        else {
            if (selectedData[field]) {
                isVisible = presence
            } else {
                isVisible = !presence
            }
        }
        return isVisible;
    };

    // Helper function to apply highlighting to text values
    const renderTextValue = (textValue) => {
        if (shouldHighlight && textValue) {
            return highlightText(textValue, searchTerm);
        }
        return textValue || '-';
    };

    return (
        <>
            {(!column.visibleOnly || itemVisibility(column, row)) && (
                <Tooltip
                    title={
                        column.type === "cash"
                            ? formatAmountWithComma(value)
                            : column.type === "date"
                                ? formatDateTime(value)
                                : column.type === "releasedOn"
                                    ? formatDate(value)
                                    : column.type === "time"
                                        ? formatDateTime(value)
                                        : column.type === "dateTime"
                                            ? formatDateWithTime(value)
                                            : column.type === "combined" ? (
                                                column?.fields.map((field) => row[field.fieldName] || "-").join(" - ")
                                            ) : column?.type === "bracket" ? (
                                                `${value} ${row[column?.bracketFieldName] !== undefined ? `(${row[column?.bracketFieldName]})` : ""}`
                                            ) : column?.type === "short-bracket" ? (
                                                `${value} ${row[column?.bracketFieldName] !== undefined ? `(${getShortForm(row[column?.bracketFieldName])})` : ""}`
                                            ) : column.type === "text-array" ? (
                                                `${value || "-"} `
                                            ) : column.type === "enum" ? (
                                                column.valueMap[value] || "-"
                                            ) : value || '-'
                    }
                    placement="top"
                    enterDelay={300}
                >
                    <span>
                        {column.type === "cash" ? (
                            formatAmountWithComma(value)
                        ) : column.type === "date" ? (
                            formatDateTime(value)
                        ) : column.type === "releasedOn" ? (
                            formatDate(value)
                        ) : column.type === "distance" ? (
                            `${((value || 0) / 1000).toFixed(2)} Km`
                        ) :
                            column.type === "dateTime" ? (
                                formatDateWithTime(value)
                            ) : column.type === "time" ? (
                                formatTimeOnly(value)
                            ) : column.type === "count" ? (
                                value || "0"
                            ) : column.type === "status" ? (
                                <Status status={value || ""} />
                            ) : column.type === "priority" ? (
                                <Priority priority={value || ""} />
                            ) : column.type === "combined" ? (
                                column.fields.map((field) => row[field.fieldName] || "-").join(" - ")
                            ) : column.type === "bracket" ? (
                                `${value} ${row[column?.bracketFieldName] !== undefined ? `(${row[column?.bracketFieldName]})` : ""}`
                            ) : column.type === "short-bracket" ? (
                                `${value} ${row[column?.bracketFieldName] !== undefined ? `(${getShortForm(row[column?.bracketFieldName])})` : ""}`
                            ) : column.type === "text-array" ? (
                                `${value || "-"} `
                            ) : column.type === "enum" ? (
                                column.valueMap[value] || "-"
                            ) : column.type === "directLink" ? (
                                <a href={value} target="_blank" rel="noopener noreferrer" >
                                    {renderTextValue(value)}
                                </a>
                            ) : (column.type === "tokenizedLink") ? (
                                <a href={`${value.replace(/\/$/, '')}${isLocalDeployment ? `?token=${localStorage.getItem(process.env.REACT_APP_TOKEN)}` : ''}`} target="_blank" rel="noopener noreferrer" >
                                    {renderTextValue(value)}
                                </a>
                            ) : (
                                renderTextValue(value)
                            )}
                    </span>
                </Tooltip>)
            }</>
    );
};

export default CellDataRenderer;