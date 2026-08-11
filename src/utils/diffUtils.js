import { createPatch } from 'diff';
import { parseDiff } from 'react-diff-view';

export const generateDiff = (before, after, fileName = 'AuditLog') => {
    try {
        const oldText = JSON.stringify(before || {}, null, 2) + '\n';
        const newText = JSON.stringify(after || {}, null, 2) + '\n';

        const fullDiff = createPatch(fileName, oldText, newText, 'Before', 'After');

        const diffText = fullDiff.substring(fullDiff.indexOf('---'));

        if (!diffText) {
            console.warn('generateDiff: No diff text generated');
            return [];
        }
        const files = parseDiff(diffText);
        return files;
    } catch (error) {
        console.error('generateDiff error:', error);
        return [];
    }
};
