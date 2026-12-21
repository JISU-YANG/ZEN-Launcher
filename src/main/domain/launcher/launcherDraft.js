function readDraftField(value) {
    return typeof value === 'string' ? value.trim() : '';
}

function isBlankLauncherDraft(item) {
    return !readDraftField(item?.name)
        && !readDraftField(item?.link)
        && !readDraftField(item?.img);
}

function comparableLauncherItems(items) {
    return (Array.isArray(items) ? items : []).filter((item) => !isBlankLauncherDraft(item));
}

function discardBlankLauncherDrafts(items) {
    return comparableLauncherItems(items);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isBlankLauncherDraft,
        comparableLauncherItems,
        discardBlankLauncherDrafts
    };
}
