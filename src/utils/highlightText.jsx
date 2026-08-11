import React from 'react';

export const highlightText = (text, searchTerm) => {

    if (!searchTerm || !text) return text;
    const textStr = String(text);
    const searchStr = String(searchTerm).trim();
    if (!searchStr) return textStr;

    try {
        const escapedSearch = searchStr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const flexibleSearch = escapedSearch.replace(/ /g, '\\s+');
        const regex = new RegExp(`(${flexibleSearch})`, 'gi');
        const parts = textStr.split(regex);

        if (parts.length === 1) return textStr;

        return (
            <span style={{
                display: 'inline-block',
                maxWidth: '100%',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                verticalAlign: 'bottom'
            }}>
                {parts.map((part, index) => {
                    const isMatch = regex.test(part) && part.trim().length > 0;
                    regex.lastIndex = 0;

                    return isMatch ? (
                        <span key={index} style={{ fontWeight: 'bold', whiteSpace: 'pre' }}>
                            {part}
                        </span>
                    ) : (
                        <span key={index} style={{ whiteSpace: 'pre' }}>{part}</span>
                    );
                })}
            </span>
        );
    } catch (error) {
        console.error('Error in highlightText:', error);
        return textStr;
    }
};
